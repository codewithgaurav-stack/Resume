import { useState } from "react";

export default function ProjectsSection({
  projects = [],
  isEditing,
  onAddProject,
  onDeleteProject
}) {
  const [name, setName] = useState("");
  const [stackText, setStackText] = useState("");
  const [description, setDescription] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;

    const stack = stackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    await onAddProject({
      name: name.trim(),
      stack,
      description: description.trim(),
      githubUrl: githubUrl.trim(),
      liveUrl: liveUrl.trim()
    });

    setName("");
    setStackText("");
    setDescription("");
    setGithubUrl("");
    setLiveUrl("");
  };

  return (
    <section className="resume-section">
      <h2>Projects</h2>

      <div className="projects-list">
        {projects.map((project, index) => {
          const stackItems = Array.isArray(project.stack)
            ? project.stack.slice(0, 5)
            : String(project.stack || "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
                .slice(0, 5);

          return (
            <div
              key={project._id || `${project.name}-${index}`}
              className="project-entry"
            >
              <h3 className="project-title">{project.name}</h3>

              <div className="project-stack-row">
                <div className="project-stack-left">
                  <strong>Stack:</strong>{" "}
                  {stackItems.length > 0 ? stackItems.join(" • ") : "MERN"}
                </div>

                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                  {project.githubUrl && project.liveUrl && (
                    <span className="sep">|</span>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live Demo
                    </a>
                  )}
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => onDeleteProject(project._id, index)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>

              {project.description && (
                <p className="project-desc">{project.description}</p>
              )}
            </div>
          );
        })}
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="add-project-form">
          <input
            type="text"
            placeholder="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Stack (comma separated, e.g. MongoDB, Express.js, React, Node.js)"
            value={stackText}
            onChange={(e) => setStackText(e.target.value)}
          />
          <input
            type="text"
            placeholder="GitHub URL"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
          />
          <input
            type="text"
            placeholder="Live URL"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
          />
          <textarea
            rows={2}
            placeholder="Project description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">Add Project</button>
        </form>
      )}
    </section>
  );
}