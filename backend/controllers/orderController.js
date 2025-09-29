import prisma from '../prisma/client.js';

// To get all orders for the logged-in user
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await prisma.order.findMany({
      where: {
        buyerId: userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
      // <<<<<<<<<<<<<<<< AHI SUDHARO KARYO CHHE >>>>>>>>>>>>>>>>
      // Seller (User) ni sathe teni 'shop' ni details pan lavo
      include: {
        seller: {
          include: {
            shop: true, // Shop model ni badhi details aavshe
          }
        },
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    res.status(200).json(orders);
  } catch (error)
   {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ error: "Server error while fetching orders." });
  }
};

