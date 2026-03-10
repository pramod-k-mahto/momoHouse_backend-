import Order from "../models/orderModel.js";
export const createOrder = async (req, res) => {
  const userId = req.userInfo._id;
  const { totalAmount, totalItems, items } = req.body;
  try {
    if (!userId || !totalAmount || !totalItems || !items) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "All fields should be filled!",
      });
    }
    let orderResponse = new Order({
      user: userId,
      totalAmount,
      totalItems,
      items,
    });
    await orderResponse.save();
    res.status(200).json({
      status: 201,
      success: true,
      message: "order created successfully!",
      orderResponse,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const updateOrder = async (req, res) => {
  const id = req.params.id;
  const { paymentStatus } = req.body;
  if (!id || !paymentStatus) {
    return;
  }

  let orderRes = await Order.findByIdAndUpdate(
    { _id: id },
    { paymentStatus: paymentStatus },
    { new: true },
  );
  res.status(200).json({
    status: 200,
    message: "Order is updated",
    order: orderRes,
  });
};

export const getOrderById = async (req,res) => {
  let userId = req.userInfo._id;
  try {
    let orderList = await Order.find({ user: userId });
    res.status(200).json({
      message: "order Found",
      order: orderList,
    });
  } catch (error) {
    console.log(error);
  }
};
