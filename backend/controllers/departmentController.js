import Department from "../models/Department.js";

// Add Department
export const addDepartment = async (req, res) => {
  try {
    console.log("BODY RECEIVED:",req.body);
    const department = await Department.create(req.body);
    res.status(201).json({
      message: "Department Added Successfully",
      department
    });
  } catch (error) {
    console.log("ERROR",error.message);
    res.status(500).json({ error: error.message });
  }
};

// Get All Departments
export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Department
export const updateDepartment = async (req, res) => {
  try {
    const updated = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({
      message: "Department Updated Successfully",
      updated
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Department
export const deleteDepartment = async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: "Department Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
