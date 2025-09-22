import mongoose from 'mongoose';


const cartschema = new mongoose.Schema({


    user:{

        type: mongoose.Schema.Types.ObjectId,
        ref: 'user_model',
        required: true
    },

    items:[
{
        product:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product_model',
            required: true
        },
        quantity:{
            type: Number,
            required: true,
            default: 1,
            min: 1
        }
    }
    ]
})