const express = require("express");
const router = express.Router();

const {
  getDoctorSpecializations,
  addDoctorSpecialization,
  getDoctorsBySpecialization,
  getDoctorSpecializationByDoctorId,
  updateDoctorSpecialization,
  getDoctorSpecializationDetailsByDoctorId,
} = require("../controllers/DoctorSpecializationController");

router.get("/", getDoctorSpecializations);
router.post("/", addDoctorSpecialization);

router.get("/specialization/:code", getDoctorsBySpecialization);
router.get("/doctor/:doctorId", getDoctorSpecializationByDoctorId);
router.get("/doctor-details/:doctorId", getDoctorSpecializationDetailsByDoctorId);
router.put("/:doctorId", updateDoctorSpecialization);


module.exports = router;