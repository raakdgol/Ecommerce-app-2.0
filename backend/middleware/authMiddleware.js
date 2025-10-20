import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

// Middleware for user authentication
export const userAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id).select("-password");

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Not authorized" });
  }
};

// Middleware for admin authentication
export const adminAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.id !== "admin") {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized" });
    }

    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Not authorized" });
  }
};
