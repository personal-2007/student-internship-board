import Application from "../models/Application.js";
import Internship from "../models/Internship.js";

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function safeResumeUrl(value) {
  try {
    const url = new URL(String(value).trim());
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

export async function createApplication(req, res, next) {
  try {
    const applicantName = String(req.body.applicantName || "").trim();
    const email = normalizeEmail(req.body.email);
    const phone = String(req.body.phone || "").trim();
    const resumeUrl = String(req.body.resumeUrl || "").trim();
    const reason = String(req.body.reason || "").trim();
    const internshipId = String(req.body.internshipId || "").trim();

    const errors = {};
    if (!applicantName) errors.applicantName = "Full name is required.";
    if (!email) errors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
    if (!phone) errors.phone = "Phone number is required.";
    if (!safeResumeUrl(resumeUrl)) errors.resumeUrl = "Enter a safe HTTP or HTTPS resume URL.";
    if (!reason) errors.reason = "Tell us why you want this internship.";
    if (!internshipId) errors.internshipId = "Internship ID is required.";
    if (Object.keys(errors).length) {
      return res.status(400).json({ status: "error", message: "Please correct the application errors.", data: [], errors });
    }

    const internship = await Internship.findOne({ id: internshipId }).lean();
    if (!internship) {
      return res.status(400).json({ status: "error", message: "Invalid internship ID.", data: [], errors: { internshipId: "Select a valid internship." } });
    }

    const application = await Application.create({
      applicantName,
      email,
      normalizedEmail: email,
      phone,
      resumeUrl,
      reason,
      internshipId
    });

    res.status(201).json({
      status: "success",
      message: "Application submitted successfully.",
      data: [{ id: application._id, internshipId, applicationStatus: application.applicationStatus }],
      pagination: null
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        status: "error",
        message: "An application with this email already exists for this internship.",
        data: [],
        errors: { email: "Duplicate application." }
      });
    }
    next(error);
  }
}
