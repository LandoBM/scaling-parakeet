import React from 'react';
import { Link } from 'react-router-dom';
import { EMAIL } from '../data/links';

function Navigation() {
  return (
    <header className="nav">
      <Link to="/" className="nav-name">Landon Murray</Link>
      <nav aria-label="Main">
        <Link to="/about">About</Link>
        <Link to="/portfolio">Work</Link>
        <Link to="/resume">Resume</Link>
      </nav>
      <a className="button small" href={`mailto:${EMAIL}`}>Email me</a>
    </header>
  );
}

export default Navigation;
