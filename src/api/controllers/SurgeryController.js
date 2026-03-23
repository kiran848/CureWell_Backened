const Surgery = require("../models/SurgeryModel");
const Doctor = require("../models/DoctorModel");
const DoctorSpecialization = require("../models/DoctorSpecializationModel");
const Specialization = require("../models/SpecializationModel");

const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};
// GET all surgeries
const getSurgeries = async (req, res) => {
  try {
    const surgeries = await Surgery.find()
      .populate("doctorId", "doctorId doctorName")
      .populate("surgeryCategory", "specializationCode specializationName");

    res.status(200).json(surgeries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// POST add surgery
const addSurgery = async (req, res) => {
  try {
    const { doctorId, surgeryDate, startTime, endTime } = req.body;

    if (!doctorId || !surgeryDate || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const doctor = await Doctor.findOne({ doctorId });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const doctorMapping = await DoctorSpecialization.findOne({
      doctorId: doctor._id,
    });

    if (!doctorMapping) {
      return res.status(404).json({ message: "Doctor specialization not found" });
    }

    const specialization = await Specialization.findOne({
      specializationCode: doctorMapping.specializationCode,
    });

    if (!specialization) {
      return res.status(404).json({ message: "Specialization not found" });
    }

    const newStart = timeToMinutes(startTime);
    const newEnd = timeToMinutes(endTime);

    if (newStart >= newEnd) {
      return res.status(400).json({
        message: "Start time must be less than end time",
      });
    }

    const existingSurgeries = await Surgery.find({
      doctorId: doctor._id,
      surgeryDate: new Date(surgeryDate),
    });

    for (const surgery of existingSurgeries) {
      const existingStart = timeToMinutes(surgery.startTime);
      const existingEnd = timeToMinutes(surgery.endTime);

      const isClashing = newStart < existingEnd && newEnd > existingStart;

      if (isClashing) {
        return res.status(400).json({
          message: "Doctor is not available at this time due to another surgery",
        });
      }
    }

    const surgery = await Surgery.create({
      doctorId: doctor._id,
      surgeryDate,
      startTime,
      endTime,
      surgeryCategory: specialization._id,
    });

    res.status(201).json(surgery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// PUT update surgery
const updateSurgery = async (req, res) => {
  try {
    const { doctorId, surgeryDate, startTime, endTime } = req.body;

    if (!doctorId || !surgeryDate || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const doctor = await Doctor.findOne({ doctorId });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const doctorMapping = await DoctorSpecialization.findOne({
      doctorId: doctor._id,
    });

    if (!doctorMapping) {
      return res.status(404).json({ message: "Doctor specialization not found" });
    }

    const specialization = await Specialization.findOne({
      specializationCode: doctorMapping.specializationCode,
    });

    if (!specialization) {
      return res.status(404).json({ message: "Specialization not found" });
    }

    const newStart = timeToMinutes(startTime);
    const newEnd = timeToMinutes(endTime);

    if (newStart >= newEnd) {
      return res.status(400).json({
        message: "Start time must be less than end time",
      });
    }

    const existingSurgeries = await Surgery.find({
      doctorId: doctor._id,
      surgeryDate: new Date(surgeryDate),
      _id: { $ne: req.params.id },
    });

    for (const surgery of existingSurgeries) {
      const existingStart = timeToMinutes(surgery.startTime);
      const existingEnd = timeToMinutes(surgery.endTime);

      const isClashing = newStart < existingEnd && newEnd > existingStart;

      if (isClashing) {
        return res.status(400).json({
          message: "Doctor is not available at this time due to another surgery",
        });
      }
    }

    const updatedSurgery = await Surgery.findByIdAndUpdate(
      req.params.id,
      {
        doctorId: doctor._id,
        surgeryDate,
        startTime,
        endTime,
        surgeryCategory: specialization._id,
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