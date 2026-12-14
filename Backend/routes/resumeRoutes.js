import express from "express";
import {
  getResume,
  updateResume,
  addSkill,
  removeSkill,
  addProject,
  deleteProject,
  resetResume
} from "../controllers/resumeController.js";

const router = express.Router();

router.get("/", getResume);
router.put("/", updateResume);
router.post("/reset", resetResume);

router.post("/skills", addSkill);
router.delete("/skills/:skill", removeSkill);

router.post("/projects", addProject);
router.delete("/projects/:projectId", deleteProject);

export default router;