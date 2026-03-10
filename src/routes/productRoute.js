import express from "express";
import { createProduct, getProduct } from "../controllers/productController.js";
import upload from "../middleware/upload.js";



const productRouter = express.Router();
productRouter.post('/createProduct', upload.single("image"),createProduct);
productRouter.get('/getProduct', getProduct);
// productRouter.put('/updateProduct/:id',updateProduct);
// productRouter.delete('/deleteProduct/:id',deleteProduct);


export default productRouter;