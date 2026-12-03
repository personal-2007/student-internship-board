import mongoose from "mongoose";

const internshipSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    domain: { type: String, required: true, trim: true },
    mode: { type: String, required: true, enum: ["Remote", "Hybrid", "On-site"] },
    location: { type: String, required: true, trim: true },
    skills: { type: [String], required: true },
    openings: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);

export default mongoose.model("Internship", internshipSchema);
