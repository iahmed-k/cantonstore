import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true
	},
  category: {
    type: String,
    required: true
  },
	description: {
		type: String,
		required: false
	},
	price: {
		type: Number,
		required: true

	},
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  ratingsAverage: {
    type: Number,
    default: 0
  },
  ratingsQuantity: {
    type: Number,
    default: 0
  },
	imageUrl: {
		type: String,
	
	},
	createdAt: {
		type: Date,
		default: Date.now
	}
});

productSchema.index({ price: 1 }); // sort/filter by price
productSchema.index({ category: 1, price: -1 }); // filter by category + sort by price
productSchema.index({ name: "text", description: "text" }); // search products
productSchema.index({ slug: 1 }, { unique: true }); // unique product slugs


const product_model = mongoose.model('Product', productSchema);

export default product_model;
