import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/util/db.js";

dotenv.config({
    path: './env'
})

const app = express();

app.get("/test", (req, res) => {
  res.status(200).json({ success: true, message: "API working" });
});

app.get("/health",(req,res) => {
    res.status(200).json({ success: true, message: "API working" });
})


connectDB()
.then( () => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`server is running at port ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log("MONGODB connection failed" , err);
});
