import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Create a new shop
export const createShop = async (req, res) => {
  try {
    const { name, pincode } = req.body;
    // authMiddleware માંથી યુઝરની ID મેળવો
    const ownerId = req.user.id; 

    // તપાસો કે આ યુઝર માટે દુકાન પહેલેથી અસ્તિત્વમાં છે કે નહીં
    const existingShop = await prisma.shop.findUnique({
      where: { ownerId: ownerId },
    });

    if (existingShop) {
      return res.status(400).json({ error: "Shop already exists for this user" });
    }

    const shop = await prisma.shop.create({
      data: {
        name,
        pincode: pincode || "000000", // જો પિનકોડ ન હોય તો ડિફોલ્ટ
        ownerId: ownerId,
      },
    });

    res.status(201).json({ message: "Shop created successfully", shop });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create shop" });
  }
};

// Add a category with an image
export const addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const image = req.file; // multer માંથી ફાઇલ મેળવો

    if (!name || !image) {
        return res.status(400).json({ error: 'Category name and image are required.' });
    }

    const category = await prisma.category.create({
      data: { 
        name,
        imageUrl: image.path // ડેટાબેઝમાં ઇમેજનો પાથ સેવ કરો
      },
    });

    res.status(201).json({ message: "Category added successfully", category });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add category" });
  }
};

// Add a product with an image
export const addProduct = async (req, res) => {
  try {
    const { name, price, description, categoryId, stock } = req.body;
    const image = req.file; // multer માંથી ફાઇલ મેળવો
    const ownerId = req.user.id;

    // Pela check karo ke image chhe ke nai
    if (!image) {
      return res.status(400).json({ error: 'Product image is required.' });
    }

    // Have image no path use karo
    const imageUrl = image.path.replace(/\\/g, "/");

    // સેલરની દુકાન શોધો
    const shop = await prisma.shop.findUnique({
      where: { ownerId: ownerId },
    });

    if (!shop) {
      return res.status(404).json({ error: "Please create a shop first" });
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        description,
        stock: stock ? parseInt(stock) : 100, // જો સ્ટોક ન હોય તો 100
        imageUrl: imageUrl, // Sacho variable name use karyo
        categoryId: parseInt(categoryId),
        shopId: shop.id,
      },
    });

    res.status(201).json({ message: "Product added successfully", product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add product" });
  }
};


// Get seller's shop info
export const getSellerShop = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const shop = await prisma.shop.findUnique({
      where: { ownerId: ownerId },
    });

    if (!shop) {
      // 404 સ્ટેટસનો ઉપયોગ કરવો વધુ યોગ્ય છે જ્યારે દુકાન ન મળે
      return res.status(404).json({ error: "Shop not found" });
    }

    res.status(200).json(shop);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch shop" });
  }
};

// Get all products of a seller
export const getSellerProducts = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const shop = await prisma.shop.findUnique({
      where: { ownerId: ownerId },
    });

    if (!shop) {
      return res.status(404).json({ error: "Shop not found" });
    }

    const products = await prisma.product.findMany({
      where: { shopId: shop.id },
      include: { category: true }, // પ્રોડક્ટની સાથે કેટેગરીની માહિતી પણ મોકલો
    });

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};