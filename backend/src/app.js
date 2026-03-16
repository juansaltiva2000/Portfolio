const express = require("express");
const cors = require("cors");

const projectRoutes = require("./routes/projectRoutes");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/projects", projectRoutes);
app.use("/api/profile", profileRoutes);

module.exports = app;