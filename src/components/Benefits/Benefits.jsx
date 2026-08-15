import { benefits } from "../../data/content";
import "./Benefits.css";

export default function Benefits() {
  return (
    <section className="section benefits reveal">
      <div className="container benefits__inner">
        {/* Header pins while the reasons scroll past it */}
        <div className="benefits__header">
          <div className="section-mark" aria-hidden="true" />
          <h2 className="benefits__heading">{benefits.heading}</h2>
        </div>

        <ul className="benefits__list">
          {benefits.items.map((item) => (
            <li className="benefit-row" key={item.title}>
              <span className="benefit-row__plate" aria-hidden="true" />
              <div className="benefit-row__body">
                <h3 className="benefit-row__title">{item.title}</h3>
                <p className="benefit-row__description">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
