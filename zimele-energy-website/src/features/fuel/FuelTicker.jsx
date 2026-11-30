import { useState } from 'react';
import { formatFuelPrice } from '../../lib/fuel.js';
import './Fuel.css';

export default function FuelTicker({ feed, onOpen }) {
  const [paused, setPaused] = useState(false);
  const entries = feed.prices.length
    ? feed.prices.map(
        (price) =>
          `Diesel ${price.grade} · ${price.region} · ${formatFuelPrice(price.priceZarPerLitre)}/ℓ${price.stale ? ' · Previous update' : ''}`,
      )
    : ['Diesel 50ppm · View latest prices', 'Diesel 500ppm · View latest prices'];
  entries.push('Diesel access. Shared progress.');
  return (
    <div className={`fuel-ticker ${paused ? 'fuel-ticker--paused' : ''}`} aria-label="Fuel updates">
      <div className="container fuel-ticker__inner">
        <span className="fuel-ticker__label">Fuel update</span>
        <button
          type="button"
          className="fuel-ticker__feed"
          onClick={onOpen}
          aria-label="View diesel price information"
        >
          <span className="fuel-ticker__track">
            <span>
              {entries.map((entry) => (
                <span className="fuel-ticker__item" key={entry}>
                  {entry}
                </span>
              ))}
            </span>
            <span aria-hidden="true">
              {entries.map((entry) => (
                <span className="fuel-ticker__item" key={entry}>
                  {entry}
                </span>
              ))}
            </span>
          </span>
        </button>
        <span className="fuel-ticker__region">South Africa</span>
        <button
          type="button"
          className="fuel-ticker__pause"
          aria-label={paused ? 'Resume fuel ticker' : 'Pause fuel ticker'}
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <span className="play-mark" /> : <span className="pause-mark" />}
        </button>
      </div>
    </div>
  );
}
