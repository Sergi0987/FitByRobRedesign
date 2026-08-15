import { useState } from "react";
import { services } from "../../data/content";
import "./Services.css";

export default function Services() {
  // First panel starts open so the section never reads as an empty list.
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="services" className="section services reveal">
      <div className="container">
        <div className="services__header">
          <div className="section-mark" aria-hidden="true" />
          <h2 className="services__heading">Services</h2>
        </div>

        {/* Expanding panels: one open at a time, click again to close. */}
        <ul className="services__list">
          {services.map((service, index) => {
            const isOpen = openIndex === index;
            const triggerId = `service-trigger-${index}`;
            const panelId = `service-panel-${index}`;

            return (
              <li
                className={`service-panel ${isOpen ? "is-open" : ""}`}
                key={service.id || service.title || index}
              >
                <h3 className="service-panel__heading">
                  <button
                    type="button"
                    className="service-panel__trigger"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="service-panel__title">{service.title}</span>
                    <span className="service-panel__icon" aria-hidden="true" />
                  </button>
                </h3>

                {/* No role="region" here: six panels would flood the landmark
                    list. The trigger's aria-controls still ties them together. */}
                <div className="service-panel__content" id={panelId}>
                  <div className="service-panel__inner">
                    <p className="service-panel__description">{service.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
