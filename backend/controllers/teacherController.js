import Teacher from "../models/Teacher.js";

// Add Teacher
export const addTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.create(req.body);
    res.status(201).json({
      message: "Teacher Added Successfully",
      teacher
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Teachers
export const getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Teacher
export const updateTeacher = async (req, res) => {
  try {
    const updated = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({
      message: "Teacher Updated Successfully",
      updated
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Teacher
export const deleteTeacher = async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.id);
    res.json({ message: "Teacher Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
