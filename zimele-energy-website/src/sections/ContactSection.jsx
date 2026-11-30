import Button from '../components/ui/Button.jsx';
import mineImage from '../assets/images/bulk-supply.webp';
import fleetImage from '../assets/images/fuel-tanker-queue.webp';
import './Sections.css';
import './ContactSection.css';

const enquiries = [
  {
    type: 'mine',
    title: 'For mine operators',
    body: 'Explore bulk diesel supply, on-site storage and controlled fuel access for participating transporters.',
    action: 'Enquire for a mine',
    image: mineImage,
  },
  {
    type: 'trucking',
    title: 'Diesel access for trucking companies',
    body: 'Find out how your fleet could access Zimele’s diesel through a participating mine.',
    action: 'Enquire for a fleet',
    image: fleetImage,
  },
];

export default function ContactSection({ onEnquiry }) {
  return (
    <section
      id="contact"
      className="section section--ivory partnership-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <h2 id="contact-heading">Work with Zimele</h2>
        <div className="partnership-cards">
          {enquiries.map((enquiry) => (
            <article className="partnership-card" key={enquiry.type}>
              <div className="partnership-card__copy">
                <h3>{enquiry.title}</h3>
                <p>{enquiry.body}</p>
                <Button onClick={() => onEnquiry(enquiry.type)}>{enquiry.action}</Button>
              </div>
              <img src={enquiry.image} alt="" width="400" height="500" loading="lazy" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
