
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected profile route
router.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Profile accessed successfully",
    user: req.user,
  });
});

export default router;
