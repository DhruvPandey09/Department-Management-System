const express = require("express");
const Department = require("../../models/Department");
const protect = require("../../middleware/authMiddleware");

const router = express.Router();

// 1. Create Department
router.post("/", protect, async (req, res) => {
  try {
    const { departmentName, headOfDepartment, employees, budget } = req.body;
    const department = await Department.create({
      departmentName,
      headOfDepartment,
      employees,
      budget,
      createdBy: req.user
    });
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 2. Get All Departments
router.get("/", protect, async (req, res) => {
  try {
    const departments = await Department.find().populate("createdBy", "name email");
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. Get Single Department
router.get("/:id", protect, async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) return res.status(404).json({ message: "Department not found" });
    res.json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. Update Department
router.put("/:id", protect, async (req, res) => {
  try {
    const updated = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Department not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 5. Delete Department
router.delete("/:id", protect, async (req, res) => {
  try {
    const deleted = await Department.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Department not found" });
    res.json({ message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
