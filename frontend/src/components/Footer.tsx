import React from 'react';
import './Footer.css';

const Footer: React.FC = () => (
  <footer className="app-footer">
    <nav>
      <a href="/about">About us</a>
      <span> | </span>
      <a href="/legal">Legal Notice</a>
    </nav>
  </footer>
);

export default Footer;
