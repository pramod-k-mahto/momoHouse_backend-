import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
  const image = req.file.filename;
  const { name, email, password } = req.body;
  if (!name || !email || !password || !image) {
    return res.status(400).json({ message: "All filed must filled !" });
  }
  let userExist = await User.findOne({ email });
  if (userExist) {
    return res.status(400).json({ message: "User already exist  !" });
  }
  try {
    const hashPassword = await bcrypt.hash(password, 10);
    let userRes = new User({ image, name, password: hashPassword, email });
    userRes = await userRes.save();
    res
      .status(201)
      .json({ message: "User register  successfully!", user: userRes });
  } catch (error) {
    res.status(500).json({ message: "Internal server Error!", error });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      status: 400,
      success: false,
      message: "All filed must filled !",
    });
  }
  const userExist = await User.findOne({ email });
  if (!userExist) {
    return res.status(404).json({
      status: 404,
      success: false,
      message: "User Not Found plz. register!",
    });
  }
  const isMatchPassword = await bcrypt.compare(password, userExist.password);
  if (!isMatchPassword) {
    return res.status(400).json({
      status: 400,
      success: false,
      message: "Creadetional  Not Match!",
    });
  }
  const token = jwt.sign(
    {
      id: userExist._id,
      role: userExist.role,
      email: userExist.email,
    },
    process.env.TOKEN_KEY,
    {
      expiresIn: "1d",
    },
  );
  res.cookie("jwt_token", token).status(200).json({
    status: 200,
    success: true,
    message: "User login successfully!",
    user: userExist,
    token,
  });
};
export const getMe = async (req, res) => {
  res.status(200).json({
    status: 200,
    success: true,
    message: "User  found ",
    user: req.userInfo,
  });
};
export const logout = async (req, res) => {
  res.clearCookie("jwt_token").status(200).json({
    status: 200,
    success: true,
    message: "User logout successfully ! ",
  });
};
export const getAllUser = async (req, res) => {};
export const forgetPassword = async (req, res) => {};
