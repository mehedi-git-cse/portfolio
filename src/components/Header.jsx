import React from 'react';

const Header = () => (
  <header style={{
    background: 'var(--color-primary)',
    color: '#fff',
    padding: '1.5rem 0',
    marginBottom: '2rem',
    boxShadow: '0 2px 8px rgba(43,124,255,0.07)'
  }}>
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem'
    }}>
      <h1 style={{margin: 0, fontSize: '2rem', letterSpacing: '1px'}}>Mehedi</h1>
      <nav>
        <a href="#about" style={{color: '#fff', marginRight: '1.5rem'}}>About</a>
        <a href="#projects" style={{color: '#fff', marginRight: '1.5rem'}}>Projects</a>
        <a href="#contact" style={{color: '#fff'}}>Contact</a>
      </nav>
    </div>
  </header>
);

export default Header;
