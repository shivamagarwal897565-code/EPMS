const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const adminMiddleware =
require("../middleware/adminMiddleware");

const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getMyProjects,
  updateProjectStatus,
  getProjectStats
} =
require("../controllers/projectController");

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createProject
);

router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getProjects
);

router.get(
  "/stats",
  authMiddleware,
  adminMiddleware,
  getProjectStats
);


router.get(
  "/my-projects",
  authMiddleware,
  getMyProjects
);

router.put(
  "/update-status/:id",
  authMiddleware,
  updateProjectStatus
);

router.get(
  "/:id",
  authMiddleware,
  adminMiddleware,
  getProjectById
);

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateProject
);

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteProject
);


module.exports = router;