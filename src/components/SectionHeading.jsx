
function SectionHeading({ label, title }) {
  return (
    <div className="section-heading">
      <span className="section-label" aria-hidden="true">
        {label}
      </span>

      <h2 className="section-title">
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;
