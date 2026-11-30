import { modelCopy } from '../data/siteContent.js';
import image from '../assets/images/bulk-supply.webp';
import './Sections.css';

export default function ModelSection() {
  return (
    <section
      id="about"
      className="section section--ivory model-section"
      aria-labelledby="model-heading"
    >
      <div className="container split-grid">
        <div className="section-copy">
          <p className="eyebrow">{modelCopy.eyebrow}</p>
          <h2 id="model-heading">
            {modelCopy.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          {modelCopy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="facility">
            <span className="facility__number">60</span>
            <div>
              <span className="facility__label">Day facility</span>
              <span>Proposed mine settlement period</span>
            </div>
          </div>
        </div>
        <img
          className="section-photo model-section__photo"
          src={image}
          width="1536"
          height="1024"
          loading="lazy"
          decoding="async"
          alt="Illustrative Zimele-branded tanker at bulk fuel storage tanks."
        />
      </div>
    </section>
  );
}
