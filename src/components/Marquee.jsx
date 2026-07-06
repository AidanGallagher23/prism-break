// Infinite marquee divider strip. Pure CSS animation; GSAP not needed.
export default function Marquee({ items, reverse = false, color }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div
        className={`marquee-track display ${reverse ? "is-reverse" : ""}`}
        style={color ? { color } : undefined}
      >
        {row.map((item, i) => (
          <span key={i}>
            {item}
            <em className="marquee-dot">◆</em>
          </span>
        ))}
      </div>
    </div>
  );
}
