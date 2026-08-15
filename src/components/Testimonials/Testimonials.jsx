import { useEffect, useState } from "react";
// testimonials + transformations imports kept alongside the commented-out
// sections below (re-enable when those sections come back)
import { gallery /* , testimonials, transformations */ } from "../../data/content";
import { publicUrl } from "../../utils/publicUrl";
// PlaceholderImage is used only by the commented-out Photo helper below
// import PlaceholderImage from "../shared/PlaceholderImage";
import "./Testimonials.css";

/* Used only by the commented-out testimonials section below; restore
   alongside it.
function Stars({ rating }) {
  return (
    <div className="testimonial-card__stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index} aria-hidden="true">
          {index < rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}
*/

/* Used only by the commented-out testimonials/transformations sections below;
   restore alongside them (and re-enable the PlaceholderImage import).
function Photo({ src, alt, label, aspect, className }) {
  if (!src) {
    return <PlaceholderImage label={label} aspect={aspect} className={className} />;
  }
  return (
    <img
      src={publicUrl(src)}
      alt={alt}
      className={className}
      style={{
        aspectRatio: aspect,
        objectFit: "cover",
        padding: 0,
        borderRadius: "var(--radius-sm)",
      }}
    />
  );
}
*/

/**
 * Session picker: one large stage with a thumbnail strip beneath it, in the
 * spirit of a fighting-game character select. Selection is React state so it
 * works with any number of CMS photos; the radios keep it keyboard-operable
 * and announce as a proper group to screen readers.
 */
// How long each photo holds before advancing, and the longer hold given to a
// photo the visitor picked themselves.
const AUTOPLAY_MS = 5000;
const AFTER_CLICK_MS = 9000;

function SessionSelect({ items }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [delay, setDelay] = useState(AUTOPLAY_MS);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Never auto-advance for visitors who asked for reduced motion.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Re-armed on every change of active/delay, so a manual pick restarts the
  // clock at the longer interval and the next auto step returns to the base.
  useEffect(() => {
    if (paused || reduceMotion || items.length < 2) return undefined;

    const timer = setTimeout(() => {
      setActive((index) => (index + 1) % items.length);
      setDelay(AUTOPLAY_MS);
    }, delay);

    return () => clearTimeout(timer);
  }, [active, paused, delay, reduceMotion, items.length]);

  if (items.length === 0) return null;

  const current = items[Math.min(active, items.length - 1)];

  const select = (index) => {
    setActive(index);
    setDelay(AFTER_CLICK_MS);
  };

  return (
    <div
      className="sessions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <figure className="sessions__stage">
        {/* All frames stay mounted and cross-fade, so switching never flashes.
            Each frame pairs a blurred cover layer (fills the wide stage) with
            the photo itself contained, so nothing gets cropped. */}
        {items.map((item, index) => (
          <div
            key={index}
            className={`sessions__frame ${index === active ? "is-active" : ""}`}
            aria-hidden={index === active ? undefined : "true"}
          >
            <img className="sessions__frame-fill" src={publicUrl(item.photo)} alt="" />
            <img
              className="sessions__frame-img"
              src={publicUrl(item.photo)}
              alt={index === active ? item.caption || "Rob training a client" : ""}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
        <span className="sessions__scrim" aria-hidden="true" />
        <figcaption className="sessions__caption">
          <span className="sessions__index" aria-hidden="true">
            {String(active + 1).padStart(2, "0")}
          </span>
          <span className="sessions__caption-text">{current.caption}</span>
        </figcaption>
      </figure>

      <fieldset className="sessions__picker">
        <legend className="visually-hidden">Choose a training session photo</legend>
        <ul className="sessions__thumbs">
          {items.map((item, index) => (
            <li className="sessions__thumb" key={index}>
              <input
                className="sessions__radio"
                type="radio"
                name="session-photo"
                id={`session-photo-${index}`}
                checked={active === index}
                onChange={() => select(index)}
              />
              <label className="sessions__label" htmlFor={`session-photo-${index}`}>
                <img src={publicUrl(item.photo)} alt="" loading="lazy" />
                <span className="visually-hidden">
                  {item.caption || `Session photo ${index + 1}`}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="results" className="section testimonials reveal">
      <div className="container">
        <div className="testimonials__header">
          <div className="section-mark" aria-hidden="true" />
          <h2 className="testimonials__heading">{gallery.heading}</h2>
          <p className="testimonials__subheading">{gallery.subheading}</p>
        </div>

        <SessionSelect items={gallery.items.filter((item) => item.photo)} />

        {/* Before/After transformations section removed at client's request.
            To restore it: uncomment this block, re-enable the `transformations`
            import above, and re-enable its entry in public/admin/config.yml.

        <div className="transformations reveal">
          <h3 className="transformations__heading">{transformations.heading}</h3>
          <p className="transformations__subheading">{transformations.subheading}</p>

          <ul className="transformations__grid">
            {transformations.items.map((item, index) => (
              <li className="transformation-card" key={index}>
                {!item.beforePhoto && !item.afterPhoto && (
                  <span className="testimonial-card__flag">Placeholder</span>
                )}
                <div className="transformation-card__photos">
                  <Photo
                    src={item.beforePhoto}
                    alt={`${item.name} before`}
                    label="Before"
                    aspect="3 / 4"
                    className="transformation-card__photo"
                  />
                  <span className="transformation-card__arrow" aria-hidden="true">
                    →
                  </span>
                  <Photo
                    src={item.afterPhoto}
                    alt={`${item.name} after`}
                    label="After"
                    aspect="3 / 4"
                    className="transformation-card__photo"
                  />
                </div>
                <p className="transformation-card__name">{item.name}</p>
              </li>
            ))}
          </ul>
        </div>
        */}

        {/* Testimonials section hidden for now at client's request (no real
            testimonials yet). To restore it: uncomment this block, the Stars
            component, and re-enable the `testimonials` import above.

        <div className="testimonials__sub">
          <h3 className="testimonials__sub-heading">{testimonials.heading}</h3>
          <p className="testimonials__sub-subheading">{testimonials.subheading}</p>
        </div>

        <ul className="testimonials__grid">
          {testimonials.items.map((item, index) => (
            <li className="testimonial-card" key={index}>
              {!item.photo && <span className="testimonial-card__flag">Placeholder</span>}
              <Photo
                src={item.photo}
                alt={`${item.name}`}
                label="Photo"
                aspect="1 / 1"
                className="testimonial-card__avatar"
              />
              <Stars rating={item.rating} />
              <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
              <p className="testimonial-card__name">
                {item.name}, {item.age}
              </p>
              <p className="testimonial-card__detail">{item.detail}</p>
            </li>
          ))}
        </ul>
        */}
      </div>
    </section>
  );
}
