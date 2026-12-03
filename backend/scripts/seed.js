import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { connectDatabase } from "../config/database.js";
import Internship from "../models/Internship.js";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function seed() {
  try {
    await connectDatabase();
    const file = path.join(__dirname, "..", "data", "internships.json");
    const internships = JSON.parse(fs.readFileSync(file, "utf8")).internships;
    const operations = internships.map((internship) => ({
      updateOne: {
        filter: { id: internship.id },
        update: { $set: internship },
        upsert: true
      }
    }));
    const result = await Internship.bulkWrite(operations);
    const imported = (result.upsertedCount || 0) + (result.modifiedCount || 0);
    console.log(`Seed completed: ${imported} records added or updated; ${internships.length} records preserved.`);
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
