const express = require("express");
const router = express.Router();

const {
  getSurgeries,
  addSurgery,
  updateSurgery,
  deleteSurgery,
} = require("../controllers/SurgeryController");

router.get("/", getSurgeries);
router.post("/", addSurgery);
router.put("/:id", updateSurgery);
router.delete("/:id", deleteSurgery);

module.exports = router;