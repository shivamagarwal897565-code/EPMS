const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const testRoutes =require("./routes/testRoutes");
const userRoutes =require("./routes/userRoutes");
const projectRoutes =require("./routes/projectRoutes");
const profileRoutes =require("./routes/profileRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",
    credentials: true
  })
);
app.use(express.json());
app.use("/api/test", testRoutes);
app.use("/api/auth", authRoutes);
app.use(
  "/api/employees",
  userRoutes
);
app.use(
  "/api/profile",
  profileRoutes
);
app.use(
  "/api/projects",
  projectRoutes
);
app.get("/", (req, res) => {
  res.send("EPMS API Running");
});

const PORT = process.env.PORT || 5000;

app.use((req, res) => {

  res.status(404).json({
    message: "Route not found"
  });

});

app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`);
});