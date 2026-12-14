import { useCallback, useEffect, useRef, useState } from "react";
import { initialResumeData } from "./data/resumeData";
import ResumeHeader from "./components/ResumeHeader";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/resume";
const STORAGE_KEY = "gaurav_resume_cache_v1";

const normalizeResume = (data) => {
  const safe = data && typeof data === "object" ? data : {};
  const safeProfile =
    safe.profile && typeof safe.profile === "object" ? safe.profile : {};

  return {
    ...initialResumeData,
    ...safe,
    profile: {
      ...initialResumeData.profile,
      ...safeProfile,
      educationHistory:
        Array.isArray(safeProfile.educationHistory) &&
        safeProfile.educationHistory.length > 0
          ? safeProfile.educationHistory
          : initialResumeData.profile.educationHistory
    },
    links: {
      ...initialResumeData.links,
      ...(safe.links && typeof safe.links === "object" ? safe.links : {})
    },
    skills: Array.isArray(safe.skills) ? safe.skills : initialResumeData.skills,
    projects: Array.isArray(safe.projects)
      ? safe.projects
      : initialResumeData.projects,
    certifications: Array.isArray(safe.certifications)
      ? safe.certifications
      : initialResumeData.certifications,
    languages:
      Array.isArray(safe.languages) && safe.languages.length > 0
        ? safe.languages
        : initialResumeData.languages,
    hobbies: Array.isArray(safe.hobbies)
      ? safe.hobbies
      : initialResumeData.hobbies
  };
};

const readCachedResume = () => {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    return cached ? normalizeResume(JSON.parse(cached)) : initialResumeData;
  } catch {
    return initialResumeData;
  }
};

const writeCachedResume = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota/access errors
  }
};

