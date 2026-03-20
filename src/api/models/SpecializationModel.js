const mongoose = require("mongoose");

const specializationSchema = new mongoose.Schema(
  {
    specializationCode: {
      type: String,
      required: true,
      trim: true,
    },
    specializationName: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Specialization", specializationSchema);