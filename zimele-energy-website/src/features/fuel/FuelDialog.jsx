import { useState } from 'react';
import Dialog from '../../components/ui/Dialog.jsx';
import Button from '../../components/ui/Button.jsx';
import { siteConfig } from '../../config/siteConfig.js';
import { formatFuelDate, formatFuelPrice } from '../../lib/fuel.js';
import './Fuel.css';

export default function FuelDialog({ open, onClose, feed, onContact }) {
  const [region, setRegion] = useState('coastal');
  const prices = feed.prices.filter((price) => price.region === region);
  return (
    <Dialog open={open} onClose={onClose} title="Latest diesel prices">
      <p>Wholesale reference prices in rand per litre. A supplier’s quote may differ.</p>
      <div className="fuel-regions" role="group" aria-label="Fuel pricing region">
        {['coastal', 'inland'].map((value) => (
          <button
            type="button"
            key={value}
            aria-pressed={region === value}
            onClick={() => setRegion(value)}
          >
            {value === 'coastal' ? 'Coastal' : 'Inland'}
          </button>
        ))}
      </div>
      <div className="fuel-quotes" aria-live="polite">
        {feed.status === 'loading' ? (
          <p role="status">Checking the latest update…</p>
        ) : prices.length ? (
          prices.map((price) => (
            <article className="fuel-quote" key={`${price.grade}-${price.region}`}>
              <h3>Diesel {price.grade}</h3>
              <strong>
                {formatFuelPrice(price.priceZarPerLitre)}
                <small>/ℓ</small>
              </strong>
              <p>
                {price.stale ? 'Previous published update · ' : 'Effective '}
                {formatFuelDate(price.effectiveDate)}
              </p>
              <a href={price.sourceUrl} target="_blank" rel="noreferrer">
                View source <span className="sr-only">(opens a new tab)</span>
              </a>
            </article>
          ))
        ) : (
          <p className="fuel-empty" role="status">
            {feed.status === 'error'
              ? 'The price update is temporarily unavailable.'
              : 'A verified price update is not available yet.'}{' '}
            Please request a current quote.
          </p>
        )}
      </div>
      <a
        className="text-link"
        href={siteConfig.fuel.officialSourceUrl}
        target="_blank"
        rel="noreferrer"
      >
        Official fuel price information <span className="sr-only">(opens a new tab)</span>
      </a>
      <Button dark onClick={onContact} className="fuel-contact">
        Discuss your requirements
      </Button>
    </Dialog>
  );
}
