

import express from "express";
import { Router } from "express";
import { createPaymentIntent } from "../controllers/payment_controller.js";

const p_router = Router();

p_router.post("/create-payment-intent", createPaymentIntent);
p_router.post("/checkout", (req, res) => {
  // Instead of real Stripe call
  return res.json({
    success: true,
    message: "Payment skipped (test mode).",
    sessionId: "fake_session_123",
  });
});


export default p_router;