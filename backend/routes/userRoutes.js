const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const adminMiddleware =
  require("../middleware/adminMiddleware");

const {
  getEmployees,
  getEmployeeById,
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployee
} = require("../controllers/userController");

router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getEmployees
);

router.get(
  "/search",
  authMiddleware,
  adminMiddleware,
  searchEmployee
);

router.get(
  "/all",
  authMiddleware,
  adminMiddleware,
  getAllEmployees
);

router.get(
  "/:id",
  authMiddleware,
  adminMiddleware,
  getEmployeeById
);

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  addEmployee
);

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateEmployee
);

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteEmployee
);

module.exports = router;