import { PrismaClient } from "@prisma/client";
import { sendAdminNotification, sendOrderConfirmation } from '../services/emailService.js';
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

// Update cart item quantity
export const updateCartItem = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { productId, quantity, cartItemId } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User not found" });
    }

    if (typeof quantity !== "number" || quantity < 1) {
      return res.status(400).json({ error: "Quantity must be a number greater than 0" });
    }

    let targetItem;

    if (cartItemId) {
      targetItem = await prisma.cartItem.findFirst({
        where: { id: parseInt(cartItemId, 10), userId },
      });
    } else if (productId) {
      targetItem = await prisma.cartItem.findFirst({
        where: { userId, productId: parseInt(productId, 10) },
      });
    } else {
      return res.status(400).json({ error: "cartItemId or productId is required" });
    }

    if (!targetItem) {
      return res.status(404).json({ error: "Cart item not found" });
    }

    const updatedItem = await prisma.cartItem.update({
      where: { id: targetItem.id },
      data: { quantity },
      include: {
        product: {
          include: { category: true, shop: true },
        },
      },
    });

    res.json({ message: "Cart updated", cartItem: updatedItem });
  } catch (error) {
    console.error("Error updating cart item:", error);
    res.status(500).json({ error: "Failed to update cart item", details: error.message });
  }
};

// Remove cart item by product id (API contract helper)
export const removeFromCartByProduct = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?.userId;
    const { productId } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User not found" });
    }

    if (!productId) {
      return res.status(400).json({ error: "productId is required" });
    }

    const existing = await prisma.cartItem.findFirst({
      where: { userId, productId: parseInt(productId, 10) },
    });

    if (!existing) {
      return res.status(404).json({ error: "Cart item not found" });
    }

    await prisma.cartItem.delete({ where: { id: existing.id } });
    res.json({ message: "Removed from cart" });
  } catch (error) {
    console.error("Error removing cart item by product:", error);
    res.status(500).json({ error: "Failed to remove item", details: error.message });
  }
};

// Checkout: Create an order from cart items
export const checkout = async (req, res) => {
  const userId = req.user.id;
  const { addressId } = req.body;

  if (!addressId) {
    return res.status(400).json({ error: 'Address is required for checkout.' });
  }

  try {
    // User na cart items lavo
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: userId },
      include: { 
        product: {
          include: {
            shop: true // Product ni sathe shop ni details pan lavo
          }
        } 
      },
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Your cart is empty.' });
    }

    // --- BHUL AHIYA HATI ---
    // STEP 1: Total amount calculate karo
    const totalAmount = cartItems.reduce((sum, item) => {
      return sum + item.quantity * item.product.price;
    }, 0);

    // فرض ke cart ma badha product ekaj seller na chhe (tamara current setup pramane)
    const sellerId = cartItems[0].product.shop.ownerId;

    // Prisma transaction thi order banavo
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          buyerId: userId,
          sellerId: sellerId,
          addressId: parseInt(addressId),
          totalAmount: totalAmount, // <-- STEP 2: Have totalAmount ahiya pass karo
          items: {
            create: cartItems.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            })),
          },
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
          buyer: true,
          seller: {
            include: {
              shop: true,
            },
          },
          address: true,
        },
      });

      // User nu cart khali karo
      await tx.cartItem.deleteMany({
        where: { userId: userId },
      });

      return newOrder;
    });

    try {
      if (order?.buyer?.email) {
        await sendOrderConfirmation(order.buyer.email, {
          orderId: order.id,
          status: order.status,
          totalAmount: order.totalAmount,
          items: (order.items || []).map((item) => ({
            name: item.product?.name,
            quantity: item.quantity,
            price: item.price,
          })),
        });
      }
    } catch (emailError) {
      console.error(`Order confirmation email failed for order #${order.id}:`, emailError.message);
    }

    try {
      await sendAdminNotification(
        `New Order Received (#${order.id})`,
        `A new order has been placed.\nOrder ID: ${order.id}\nBuyer ID: ${order.buyerId}\nSeller ID: ${order.sellerId}\nTotal: ₹${Number(order.totalAmount).toFixed(2)}\nStatus: ${order.status}`
      );
    } catch (adminEmailError) {
      console.error(`Admin notification email failed for order #${order.id}:`, adminEmailError.message);
    }

    res.status(201).json({ message: 'Order placed successfully!', order });

  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'Something went wrong during checkout.' });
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
