import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Home from './components/Home';
import Signup from './components/signup';
import { AuthProvider } from './context/authContext';
import Profile from "./components/profile";
import SellerDashboard from "./components/SellerDashboard";
import Categories from "./components/Categories";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";

import SellerOrders from "./components/SellerOrders";
import Cart from "./components/cart";
import Contact from "./components/Contact";

import Checkout from './components/Checkout'; 
import MyOrders from './components/Myorder.jsx';

import ForgotPassword from './components/ForgotPassword.jsx';
import ResetPassword from './components/ResetPassword.jsx';

import OrderHistory from './components/OrderHistory.jsx';
import SellerOrderHistory from './components/SellerOrderHistory.jsx';


import AdminDashboard from './components/AdminDashboard';

import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";
axios.defaults.withCredentials = true;
// Main App component
export default function App() {
  
  return (
    <>
      <Router>
         <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/profile" element={<Profile />} />
          <Route path="/SellerDashboard" element={<SellerDashboard />} />
          <Route path="/categories" element={<Categories />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/category/:categoryId" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/seller/orders" element={<SellerOrders />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-history" element={<OrderHistory />} />
<Route path="/seller/order-history" element={<SellerOrderHistory />} />
 <Route path="/admin/dashboard" element={<AdminDashboard />} />

 <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        </Routes>
        </AuthProvider>
      </Router>
    </>
  );
}
