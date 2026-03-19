import bcrypt from 'bcrypt';
import prisma from '../prisma/client.js';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { sendOtpEmail, sendPasswordReset } from '../services/emailService.js';

// In-memory stores (use Redis in production)
const emailOtpStore = new Map();
const phoneOtpStore = new Map();

// Helper functions
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// OTP REQUEST HANDLERS
export const requestSignupOtp = async (req, res) => {
  const { email, phone, password, role } = req.body;

  // Validate required fields
  if (!password || !role) {
    return res.status(400).json({ message: 'Password and role are required' });
  }

  // Check if either email or phone is provided
  if (!email && !phone) {
    return res.status(400).json({ message: 'Email or phone number is required' });
  }

  // Check for existing user
  if (email) {
    const existingEmail = await prisma.user.findUnique({ where: { email } });
    if (existingEmail) return res.status(409).json({ message: 'Email already registered' });
  }

  if (phone) {
    const existingPhone = await prisma.user.findFirst({ where: { phone } });
    if (existingPhone) return res.status(409).json({ message: 'Phone already registered' });
  }

  const otp = generateOtp();
  const identifier = email || phone;
  const store = email ? emailOtpStore : phoneOtpStore;

  store.set(identifier, {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    data: { email, phone, password, role }
  });

  try {
    if (email) {
      await sendOtpEmail(email, otp);
      console.log(`Signup OTP email sent to ${email}`);
    } else {
      console.log(`SMS OTP for ${phone}: ${otp}`);
    }

    res.json({ message: 'OTP sent' });
  } catch (error) {
    console.error('OTP send failed', error);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
};

export const verifySignupOtp = async (req, res) => {
  const { identifier, otp } = req.body;

  // Determine if identifier is email or phone
  const isEmail = identifier.includes('@');
  const store = isEmail ? emailOtpStore : phoneOtpStore;
  const record = store.get(identifier);

  if (!record) {
    return res.status(400).json({ message: 'No OTP request found' });
  }

  if (record.expiresAt && Date.now() > record.expiresAt) {
    store.delete(identifier);
    return res.status(400).json({ message: 'OTP expired' });
  }

  if (record.otp !== otp) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }

  const { email, phone, password, role } = record.data;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name: 'User',
        email: email || null,
        phone: phone || null,
        password: hashedPassword,
        role: role.toUpperCase(),
      }
    });

    store.delete(identifier);



    // Generate JWT token for immediate login - using 'id' for consistency
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email, phone: user.phone },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json({
      message: 'User created',
      userId: user.id,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Error creating user' });
  }
};

// LOGIN HANDLER
export const login = async (req, res) => {
  try {
    let { email, phone, password } = req.body;

    console.log("--- Login Attempt Received ---");
    console.log("Request Body:", req.body);

    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }
    if (!email && !phone) {
      return res.status(400).json({ message: 'Email or phone is required' });
    }

    let identifier;
    let whereCondition;

    if (email) {
      identifier = email.trim().toLowerCase();
      whereCondition = { email: identifier };
      console.log(`Attempting to find user by email: "${identifier}"`);
    } else {
      identifier = phone.trim();
      whereCondition = { phone: identifier };
      console.log(`Attempting to find user by phone: "${identifier}"`);
    }

    const user = await prisma.user.findUnique({
      where: whereCondition
    });

    console.log("Prisma Query Result:", user);

    if (!user) {
      console.log("DEBUG: User nathi malyo, ahiya thi return.");
      return res.status(404).json({ message: 'User not found' });
    }

    // Password verification supports both hashed and legacy plain-text passwords
    console.log("DEBUG: Verifying password (hashed/plain)");
    const isBcryptHash = typeof user.password === 'string' && user.password.startsWith('$2');
    const passwordValid = isBcryptHash
      ? await bcrypt.compare(password, user.password)
      : password === user.password;

    if (!passwordValid) {
      console.log("DEBUG: Password verification failed");
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Jo password match thai gayo to j code aagal vadhse
    console.log("DEBUG: Password barabar chhe. Have token banavva jaav chu.");

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log("DEBUG: Token bani gayo. Have cookie set karva jaav chu.");

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    console.log("✅✅✅ DEBUG: Cookie set karvano command aapi didho chhe.");

    res.status(200).json({
      message: 'Login successful',
      token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

export const signup = async (req, res) => {
  // <<<<<<<<<<<< STEP 1: Aavelo data check karo >>>>>>>>>>>>>
  console.log("1. Signup function sharu thayo. Aavelo data:", req.body);

  try {
    const normalizedEmail = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const normalizedPhone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
    const normalizedName = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const normalizedShopName = typeof req.body.shopName === 'string' ? req.body.shopName.trim() : '';
    const { password, userType } = req.body;

    if (!normalizedEmail || !password || !userType || !normalizedName) {
      return res.status(400).json({ message: 'Name, email, password, and user type are required.' });
    }
    
    // <<<<<<<<<<<< STEP 2: User no type check karo >>>>>>>>>>>>>
    const role = userType.toUpperCase();
    console.log("2. Validation pass thayu. User no role:", role);

    if (role === 'SELLER' && !normalizedShopName) {
      console.error("ERROR: SELLER mate shopName jaruri chhe, pan e malyu nahi.");
      return res.status(400).json({ message: 'Shop name is required for sellers.' });
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: normalizedEmail },
          ...(normalizedPhone ? [{ phone: normalizedPhone }] : []),
        ],
      }
    });

    if (existingUser) {
      return res.status(409).json({ message: 'User with this email or phone already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let newUser;

    if (role === 'SELLER') {
      console.log("3. SELLER vala block ma avyo. Shop nu naam:", normalizedShopName);

      try {
        newUser = await prisma.$transaction(async (tx) => {
          const user = await tx.user.create({
            data: {
              name: normalizedName,
              email: normalizedEmail,
              password: hashedPassword,
              role: 'SELLER',
              phone: normalizedPhone || null,
            },
          });

          const newShop = await tx.shop.create({
            data: {
              name: normalizedShopName,
              ownerId: user.id,
            },
          });

          await tx.user.update({
            where: { id: user.id },
            data: { shopId: newShop.id },
          });

          console.log("5. User banavyo. Nava user no ID:", user.id, "ane shopId:", user.shopId);
          return { ...user, shopId: newShop.id };
        });
      } catch (transactionError) {
        console.error("PRISMA TRANSACTION MA ERROR:", transactionError);
        return res.status(500).json({ message: 'Database transaction failed while creating seller.' });
      }

    } else {
      console.log("3. BUYER vala (ELSE) block ma avyo.");
      newUser = await prisma.user.create({
        data: {
          name: normalizedName,
          email: normalizedEmail,
          password: hashedPassword,
          role: 'BUYER',
          phone: normalizedPhone || null,
        },
      });
    }

    if (!newUser) {
      console.error("ERROR: Kai karansar 'newUser' object banavyo nahi.");
      return res.status(500).json({ message: 'Failed to create user object.' });
    }

    console.log("6. User safaltapurvak banavyo:", newUser);
    res.status(201).json({ message: 'User created successfully', userId: newUser.id });

  } catch (error) {
    console.error('Signup ma aakhar ma error aavi:', error);
    res.status(500).json({ message: 'Server error during signup' });
  }
};

// PHONE OTP HANDLERS (Alternative flow)
export const requestPhoneOtp = async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ message: 'Phone is required' });

  const otp = generateOtp();
  phoneOtpStore.set(phone, {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000 // 10 minutes
  });

  console.log(`OTP for ${phone}: ${otp}`);
  res.json({ message: 'OTP sent' });
};

