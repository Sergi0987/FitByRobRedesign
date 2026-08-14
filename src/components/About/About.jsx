import { about } from "../../data/content";
import { publicUrl } from "../../utils/publicUrl";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about reveal">
      <div className="about__bg">
        <img
          className="about__bg-img"
          src={publicUrl(about.image)}
          alt={about.imageAlt}
          loading="lazy"
        />
        <div className="about__scrim" aria-hidden="true" />
      </div>

      <div className="container about__inner">
        <div className="about__content">
          <p className="eyebrow about__eyebrow">Meet Your Trainer</p>
          <h2 className="about__heading">{about.heading}</h2>

          {about.bio.map((paragraph, index) => (
            <p key={index} className="about__paragraph">
              {paragraph}
            </p>
          ))}

          <dl className="about__focus-list">
            {about.focusAreas.map((item) => (
              <div className="about__focus-item" key={item.label}>
                <dt className="about__focus-label">{item.label}</dt>
                <dd className="about__focus-detail">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
