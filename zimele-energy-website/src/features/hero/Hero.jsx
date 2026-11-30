import { useState } from 'react';
import Header from '../../components/layout/Header.jsx';
import Button from '../../components/ui/Button.jsx';
import Arrow from '../../components/ui/Arrow.jsx';
import { heroCopy, heroSlides } from '../../data/siteContent.js';
import { siteConfig } from '../../config/siteConfig.js';
import { useCarousel } from '../../hooks/useCarousel.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import './Hero.css';

export default function Hero({ onMenu, onContact, modalOpen }) {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const playing = !paused && !reducedMotion && !focused && !hovered && !modalOpen;
  const { index, goTo } = useCarousel(heroSlides.length, siteConfig.hero.intervalMs, playing);
  const chooseSlide = (next) => {
    goTo(next);
    setPaused(true);
  };
  return (
    <section
      className="hero"
      aria-label="Zimele Energy visual stories"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="hero__photos">
        {heroSlides.map((slide, slideIndex) => (
          <img
            key={slide.label}
            className={`hero__photo ${index === slideIndex ? 'hero__photo--active' : ''}`}
            src={slide.image}
            alt={index === slideIndex ? slide.alt : ''}
            aria-hidden={index !== slideIndex}
            fetchPriority={slideIndex === 0 ? 'high' : 'auto'}
            decoding="async"
            style={{
              '--photo-position': slide.position,
              '--photo-mobile-position': slide.mobilePosition,
            }}
          />
        ))}
      </div>
      <div className="hero__gradient" aria-hidden="true" />
      <Header onMenu={onMenu} onContact={onContact} />
      <div className="container hero__content">
        <p className="eyebrow hero__intro">{heroCopy.eyebrow}</p>
        <h1>
          <span className="hero__line">
            <span>Fuelling transport.</span>
          </span>
          <span className="hero__line">
            <span>Enabling</span>
          </span>
          <span className="hero__line hero__line--gold">
            <span>opportunity.</span>
          </span>
        </h1>
        <p className="hero__description">{heroCopy.body}</p>
        <Button href="#model" className="hero__cta">
          Explore the model
        </Button>
      </div>
      <div className="container hero__bottom">
        <div className="hero__slide-row">
          <div className="hero__slide-info">
            <p aria-live={playing ? 'off' : 'polite'}>{heroSlides[index].label}</p>
            <div className="hero__dots" role="group" aria-label="Choose a hero image">
              {heroSlides.map((slide, slideIndex) => (
                <button
                  key={slide.label}
                  type="button"
                  aria-label={`Show ${slide.label.toLowerCase()} image`}
                  aria-current={slideIndex === index ? 'true' : undefined}
                  onClick={() => chooseSlide(slideIndex)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
          <div className="hero__controls">
            <button
              type="button"
              className="icon-button hero__previous"
              aria-label="Previous hero image"
              onClick={() => chooseSlide(index - 1)}
            >
              <Arrow direction="left" />
            </button>
            <button
              type="button"
              className="icon-button hero__next"
              aria-label="Next hero image"
              onClick={() => chooseSlide(index + 1)}
            >
              <Arrow />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label={
                reducedMotion
                  ? 'Automatic slides disabled for reduced motion'
                  : paused
                    ? 'Play hero slideshow'
                    : 'Pause hero slideshow'
              }
              disabled={reducedMotion}
              aria-pressed={paused}
              onClick={() => setPaused(!paused)}
            >
              {paused || reducedMotion ? (
                <span className="play-mark" />
              ) : (
                <span className="pause-mark" />
              )}
            </button>
          </div>
        </div>
        <div className="hero__sectors">
          <span>Mining & energy</span>
          <span>SME transport</span>
          <span>South Africa</span>
        </div>
      </div>
    </section>
  );
}
