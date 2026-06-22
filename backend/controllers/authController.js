const User = require("../models/User");
const Organization = require("../models/Organization");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

const registerUser = async (req, res) => {
  try {
    const {
      organizationName,
      fullName,
      email,
      password,
      contactNumber,
      department,
      designation
    } = req.body;

    const normalizedEmail =
      email.toLowerCase().trim();

    const slug = organizationName
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-");

    const existingOrg =
      await Organization.findOne({
        slug
      });

    if (existingOrg) {
      return res.status(400).json({
        message:
          "Organization already exists"
      });
    }

    const existingUser =
      await User.findOne({
        email: normalizedEmail
      });

    if (existingUser) {
      return res.status(400).json({
        message:
          "Email already exists"
      });
    }

    const organization =
      await Organization.create({
        name: organizationName,
        slug
      });

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const admin =
      await User.create({
        organization:
          organization._id,
        fullName,
        email:
          normalizedEmail,
        password:
          hashedPassword,
        contactNumber,
        department,
        designation,
        role: "admin"
      });

    organization.owner =
      admin._id;

    await organization.save();

    const token =
      generateToken(
        admin._id,
        admin.role,
        organization._id
      );

    res.status(201).json({
      token,
      user: {
        id: admin._id,
        fullName:
          admin.fullName,
        email:
          admin.email,
        role:
          admin.role,
        organization:
          organization.name,
        organizationId:
          organization._id
      }
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        message:
          "Organization already exists"
      });
    }

    res.status(500).json({
      message: error.message
    });

  }
};

const loginUser = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const normalizedEmail =
      email.toLowerCase().trim();

    const user =
      await User.findOne({
        email:
          normalizedEmail
      }).populate(
        "organization"
      );

    if (!user) {

      return res.status(400).json({
        message:
          "Invalid Email or Password"
      });

    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {

      return res.status(400).json({
        message:
          "Invalid Email or Password"
      });

    }

    const token =
      generateToken(
        user._id,
        user.role,
        user.organization._id
      );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        fullName:
          user.fullName,
        email:
          user.email,
        role:
          user.role,
        organization:
          user.organization.name,
        organizationId:
          user.organization._id
      }
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  registerUser,
  loginUser
};