import image from '../assets/images/storage-concept.webp';
import { infrastructureCopy } from '../data/siteContent.js';
import './Sections.css';

export default function InfrastructureSection() {
  return (
    <section
      id="infrastructure"
      className="section section--ivory infrastructure-section"
      aria-labelledby="infrastructure-heading"
    >
      <div className="container split-grid">
        <figure>
          <img
            className="section-photo infrastructure-section__photo"
            src={image}
            width="1448"
            height="1086"
            loading="lazy"
            decoding="async"
            alt="Illustrative Zimele-branded self-bunded fuel storage tank."
          />
          <figcaption>Illustrative storage concept.</figcaption>
        </figure>
        <div className="section-copy infrastructure-section__copy">
          <p className="eyebrow">{infrastructureCopy.eyebrow}</p>
          <h2 id="infrastructure-heading">
            {infrastructureCopy.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p>{infrastructureCopy.body}</p>
          <ul className="infrastructure-features">
            {infrastructureCopy.features.map((feature) => (
              <li key={feature}>
                <span>{feature}</span>
                <span className="feature-dot" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
