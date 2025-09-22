import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
		unique: true
	},
	description: {
		type: String,
		required: false
	},

    stock: {
        type: Number,
        required: true,
        default: 0
      },
    
	createdAt: {
		type: Date,
		default: Date.now
	}
});

const category_model = mongoose.model('Category', categorySchema);

export default category_model;
