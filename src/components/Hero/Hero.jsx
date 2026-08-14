import { hero, kahunas } from "../../data/content";
import { publicUrl } from "../../utils/publicUrl";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg">
        <img
          className="hero__bg-img"
          src={publicUrl(hero.image)}
          alt={hero.imageAlt}
          fetchPriority="high"
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">Personal Training</p>
          <h1 className="hero__headline">{hero.headline}</h1>
          <p className="hero__subheadline">{hero.subheadline}</p>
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
        </div>
      </div>
    </section>
  );
}
