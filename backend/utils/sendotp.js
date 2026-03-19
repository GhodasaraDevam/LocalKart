// backend/utils/sendotp.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export const sendOtpEmail = async (to, otp) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `LocalKart <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Your LocalKart Verification Code',
    html: `
      <h2>Verify Your Email</h2>
      <p>Use the following code to verify your email:</p>
      <h1 style="letter-spacing: 3px;">${otp}</h1>
      <p>This code will expire shortly.</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ OTP email sent to:', to);
  } catch (err) {
    console.error('❌ Error sending OTP email:', err);
    throw err;
  }
};
