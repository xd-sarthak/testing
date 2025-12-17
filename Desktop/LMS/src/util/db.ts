import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const dbURL : string = process.env.MONGODB_URL || '';

const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect(dbURL);

        console.log(`\n MONGODB connected at HOST: 
            ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MONGODB connection error: ", error);
        process.exit(1);
    }
}

export default connectDB;