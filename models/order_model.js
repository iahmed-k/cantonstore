import mongoose from 'mongoose';


const orderSchema = new mongoose.Schema({


    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user_model',
        required: true
    },
    orderItems: [
        {
            name: {type: String, required: true},
            qty: {type: Number, required: true},
            image: {type: String, required: true},
            price: {type: Number, required: true},
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'product_model',
                required: true
            }
        }
    ]

    , 
    status: {
        type: String,
        enum: ['pending', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    },
    totalprice: {
        type: Number,
        required: true,
        default: 0.0    
    },
    shippingAddress:{
        address: {type: String, required: true},
        city: {type: String, required: true},
        postalCode: {type: String, required: true},
        country: {type: String, required: true}
    },
    paymentMethod:{
        type: String,
        enum: ['COD', 'CARD' ]
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
}
)


const order_model = mongoose.model('Order', orderSchema);
export default order_model;