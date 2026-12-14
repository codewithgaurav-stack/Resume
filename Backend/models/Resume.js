import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    stack: [{ type: String, trim: true }],
    description: { type: String, default: "", trim: true },
    githubUrl: { type: String, default: "", trim: true },
    liveUrl: { type: String, default: "", trim: true }
  },
  { _id: true }
);

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    url: { type: String, default: "", trim: true }
  },
  { _id: true }
);

const resumeSchema = new mongoose.Schema(
  {
    slug: { type: String, default: "gaurav-kumar", unique: true, trim: true },
    profile: {
      name: { type: String, required: true, trim: true },
      degree: { type: String, required: true, trim: true },
      institution: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true },
      summary: { type: String, required: true, trim: true }
    },
    links: {
      github: { type: String, default: "", trim: true },
      linkedin: { type: String, default: "", trim: true },
      x: { type: String, default: "", trim: true },
      leetcode: { type: String, default: "", trim: true },
      neetcode: { type: String, default: "", trim: true }
    },
    skills: [{ type: String, trim: true }],
    projects: [projectSchema],
    certifications: [certificationSchema],
    languages: {
      type: [{ type: String, trim: true }],
      default: ["Hindi", "English"]
    },
    hobbies: {
      type: [{ type: String, trim: true }],
      default: ["Movies", "Drama", "Listening to Music"]
    }
  },
  { timestamps: true }
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;