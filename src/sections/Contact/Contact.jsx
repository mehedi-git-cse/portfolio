import React from 'react';
import './contact.css';

const Contact = () => (
  <section className="contact-section">
    <h2>Contact</h2>
    <p>Feel free to reach out for collaborations or just a friendly hello!</p>
    <form className="contact-form" onSubmit={e => e.preventDefault()}>
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Your Message" required></textarea>
      <button type="submit">Send Message</button>
    </form>
    <div className="contact-info">
      <p>Email: <a href="mailto:mehedi@email.com">mehedi@email.com</a></p>
      <p>LinkedIn: <a href="https://linkedin.com/in/mehedi" target="_blank" rel="noopener noreferrer">mehedi</a></p>
    </div>
  </section>
);

export default Contact;
