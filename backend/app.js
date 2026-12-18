import express from "express";
import router from "./routes/productroutes.js";
import dotenv from "dotenv";
import Razorpay from "razorpay";


const app = express();
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use("/api/v1",router);



dotenv.config({ path: "backend/.env" });

export const instance = new Razorpay({ 
    key_id: process.env.RAZORPAY_KEY_ID, 
    key_secret: process.env.RAZORPAY_KEY_SECRET
 })


export default app;