export const verifyPhoneOtp = async (req, res) => {
  const { phone, otp, password, role } = req.body;

  if (!phone || !otp || !password || !role) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const record = phoneOtpStore.get(phone);
  if (!record || record.otp !== otp) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }

  // Check if user already exists
  const existingUser = await prisma.user.findFirst({ where: { phone } });
  if (existingUser) {
    return res.status(400).json({ message: 'Phone already registered' });
  }

  try {
    // Store password as plain text as requested
    const plainPassword = password;

    const newUser = await prisma.user.create({
      data: {
        name: 'User',
        phone,
        password: plainPassword,
        role: role.toUpperCase(),
      }
    });

    phoneOtpStore.delete(phone);

    // Generate JWT token - using 'id' for consistency
    const token = jwt.sign(
      { id: newUser.id, role: newUser.role, phone: newUser.phone },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Signup successful',
      userId: newUser.id,
      token
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Signup failed' });
  }
};


export const logout = (req, res) => {
  try {
    // 'token' naam ni cookie ne clear karo
    res.clearCookie('token');
    res.status(200).json({ message: "Logout successful." });
  } catch (error) {
    res.status(500).json({ message: "Server error during logout." });
  }
};


// GOOGLE OAUTH
export const OAuthCallback = (req, res) => {
  if (!req.user) {
    return res.send(`
      <script>
        window.opener?.postMessage({ error: "Google login failed" }, "http://localhost:5173");
        window.close();
      </script>
    `);
  }

  const token = jwt.sign(
    { userId: req.user.id, role: req.user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // set true with HTTPS
    sameSite: "lax",
  });

  const userData = {
    id: req.user.id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role
  };

  res.send(`
    <script>
      window.opener.postMessage({
        user: ${JSON.stringify(userData)},
        token: "${token}"
      }, "http://localhost:5173");
      window.close();
    </script>
  `);
};






export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.status(200).json({ message: 'Email sent if user exists' });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    const resetExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await prisma.user.update({
      where: { email },
      data: {
        resetPasswordToken: hashedToken,
        resetPasswordExpires: resetExpires,
      },
    });

    await sendPasswordReset(user.email, resetToken);
    console.log(`Password reset email sent to ${user.email}`);

    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error in forgotPassword:', error);
    
    // Error aave to token ne DB mathi kadhi nakho
    try {
        await prisma.user.update({
            where: { email },
            data: {
                resetPasswordToken: null,
                resetPasswordExpires: null,
            }
        });
    } catch (dbError) {
        console.error('Error cleaning up token:', dbError);
    }

    res.status(500).json({ message: 'Error sending email' });
  }
};

// 'exports.resetPassword' NE BADLE 'export const resetPassword' LAKHO
export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  try {
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await prisma.user.findFirst({
      where: {
        resetPasswordToken: hashedToken,
        resetPasswordExpires: {
          gt: new Date(),
        },
      },
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired token' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: password,
        resetPasswordToken: null,
        resetPasswordExpires: null,
      },
    });

    res.status(200).json({ message: 'Password reset successful' });
  } catch (error) {
    console.error('Error in resetPassword:', error);
    res.status(500).json({ message: 'Error resetting password' });
  }
};