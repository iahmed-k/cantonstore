import dotenv from "dotenv";
dotenv.config();// mailer.js
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your Gmail
    pass: process.env.EMAIL_PASS, // your Gmail App Password
  },
});

export const sendMail = async (to, subject, html) => {
  const info = await transporter.sendMail({
    from: `"Canton Store" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    replyTo: process.env.REPLY_TO_EMAIL || process.env.EMAIL_USER
  });
  console.log("✅ Email sent:", info.messageId);
  return info;
};

export const verifyMailer = async () => {
  try {
    await transporter.verify();
    console.log("📧 Mailer ready: SMTP connection verified");
  } catch (err) {
    console.error("❌ Mailer verification failed:", err?.message || err);
  }
};
