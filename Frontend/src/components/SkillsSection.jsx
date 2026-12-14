import { useState } from "react";

const CATEGORY_OPTIONS = [
  {
    value: "Core / Role",
    label: "Core / Role",
    column: "left",
    defaultSkills: [
      "Full-Stack",
      "MERN Stack",
      "Full-Stack Developer",
      "Web Development",
      "Software Engineering",
      "JavaScript (ES6+)"
    ]
  },
  {
    value: "Frontend",
    label: "Frontend",
    column: "left",
    defaultSkills: [
      "React.js",
      "Vite",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI",
      "State Management"
    ]
  },
  {
    value: "Backend & APIs",
    label: "Backend & APIs",
    column: "left",
    defaultSkills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT / Auth",
      "OTP Authentication",
      "WebSockets",
      "CRUD",
      "Nodemailer"
    ]
  },
  {
    value: "Database & Cloud",
    label: "Database & Cloud",
    column: "right",
    defaultSkills: [
      "MongoDB",
      "MongoDB Atlas",
      "Mongoose",
      "MySQL",
      "Render",
      "Cloudinary"
    ]
  },
  {
    value: "CS & Problem Solving",
    label: "CS & Problem Solving",
    column: "right",
    defaultSkills: [
      "Java",
      "Python",
      "C",
      "Data Structures & Algorithms (DSA)",
      "OOP",
      "System Design basics",
      "Problem Solving"
    ]
  },
  {
    value: "Tools & AI/Dev",
    label: "Tools & AI/Dev",
    column: "right",
    defaultSkills: ["Git & GitHub", "AST Parsing", "GraphRAG"]
  }
];

const CATEGORY_STORAGE_KEY = "gaurav_skill_category_map_v1";

const readCategoryMap = () => {
  try {
    const raw = localStorage.getItem(CATEGORY_STORAGE_KEY);
    return raw && typeof JSON.parse(raw) === "object" ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const writeCategoryMap = (map) => {
  try {
    localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
};

const inferDefaultCategory = (skill) => {
  const matched = CATEGORY_OPTIONS.find((cat) =>
    cat.defaultSkills.includes(skill)
  );
  return matched ? matched.value : "Tools & AI/Dev";
};

export default function SkillsSection({
  skills = [],
  isEditing,
  onAddSkill,
  onRemoveSkill
}) {
  const [newSkill, setNewSkill] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Frontend");
  const [categoryMap, setCategoryMap] = useState(readCategoryMap);

  const getSkillCategory = (skill) => {
    if (categoryMap[skill]) return categoryMap[skill];
    return inferDefaultCategory(skill);
  };

  const buildRowsForColumn = (colName) => {
    return CATEGORY_OPTIONS.filter((cat) => cat.column === colName)
      .map((cat) => ({
        label: cat.label,
        items: skills.filter((s) => getSkillCategory(s) === cat.value)
      }))
      .filter((row) => row.items.length > 0);
  };

  const leftRows = buildRowsForColumn("left");
  const rightRows = buildRowsForColumn("right");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (!trimmed) return;

    const nextMap = { ...categoryMap, [trimmed]: selectedCategory };
    setCategoryMap(nextMap);
    writeCategoryMap(nextMap);

    await onAddSkill(trimmed);
    setNewSkill("");
  };

  const handleRemove = async (skill) => {
    const nextMap = { ...categoryMap };
    delete nextMap[skill];
    setCategoryMap(nextMap);
    writeCategoryMap(nextMap);

    await onRemoveSkill(skill);
  };

  const renderColumn = (rows, colKey) => (
    <div key={colKey} className="skill-col">
      {rows.map((row) => (
        <div key={row.label} className="skill-category-row">
          <span className="skill-category-label">{row.label}: </span>
          <span className="skill-inline-list">
            {row.items.map((skill, idx) => (
              <span key={skill} className="skill-inline-item">
                {idx > 0 && " • "}
                {skill}
                {isEditing && (
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => handleRemove(skill)}
                    aria-label={`Remove ${skill}`}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section className="resume-section">
      <h2>Technical Skills</h2>

      <div className="skills-two-col">
        {renderColumn(leftRows, "left")}
        {renderColumn(rightRows, "right")}
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="inline-form">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Choose skill section"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Add skill..."
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
          />

          <button type="submit">Add Skill</button>
        </form>
      )}
    </section>
  );
}