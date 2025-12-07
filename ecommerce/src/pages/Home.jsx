import React from 'react';

const Home = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-subtitle">New Collection 2025</span>
          <h1 className="hero-title">Discover Your Style</h1>
          <p className="hero-description">
            Explore our curated collection of premium products designed to bring joy to your everyday life
          </p>
          <button className="btn btn-primary">Shop Now</button>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            <span>✨</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;