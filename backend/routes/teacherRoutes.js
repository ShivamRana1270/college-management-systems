import express from "express";
import {
  addTeacher,
  getTeachers,
  updateTeacher,
  deleteTeacher
} from "../controllers/teacherController.js"

const router = express.Router();

// router.post("/", addTeacher);
router.post("/", (req, res, next) => {
  console.log("POST /api/teachers hit");
  next();
}, addTeacher);
router.get("/", getTeachers);
router.put("/:id", updateTeacher);
router.delete("/:id", deleteTeacher);




export default router;
