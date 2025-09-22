import { asyncHandler } from "../utils/asynchandler.js";
import Review from "../models/review_model.js";
import Product from "../models/product_model.js";

// @desc    Get reviews for a product
// @route   GET /api/products/:productId/reviews
// @access  Public
export const getProductReviews = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const reviews = await Review.find({ product: productId })
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: reviews.length,
    reviews
  });
});

// @desc    Add a review for a product
// @route   POST /api/products/:productId/reviews
// @access  Public
export const addProductReview = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { name, email, rating, comment } = req.body;

  // Check if product exists
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  // Create review
  const review = await Review.create({
    product: productId,
    name,
    email,
    rating,
    comment
  });

  // Calculate average rating and update product fields to match model
  const reviews = await Review.find({ product: productId });
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  await Product.findByIdAndUpdate(productId, {
    ratingsAverage: Math.round(averageRating * 10) / 10,
    ratingsQuantity: reviews.length
  });

  res.status(201).json({
    success: true,
    review
  });
});

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Public
export const updateReview = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { rating, comment } = req.body;

  const review = await Review.findById(id);
  if (!review) {
    res.status(404);
    throw new Error("Review not found");
  }

  review.rating = rating || review.rating;
  review.comment = comment || review.comment;

  const updatedReview = await review.save();

  // Recalculate average rating for the product
  const reviews = await Review.find({ product: review.product });
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  await Product.findByIdAndUpdate(review.product, {
    ratingsAverage: Math.round(averageRating * 10) / 10,
    ratingsQuantity: reviews.length
  });

  res.json({
    success: true,
    review: updatedReview
  });
});

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Public
export const deleteReview = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const review = await Review.findById(id);
  if (!review) {
    res.status(404);
    throw new Error("Review not found");
  }

  await Review.findByIdAndDelete(id);

  // Recalculate average rating for the product
  const reviews = await Review.find({ product: review.product });
  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length 
    : 0;

  await Product.findByIdAndUpdate(review.product, {
    ratingsAverage: Math.round(averageRating * 10) / 10,
    ratingsQuantity: reviews.length
  });

  res.json({
    success: true,
    message: "Review deleted successfully"
  });
});
