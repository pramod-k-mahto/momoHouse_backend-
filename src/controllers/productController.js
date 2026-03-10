import Product from "../models/productModel.js";
export const createProduct = async (req, res) => {
  try {
    const image = req.file.filename;
    const { title, description, price } = req.body;
    if (!title || !description || !price || !image) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "All fields should be filled!",
      });
    }
    let productResponse = new Product({
      title,
      description,
      price,
      productImage: image,
    });
    await productResponse.save();
    res.status(200).json({
      status: 201,
      success: true,
      message: "Product successfully added!",
      productResponse,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getProduct = async (req, res) => {
  try {
    let productResponse = await Product.find();
    if (productResponse.length <=0) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: "Product Not Found!",
      });
    }

    res.status(200).json({
      status: 200,
      success: true,
      message: "Product successfully fetched!",
      product: productResponse,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const updateProduct = async (req, res) => {
  // todo
  // get data from user and multer
  // check for any emtpy fields
  // if empty return with suitable message
  // if not then update in database
  try {
    const image = req.file.filename;
    const { title, description, price, quantity } = req.body;
    if (!title || !description || !price || !quantity || !image) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "All fields should be filled!",
      });
    }
    const productResponse = await Product.findByIdAndUpdate(
      { id: req.params._id },
      { productImage: image, title, description, price, quantity },
      { new: true },
    );
    res.status(200).json({
      status: 200,
      success: true,
      message: "Product successfully updated!",
      productResponse,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    let productResponse = await Product.findByIdAndDelete({ _id: id });
    res.status(200).json({
      status: 200,
      success: true,
      message: "Product successfully deleted!",
      productResponse,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};
