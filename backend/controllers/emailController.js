import { sendAdminNotification } from '../services/emailService.js';

export const notifyAdmin = async (req, res) => {
  const { subject, message } = req.body;

  if (!subject || !message) {
    return res.status(400).json({ error: 'subject and message are required' });
  }

  try {
    await sendAdminNotification(subject, message);
    return res.status(200).json({ message: 'Admin notification email sent' });
  } catch (error) {
    console.error('Error sending admin notification:', error.message);
    return res.status(500).json({ error: 'Failed to send admin notification email' });
  }
};
