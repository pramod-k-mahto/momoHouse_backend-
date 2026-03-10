import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/H69Project");
    console.log("Database connection is Established!");
  } catch (error) {
    console.log("Error while connecting  database!", error);
  }
};

export default connectDb;
