import User_Model from '../models/user_model.js';
import product_model from '../models/product_model.js';
import category_model from '../models/category_model.js';
import { asyncHandler } from '../utils/asynchandler.js';

// Dashboard summary: counts and basic stats
export const getDashboardStats = asyncHandler(async (req, res) => {
	const userCount = await User_Model.countDocuments();
	const productCount = await product_model.countDocuments();
	const categoryCount = await category_model.countDocuments();

	// Example: total stock for products and categories
	const totalProductStock = await product_model.aggregate([
		{ $group: { _id: null, total: { $sum: "$stock" } } }
	]);
	const totalCategoryStock = await category_model.aggregate([
		{ $group: { _id: null, total: { $sum: "$stock" } } }
	]);

	res.status(200).json({
		users: userCount,
		products: productCount,
		categories: categoryCount,
		totalProductStock: totalProductStock[0]?.total || 0,
		totalCategoryStock: totalCategoryStock[0]?.total || 0
	});
});
