import Resume from "../models/Resume.js";
import { seedResumePayload } from "../seed/resumeSeed.js";

const DEFAULT_SLUG = "gaurav-kumar";

async function getOrCreateResumeDoc() {
  let doc = await Resume.findOne({ slug: DEFAULT_SLUG });
  if (!doc) {
    doc = await Resume.create({ ...seedResumePayload, slug: DEFAULT_SLUG });
  }
  return doc;
}

export const getResume = async (_req, res) => {
  try {
    const resume = await getOrCreateResumeDoc();
    res.status(200).json(resume);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch resume", error: error.message });
  }
};

export const updateResume = async (req, res) => {
  try {
    const { profile, links, skills, projects, certifications, languages, hobbies } = req.body;
    const updated = await Resume.findOneAndUpdate(
      { slug: DEFAULT_SLUG },
      {
        $set: {
          slug: DEFAULT_SLUG,
          ...(profile && { profile }),
          ...(links && { links }),
          ...(Array.isArray(skills) && { skills }),
          ...(Array.isArray(projects) && { projects }),
          ...(Array.isArray(certifications) && { certifications }),
          ...(Array.isArray(languages) && { languages }),
          ...(Array.isArray(hobbies) && { hobbies })
        }
      },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to update resume", error: error.message });
  }
};

export const addSkill = async (req, res) => {
  try {
    const skill = req.body.skill?.trim();
    if (!skill) {
      return res.status(400).json({ message: "Skill is required" });
    }
    const updated = await Resume.findOneAndUpdate(
      { slug: DEFAULT_SLUG },
      { $addToSet: { skills: skill } },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to add skill", error: error.message });
  }
};

export const removeSkill = async (req, res) => {
  try {
    const skill = decodeURIComponent(req.params.skill);
    const updated = await Resume.findOneAndUpdate(
      { slug: DEFAULT_SLUG },
      { $pull: { skills: skill } },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to remove skill", error: error.message });
  }
};

export const addProject = async (req, res) => {
  try {
    const { name, stack = [], description = "", githubUrl = "", liveUrl = "" } = req.body;
    if (!name?.trim()) {
      return res.status(400).json({ message: "Project name is required" });
    }
    const normalizedStack = Array.isArray(stack)
      ? stack.map((s) => String(s).trim()).filter(Boolean)
      : String(stack)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    const updated = await Resume.findOneAndUpdate(
      { slug: DEFAULT_SLUG },
      {
        $push: {
          projects: {
            name: name.trim(),
            stack: normalizedStack,
            description: String(description).trim(),
            githubUrl: String(githubUrl).trim(),
            liveUrl: String(liveUrl).trim()
          }
        }
      },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(201).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to add project", error: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const updated = await Resume.findOneAndUpdate(
      { slug: DEFAULT_SLUG },
      { $pull: { projects: { _id: projectId } } },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to delete project", error: error.message });
  }
};

export const resetResume = async (_req, res) => {
  try {
    const { _id, ...cleanPayload } = seedResumePayload;
    const resetDoc = await Resume.findOneAndUpdate(
      { slug: DEFAULT_SLUG },
      { $set: { ...cleanPayload, slug: DEFAULT_SLUG } },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json(resetDoc);
  } catch (error) {
    res.status(500).json({ message: "Failed to reset resume", error: error.message });
  }
};