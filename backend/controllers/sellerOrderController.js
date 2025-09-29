// File: controllers/sellerOrderController.js
import prisma from '../prisma/client.js';

// Logged-in seller na badha orders lavva mate
export const getSellerOrders = async (req, res) => {
  try {
    // Middleware 'verifyToken' mathi seller ni ID levama aave chhe
    const sellerId = req.user.id;

    const orders = await prisma.order.findMany({
      where: {
        sellerId: sellerId,
      },
      orderBy: {
        createdAt: 'desc', // Nava orders pehla dekhai
      },
      include: {
        // Order ni sathe aa details pan moklo
        address: true, // Shipping address
        buyer: {
          select: { // Buyer no password na jay etle khali naam j select karo
            name: true,
            email: true,
          },
        },
        items: {
          include: {
            product: true, // Order ma kai-kai products chhe e
          },
        },
      },
    });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching seller orders:", error);
    res.status(500).json({ error: "Failed to fetch orders." });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params; // URL mathi orderId medvo
    const { status } = req.body; // Frontend mathi aavelu novu status

    // Check karo ke status value valid chhe ke nai
    if (!['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }

    const updatedOrder = await prisma.order.update({
      where: {
        id: parseInt(orderId),
      },
      data: {
        status: status,
      },
    });

    res.status(200).json({ message: "Order status updated successfully!", order: updatedOrder });

  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ error: "Failed to update order status." });
  }
};