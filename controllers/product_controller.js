import product_model from '../models/product_model.js';
import cloudinary from '../config/cloudinary.js';
import { asyncHandler } from '../utils/asynchandler.js';

export const createProduct = asyncHandler(async (req, res, next) => {
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const url = await new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            { resource_type: 'image' },
            (error, result) => {
              if (error) reject(error);
              else resolve(result.secure_url);
            }
          ).end(file.buffer);
        });
        imageUrls.push(url);
      }
    }
    req.body.imageUrl = imageUrls.length === 1 ? imageUrls[0] : imageUrls;
    const product = new product_model(req.body);
    await product.save();
    res.status(201).json(product);
});


export const getAllProducts = asyncHandler(async (req, res, next) => {
	
const pagesize = Number(req.query.pagesize) || 10;
const page = Number(req.query.page) || 1;



    //search

    let keyword = {};
    if(req.query.keyword){

   keyword = {
    name: { $regex: req.query.keyword, $options: 'i' }
   }

}


// filtering logic

let filters = {}
if(req.query.category){
    filters.category = req.query.category
}

if(req.query.MinPrice ){

    filters.price = { $gte: req.query.MinPrice  }
}
if(req.query.MaxPrice ){
  filters.price = { $lte: req.query.MaxPrice  }
}




//sorting
  let sort = { createdAt: -1 }; // -1 = descending, 1 = ascending

  if (req.query.sort) {
    switch (req.query.sort) {
      case "price_asc":
        sort = { price: 1 }; // lowest price first
        break;
      case "price_desc":
        sort = { price: -1 }; // highest price first
        break;
      case "newest":
        sort = { createdAt: -1 };
        break;
      case "oldest":
        sort = { createdAt: 1 };
        break;
      default:
        sort = { createdAt: -1 };
    }
  }
const count = await product_model.countDocuments({...keyword, ...filters});
const products = await product_model.find({...keyword, ...filters}).sort(sort).limit(pagesize).skip(pagesize * (page - 1) );


return res.status(200).json({

    products,
    page,
    pagesize,
    totalProducts: count,
    totalPages: Math.ceil(count / pagesize)

}
)

}
);


export const getProductById = asyncHandler(async (req, res, next) => {
	const product = await product_model.findById(req.params.id);
	if (!product) {
		return res.status(404).json({ message: 'Product not found' });
	}
	res.status(200).json(product);
});


export const updateProduct = asyncHandler(async (req, res, next) => {
	const product = await product_model.findByIdAndUpdate(req.params.id, req.body, { new: true });
	if (!product) {
		return res.status(404).json({ message: 'Product not found' });
	}
	res.status(200).json(product);
});

export const deleteProduct = asyncHandler(async (req, res, next) => {
	const product = await product_model.findByIdAndDelete(req.params.id);
	if (!product) {
		return res.status(404).json({ message: 'Product not found' });
	}
	res.status(200).json({ message: 'Product deleted' });
});
