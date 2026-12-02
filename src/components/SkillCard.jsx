
function SkillCard({ title, icon: Icon, items }) {
  return (
    <div className="skill-card">
      <div className="skill-card-heading">
        <div className="skill-card-icon">
          <Icon size={21} />
        </div>

        <h3>{title}</h3>
      </div>

      <div className="skill-list">
        {items.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default SkillCard;
