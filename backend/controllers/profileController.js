const User = require("../models/User");
const bcrypt = require("bcryptjs");

const getProfile = async (req, res) => {
  try {

    const user = await User.findOne({
      _id: req.user._id,
      organization: req.organizationId
    })
      .populate(
        "organization",
        "name slug"
      )
      .select("-password");

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    res.status(200).json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const updateProfile = async (
  req,
  res
) => {

  try {

    const user =
      await User.findOne({
        _id: req.user._id,
        organization:
          req.organizationId
      });

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    user.fullName =
      req.body.fullName ??
      user.fullName;

    user.contactNumber =
      req.body.contactNumber ??
      user.contactNumber;

    user.department =
      req.body.department ??
      user.department;

    user.designation =
      req.body.designation ??
      user.designation;

    if (req.body.password) {

      user.password =
        await bcrypt.hash(
          req.body.password,
          10
        );

    }

    const updated =
      await user.save();

    res.status(200).json({
      _id: updated._id,
      fullName:
        updated.fullName,
      email:
        updated.email,
      contactNumber:
        updated.contactNumber,
      department:
        updated.department,
      designation:
        updated.designation,
      role:
        updated.role,
      organization:
        updated.organization
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  getProfile,
  updateProfile
};