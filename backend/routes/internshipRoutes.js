import express from "express";
import { listInternships, getInternship } from "../controllers/internshipController.js";

const router = express.Router();
router.get("/", listInternships);
router.get("/:id", getInternship);
export default router;
