import express, { Request, Response, NextFunction } from "express";
import { errorHandler } from "./src/middlewares/error.middleware.js";
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express();

app.use(express.json({limit:"50mb"}));

app.use(cookieParser());

app.use(cors({
    origin: process.env.CORS_ORIGIN || "*",  // Allow all origins for testing
    credentials: true
}));

//test routes
app.get("/test",(req:Request,res:Response,next:NextFunction) => {
    res.status(200).json({
        success : true,
        message: "API working"
    })
});

app.use(errorHandler);

export default app;