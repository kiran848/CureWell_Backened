const mongoose = require("mongoose");

const surgerySchema = new mongoose.Schema(
  {
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    surgeryDate: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    surgeryCategory: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Specialization",
  required: true,
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Surgery", surgerySchema);