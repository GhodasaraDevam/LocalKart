// File: controllers/sellerOrderController.js
import prisma from '../prisma/client.js';

// Logged-in seller na badha orders lavva mate
export const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const orders = await prisma.order.findMany({
      where: {
        sellerId: sellerId,
        // Active orders: Je Delivered, Cancelled, ke Rejected NATHI
        NOT: {
          status: { in: ['DELIVERED', 'CANCELLED', 'REJECTED'] }
        }
      },
      orderBy: { createdAt: 'desc' },
      include: {
        address: true,
        buyer: { select: { name: true, email: true } },
        items: { include: { product: true } },
      },
    });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching seller orders:", error);
    res.status(500).json({ error: "Failed to fetch active orders." });
  }
};

// 4. GET INACTIVE orders (History) for SELLER
export const getSellerOrderHistory = async (req, res) => {
  try {
    const sellerId = req.user.id; // Middleware mathi seller ni ID

    const orders = await prisma.order.findMany({
      where: {
        sellerId: sellerId,
        // Aa main logic chhe: Fakt DELIVERED, REJECTED, ane CANCELLED status vala j orders lavo
        status: {
          in: ['DELIVERED', 'REJECTED', 'CANCELLED']
        }
      },
      orderBy: {
        createdAt: 'desc', // Nava history orders pehla
      },
      // Baki details to My Orders jevi j
      include: {
        address: true,
        buyer: {
          select: {
            name: true,
            email: true,
          },
        },
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching seller order history:", error);
    res.status(500).json({ error: "Failed to fetch order history." });
  }
};

// Juno 'updateOrderStatus' function kadhi ne aa navo function paste karo
export const updateOrderStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status: newStatus } = req.body;

  // Check karo ke status value valid chhe ke nai
  if (!['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REJECTED'].includes(newStatus)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }

  try {
    // ## Main Logic: Jo status 'CONFIRMED' karvano hoy to... ##
    if (newStatus === 'CONFIRMED') {

      const updatedOrder = await prisma.$transaction(async (tx) => {
        // Step 1: Order ane teni badhi items product details sathe medvo
        const order = await tx.order.findUnique({
          where: { id: parseInt(orderId) },
          include: {
            items: {
              include: { product: true } // Aapde product no current stock joiye chhe
            }
          }
        });

        if (!order) {
          throw new Error("Order not found.");
        }

        // Step 2: Check karo ke order 'PENDING' state ma j chhe.
        // Aana thi double stock deduction nahi thay.
        if (order.status !== 'PENDING') {
          throw new Error(`Order can only be confirmed if it's in PENDING state. Current state: ${order.status}`);
        }

        // Step 3: Check karo ke badhi items no stock available chhe ke nai
        for (const item of order.items) {
          if (item.product.stock < item.quantity) {
            throw new Error(`Not enough stock for product: "${item.product.name}". Required: ${item.quantity}, Available: ${item.product.stock}`);
          }
        }

        // Step 4: Stock available hoy to, darek product no stock ochho karo
        const stockUpdatePromises = order.items.map(item =>
          tx.product.update({
            where: { id: item.productId },
            data: {
              stock: {
                decrement: item.quantity // Stock 'quantity' jetlo ochho karo
              }
            }
          })
        );

        // Badha stock updates ne ek sathe execute karo
        await Promise.all(stockUpdatePromises);

        // Step 5: Finally, order no status 'CONFIRMED' karo
        const confirmedOrder = await tx.order.update({
          where: { id: parseInt(orderId) },
          data: { status: 'CONFIRMED' }
        });

        return confirmedOrder;
      });

      return res.status(200).json({ message: "Order confirmed and stock updated!", order: updatedOrder });
    }
    
    // ## Jo bija koi status update karvana hoy to (CONFIRMED sivay) ##
    else {
      const updatedOrder = await prisma.order.update({
        where: { id: parseInt(orderId) },
        data: { status: newStatus },
      });
      return res.status(200).json({ message: "Order status updated successfully!", order: updatedOrder });
    }

  } catch (error) {
    // Transaction mathi aavela specific error ne handle karo
    if (error.message.includes("Not enough stock") || error.message.includes("Order can only be confirmed")) {
        return res.status(400).json({ error: error.message });
    }
    
    console.error("Error updating order status:", error);
    return res.status(500).json({ error: "Failed to update order status." });
  }
};


