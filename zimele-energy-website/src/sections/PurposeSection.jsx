import image from '../assets/images/depot.webp';
import { purposeCopy } from '../data/siteContent.js';
import './Sections.css';

export default function PurposeSection() {
  return (
    <section
      id="purpose"
      className="section section--charcoal purpose-section"
      aria-labelledby="purpose-heading"
    >
      <div className="container split-grid">
        <div className="section-copy">
          <p className="eyebrow">{purposeCopy.eyebrow}</p>
          <h2 id="purpose-heading">
            {purposeCopy.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p>{purposeCopy.body}</p>
          <p className="purpose-section__closing">{purposeCopy.closing}</p>
        </div>
        <img
          className="section-photo purpose-section__photo"
          src={image}
          width="1536"
          height="1024"
          loading="lazy"
          decoding="async"
          alt="Illustrative Zimele-branded fuel storage depot in warm evening light."
        />
      </div>
    </section>
  );
}
