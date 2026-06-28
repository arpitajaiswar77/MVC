const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    title: {
        type:String,
        lower:true,
        required:true
    },
    pprice:{
        type:Number,
        min:400,
        required:true
    },
    category:{
        type:String,
        enum : ["electronics","food","clothes"],
        required:true
    }
})

const productModel = mongoose.model("product", productSchema);

module.exports = productModel;