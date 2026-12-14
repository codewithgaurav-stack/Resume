export default function EducationSection({
  profile,
  isEditing,
  onSummaryChange,
  onEducationItemChange
}) {
  const educationList =
    Array.isArray(profile?.educationHistory) &&
    profile.educationHistory.length > 0
      ? profile.educationHistory
      : [
          {
            id: "btech",
            level: "B.Tech (CSE)",
            program:
              profile?.degree ||
              "B.Tech in Computer Science and Engineering (2024–2028)",
            institution:
              profile?.institution ||
              "Shri Phanishwar Nath Renu Engineering College (SPNREC), Araria, Bihar",
            score: ""
          },
          {
            id: "class-12",
            level: "Class XII (11th & 12th)",
            program: "Higher Secondary (11th & 12th)",
            institution: "+SS High School, Sono, Jamui",
            score: "75%"
          },
          {
            id: "class-10",
            level: "Class X (10th)",
            program: "Matriculation (10th)",
            institution: "UHS Lakraha, Sono, Jamui",
            score: "84%"
          }
        ];

  const btechItem = educationList[0] || {};
  const interItem = educationList[1] || {};
  const tenthItem = educationList[2] || {};

  const handleItemUpdate = (index, field, value) => {
    const updated = educationList.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    );
    if (onEducationItemChange) {
      onEducationItemChange(updated);
    }
  };

  return (
    <section className="resume-section">
      <h2>Summary & Education</h2>

      {isEditing ? (
        <div className="education-edit-list">
          {educationList.map((item, idx) => (
            <div key={item.id || idx} className="education-edit-card">
              <input
                type="text"
                value={item.program ?? ""}
                onChange={(e) => handleItemUpdate(idx, "program", e.target.value)}
                placeholder="Degree / Class"
              />
              <input
                type="text"
                value={item.institution ?? ""}
                onChange={(e) =>
                  handleItemUpdate(idx, "institution", e.target.value)
                }
                placeholder="College / School Name"
              />
              <input
                type="text"
                value={item.score ?? ""}
                onChange={(e) => handleItemUpdate(idx, "score", e.target.value)}
                placeholder="Score / CGPA"
              />
            </div>
          ))}
        </div>
      ) : (
        <ul className="education-list">
          <li className="education-row">
            <span className="education-left">
              <strong>{btechItem.program}</strong>
              {btechItem.institution ? ` — ${btechItem.institution}` : ""}
            </span>
            {btechItem.score && (
              <span className="education-right">{btechItem.score}</span>
            )}
          </li>

          <li className="education-row">
            <span className="education-left">
              <strong>12th (Intermediate):</strong>{" "}
              {interItem.institution || "+SS High School, Sono, Jamui"}
              {interItem.score ? ` (${interItem.score})` : ""}
              <span className="sep"> • </span>
              <strong>10th (Matriculation):</strong>{" "}
              {tenthItem.institution || "UHS Lakraha, Sono, Jamui"}
              {tenthItem.score ? ` (${tenthItem.score})` : ""}
            </span>
          </li>
        </ul>
      )}

      {isEditing ? (
        <textarea
          rows={2}
          className="full-width"
          value={profile?.summary ?? ""}
          onChange={(e) => onSummaryChange(e.target.value)}
          placeholder="Summary..."
        />
      ) : (
        profile?.summary && <p className="summary-text">{profile.summary}</p>
      )}
    </section>
  );
}