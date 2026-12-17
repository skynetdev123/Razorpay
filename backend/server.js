import app from "./app.js";
import dotenv from "dotenv";
import Razorpay from "razorpay";

dotenv.config({ path: "backend/.env" });

export const instance = new Razorpay({ 
    key_id: process.env.RAZORPAY_KEY_ID, 
    key_secret: process.env.RAZORPAY_KEY_SECRET
 })

 app.post("payment/process",(req,res)=>{
    res.status(200).json({
        success:true,
        
    })
 })


app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});


