import express from "express";
const app = express();
import dotenv from "dotenv";
import cors from "cors";

import cookieParser from "cookie-parser";
import connectDb from "./src/db/configDb.js";
import userRouter from "./src/routes/userRoutes.js";
import productRouter from "./src/routes/productRoute.js";
import orderRouter from "./src/routes/orderRoute.js";
dotenv.config();
const PORT = process.env.PORT;
// Db
connectDb();
// Application  setting
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);
app.use(cookieParser());
// for static file
app.use("/image", express.static("public/images"));
// Base Routes
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/order", orderRouter);
app.listen(PORT, () => {
  console.log(`App is running at port number ${PORT}!`);
});
