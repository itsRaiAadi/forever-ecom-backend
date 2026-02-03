import express from "express";
import {
  getHomePageData,
  productController,
} from "../controllers/product.controllers.js";

const ProductRouter = express.Router();

ProductRouter.post("/create-product", productController);
ProductRouter.get("/home-page-data", getHomePageData);

export default ProductRouter;
