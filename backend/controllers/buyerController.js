import prisma from '../prisma/client.js';

// Get all categories
export const getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: { products: true }, // Optional: show product count
    });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch categories" });
  }
};

// Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        isAvailable: true, // <-- Aa line khub jaruri chhe
      },
      include: {
        category: true,
        shop:true 
      }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

// Get products by category
export const getProductsByCategory = async (req, res) => {
  try {
    const categoryId = parseInt(req.params.categoryId);
    const products = await prisma.product.findMany({
      where: { categoryId ,isAvailable: true, },
      include: { category: true, shop: true }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products by category" });
  }
};

// Get single product details
export const getProductById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true, shop: true }
    });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product details" });
  }
};


export const getAllProductsWithShop = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        category: true, // Category details
        seller: {
          include: {
            shop: true, // Seller ni sathe shop ni details (city ahiya chhe)
          },
        },
      },
    });
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching all products with shop:", error);
    res.status(500).json({ error: "Failed to fetch products." });
  }
};
