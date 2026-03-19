import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const requiredEnv = ['EMAIL_USER', 'EMAIL_PASS'];

const ensureEnv = () => {
  const missing = requiredEnv.filter((key) => !process.env[key]);
  if (missing.length) {
    console.error(`[EmailService] Missing required env vars: ${missing.join(', ')}`);
    return false;
  }
  return true;
};

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const brandHeader = `
  <div style="padding:16px 24px;background:linear-gradient(135deg,#6C4DF6,#FF7A18);color:#fff;font-family:Arial,sans-serif;">
    <h1 style="margin:0;font-size:20px;">LocalKart</h1>
  </div>
`;

const wrapTemplate = (title, bodyHtml) => `
  <div style="max-width:620px;margin:20px auto;border:1px solid #eee;border-radius:12px;overflow:hidden;background:#fff;">
    ${brandHeader}
    <div style="padding:24px;font-family:Arial,sans-serif;color:#1f2937;line-height:1.6;">
      <h2 style="margin-top:0;font-size:22px;color:#111827;">${title}</h2>
      ${bodyHtml}
      <p style="margin-top:24px;color:#6b7280;font-size:12px;">This is an automated email from LocalKart.</p>
    </div>
  </div>
`;

const sendMail = async ({ to, subject, html }) => {
  if (!ensureEnv()) {
    throw new Error('Email service is not configured.');
  }

  try {
    const info = await transporter.sendMail({
      from: `LocalKart <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`[EmailService] Email sent to ${to}. MessageId: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error(`[EmailService] Failed to send email to ${to}:`, error.message);
    throw error;
  }
};

export const sendOtpEmail = async (email, otp) => {
  const html = wrapTemplate(
    'Verify Your Account',
    `
      <p>Use the OTP below to complete your LocalKart verification:</p>
      <div style="margin:16px 0;padding:14px 18px;border:1px dashed #6C4DF6;border-radius:10px;display:inline-block;font-size:30px;font-weight:700;letter-spacing:6px;color:#6C4DF6;">
        ${otp}
      </div>
      <p>This OTP is valid for <strong>10 minutes</strong>.</p>
    `
  );

  return sendMail({
    to: email,
    subject: 'LocalKart OTP Verification',
    html,
  });
};

export const sendOrderConfirmation = async (email, orderDetails = {}) => {
  const itemsHtml = (orderDetails.items || [])
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 0;">${item.name || 'Product'}</td>
        <td style="padding:8px 0;text-align:center;">${item.quantity || 1}</td>
        <td style="padding:8px 0;text-align:right;">₹${Number(item.price || 0).toFixed(2)}</td>
      </tr>
    `
    )
    .join('');

  const html = wrapTemplate(
    'Order Confirmation',
    `
      <p>Thanks for shopping with LocalKart. Your order has been placed successfully.</p>
      <p><strong>Order ID:</strong> #${orderDetails.orderId || 'N/A'}</p>
      <p><strong>Status:</strong> ${orderDetails.status || 'PENDING'}</p>
      <table style="width:100%;border-collapse:collapse;margin:14px 0;">
        <thead>
          <tr style="border-bottom:1px solid #e5e7eb;">
            <th style="text-align:left;padding:6px 0;">Item</th>
            <th style="text-align:center;padding:6px 0;">Qty</th>
            <th style="text-align:right;padding:6px 0;">Price</th>
          </tr>
        </thead>
        <tbody>${itemsHtml || '<tr><td colspan="3" style="padding:8px 0;color:#6b7280;">No items found</td></tr>'}</tbody>
      </table>
      <p><strong>Total:</strong> ₹${Number(orderDetails.totalAmount || 0).toFixed(2)}</p>
    `
  );

  return sendMail({
    to: email,
    subject: `LocalKart Order #${orderDetails.orderId || ''} Confirmed`,
    html,
  });
};

export const sendPasswordReset = async (email, resetToken) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
  const html = wrapTemplate(
    'Password Reset Request',
    `
      <p>We received a request to reset your LocalKart account password.</p>
      <p>Your reset code is:</p>
      <div style="margin:16px 0;padding:12px 16px;border:1px solid #d1d5db;border-radius:10px;display:inline-block;font-size:20px;font-weight:700;letter-spacing:2px;">
        ${resetToken}
      </div>
      <p>Or click the button below:</p>
      <p>
        <a href="${resetUrl}" style="display:inline-block;padding:10px 16px;background:#6C4DF6;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;">Reset Password</a>
      </p>
      <p>This link/code is valid for <strong>10 minutes</strong>.</p>
    `
  );

  return sendMail({
    to: email,
    subject: 'LocalKart Password Reset',
    html,
  });
};

export const sendAdminNotification = async (subject, message) => {
  const adminRecipient = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
  const html = wrapTemplate(
    subject || 'LocalKart Admin Notification',
    `<p>${String(message || '').replace(/\n/g, '<br/>')}</p>`
  );

  return sendMail({
    to: adminRecipient,
    subject: subject || 'LocalKart Admin Notification',
    html,
  });
};
