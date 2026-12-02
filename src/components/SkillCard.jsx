
function SkillCard({ title, icon: Icon, items }) {
  const headingId = `skill-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <article
      className="skill-card"
      aria-labelledby={headingId}
    >
      <div className="skill-card-heading">
        <div className="skill-card-icon" aria-hidden="true">
          <Icon size={21} />
        </div>

        <h3 id={headingId}>{title}</h3>
      </div>

      <div
        className="skill-list"
        aria-label={`${title} skills`}
      >
        {items.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default SkillCard;