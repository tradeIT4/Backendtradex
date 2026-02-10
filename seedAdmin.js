import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {
  await Admin.create({
    name: "Super Admin",
    email: "admin@tradex.com",
    password: "Admin@123",
  });

  console.log("Admin created");
  process.exit();
};

createAdmin();
