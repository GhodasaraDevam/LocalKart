// authRoutes.js

import express from 'express';
import passport from 'passport';
import upload from '../middlewares/multer.js'; // <-- AA LINE ADD KARO


import {
  signup,
  login,
  requestSignupOtp,
  verifySignupOtp,
  OAuthCallback,
  requestPhoneOtp,
  verifyPhoneOtp,
  logout,
  forgotPassword, // Import karo
  resetPassword,
} from '../controllers/authController.js';

import { getProfile, updateProfile } from '../controllers/profilecontroller.js';

import {
  createShop,
  updateShop, 
  addCategory,
  addProduct,
  getSellerProducts,
  getSellerShop,
  updateProduct, // <-- AA IMPORT ADD KARO
  deleteProduct, // <-- AA IMPORT ADD KARO
} from "../controllers/sellerController.js";

import { verifyToken, isSeller,isAdmin  } from "../middlewares/authMiddleware.js";
import { getAllUsers , getAllProductsForAdmin ,getAllOrdersForAdmin,deleteUser,deleteadminProduct,
          updateOrderStatusadmin,
          getDashboardStats,
          getAllCategoriesadmin,
} from '../controllers/adminController.js'; 

import { createCategory } from '../controllers/categoryController.js';

import {
  getAllCategories,
  getAllProducts,
  getProductsByCategory,
  getProductById,
  getAllProductsWithShop
} from "../controllers/buyerController.js";

import {
  addToCart,
  getCartItems,
  removeFromCart,
  checkout,
  debugAllCartItems
} from "../controllers/cartController.js";

import {
  getSellerOrders,
  updateOrderStatus,
  getSellerOrderHistory
} from "../controllers/sellerOrderController.js";



import { getAddresses, addAddress } from '../controllers/addressController.js';
import { processCheckout } from '../controllers/checkoutController.js';


import { getUserOrders, cancelUserOrder,getUserOrderHistory} from '../controllers/orderController.js';

import { downloadInvoice } from '../controllers/invoiceController.js';

const router = express.Router();

// ----------------- AUTH -----------------
router.post('/signup', signup);
router.post('/login', login);
router.post('/request-signup-otp', requestSignupOtp);
router.post('/verify-signup-otp', verifySignupOtp);
router.post('/request-phone-otp', requestPhoneOtp);
router.post('/verify-phone-otp', verifyPhoneOtp);
router.post('/logout', logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword); // :token parameter leshe

// Google OAuth login
router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get(
  '/auth/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  OAuthCallback
);

// ----------------- PROFILE -----------------
router.get('/profile/:id', getProfile);
router.put('/profile/:id', updateProfile);

// ----------------- PROTECTED SELLER ROUTES -----------------

// Create shop
router.post("/shop", verifyToken, isSeller, createShop);

// Update shop (AA NAVO ROUTE ADD KARO)
router.put("/shop", verifyToken, isSeller, updateShop);

// Add category
router.post("/category", verifyToken, isSeller,upload.single('image'), addCategory);

// Add product
router.post("/product", verifyToken, isSeller,upload.single('image'), addProduct);

// Get seller shop info
router.get("/seller/shop", verifyToken, isSeller, getSellerShop);

// Get all seller products
router.get("/seller/products", verifyToken, isSeller, getSellerProducts);


router.put("/product/:id", verifyToken, isSeller, upload.single('image'), updateProduct);

// Delete a product by ID
router.delete("/product/:id", verifyToken, isSeller, deleteProduct);



// ----------------- ADMIN ROUTES -----------------

// Example route: Get all users (Only for Admins)
router.get("/admin/users", verifyToken, isAdmin, getAllUsers);
router.get("/admin/products", verifyToken, isAdmin, getAllProductsForAdmin);
router.get("/admin/orders", verifyToken, isAdmin, getAllOrdersForAdmin);
router.delete("/admin/users/:id", verifyToken, isAdmin, deleteUser);
router.delete("/admin/products/:id", verifyToken, isAdmin, deleteadminProduct);
router.put("/admin/orders/:id/status", verifyToken, isAdmin, updateOrderStatusadmin);
router.get("/admin/stats", verifyToken, isAdmin, getDashboardStats);
router.get("/admin/categories", verifyToken, isAdmin, getAllCategoriesadmin);
// ----------------- BUYER ROUTES -----------------

// Get all categories
router.get("/categories", getAllCategories);

// Get all products (public route)
router.get("/products", getAllProducts);

router.get('/products/all', getAllProductsWithShop);

// Get products by category
router.get("/products/category/:categoryId", getProductsByCategory);

// Get product details (this should be after the category route)
router.get("/products/:id", getProductById);

// ----------------- CART ROUTES -----------------
router.post("/cart/add", verifyToken, addToCart);
router.get("/cart", verifyToken, getCartItems);
router.delete("/cart/:id", verifyToken, removeFromCart);

// Checkout
router.post("/checkout", verifyToken, checkout);

// DEBUG: Get all cart items (temporary endpoint for debugging)
router.get("/debug/cart/all", debugAllCartItems);

// ----------------- SELLER ORDERS -----------------
router.get("/seller/orders", verifyToken, isSeller,getSellerOrders);

// Update status of an order item
router.put("/seller/orders/:orderId/status", verifyToken,isSeller,updateOrderStatus);
router.get('/seller/orders/history', verifyToken,isSeller, getSellerOrderHistory);


//for user

router.get('/orders', verifyToken, getUserOrders);
router.put('/orders/:orderId/cancel', verifyToken, cancelUserOrder);
router.get('/orders/history', verifyToken, getUserOrderHistory);
// ----------------- ADDRESS ROUTES -----------------
router.get("/addresses", verifyToken, getAddresses);
router.post("/address", verifyToken, addAddress);


// GET /api/v1/invoices/:orderId
router.get('/invoices/:orderId', verifyToken, downloadInvoice);


// ----------------- CHECKOUT ROUTE -----------------
router.post("/checkout", verifyToken, processCheckout);
export default router;
