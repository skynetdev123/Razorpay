import express from "express";
import payment from "./routes/productroutes.js";


const app = express();

app.use("/api/v1",payment);

export default app;