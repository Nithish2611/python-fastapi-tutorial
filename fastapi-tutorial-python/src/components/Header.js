import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>FastAPI Tutorial</h1>
        </div>
        <nav className="nav">
          <a href="#home">HOME</a>
          <a href="#tutorials">TUTORIALS</a>
          <a href="#examples">EXAMPLES</a>
          <a href="#references">REFERENCES</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
