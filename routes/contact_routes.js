import express from 'express';
import { sendMail } from '../utils/mailer.js';

const router = express.Router();

router.post('/send', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    const to = process.env.CONTACT_RECEIVER_EMAIL || process.env.EMAIL_USER;
    if (!to) {
      console.error('CONTACT_RECEIVER_EMAIL or EMAIL_USER is not configured');
      return res.status(500).json({ success: false, message: 'Email is not configured on the server.' });
    }

    await sendMail(
      to,
      `Contact Form: ${subject}`,
      `<h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br>${message}</p>`
    );
    res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Contact email failed:', err?.response || err?.message || err);
    res.status(500).json({ success: false, message: 'Failed to send message.' });
  }
});

export default router;
