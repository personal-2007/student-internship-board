import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    applicantName: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    normalizedEmail: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    resumeUrl: { type: String, required: true, trim: true, maxlength: 2048 },
    reason: { type: String, required: true, trim: true, maxlength: 2000 },
    internshipId: { type: String, required: true, trim: true },
    applicationStatus: {
      type: String,
      enum: ["submitted", "reviewing", "accepted", "rejected"],
      default: "submitted"
    }
  },
  { timestamps: true }
);

applicationSchema.index(
  { normalizedEmail: 1, internshipId: 1 },
  { unique: true, name: "unique_application_per_internship" }
);

export default mongoose.model("Application", applicationSchema);
