export default function ResumeHeader({
  profile,
  links,
  isEditing,
  onToggleEdit,
  onSave,
  onExportPdf,
  onShare,
  onReset
}) {
  const contactItems = [
    profile?.phone,
    profile?.email,
    profile?.location
  ].filter(Boolean);

  const linkItems = [
    links?.github && { label: "GitHub", href: links.github },
    links?.linkedin && { label: "LinkedIn", href: links.linkedin },
    links?.x && { label: "X", href: links.x },
    links?.leetcode && { label: "LeetCode", href: links.leetcode },
    links?.neetcode && { label: "NeetCode", href: links.neetcode }
  ].filter(Boolean);

  return (
    <header className="resume-header">
      <div className="header-top-bar no-print">
        <div className="action-buttons">
          <button type="button" onClick={onToggleEdit}>
            {isEditing ? "Done" : "Edit"}
          </button>
          {isEditing && (
            <button type="button" onClick={onSave}>
              Save
            </button>
          )}
          <button type="button" onClick={onExportPdf}>
            Export PDF
          </button>
          <button type="button" onClick={onShare}>
            Share
          </button>
          <button type="button" onClick={onReset}>
            Reset
          </button>
        </div>
      </div>

      <h1>{profile?.name || "Gaurav Kumar"}</h1>

      <div className="contact-row">
        {contactItems.map((item, idx) => (
          <span key={`${item}-${idx}`}>
            {idx > 0 && <span className="sep"> • </span>}
            <span>{item}</span>
          </span>
        ))}
      </div>

      <div
        className="header-links-center"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.35rem",
          marginTop: "0.22rem",
          width: "100%",
          textAlign: "center"
        }}
      >
        {linkItems.map((item, idx) => (
          <span key={item.label}>
            {idx > 0 && <span className="sep"> | </span>}
            <a href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          </span>
        ))}
      </div>
    </header>
  );
}