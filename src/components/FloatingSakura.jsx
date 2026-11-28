import "./FloatingSakura.css";

const petals = Array.from({ length: 32 }, (_, i) => ({
  x: (i * 37.7) % 100,
  size: 5 + (i * 7) % 10,
  duration: 12 + (i * 3) % 15,
  delay: -(i * 2.7),
  drift: 50 + (i * 17) % 180,
  rotation: 180 + (i * 53) % 540,
  opacity: 0.2 + (i % 5) * 0.12,
  blur: i % 5 === 0 ? 2 : 0,
}));

export default function FloatingSakura() {
  return (
    <div className="floating-sakura" aria-hidden="true">
      <div className="sakura-atmosphere" />

      <div className="sakura-engraving">
        <img
          src="/artwork/sakura.png"
          alt=""
          draggable={false}
        />
      </div>

      {petals.map((petal, index) => (
        <span
          key={index}
          className="sakura-petal"
          style={{
            "--x": `${petal.x}%`,
            "--size": `${petal.size}px`,
            "--duration": `${petal.duration}s`,
            "--delay": `${petal.delay}s`,
            "--drift": `${petal.drift}px`,
            "--rotation": `${petal.rotation}deg`,
            "--opacity": petal.opacity,
            "--blur": `${petal.blur}px`,
          }}
        >
          <span className="sakura-petal-shape" />
        </span>
      ))}
    </div>
  );
}
