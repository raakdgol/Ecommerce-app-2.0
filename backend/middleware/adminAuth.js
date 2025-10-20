import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized Login Again" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized Login Again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.id !== "admin") {
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized Login Again" });
    }

    next();
  } catch (error) {
    console.error("Admin auth error:", error);
    res
      .status(401)
      .json({ success: false, message: "Not Authorized Login Again" });
  }
};

export default adminAuth;
