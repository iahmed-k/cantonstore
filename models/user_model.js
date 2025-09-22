import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userschema = new mongoose.Schema({


    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'

    },
    password: {
        type: String,
        required: true,
        trim:true,
        minlength: 4
    }
},
{
    timestamps: true
})




userschema.pre('save', async function (next) {

    if(!this.isModified('password')){
    return next();
    }

    this.password = await bcrypt.hash(this.password, 10);
    next();
    
})






userschema.methods.matchpassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}




const User_Model = mongoose.model('Ecom_User', userschema);
export default User_Model;