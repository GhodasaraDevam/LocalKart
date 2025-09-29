// File: controllers/addressController.js
import prisma from '../prisma/client.js';

// User na badha address lavva mate
export const getAddresses = async (req, res) => {
  try {
    const addresses = await prisma.address.findMany({
      where: { userId: req.user.id },
    });
    res.json(addresses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch addresses' });
  }
};

// Navu address add karva mate
export const addAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { street, city, state, pincode, country } = req.body;
    
    const newAddress = await prisma.address.create({
      data: {
        street,
        city,
        state,
        pincode,
        country,
        userId: userId,
      },
    });
    res.status(201).json(newAddress);
  } catch (error) {
    // === AA LINE ADD KARO ===
    console.error("ADDRESS ADD KARTVAKHTE ERROR:", error); 
    // =========================
    res.status(500).json({ error: 'Failed to add address' });
  }
};