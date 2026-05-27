require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db/connect');
const Products = require('./models/productsModel');
const ProductsData = require('./products.json');

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI);
        console.log('Connected to MongoDB Atlas...');
        await Products.deleteMany();
        console.log('Old data deleted');
        await Products.create(ProductsData);
        console.log('New data added');

        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}



start();