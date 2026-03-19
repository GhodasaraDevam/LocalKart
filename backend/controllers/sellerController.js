import fs from 'fs';
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Create a new shop
// Aa function have name sathe address, pincode, city, state pan save karshe.
export const createShop = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const { name, pincode, address, city, state, latitude, longitude } = req.body;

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

    // Check karo ke user pehlethi j shop no malik chhe ke nahi
    const existingShop = await prisma.shop.findFirst({
      where: { ownerId },
    });

    if (existingShop) {
      return res.status(400).json({ error: "You already own a shop." });
    }

    // Navi shop banavo
    const newShop = await prisma.shop.create({
      data: {
        name,
        pincode,
        address,
        city,
        state,
        latitude: parsedLatitude,
        longitude: parsedLongitude,
        ownerId, // Shop ne user sathe jodo
      },
    });

    res.status(201).json({ message: "Shop created successfully!", shop: newShop });
  } catch (error) {
    console.error("Error creating shop:", error);
    res.status(500).json({ error: "Failed to create shop." });
  }
};


// UPDATE SHOP DETAILS (NEW FUNCTION)
// Aa navo function shop ni details ne update karva mate chhe.
export const updateShop = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const { name, pincode, address, city, state, latitude, longitude } = req.body;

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

    // User ni shop ne ownerId thi shodho
    const shopToUpdate = await prisma.shop.findFirst({
      where: { ownerId },
    });

    if (!shopToUpdate) {
      return res.status(404).json({ error: "Shop not found." });
    }

    // Shop ni details update karo
    const updatedShop = await prisma.shop.update({
      where: {
        id: shopToUpdate.id,
      },
      data: {
        name,
        pincode,
        address,
        city,
        state,
        latitude: parsedLatitude,
        longitude: parsedLongitude,
      },
    });

    res.status(200).json({ message: "Shop updated successfully!", shop: updatedShop });
  } catch (error) {
    console.error("Error updating shop:", error);
    res.status(500).json({ error: "Failed to update shop." });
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


export const updateProduct = async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const ownerId = req.user.id;
    const { name, price, description, categoryId, stock } = req.body;

    // Step 1: Product shodho ane check karo ke te aa seller no j chhe
    const existingProduct = await prisma.product.findUnique({
      where: { id: productId },
      include: { shop: true },
    });

    if (!existingProduct || existingProduct.shop.ownerId !== ownerId) {
      return res.status(404).json({ error: "Product not found or you don't have permission." });
    }

    // Step 2: Update karva mate data taiyar karo
    const updateData = {
      name,
      price: parseFloat(price),
      description,
      stock: stock ? parseInt(stock) : existingProduct.stock,
      categoryId: parseInt(categoryId),
    };

    // Step 3: Agar navi image upload thai hoy to teno path add karo
    if (req.file) {
      updateData.imageUrl = req.file.path.replace(/\\/g, "/");

      // Step 4: Purani image file server par thi delete karo
      if (existingProduct.imageUrl) {
        fs.unlink(existingProduct.imageUrl, (err) => {
          if (err) {
            console.error("Failed to delete old image:", err);
          }
        });
      }
    }

    // Step 5: Database ma product update karo
    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: updateData,
    });

    res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ error: "Failed to update product" });
  }
};

// DELETE A PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const ownerId = req.user.id;

    // Step 1: Product shodho ane ખાતરી karo ke te aa seller no j chhe
    const product = await prisma.product.findFirst({
      where: {
        id: productId,
        shop: { ownerId: ownerId },
      },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found or you don't have permission." });
    }

    // Step 2: Check karo ke aa product koi OrderItem ma chhe ke nai
    const orderItemsCount = await prisma.orderItem.count({
      where: { productId: productId },
    });

    // Step 3: Jo product order ma hoy, to 'soft delete' karo
    if (orderItemsCount > 0) {
      await prisma.product.update({
        where: { id: productId },
        data: { isAvailable: false },
      });
      return res.status(200).json({ 
        message: 'Product is part of an order and has been archived (hidden) instead of deleted.' 
      });
    }

    // Step 4: Jo product koi order ma na hoy, to 'hard delete' karo
    else {
      // Pehla, badha CartItems mathi aa product ne kadhi nakho
      await prisma.cartItem.deleteMany({
        where: { productId: productId },
      });

      // Pachi, server par thi product ni image delete karo
      if (product.imageUrl) {
        fs.unlink(product.imageUrl, (err) => {
          if (err) console.error("Failed to delete product image:", err);
        });
      }

      // Have, product ne database mathi hamesha mate delete karo
      await prisma.product.delete({
        where: { id: productId },
      });

      return res.status(200).json({ message: 'Product has been permanently deleted.' });
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ error: "Failed to delete product." });
  }
};