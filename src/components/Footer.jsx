import React, { useState, useEffect } from 'react';
import './footerSlider.css';
import slider1 from '../assets/images/slider1.jpg';
import slider2 from '../assets/images/slider1.jpg';
import slider3 from '../assets/images/slider1.jpg';

const sliderImages = [slider1, slider2, slider3];

const Footer = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="footer-slider-container">
        <div
          className="footer-slider"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {sliderImages.map((img, idx) => (
            <div className="footer-slide" key={idx}>
              <img src={img} alt={`Slide ${idx + 1}`} />
            </div>
          ))}
        </div>
        <div className="footer-slider-controls">
          {sliderImages.map((_, idx) => (
            <span
              key={idx}
              className={`footer-slider-dot${
                current === idx ? ' active' : ''
              }`}
              onClick={() => setCurrent(idx)}
            />
          ))}
        </div>
      </div>
      <footer className="footer-responsive">
        <div className="footer-content">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <span className="footer-brand">Mehedi</span>. All rights reserved.
          </p>
          <div className="footer-links">
            <a
              href="https://github.com/mehedi"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/mehedi"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
