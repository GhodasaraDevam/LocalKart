import bcrypt from 'bcrypt';
import prisma from '../prisma/client.js';

// GET profile
export const getProfile = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, phone: true, role: true }
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json(user);

  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// UPDATE profile
export const updateProfile = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const { name, email, phone, password } = req.body;

    const dataToUpdate = {};

    if (typeof name === 'string' && name.trim()) {
      dataToUpdate.name = name.trim();
    }

    if (typeof email === 'string' && email.trim()) {
      dataToUpdate.email = email.trim().toLowerCase();
    }

    if (typeof phone === 'string') {
      dataToUpdate.phone = phone.trim() || null;
    }

    if (password) {
      dataToUpdate.password = await bcrypt.hash(password, 10);
    }

    if (Object.keys(dataToUpdate).length === 0) {
      return res.status(400).json({ error: 'No valid profile fields provided.' });
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: dataToUpdate,
      select: { id: true, name: true, email: true, phone: true, role: true }
    });

    res.status(200).json({
      message: 'Profile updated successfully',
      user: updatedUser
    });

  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ error: "Server error while updating." });
  }
};