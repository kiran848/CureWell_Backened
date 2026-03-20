const Specialization = require("../models/SpecializationModel");

// GET all specializations
const getSpecializations = async (req, res) => {
  try {
    const specializations = await Specialization.find();
    res.status(200).json(specializations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST add specialization
const addSpecialization = async (req, res) => {
  try {
    const { specializationCode, specializationName } = req.body;

    if (!specializationCode || !specializationName) {
      return res.status(400).json({
        message: "Specialization code and name are required",
      });
    }

    const specialization = await Specialization.create({
      specializationCode,
      specializationName,
    });

    res.status(201).json(specialization);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSpecializations, addSpecialization };