export default function App() {
  const [resume, setResume] = useState(readCachedResume);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [newLanguage, setNewLanguage] = useState("");
  const [newHobby, setNewHobby] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const notifyTimerRef = useRef(null);

  const notify = useCallback((msg) => {
    setStatusMsg(msg);
    if (notifyTimerRef.current) {
      clearTimeout(notifyTimerRef.current);
    }
    notifyTimerRef.current = setTimeout(() => {
      setStatusMsg("");
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (notifyTimerRef.current) {
        clearTimeout(notifyTimerRef.current);
      }
    };
  }, []);

  const fetchResume = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = normalizeResume(await res.json());
      setResume(data);
      writeCachedResume(data);
    } catch {
      // Keep cached/default data when backend is offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResume();
  }, [fetchResume]);

  const persistResume = async (nextData, msg = "Saved!") => {
    const normalized = normalizeResume(nextData);
    setResume(normalized);
    writeCachedResume(normalized);

    try {
      const res = await fetch(API_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalized)
      });
      if (!res.ok) throw new Error("Save failed");
      const saved = normalizeResume(await res.json());
      setResume(saved);
      writeCachedResume(saved);
      notify(msg);
    } catch {
      notify("Saved locally (backend unavailable).");
    }
  };

  const handleSummaryChange = (summary) => {
    setResume((prev) => ({
      ...prev,
      profile: { ...prev.profile, summary }
    }));
  };

  const handleEducationHistoryChange = async (educationHistory) => {
    const primary = educationHistory[0];
    await persistResume(
      {
        ...resume,
        profile: {
          ...resume.profile,
          degree: primary?.program ?? resume.profile.degree,
          institution: primary?.institution ?? resume.profile.institution,
          educationHistory
        }
      },
      "Education updated."
    );
  };

  const handleAddSkill = async (skill) => {
    if (resume.skills.includes(skill)) return;
    await persistResume(
      { ...resume, skills: [...resume.skills, skill] },
      "Skill added."
    );
  };

  const handleRemoveSkill = async (skillToRemove) => {
    await persistResume(
      { ...resume, skills: resume.skills.filter((s) => s !== skillToRemove) },
      "Skill removed."
    );
  };

  const handleAddProject = async (project) => {
    await persistResume(
      { ...resume, projects: [...resume.projects, project] },
      "Project added."
    );
  };

  const handleDeleteProject = async (projectId, index) => {
    const filtered = resume.projects.filter((p, idx) =>
      p._id ? p._id !== projectId : idx !== index
    );
    await persistResume({ ...resume, projects: filtered }, "Project removed.");
  };

  const handleLanguageSubmit = async (e) => {
    e.preventDefault();
    const trimmed = newLanguage.trim();
    if (!trimmed || resume.languages.includes(trimmed)) return;
    await persistResume(
      { ...resume, languages: [...resume.languages, trimmed] },
      "Language added."
    );
    setNewLanguage("");
  };

  const handleRemoveLanguage = async (langToRemove) => {
    await persistResume(
      { ...resume, languages: resume.languages.filter((l) => l !== langToRemove) },
      "Language removed."
    );
  };

  const handleHobbySubmit = async (e) => {
    e.preventDefault();
    const trimmed = newHobby.trim();
    if (!trimmed || resume.hobbies.includes(trimmed)) return;
    await persistResume(
      { ...resume, hobbies: [...resume.hobbies, trimmed] },
      "Hobby added."
    );
    setNewHobby("");
  };

  const handleRemoveHobby = async (hobbyToRemove) => {
    await persistResume(
      { ...resume, hobbies: resume.hobbies.filter((h) => h !== hobbyToRemove) },
      "Hobby removed."
    );
  };

  const handleExportPdf = () => {
    if (isEditing) {
      setIsEditing(false);
    }
    const prevTitle = document.title;
    document.title = `${resume.profile.name} - Resume`;
    setTimeout(() => {
      window.print();
      document.title = prevTitle;
    }, 60);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = `${resume.profile.name} — Resume`;
    const shareText = `${resume.profile.name} | ${resume.profile.degree}\n${resume.profile.summary}\n${shareUrl}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl
        });
        notify("Resume shared!");
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }

    try {
      await navigator.clipboard.writeText(shareText);
      notify("Resume link & summary copied to clipboard!");
    } catch {
      notify(shareUrl);
    }
  };

  const handleResetDefault = async () => {
    try {
      const res = await fetch(`${API_URL}/reset`, { method: "POST" });
      if (!res.ok) throw new Error("Reset failed");
      const resetData = normalizeResume(await res.json());
      setResume(resetData);
      writeCachedResume(resetData);
      notify("Reset to default seeded data.");
    } catch {
      setResume(initialResumeData);
      writeCachedResume(initialResumeData);
      notify("Reset to local default data.");
    }
  };

  if (loading) {
    return <p className="status-text">Loading resume...</p>;
  }

  const midCertIndex = Math.ceil(resume.certifications.length / 2);
  const leftCerts = resume.certifications.slice(0, midCertIndex);
  const rightCerts = resume.certifications.slice(midCertIndex);

  return (
    <main className="resume-sheet">
      <ResumeHeader
        profile={resume.profile}
        links={resume.links}
        isEditing={isEditing}
        onToggleEdit={() => setIsEditing((prev) => !prev)}
        onSave={() => persistResume(resume, "Changes saved.")}
        onExportPdf={handleExportPdf}
        onShare={handleShare}
        onReset={handleResetDefault}
      />

      {statusMsg && <p className="status-banner no-print">{statusMsg}</p>}

      <EducationSection
        profile={resume.profile}
        isEditing={isEditing}
        onSummaryChange={handleSummaryChange}
        onEducationItemChange={handleEducationHistoryChange}
      />

      <SkillsSection
        skills={resume.skills}
        isEditing={isEditing}
        onAddSkill={handleAddSkill}
        onRemoveSkill={handleRemoveSkill}
      />

      <ProjectsSection
        projects={resume.projects}
        isEditing={isEditing}
        onAddProject={handleAddProject}
        onDeleteProject={handleDeleteProject}
      />

      <section className="resume-section">
        <h2>Certifications</h2>
        <div className="certs-two-col">
          <ul className="cert-list cert-col">
            {leftCerts.map((cert, index) => (
              <li key={`${cert.title}-${cert.issuer}-${index}`}>
                <a href={cert.url} target="_blank" rel="noreferrer">
                  {cert.title}
                </a>
                <span className="cert-issuer"> — {cert.issuer}</span>
              </li>
            ))}
          </ul>

          <ul className="cert-list cert-col">
            {rightCerts.map((cert, index) => (
              <li key={`${cert.title}-${cert.issuer}-${midCertIndex + index}`}>
                <a href={cert.url} target="_blank" rel="noreferrer">
                  {cert.title}
                </a>
                <span className="cert-issuer"> — {cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="resume-section two-col-section">
        <div>
          <h2>Languages</h2>
          <div className="inline-text-list">
            {resume.languages.map((lang, idx) => (
              <span key={lang} className="inline-text-item">
                {idx > 0 && <span className="sep"> • </span>}
                {lang}
                {isEditing && (
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => handleRemoveLanguage(lang)}
                    aria-label={`Remove ${lang}`}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>

          {isEditing && (
            <form onSubmit={handleLanguageSubmit} className="inline-form">
              <input
                type="text"
                placeholder="Add language..."
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value)}
              />
              <button type="submit">Add</button>
            </form>
          )}
        </div>

        <div>
          <h2>Hobbies</h2>
          <div className="inline-text-list">
            {resume.hobbies.map((hobby, idx) => (
              <span key={hobby} className="inline-text-item">
                {idx > 0 && <span className="sep"> • </span>}
                {hobby}
                {isEditing && (
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => handleRemoveHobby(hobby)}
                    aria-label={`Remove ${hobby}`}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>

          {isEditing && (
            <form onSubmit={handleHobbySubmit} className="inline-form">
              <input
                type="text"
                placeholder="Add hobby..."
                value={newHobby}
                onChange={(e) => setNewHobby(e.target.value)}
              />
              <button type="submit">Add</button>
            </form>
          )}
        </div>
      </section>

      <footer className="resume-footer">
        <p className="no-print">
          © {new Date().getFullYear()} {resume.profile.name} • Built with MERN Stack
        </p>
        <p className="footer-note">
          I hereby declare that the information furnished above is true to the best of my knowledge.
        </p>
      </footer>
    </main>
  );
}