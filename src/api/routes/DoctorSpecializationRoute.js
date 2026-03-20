const express = require("express");
const router = express.Router();

const {
  getDoctorSpecializations,
  addDoctorSpecialization,
  getDoctorsBySpecialization,
} = require("../controllers/DoctorSpecializationController");

router.get("/", getDoctorSpecializations);
router.post("/", addDoctorSpecialization);
router.get("/specialization/:code", getDoctorsBySpecialization);


module.exports = router;