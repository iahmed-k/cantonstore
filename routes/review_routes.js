import express from "express";
import {
  getProductReviews,
  addProductReview,
  updateReview,
  deleteReview
} from "../controllers/review_controller.js";

const router = express.Router();

// Product-specific review routes
router.route("/products/:productId/reviews")
  .get(getProductReviews)
  .post(addProductReview);

// General review routes
router.route("/reviews/:id")
  .put(updateReview)
  .delete(deleteReview);

export default router;
