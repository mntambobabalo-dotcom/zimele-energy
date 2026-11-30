import { processSteps } from '../data/siteContent.js';
import './Sections.css';

export default function ProcessSection() {
  return (
    <section
      id="model"
      className="section section--charcoal process-section"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <p className="eyebrow">How it works</p>
        <h2 id="process-heading">
          <span>Fuel for the journey.</span>
          <span>A clear path to settlement.</span>
        </h2>
        <ol className="process-list">
          {processSteps.map((step) => (
            <li key={step.number}>
              <span className="process-list__number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="process-section__note">
          Proposed operating model · Participation and facility terms subject to agreement.
        </p>
      </div>
    </section>
  );
}
