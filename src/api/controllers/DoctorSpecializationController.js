const DoctorSpecialization = require("../models/DoctorSpecializationModel");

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



module.exports = {
  getDoctorSpecializations,
  addDoctorSpecialization,
  getDoctorsBySpecialization,
};