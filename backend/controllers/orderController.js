import prisma from '../prisma/client.js';

// To get all orders for the logged-in user
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await prisma.order.findMany({
      where: {
        buyerId: userId,
        // Active orders: Je Delivered, Cancelled, ke Rejected NATHI
        NOT: {
          status: { in: ['DELIVERED', 'CANCELLED', 'REJECTED'] }
        }
      },
      orderBy: { createdAt: 'desc' },
      include: {
        seller: { include: { shop: true } },
        items: { include: { product: true } },
      },
    });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ error: "Server error while fetching active orders." });
  }
};

// 2. GET INACTIVE orders (History) for BUYER
export const getUserOrderHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await prisma.order.findMany({
      where: {
        buyerId: userId,
        // History: Fakt Delivered, Cancelled, ke Rejected j batavo
        status: { in: ['DELIVERED', 'CANCELLED', 'REJECTED'] }
      },
      orderBy: { createdAt: 'desc' },
      include: {
        seller: { include: { shop: true } },
        items: { include: { product: true } },
      },
    });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching user order history:", error);
    res.status(500).json({ error: "Server error while fetching order history." });
  }
};


export const cancelUserOrder = async (req, res) => {
  const { orderId } = req.params;
  const userId = req.user.id;

  try {
    const result = await prisma.$transaction(async (tx) => {
      // Step 1: Order shodho ane lock karo jethi bija process eno use na kare
      // Ane check karo ke e a j user no chhe
      const orderToCancel = await tx.order.findFirst({
        where: {
          id: parseInt(orderId),
          buyerId: userId,
        },
        include: {
          items: true, // Order ni sathe items pan joiye chhe
        },
      });

      // Step 2: Jo order na male (ke bija koi user no hoy to)
      if (!orderToCancel) {
        throw new Error('Order not found or you do not have permission to cancel it.');
      }

      // Step 3: Check karo ke order cancel kari shakay em chhe ke nai
      if (!['PENDING', 'CONFIRMED'].includes(orderToCancel.status)) {
        throw new Error(`Order cannot be cancelled as its status is '${orderToCancel.status}'.`);
      }

      // Step 4: Product no stock pacho vadhari do (Restock)
      const productStockUpdates = orderToCancel.items.map(item =>
        tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        })
      );

      // Badha stock update promises ne execute karo
      await Promise.all(productStockUpdates);

      // Step 5: Order no status 'CANCELLED' karo
      const updatedOrder = await tx.order.update({
        where: {
          id: parseInt(orderId),
        },
        data: {
          status: 'CANCELLED',
        },
      });

      return updatedOrder;
    });

    res.status(200).json({ message: 'Order has been successfully cancelled.', order: result });

  } catch (error) {
    // Custom errors ne handle karishu
    if (error.message.includes('Order not found')) {
      return res.status(404).json({ error: error.message });
    }
    if (error.message.includes('Order cannot be cancelled')) {
      return res.status(400).json({ error: error.message });
    }
    
    // Bija badha errors mate
    console.error("Error cancelling order:", error);
    res.status(500).json({ error: 'Failed to cancel the order.' });
  }
};

// GET tracking details for one order (buyer only)
export const getUserOrderTracking = async (req, res) => {
  const userId = req.user.id;
  const orderId = Number(req.params.orderId);

  if (!orderId || Number.isNaN(orderId)) {
    return res.status(400).json({ error: 'Invalid order id.' });
  }

  try {
    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        buyerId: userId,
      },
      include: {
        seller: {
          include: {
            shop: true,
          },
        },
        items: {
          include: {
            product: true,
          },
        },
        address: true,
      },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    return res.status(200).json(order);
  } catch (error) {
    console.error('Error fetching order tracking details:', error);
    return res.status(500).json({ error: 'Server error while fetching order tracking details.' });
  }
};
