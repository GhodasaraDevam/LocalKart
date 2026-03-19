// File: controllers/checkoutController.js
import prisma from '../prisma/client.js';

export const processCheckout = async (req, res) => {
  const userId = req.user.id;
  const { addressId } = req.body;

  if (!addressId) {
    return res.status(400).json({ error: 'Address is required for checkout.' });
  }

  // User na cart items lavo
  const cartItems = await prisma.cartItem.findMany({
    where: { userId: userId },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    return res.status(400).json({ error: 'Your cart is empty.' });
  }

  try {
    // Total amount calculate karo
    const totalAmount = cartItems.reduce((sum, item) => sum + item.quantity * item.product.price, 0);

    // Prisma Transaction use karo jethi badha steps ek sathe thay
    const order = await prisma.$transaction(async (tx) => {
      // 1. Order banavo
      const newOrder = await tx.order.create({
        data: {
          userId: userId,
          addressId: parseInt(addressId),
          totalAmount: totalAmount,
        },
      });

      // 2. OrderItems banavo
      await tx.orderItem.createMany({
        data: cartItems.map((item) => ({
          orderId: newOrder.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
        })),
      });

      // 3. User nu cart khali karo
      await tx.cartItem.deleteMany({
        where: { userId: userId },
      });

      return newOrder;
    });

    res.status(201).json({ message: 'Order placed successfully!', order });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'Something went wrong during checkout.' });
  }
};