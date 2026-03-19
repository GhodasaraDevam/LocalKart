// controllers/categoryController.js
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Create a new category
export const createCategory = async (req, res) => {
  const { name, imageUrl } = req.body;

  try {
    const category = await prisma.category.create({
      data: { name, imageUrl },
    });
    res.status(201).json({ success: true, category });
  } catch (error) {
    console.error('Create Category Error:', error);
    res.status(500).json({ success: false, message: 'Category creation failed' });
  }
};

// Get all categories
export const getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany();
    res.status(200).json({ success: true, categories });
  } catch (error) {
    console.error('Fetch Categories Error:', error);
    res.status(500).json({ success: false, message: 'Unable to fetch categories' });
  }
};
