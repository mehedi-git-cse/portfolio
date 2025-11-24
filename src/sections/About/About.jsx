import React, { useEffect, useState } from 'react';
import './about.css';

const url = "https://fake-json-api.mock.beeceptor.com/companies";

const listItem = {
  learner: 'learner1',
  check: 'check2',
  test: 'test3',
};

const About = () => {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch(url);
        const data = await response.json();
        setCompanies(data);
      } catch (error) {
        console.error("API error:", error);
      }
    };

    loadData();
  }, []);

  const renderCompanies = () => { 
    const list = [];

    for (const company of companies) {
      list.push(
        <li key={company.id} className="company-item">
          <strong>{company.name}</strong><br />
          {company.country} • {company.industry}<br />
          CEO: {company.ceoName}
        </li>
      );
    }

    return list;
  };


  return (
    <section className="about-section">
      <h2>About Me</h2>

      <p>
        Hi! I’m Mehedi, a passionate Frontend Developer with a love for building
        beautiful and functional web applications. I specialize in React,
        JavaScript, and modern CSS. My goal is to create seamless user
        experiences and bring creative ideas to life.
      </p>

      <ul className="about-list">
        <li>🌐 Web Developer</li>
        <li>🎨 UI/UX Enthusiast</li>
        <li>🚀 Lifelong Learner</li>
        <li>🚀 {listItem.learner}</li>
        <li>🚀 {listItem.check}</li>
        <li>🚀 {listItem.test}</li>
      </ul>

      <div className="company-section">
        <h3>Company List (From API)</h3>

        {companies.length === 0 ? (
          <p>Loading...</p>
        ) : (
          <ul className="company-list">
            {renderCompanies()}
          </ul>
        )}
      </div>
    </section>
  );
};

export default About;
