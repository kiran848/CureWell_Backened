const Doctor = require("../models/DoctorModel");

// GET all doctors
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST add doctor
const addDoctor = async (req, res) => {
  try {
    const { doctorId, doctorName } = req.body;

    if (!doctorId || !doctorName) {
      return res.status(400).json({ message: "Doctor ID and Doctor name are required" });
    }

  const doctorExists = await Doctor.findOne({ doctorId });
    if (doctorExists) {
      return res.status(400).json({ message: "Doctor ID already exists" });
    }

    const doctor = await Doctor.create({ doctorId, doctorName });
    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// PUT update doctor
const updateDoctor = async (req, res) => {
  try {
    const { doctorId, doctorName } = req.body;

    const updatedDoctor = await Doctor.findOneAndUpdate(
      { doctorId: req.params.doctorId },
      { doctorId, doctorName },
      { new: true, runValidators: true }
    );

    if (!updatedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(updatedDoctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE doctor
const deleteDoctor = async (req, res) => {
  try {
    const deletedDoctor = await Doctor.findOneAndDelete({doctorId:req.params.doctorId,});

    if (!deletedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDoctorByDoctorId = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ doctorId: req.params.doctorId });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
  getDoctorByDoctorId,
};