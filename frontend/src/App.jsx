import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthProvider } from './context/authContext';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { FavoriteProvider } from './context/FavoriteContext';
import { ToastProvider } from './context/ToastContext';
import { DemoModeProvider } from './context/DemoModeContext';
import { BASE_URL } from './components/helper';

import axios from "axios";

const Login = lazy(() => import('./components/Login'));
const Home = lazy(() => import('./components/Home'));
const Signup = lazy(() => import('./components/signup'));
const Profile = lazy(() => import('./components/profile'));
const SellerDashboard = lazy(() => import('./components/SellerDashboard'));
const Categories = lazy(() => import('./components/Categories'));
const Products = lazy(() => import('./components/Products'));
const ProductDetails = lazy(() => import('./components/ProductDetails'));
const Deals = lazy(() => import('./components/Deals'));
const SellerOrders = lazy(() => import('./components/SellerOrders'));
const Cart = lazy(() => import('./components/cart'));
const Contact = lazy(() => import('./components/Contact'));
const Checkout = lazy(() => import('./components/Checkout'));
const MyOrders = lazy(() => import('./components/Myorder.jsx'));
const ForgotPassword = lazy(() => import('./components/ForgotPassword.jsx'));
const ResetPassword = lazy(() => import('./components/ResetPassword.jsx'));
const OrderConfirmation = lazy(() => import('./components/OrderConfirmation.jsx'));
const OrderHistory = lazy(() => import('./components/OrderHistory.jsx'));
const SellerOrderHistory = lazy(() => import('./components/SellerOrderHistory.jsx'));
const TrackOrder = lazy(() => import('./components/TrackOrder.jsx'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const AdminLogin = lazy(() => import('./components/AdminLogin'));

axios.defaults.baseURL = BASE_URL;
axios.defaults.withCredentials = true;

const PageMotion = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.995 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.26, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const RouteLoader = () => (
  <div className="min-h-[40vh] flex items-center justify-center text-slate-500">Loading...</div>
);

// Main App component
export default function App() {
  
  return (
    <>
      <Router>
        <DemoModeProvider>
         <AuthProvider>
         <ProductProvider>
         <CartProvider>
         <FavoriteProvider>
         <ToastProvider>
        <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<PageMotion><Home /></PageMotion>} />
          <Route path="/login" element={<PageMotion><Login /></PageMotion>} />
          <Route path="/signup" element={<PageMotion><Signup /></PageMotion>} />
          
          <Route path="/profile" element={<PageMotion><Profile /></PageMotion>} />
          <Route path="/SellerDashboard" element={<PageMotion><SellerDashboard /></PageMotion>} />
          <Route path="/categories" element={<PageMotion><Categories /></PageMotion>} />
        <Route path="/products" element={<PageMotion><Products /></PageMotion>} />
        <Route path="/products/category/:categoryId" element={<PageMotion><Products /></PageMotion>} />
        <Route path="/deals" element={<PageMotion><Deals /></PageMotion>} />
        <Route path="/product/:id" element={<PageMotion><ProductDetails /></PageMotion>} />
        <Route path="/cart" element={<PageMotion><Cart /></PageMotion>} />
        <Route path="/contact" element={<PageMotion><Contact /></PageMotion>} />
        <Route path="/seller/orders" element={<PageMotion><SellerOrders /></PageMotion>} />
        <Route path="/my-orders" element={<PageMotion><MyOrders /></PageMotion>} />
        <Route path="/checkout" element={<PageMotion><Checkout /></PageMotion>} />
        <Route path="/order-history" element={<PageMotion><OrderHistory /></PageMotion>} />
<Route path="/seller/order-history" element={<PageMotion><SellerOrderHistory /></PageMotion>} />
 <Route path="/admin/dashboard" element={<PageMotion><AdminDashboard /></PageMotion>} />
 <Route path="/admin/login" element={<PageMotion><AdminLogin /></PageMotion>} />

 <Route path="/forgot-password" element={<PageMotion><ForgotPassword /></PageMotion>} />
     <Route path="/reset-password/:token" element={<PageMotion><ResetPassword /></PageMotion>} />
   <Route path="/order-confirmation" element={<PageMotion><OrderConfirmation /></PageMotion>} />
  <Route path="/track-order/:orderId" element={<PageMotion><TrackOrder /></PageMotion>} />
        </Routes>
      </Suspense>
        </ToastProvider>
        </FavoriteProvider>
        </CartProvider>
        </ProductProvider>
        </AuthProvider>
        </DemoModeProvider>
      </Router>
    </>
  );
}
