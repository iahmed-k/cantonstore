import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
	product: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'Product',
		required: true
	},
	user: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'User',
		required: true
	},
	rating: {
		type: Number,
		required: true,
		min: 1,
		max: 5
	},
	review: {
		type: String,
		required: false
	},
	createdAt: {
		type: Date,
		default: Date.now
	}
});

const rating_model = mongoose.model('Rating', ratingSchema);

export default rating_model;
