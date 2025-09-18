import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Get orders for a seller's products
export const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.user.id;

    // Find products from this seller
    const orders = await prisma.orderItem.findMany({
      where: {
        product: {
          shop: {
            ownerId: sellerId
          }
        }
      },
      include: {
        product: true,
        order: {
          include: { user: true }
        }
      }
    });

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch seller orders" });
  }
};

// Update order item status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const orderItemId = parseInt(req.params.orderItemId);

    const updatedOrderItem = await prisma.orderItem.update({
      where: { id: orderItemId },
      data: { status }
    });

    res.json({ message: "Status updated", updatedOrderItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update status" });
  }
};
