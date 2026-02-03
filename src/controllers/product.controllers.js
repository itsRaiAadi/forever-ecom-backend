import Product from "../models/products.model.js";

export const productController = async (req, res) => {
  try {
    const { images, name, description, price, sizes, category } = req.body;
    if (
      !images ||
      !name ||
      !description ||
      !price ||
      !sizes?.length ||
      !category
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, Description, Price and Size & Category are required !",
      });
    }

    const product = await Product.create({
      images,
      name,
      description,
      price,
      sizes,
      category,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create product !",
      error: error.message,
    });
  }
};
