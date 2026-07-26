import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: true,
      trim: true,
    },
    section: {
      type: String,
      required: true,
      trim: true,
    },
    academicYear: {
      type: String,
      required: true,
    },
    roomNumber: {
      type: String,
      default: "",
    },
    capacity: {
      type: Number,
      default: 40,
    },
    description: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const SchoolClass = mongoose.model("SchoolClass", classSchema);

export default SchoolClass;