import express from "express";
import { processPayment } from "../controller/productController.js";

const router = express.Router();


router.route("/payment/process").post(processPayment);

export default router;