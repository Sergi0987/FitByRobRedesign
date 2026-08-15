import { hero, kahunas } from "../../data/content";
import { publicUrl } from "../../utils/publicUrl";
import "./Hero.css";

// Breaks the headline after each sentence so every statement gets its own
// line, while the CMS field stays a single plain string Rob can edit.
function headlineLines(text) {
  const matches = text.match(/[^.!?]+[.!?]*/g);
  if (!matches) return [text];
  return matches.map((line) => line.trim()).filter(Boolean);
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg">
        <img
          className="hero__photo"
          src={publicUrl(hero.image)}
          alt={hero.imageAlt}
          fetchPriority="high"
        />
        <span className="hero__scrim" aria-hidden="true" />
      </div>

      <h1 className="hero__headline">
        {headlineLines(hero.headline).map((line, index) => (
          // Trailing space keeps the accessible name readable as
          // "Get stronger. Move better. Stay consistent." rather than one run-on word.
          <span className="hero__headline-line" key={index}>
            {line}{" "}
          </span>
        ))}
      </h1>

      <div className="hero__cta-group">
        <a href={hero.ctaTarget} className="btn btn-primary hero__cta">
          {hero.ctaLabel}
        </a>
        <a
          href={kahunas.href}
          className="btn btn-outline-dark hero__cta"
          target="_blank"
          rel="noreferrer noopener"
        >
          {kahunas.label}
        </a>
      </div>
    </section>
  );
}
