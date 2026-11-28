import { useEffect, useRef } from "react";
import "./SamuraiArtwork.css";

const petals = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: -(i * 1.7),
  duration: 7 + (i % 6),
  size: 3 + (i % 5),
  drift: 25 + (i * 13) % 90
}));

export default function SamuraiArtwork() {
  const artworkRef = useRef(null);

  useEffect(() => {
    const element = artworkRef.current;
    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function move(event) {
      if (motion.matches || !element) return;

      const x = (event.clientX / window.innerWidth - 0.5) * 14;
      const y = (event.clientY / window.innerHeight - 0.5) * 10;

      element.style.setProperty("--parallax-x", `${x}px`);
      element.style.setProperty("--parallax-y", `${y}px`);
    }

    window.addEventListener("pointermove", move, { passive: true });

    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={artworkRef}
      className="samurai-artwork"
      aria-hidden="true"
    >
      <div className="samurai-parallax">
        <div className="samurai-aura" />

        <div className="samurai-visual">
          <img
            className="samurai-image"
            src="/artwork/samurai.png"
            alt=""
            draggable={false}
          />

          <div className="samurai-glitch" />
          <div className="samurai-scanlines" />
        </div>

        <div className="samurai-petals">
          {petals.map((petal, index) => (
            <span
              key={index}
              style={{
                "--x": `${petal.x}%`,
                "--delay": `${petal.delay}s`,
                "--duration": `${petal.duration}s`,
                "--size": `${petal.size}px`,
                "--drift": `${petal.drift}px`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
