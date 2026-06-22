const User = require("../models/User");
const Project = require("../models/Project");
const bcrypt = require("bcryptjs");

const getEmployees = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const totalEmployees =
      await User.countDocuments({
        role: "user",
        organization: req.organizationId
      });

    const employees =
      await User.find({
        role: "user",
        organization: req.organizationId
      })
        .select("-password")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    res.status(200).json({
      page,
      totalEmployees,
      totalPages: Math.ceil(
        totalEmployees / limit
      ),
      employees
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getEmployeeById = async (
  req,
  res
) => {
  try {
    const employee =
      await User.findOne({
        _id: req.params.id,
        organization:
          req.organizationId,
        role: "user"
      }).select("-password");

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getAllEmployees = async (
  req,
  res
) => {
  try {
    const employees =
      await User.find({
        role: "user",
        organization:
          req.organizationId
      })
        .select("-password")
        .sort({ fullName: 1 });

    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const addEmployee = async (
  req,
  res
) => {
  try {
    const {
      fullName,
      email,
      password,
      contactNumber,
      department,
      designation,
      role
    } = req.body;

    if (role === "admin") {
      return res.status(400).json({
        message:
          "Cannot create admin users"
      });
    }

    const existingUser =
      await User.findOne({
        email: email.toLowerCase(),
        organization:
          req.organizationId
      });

    if (existingUser) {
      return res.status(400).json({
        message:
          "Email already exists in your organization"
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const employee =
      await User.create({
        organization:
          req.organizationId,
        fullName,
        email: email.toLowerCase(),
        password: hashedPassword,
        contactNumber,
        department,
        designation,
        role: "user"
      });

    res.status(201).json({
      _id: employee._id,
      fullName:
        employee.fullName,
      email: employee.email,
      contactNumber:
        employee.contactNumber,
      department:
        employee.department,
      designation:
        employee.designation,
      role: employee.role,
      organization:
        employee.organization
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updateEmployee = async (
  req,
  res
) => {
  try {
    const employee =
      await User.findOne({
        _id: req.params.id,
        organization:
          req.organizationId,
        role: "user"
      });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    if (
      req.body.role === "admin"
    ) {
      return res.status(400).json({
        message:
          "Role cannot be changed to admin"
      });
    }

    employee.fullName =
      req.body.fullName ??
      employee.fullName;

    employee.contactNumber =
      req.body.contactNumber ??
      employee.contactNumber;

    employee.department =
      req.body.department ??
      employee.department;

    employee.designation =
      req.body.designation ??
      employee.designation;

    employee.role = "user";

    if (req.body.password) {
      employee.password =
        await bcrypt.hash(
          req.body.password,
          10
        );
    }

    const updated =
      await employee.save();

    res.status(200).json({
      _id: updated._id,
      fullName:
        updated.fullName,
      email: updated.email,
      contactNumber:
        updated.contactNumber,
      department:
        updated.department,
      designation:
        updated.designation,
      role: updated.role,
      organization:
        updated.organization
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deleteEmployee = async (
  req,
  res
) => {
  try {
    const employee =
      await User.findOne({
        _id: req.params.id,
        organization:
          req.organizationId,
        role: "user"
      });

    if (!employee) {
      return res.status(404).json({
        message:
          "Employee not found"
      });
    }

    const projectExists =
      await Project.findOne({
        assignedEmployee:
          employee._id,
        organization:
          req.organizationId
      });

    if (projectExists) {
      return res.status(400).json({
        message:
          "Employee has assigned projects"
      });
    }

    await employee.deleteOne();

    res.status(200).json({
      message:
        "Employee deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const searchEmployee = async (
  req,
  res
) => {
  try {
    const keyword =
      req.query.keyword || "";

    const employees =
      await User.find({
        role: "user",
        organization:
          req.organizationId,
        $or: [
          {
            fullName: {
              $regex: keyword,
              $options: "i"
            }
          },
          {
            email: {
              $regex: keyword,
              $options: "i"
            }
          },
          {
            department: {
              $regex: keyword,
              $options: "i"
            }
          },
          {
            designation: {
              $regex: keyword,
              $options: "i"
            }
          }
        ]
      }).select("-password");

    res.status(200).json(
      employees
    );
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployee
};