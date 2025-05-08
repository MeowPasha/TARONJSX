import React from 'react';
import logo from '../assets/logo.svg';
import './Header.css';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => (
  <header className="app-header">
    <img src={logo} alt="App Logo" className="app-logo" />
    <h1>{title}</h1>
  </header>
);

export default Header;
