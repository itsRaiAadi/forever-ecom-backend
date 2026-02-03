import express from "express";
import { productController } from "../controllers/product.controllers.js";

const ProductRouter = express.Router();

ProductRouter.post("/create-product", productController);

export default ProductRouter;
