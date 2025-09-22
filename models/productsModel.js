const mongoose = require('mongoose');
const { Schema , model } = mongoose;


const productsSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: [50, 'Product name should not be more than 50 characters']
    },
    price: {
        type: Number,
        required: [true, 'Product price must be provided']
    },
    featured: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        default: 4.5
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    company: {
        type: String,
        enum: ['ikea', 'liddy', 'caressa', 'marcos']
    }
});

const Products = model('Products', productsSchema);

module.exports = Products;