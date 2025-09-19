const mongoose = require('mongoose');

const ownerSchema = mongoose.Schema({
    fullname : {
        type : String,
        minLength : 3,
        maxLength : 10,
        trim : true,

    }, 
    email : String,
    password : String,
    profile :{
        type : String,
        default : "default.jpeg"
    },
    cart : {
        type : Array,
        default : []
    },
    isAdmin : Boolean,
    orders : {
        type : Array,
        default : []
    },
    contact : Number,
    gstin : String,
})

module.exports = mongoose.model("owner", ownerSchema);