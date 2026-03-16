const { getProjects, createProject, getProjectById } = require("../controllers/projectController");
const express = require("express");
const router = express.Router();


router.get("/", getProjects);

module.exports = router;

router.get("/:id", getProjectById);