const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name : String, 
    price : Number,
    password : String,
    image : Buffer,
    description : String,
    bgColor : String,
    panelColor : String,
    textColor : String,
    discount : {
        type : Number,
        default : 0
    }
})

module.exports = mongoose.model("products", productSchema);
