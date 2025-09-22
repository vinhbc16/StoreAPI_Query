require('dotenv').config();
const express = require('express');
const app = express();
const productsRoute = require('./routes/productsRoute');
const connectDB = require('./db/connect');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;


// Middleware
app.use(express.json());
app.use('/api/v1/products', productsRoute);
app.use(notFound, errorHandler);

// Start server
const start = async () => {
    try{
        await connectDB(MONGO_URI);
        console.log('Connected to MongoDB Atlas...');
        app.listen(PORT, () => {
            console.log(`Server is listening on port ${PORT}...`);
        });
    } catch(error) {
        console.log(error);
    }
}
start();

