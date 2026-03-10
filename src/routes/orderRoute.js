import express from "express";
import { createOrder,updateOrder,getOrderById } from "../controllers/orderController.js";
import authMid from "../middleware/authMid.js";

const orderRouter = express.Router();

orderRouter.post("/create", authMid, createOrder);
orderRouter.put("/updateOrder/:id", authMid, updateOrder);
orderRouter.get("/getOrderById", authMid, getOrderById);

export default orderRouter;
