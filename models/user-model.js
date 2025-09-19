const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name : {
        type : String,
        minLength : 3,
        maxLength : 10,
        trim : true,

    }, 
    email : String,
    password : String,
    cart: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "products", 
            },
            quantity: {
                type: Number,
                default: 1,
            }
        }
    ],
    orders : {
        type : Array,
        default : {},
    },
    profile :{
        type : String,
        default : "default.jpeg"
    },
    products : {
        type : [String],
        default : []
    }
})

module.exports = mongoose.model("user", userSchema);