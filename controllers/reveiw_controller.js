import rating_model from '../models/rating_model.js';
import { asyncHandler } from '../utils/asynchandler.js';

// Create a new review
export const createReview = asyncHandler(async (req, res) => {
	const review = new rating_model(req.body);
	await review.save();
	res.status(201).json(review);
});

// Get all reviews
export const getAllReviews = asyncHandler(async (req, res) => {
	const reviews = await rating_model.find();
	res.status(200).json(reviews);
});

// Get a single review by ID
export const getReviewById = asyncHandler(async (req, res) => {
	const review = await rating_model.findById(req.params.id);
	if (!review) {
		return res.status(404).json({ message: 'Review not found' });
	}
	res.status(200).json(review);
});

// Update a review by ID
export const updateReview = asyncHandler(async (req, res) => {
	const review = await rating_model.findByIdAndUpdate(req.params.id, req.body, { new: true });
	if (!review) {
		return res.status(404).json({ message: 'Review not found' });
	}
	res.status(200).json(review);
});

// Delete a review by ID
export const deleteReview = asyncHandler(async (req, res) => {
	const review = await rating_model.findByIdAndDelete(req.params.id);
	if (!review) {
		return res.status(404).json({ message: 'Review not found' });
	}
	res.status(200).json({ message: 'Review deleted' });
});
