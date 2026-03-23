const DoctorSpecialization = require("../models/DoctorSpecializationModel");
const Doctor = require("../models/DoctorModel");
const Specialization = require("../models/SpecializationModel");
// GET all doctor-specialization mappings
const getDoctorSpecializations = async (req, res) => {
  try {
    const data = await DoctorSpecialization.find()
      .populate("doctorId", "doctorId doctorName")
      .sort({ specializationDate: -1 });

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST add doctor-specialization mapping
const addDoctorSpecialization = async (req, res) => {
  try {
    const { doctorId, specializationCode, specializationDate } = req.body;

    if (!doctorId || !specializationCode || !specializationDate) {
      return res.status(400).json({
        message: "Doctor, specialization code and specialization date are required",
      });
    }

    const mapping = await DoctorSpecialization.create({
      doctorId,
      specializationCode,
      specializationDate,
    });

    res.status(201).json(mapping);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET doctors by specialization code
const getDoctorsBySpecialization = async (req, res) => {
  try {
    const data = await DoctorSpecialization.find({
      specializationCode: req.params.code,
    })
      .populate("doctorId", "doctorId doctorName")
      .sort({ specializationDate: -1 });

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET doctor-specialization mapping by custom doctorId
const getDoctorSpecializationByDoctorId = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ doctorId: req.params.doctorId });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const mapping = await DoctorSpecialization.findOne({
      doctorId: doctor._id,
    });

    if (!mapping) {
      return res.status(404).json({
        message: "Doctor specialization mapping not found",
      });
    }

    res.status(200).json(mapping);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update doctor-specialization mapping by custom doctorId
const updateDoctorSpecialization = async (req, res) => {
  try {
    const { specializationCode, specializationDate } = req.body;

    if (!specializationCode || !specializationDate) {
      return res.status(400).json({
        message: "Specialization code and specialization date are required",
      });
    }

    const doctor = await Doctor.findOne({ doctorId: req.params.doctorId });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const updatedMapping = await DoctorSpecialization.findOneAndUpdate(
      { doctorId: doctor._id },
      { specializationCode, specializationDate },
      { new: true, runValidators: true }
    );

    if (!updatedMapping) {
      return res.status(404).json({
        message: "Doctor specialization mapping not found",
      });
    }

    res.status(200).json(updatedMapping);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getDoctorSpecializationDetailsByDoctorId = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ doctorId: req.params.doctorId });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const mapping = await DoctorSpecialization.findOne({
      doctorId: doctor._id,
    });

    if (!mapping) {
      return res.status(404).json({ message: "Doctor specialization mapping not found" });
    }

    const specialization = await Specialization.findOne({
      specializationCode: mapping.specializationCode,
    });

    if (!specialization) {
      return res.status(404).json({ message: "Specialization not found" });
    }

    res.status(200).json({
      specializationCode: specialization.specializationCode,
      specializationName: specialization.specializationName,
      specializationId: specialization._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDoctorSpecializations,
  addDoctorSpecialization,
  getDoctorsBySpecialization,
  getDoctorSpecializationByDoctorId,
  updateDoctorSpecialization,
  getDoctorSpecializationDetailsByDoctorId,
};