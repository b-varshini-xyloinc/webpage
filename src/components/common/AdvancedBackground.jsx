import "./AdvancedBackground.css";

function AdvancedBackground() {
  return (
    <div className="advanced-animated-background" aria-hidden="true">
      <span className="advanced-aurora advanced-aurora-one" />
      <span className="advanced-aurora advanced-aurora-two" />
      <span className="advanced-grid" />
      <span className="advanced-beam advanced-beam-one" />
      <span className="advanced-beam advanced-beam-two" />
      <span className="advanced-glow advanced-glow-one" />
      <span className="advanced-glow advanced-glow-two" />
      <span className="advanced-glow advanced-glow-three" />
      <span className="advanced-orbit advanced-orbit-one" />
      <span className="advanced-orbit advanced-orbit-two" />
      {Array.from({ length: 16 }, (_, index) => (
        <span
          className="advanced-particle"
          key={index}
          style={{
            "--particle-index": index,
            "--particle-duration": `${7 + (index % 5) * 1.2}s`,
            "--particle-delay": `${index * -0.8}s`
          }}
        />
      ))}
    </div>
  );
}

export default AdvancedBackground;
