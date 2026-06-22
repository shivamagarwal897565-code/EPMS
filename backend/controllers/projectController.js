const Project = require("../models/Project");
const User = require("../models/User");

const createProject = async (req, res) => {
  try {

    const {
      title,
      description,
      assignedEmployee,
      startDate,
      endDate
    } = req.body;

    const employee =
  await User.findOne({
    _id: assignedEmployee,
    organization:
      req.organizationId,
    role: "user"
  });

    if (!employee) {

      return res.status(404).json({
        message:
          "Employee not found in your organization"
      });

    }

    if (
      startDate &&
      endDate &&
      new Date(startDate) >
      new Date(endDate)
    ) {

      return res.status(400).json({
        message:
          "Start date cannot be after end date"
      });

    }

    const project =
      await Project.create({
        organization:
          req.organizationId,
        title,
        description,
        assignedEmployee,
        startDate,
        endDate,
        status: "Pending"
      });

    const populatedProject =
      await Project.findById(
        project._id
      ).populate(
        "assignedEmployee",
        "fullName email department designation"
      );

    res.status(201).json(
      populatedProject
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getProjects = async (
  req,
  res
) => {

  try {

    const projects =
      await Project.find({
        organization:
          req.organizationId
      })
        .populate(
          "assignedEmployee",
          "fullName email department designation"
        )
        .sort({
          createdAt: -1
        });

    res.status(200).json(
      projects
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getProjectById = async (
  req,
  res
) => {

  try {

    const project =
      await Project.findOne({
        _id: req.params.id,
        organization:
          req.organizationId
      }).populate(
        "assignedEmployee",
        "fullName email department designation"
      );

    if (!project) {

      return res.status(404).json({
        message:
          "Project not found"
      });

    }

    res.status(200).json(
      project
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const updateProject = async (
  req,
  res
) => {

  try {

    const project =
      await Project.findOne({
        _id: req.params.id,
        organization:
          req.organizationId
      });

    if (!project) {

      return res.status(404).json({
        message:
          "Project not found"
      });

    }

    if (
      req.body.assignedEmployee
    ) {

      const employee =
  await User.findOne({
    _id:
      req.body.assignedEmployee,
    organization:
      req.organizationId,
    role: "user"
  });

      if (!employee) {

        return res.status(404).json({
          message:
            "Employee not found in your organization"
        });

      }

    }

    const start =
      req.body.startDate ||
      project.startDate;

    const end =
      req.body.endDate ||
      project.endDate;

    if (
      start &&
      end &&
      new Date(start) >
      new Date(end)
    ) {

      return res.status(400).json({
        message:
          "Start date cannot be after end date"
      });

    }

    project.title =
      req.body.title ??
      project.title;

    project.description =
      req.body.description ??
      project.description;

    project.assignedEmployee =
      req.body.assignedEmployee ??
      project.assignedEmployee;

    project.startDate =
      req.body.startDate ??
      project.startDate;

    project.endDate =
      req.body.endDate ??
      project.endDate;

    project.status =
      req.body.status ??
      project.status;

    const updated =
      await project.save();

    const populatedProject =
      await Project.findById(
        updated._id
      ).populate(
        "assignedEmployee",
        "fullName email department designation"
      );

    res.status(200).json(
      populatedProject
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const deleteProject = async (
  req,
  res
) => {

  try {

    const project =
      await Project.findOne({
        _id: req.params.id,
        organization:
          req.organizationId
      });

    if (!project) {

      return res.status(404).json({
        message:
          "Project not found"
      });

    }

    await project.deleteOne();

    res.status(200).json({
      message:
        "Project deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getMyProjects = async (
  req,
  res
) => {

  try {

    const projects =
      await Project.find({
        assignedEmployee:
          req.user._id,
        organization:
          req.organizationId
      })
        .populate(
          "assignedEmployee",
          "fullName email"
        )
        .sort({
          createdAt: -1
        });

    res.status(200).json(
      projects
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const updateProjectStatus =
  async (req, res) => {

    try {

      const project =
        await Project.findOne({
          _id: req.params.id,
          organization:
            req.organizationId
        });

      if (!project) {

        return res.status(404).json({
          message:
            "Project not found"
        });

      }

      if (
        project.assignedEmployee.toString() !==
        req.user._id.toString()
      ) {

        return res.status(403).json({
          message:
            "Not authorized"
        });

      }

      const allowedStatus = [
        "Pending",
        "Completed"
      ];

      if (
        !allowedStatus.includes(
          req.body.status
        )
      ) {

        return res.status(400).json({
          message:
            "Invalid status"
        });

      }

      project.status =
        req.body.status;

      await project.save();

      res.status(200).json(
        project
      );

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  };

const getProjectStats =
  async (req, res) => {

    try {

      const totalProjects =
        await Project.countDocuments({
          organization:
            req.organizationId
        });

      const pendingProjects =
        await Project.countDocuments({
          organization:
            req.organizationId,
          status: "Pending"
        });

      const completedProjects =
        await Project.countDocuments({
          organization:
            req.organizationId,
          status: "Completed"
        });

      const totalEmployees =
        await User.countDocuments({
          organization:
            req.organizationId,
          role: "user"
        });

      res.status(200).json({
        totalProjects,
        pendingProjects,
        completedProjects,
        totalEmployees
      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  };

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getMyProjects,
  updateProjectStatus,
  getProjectStats
};
