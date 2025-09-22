import category_model from '../models/category_model.js';
import { asyncHandler } from '../utils/asynchandler.js';

export const createCategory = asyncHandler(async (req, res) => {
	const category = new category_model(req.body);
	await category.save();
	res.status(201).json(category);
});

export const getAllCategories = asyncHandler(async (req, res) => {
	const categories = await category_model.find();
	res.status(200).json(categories);
});

export const getCategoryById = asyncHandler(async (req, res) => {
	const category = await category_model.findById(req.params.id);
	if (!category) {
		return res.status(404).json({ message: 'Category not found' });
	}
	res.status(200).json(category);
});

export const updateCategory = asyncHandler(async (req, res) => {
	const category = await category_model.findByIdAndUpdate(req.params.id, req.body, { new: true });
	if (!category) {
		return res.status(404).json({ message: 'Category not found' });
	}
	res.status(200).json(category);
});

export const deleteCategory = asyncHandler(async (req, res) => {
	const category = await category_model.findByIdAndDelete(req.params.id);
	if (!category) {
		return res.status(404).json({ message: 'Category not found' });
	}
	res.status(200).json({ message: 'Category deleted' });
});
