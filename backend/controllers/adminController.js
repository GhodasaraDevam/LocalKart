// File: controllers/adminController.js
import prisma from '../prisma/client.js';

// Admin mate: Badha users nu list medavva mate
export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      // Password return na thay te mate select no upyog
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching all users:", error);
    res.status(500).json({ error: "Failed to fetch users." });
  }
};

export const getAllProductsForAdmin = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      // =======================================================
      // ================== AHIYA SUDHARO KAREL CHHE =============
      // Product mathi Shop, ane Shop mathi User (Seller) sudhi jao
      include: {
        shop: {
          include: {
            owner: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
      // =======================================================
    });
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching all products for admin:", error);
    res.status(500).json({ error: "Failed to fetch products." });
  }
};

export const getAllOrdersForAdmin = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      orderBy: {
        createdAt: 'desc', // Nava orders pehla batavva
      },
      include: {
        buyer: { // Order koni dwara karvama avyo
          select: {
            name: true,
            email: true,
          },
        },
        seller: { // Order kona mate hato
          select: {
            name: true,
            email: true,
          },
        },
        items: { // Order ni andar kai vastu hati
          include: {
            product: {
              select: {
                name: true,
                imageUrl: true,
              },
            },
          },
        },
      },
    });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching all orders for admin:", error);
    res.status(500).json({ error: "Failed to fetch orders." });
  }
};


export const deleteUser = async (req, res) => {
  // URL mathi user ni ID medavo (e.g., /admin/users/15)
  const userId = parseInt(req.params.id);

  try {
    // Check karo ke je user ne delete karva jai rahya છીએ, te પોતે ADMIN to nathi ne.
    const userToDelete = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (userToDelete && userToDelete.role === 'ADMIN') {
      return res.status(403).json({ error: "Cannot delete an admin user." });
    }

    await prisma.user.delete({
      where: {
        id: userId,
      },
    });
    res.status(200).json({ message: 'User deleted successfully.' });
  } catch (error) {
    console.error(`Error deleting user ${userId}:`, error);
    res.status(500).json({ error: "Failed to delete user." });
  }
};

export const deleteadminProduct = async (req, res) => {
  const productId = parseInt(req.params.id);

  try {
    await prisma.product.delete({
      where: {
        id: productId,
      },
    });
    res.status(200).json({ message: 'Product deleted successfully.' });
  } catch (error) {
    console.error(`Error deleting product ${productId}:`, error);
    res.status(500).json({ error: "Failed to delete product." });
  }
};

export const updateOrderStatusadmin= async (req, res) => {
  const orderId = parseInt(req.params.id);
  const { status } = req.body; // Navo status request body mathi leshu

  // Validate karo ke aavelo status sacho chhe
  const validStatuses = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'REJECTED'];
  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status provided.' });
  }

  try {
    const updatedOrder = await prisma.order.update({
      where: {
        id: orderId,
      },
      data: {
        status: status,
      },
    });
    res.status(200).json(updatedOrder);
  } catch (error) {
    console.error(`Error updating status for order ${orderId}:`, error);
    res.status(500).json({ error: "Failed to update order status." });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    // Badha counts ne ek sathe parallel ma fetch karishu
    const [userCount, productCount, orderCount, totalRevenue] = await Promise.all([
      prisma.user.count(),
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.aggregate({
        _sum: {
          totalAmount: true,
        },
      }),
    ]);

    res.status(200).json({
      totalUsers: userCount,
      totalProducts: productCount,
      totalOrders: orderCount,
      // Jo koi order na hoy to total 0 aavshe
      totalRevenue: totalRevenue._sum.totalAmount || 0,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    res.status(500).json({ error: "Failed to fetch dashboard stats." });
  }
};

export const getAllCategoriesadmin = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: 'asc',
      },
    });
    res.status(200).json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ error: "Failed to fetch categories." });
  }
};

