import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './navbar';
import OrderCard from './myOrders/OrderCard';
import OrderHistoryList from './myOrders/OrderHistoryList';
import Footer from './myOrders/Footer';
import { orderService } from '../services/orderService';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'framer-motion';
import FloatingQuickActions from './ui/FloatingQuickActions';
import DemoModeBanner from './ui/DemoModeBanner';

const MyOrders = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { addItem } = useCart();
  const [activeOrders, setActiveOrders] = React.useState([]);
  const [historyOrders, setHistoryOrders] = React.useState([]);
  const [loadingOrders, setLoadingOrders] = React.useState(true);

  React.useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoadingOrders(true);
        const [active, history] = await Promise.all([
          orderService.getUserOrders(),
          orderService.getOrderHistory(),
        ]);
        setActiveOrders(Array.isArray(active) ? active : []);
        setHistoryOrders(Array.isArray(history) ? history : []);
      } catch {
        setActiveOrders([]);
        setHistoryOrders([]);
      } finally {
        setLoadingOrders(false);
      }
    };

    loadOrders();
  }, []);

  const handleOrderAgain = async (order) => {
    const items = order?.items || [];
    try {
      for (const item of items) {
        if (item.productId) {
          // eslint-disable-next-line no-await-in-loop
          await addItem(item.productId, item.quantity || 1);
        }
      }
      toast.success('Items added to cart');
    } catch {
      toast.error('Unable to reorder right now');
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8] text-slate-900">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <DemoModeBanner />
        <h1 className="text-5xl font-bold text-slate-900">My Orders</h1>
        <p className="mt-1 text-slate-500">Manage your active deliveries and past shopping history.</p>

        <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#6b4cf6]">deployed_code</span>
            Active Orders
          </h2>
          {loadingOrders ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="h-6 w-48 rounded bg-slate-200 animate-pulse" />
              <div className="mt-4 h-20 rounded-xl bg-slate-100 animate-pulse" />
              <div className="mt-3 h-20 rounded-xl bg-slate-100 animate-pulse" />
            </div>
          ) : activeOrders.length > 0 ? (
            <div className="space-y-4">
              {activeOrders.map((order) => (
                <OrderCard key={order.id} order={order} onTrack={(trackedOrder) => navigate(`/track-order/${trackedOrder.id}`)} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-slate-500 card-shimmer">
              <p className="font-semibold text-slate-700">No active orders found.</p>
              <p className="mt-1 text-sm">Start shopping to see live tracking here.</p>
            </div>
          )}
        </motion.section>

        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <OrderHistoryList orders={historyOrders} onOrderAgain={handleOrderAgain} loading={loadingOrders} />
        </motion.div>
      </main>

      <FloatingQuickActions />
      <Footer />
    </div>
  );
};

export default MyOrders;
