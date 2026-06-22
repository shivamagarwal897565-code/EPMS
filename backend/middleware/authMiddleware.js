const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (
  req,
  res,
  next
) => {
  try {

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {

      return res.status(401).json({
        message: "No token provided"
      });

    }

    const token =
      authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user =
      await User.findById(
        decoded.id
      )
        .populate(
          "organization"
        )
        .select("-password");

    if (!user) {

      return res.status(401).json({
        message: "User not found"
      });

    }

    if (
      !user.organization ||
      user.organization._id.toString() !==
        decoded.organizationId
    ) {

      return res.status(401).json({
        message: "Invalid Token"
      });

    }

    req.user = user;

    req.organizationId =
      decoded.organizationId;

    next();

  } catch (error) {

    return res.status(401).json({
      message: "Invalid Token"
    });

  }
};

module.exports =
  authMiddleware;