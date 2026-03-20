const Surgery = require("../models/SurgeryModel");

// GET all surgeries
const getSurgeries = async (req, res) => {
  try {
    const surgeries = await Surgery.find().populate("doctorId", "doctorId doctorName");
    res.status(200).json(surgeries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST add surgery
const addSurgery = async (req, res) => {
  try {
    const { doctorId, surgeryDate, startTime, endTime, surgeryCategory } = req.body;

    if (!doctorId || !surgeryDate || !startTime || !endTime || !surgeryCategory) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const surgery = await Surgery.create({
      doctorId,
      surgeryDate,
      startTime,
      endTime,
      surgeryCategory,
    });

    res.status(201).json(surgery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update surgery
const updateSurgery = async (req, res) => {
  try {
    const { doctorId, surgeryDate, startTime, endTime, surgeryCategory } = req.body;

    const updatedSurgery = await Surgery.findByIdAndUpdate(
      req.params.id,
      {
        doctorId,
        surgeryDate,
        startTime,
        endTime,
        surgeryCategory,
      },
      { new: true, runValidators: true }
    );

    if (!updatedSurgery) {
      return res.status(404).json({ message: "Surgery not found" });
    }

    res.status(200).json(updatedSurgery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE surgery
const deleteSurgery = async (req, res) => {
  try {
    const deletedSurgery = await Surgery.findByIdAndDelete(req.params.id);

    if (!deletedSurgery) {
      return res.status(404).json({ message: "Surgery not found" });
    }

    res.status(200).json({ message: "Surgery deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSurgeries,
  addSurgery,
  updateSurgery,
  deleteSurgery,
};