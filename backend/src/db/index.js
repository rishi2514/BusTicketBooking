import mongoose from 'mongoose';
import { DB_NAME } from '../constants/database.js';

// Connect to MongoDB with async/await and proper error handling
const connectDB = async () => {
    try {
        const connection = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
        console.log('MongoDB connected to DB host: ' + connection.connection.port + ' and DB name: ' + connection.connection.name);
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
        process.exit(1); // Exit the process with an error code
    }
}

export default connectDB;