import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Add product to cart (or update quantity if it exists)
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Handle both 'id' and 'userId' from JWT token
    const userId = req.user?.id || req.user?.userId;
    
    console.log('=== ADD TO CART DEBUG ===');
    console.log('Full req.user object:', JSON.stringify(req.user, null, 2));
    console.log('Extracted userId:', userId);
    console.log('ProductId:', productId, 'Quantity:', quantity);
    
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User not found" });
    }

    if (!productId || typeof quantity !== "number" || quantity < 1) {
      return res.status(400).json({ error: "Invalid productId or quantity" });
    }

    const cartItem = await prisma.cartItem.upsert({
      where: {
        userId_productId: {
          userId: userId,
          productId: productId,
        },
      },
      update: {
        quantity: {
          increment: quantity,
        },
      },
      create: {
        quantity: quantity,
        userId: userId,
        productId: productId,
      },
    });

    res.json({ message: "Product added to cart", cartItem });
  } catch (error) {
    console.error("Error in addToCart:", error);
    res.status(500).json({ error: "Failed to add to cart", details: error.message });
  }
};

// Get cart items for the logged-in user
export const getCartItems = async (req, res) => {
  try {
    // Handle both 'id' and 'userId' from JWT token
    const userId = req.user?.id || req.user?.userId;
    
    console.log('=== GET CART ITEMS DEBUG ===');
    console.log('Full req.user object:', JSON.stringify(req.user, null, 2));
    console.log('Extracted userId:', userId);
    
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User not found" });
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId: userId },
      include: { 
        product: { 
          include: { 
            category: true, 
            shop: true 
          } 
        } 
      },
    });
    
    console.log(`Found ${cartItems.length} cart items for user ${userId}`);
    console.log('Cart items details:', cartItems.map(item => ({ 
      id: item.id, 
      userId: item.userId, 
      productId: item.productId, 
      quantity: item.quantity 
    })));
    
    res.json(cartItems);
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ error: "Failed to fetch cart", details: error.message });
  }
};

// Remove a specific item from the user's cart
export const removeFromCart = async (req, res) => {
  try {
    const cartItemId = parseInt(req.params.id);
    // Handle both 'id' and 'userId' from JWT token
    const userId = req.user?.id || req.user?.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User not found" });
    }

    const cartItem = await prisma.cartItem.findFirst({
      where: {
        id: cartItemId,
        userId: userId,
      },
    });

    if (!cartItem) {
      return res.status(404).json({ error: "Cart item not found or you do not have permission to remove it." });
    }

    await prisma.cartItem.delete({
      where: { id: cartItemId },
    });

    console.log(`Removed cart item ${cartItemId} for user ${userId}`);
    res.json({ message: "Removed from cart" });
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ error: "Failed to remove item", details: error.message });
  }
};

// Checkout: Create an order from cart items
export const checkout = async (req, res) => {
  try {
    // Handle both 'id' and 'userId' from JWT token
    const userId = req.user?.id || req.user?.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User not found" });
    }
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: { include: { shop: true } } },
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    // A real app would group items by seller and create multiple orders.
    // For simplicity, we'll assume all items are from the same seller
    // and require a placeholder addressId from the request body.
    const firstItem = cartItems[0];
    const sellerId = firstItem.product.shop.ownerId;
    const { addressId } = req.body; // You need to send this from the frontend

    if (!addressId) {
      return res.status(400).json({ error: "addressId is required for checkout." });
    }

    const order = await prisma.order.create({
      data: {
        buyerId: userId,
        sellerId: sellerId,
        addressId: addressId,
        status: "PENDING",
        orderItems: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          })),
        },
      },
      include: { orderItems: true },
    });

    await prisma.cartItem.deleteMany({ where: { userId } });

    res.json({ message: "Order placed successfully", order });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ error: "Failed to checkout", details: error.message });
  }
};

// DEBUG: Show all cart items in database (temporary)
export const debugAllCartItems = async (req, res) => {
  try {
    const allCartItems = await prisma.cartItem.findMany({
      include: { 
        product: true,
        user: { select: { id: true, email: true, phone: true } }
      }
    });
    
    console.log('=== ALL CART ITEMS DEBUG ===');
    console.log('Total cart items in database:', allCartItems.length);
    allCartItems.forEach(item => {
      console.log(`CartItem ID: ${item.id}, UserID: ${item.userId}, ProductID: ${item.productId}, Qty: ${item.quantity}`);
    });
    
    res.json({ 
      total: allCartItems.length,
      items: allCartItems.map(item => ({
        cartItemId: item.id,
        userId: item.userId,
        userEmail: item.user.email,
        userPhone: item.user.phone,
        productId: item.productId,
        productName: item.product.name,
        quantity: item.quantity
      }))
    });
  } catch (error) {
    console.error("Error in debugAllCartItems:", error);
    res.status(500).json({ error: "Failed to fetch debug info", details: error.message });
  }
};
