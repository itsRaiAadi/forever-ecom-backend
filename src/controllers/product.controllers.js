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

// Get Home Page Data

export const getHomePageData = async (req, res) => {
  try {
    const [latestCollections, bestSellers] = await Promise.all([
      Product.find().sort({ createdAt: -1 }).limit(10),
      Product.find().sort({ numberSold: -1 }).limit(5),
    ]);

    return res.status(200).json({
      success: true,
      latestCollections,
      bestSellers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
