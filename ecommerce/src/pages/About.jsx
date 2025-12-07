import React from 'react';
import FeatureCard from '../components/FeatureCard';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <span className="section-label">About Us</span>
            <h2 className="section-title">Creating Joy Through Quality</h2>
            <p className="about-description">
              We believe in bringing happiness through carefully selected products that enhance your daily life. 
              Our mission is to provide exceptional quality and outstanding service to every customer.
            </p>
            <button className="btn btn-secondary">Learn More</button>
          </div>
          <div className="about-features">
            <FeatureCard 
              icon="🛻" 
              title="Free Shipping" 
              description="On orders over $50"
            />
            <FeatureCard 
              icon="🔒" 
              title="Secure Payment" 
              description="100% protected checkout"
            />
            <FeatureCard 
              icon="↩️" 
              title="Easy Returns" 
              description="30-day return policy"
            />
            <FeatureCard 
              icon="💬" 
              title="24/7 Support" 
              description="Dedicated customer service"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;