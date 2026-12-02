const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  departmentName: { type: String, required: true, unique: true },
  headOfDepartment: { type: String, required: true },
  employees: [{ type: String }], // Assigned employees ki list
  budget: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Department", departmentSchema);
