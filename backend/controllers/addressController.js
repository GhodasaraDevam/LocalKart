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
    const { street, city, state, pincode, country, latitude, longitude } = req.body;

    const parsedLatitude = latitude === null || latitude === undefined || latitude === ''
      ? null
      : Number(latitude);
    const parsedLongitude = longitude === null || longitude === undefined || longitude === ''
      ? null
      : Number(longitude);

    if (parsedLatitude !== null && Number.isNaN(parsedLatitude)) {
      return res.status(400).json({ error: 'Invalid latitude value' });
    }

    if (parsedLongitude !== null && Number.isNaN(parsedLongitude)) {
      return res.status(400).json({ error: 'Invalid longitude value' });
    }
    
    const newAddress = await prisma.address.create({
      data: {
        street,
        city,
        state,
        pincode,
        country,
        latitude: parsedLatitude,
        longitude: parsedLongitude,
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