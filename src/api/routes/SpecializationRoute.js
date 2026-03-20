const express = require("express");
const router = express.Router();

const {
  getSpecializations,
  addSpecialization,
} = require("../controllers/SpecializationController");

router.get("/", getSpecializations);
router.post("/", addSpecialization);

module.exports = router;