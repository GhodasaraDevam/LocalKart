import prisma from '../prisma/client.js';
import PDFDocument from 'pdfkit';

/**
 * Function to generate and download an invoice for a specific order.
 * Validates user ownership AND order status before generating the PDF.
 */
export const downloadInvoice = async (req, res) => {
    try {
        const orderId = req.params.orderId;
        const userId = req.user.id; // 'verifyToken' middleware mathi

        const numericOrderId = parseInt(orderId, 10);
        
        // 1. Database mathi order details fetch karo
        const order = await prisma.order.findUnique({
            where: { id: numericOrderId },
            include: {
                items: {
                    include: {
                        product: true 
                    }
                },
                buyer: true 
            }
        });

        // 2. Check karo ke order chhe
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // 3. Check karo ke aa order aa user no j chhe
        if (order.buyerId !== userId) {
            return res.status(403).json({ message: "Not authorized to view this invoice" });
        }

        // 4. --- NAVO CHECK (Tamari Requirement Mujab) ---
        // Check karo ke order status barobar chhe
        // NOTE: Jo tamara status na naam alag hoy (e.g., 'confirmed' lowercase), to change karjo.
        if (order.status !== 'CONFIRMED' && order.status !== 'DELIVERED' && order.status !== 'SHIPPED') {
            return res.status(403).json({ 
                message: "Invoice can only be downloaded for CONFIRMED or SHIPPED orders." 
            });
        }
        // --- CHECK PATO ---

        // 5. PDF banavવાનું sharu karo
        const doc = new PDFDocument({ size: 'A4', margin: 50 });

        // HTTP headers set karo
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=invoice-${order.id}.pdf`);
        
        doc.pipe(res);

        // --- PDF Content ---
        doc.fillColor('#333333').fontSize(20).text('LocalKart Invoice', { align: 'center' });
        doc.moveDown(2);
        doc.fontSize(12).text(`Order ID: ${order.id}`, { continued: true });
        doc.text(`Order Date: ${order.createdAt.toLocaleDateString()}`, { align: 'right' });
        doc.moveDown();
        
        doc.text(`Buyer: ${order.buyer.name} (${order.buyer.email})`);
        doc.moveDown(2);

        doc.fontSize(14).text('Order Summary', { underline: true });
        doc.moveDown();
        
        const tableTop = doc.y;
        doc.fontSize(12).text('Product', 50, tableTop);
        doc.text('Qty', 300, tableTop);
        doc.text('Price', 370, tableTop);
        doc.text('Total', 450, tableTop, { align: 'right' });
        doc.moveTo(50, doc.y + 10).lineTo(550, doc.y + 10).stroke('#aaaaaa');
        doc.moveDown(2);

        let y = doc.y;
        let totalAmount = 0;

        order.items.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalAmount += itemTotal;
            
            doc.text(item.product.name, 50, y);
            doc.text(item.quantity, 300, y);
            doc.text(`Rs. ${item.price.toFixed(2)}`, 370, y);
            doc.text(`Rs. ${itemTotal.toFixed(2)}`, 450, y, { align: 'right' });
            y += 25;
        });

        doc.moveTo(50, y).lineTo(550, y).stroke('#aaaaaa');
        doc.moveDown(2);
        
        doc.fontSize(16).text(`Grand Total: Rs. ${totalAmount.toFixed(2)}`, { align: 'right' });

        doc.moveDown(5);
        doc.fontSize(10).text('Thank you for shopping with LocalKart!', { align: 'center' });
        // --- PDF End ---
        doc.end();

    } catch (error) {
        console.error("Error generating invoice:", error);
        res.status(500).json({ message: "Error generating invoice" });
    }
};