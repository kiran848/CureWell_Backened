const express = require("express");
const router = express.Router();
const { 
    getDoctors, 
    addDoctor,
    updateDoctor,
    deleteDoctor,
getDoctorByDoctorId,
 } = require("../controllers/DoctorController");

router.get("/", getDoctors);
router.post("/", addDoctor);
router.put("/:doctorId", updateDoctor);
router.delete("/:doctorId", deleteDoctor);
router.get("/:doctorId", getDoctorByDoctorId);

module.exports = router;