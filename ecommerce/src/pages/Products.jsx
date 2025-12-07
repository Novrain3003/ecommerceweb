import React from 'react';
import '../styles/Products.css';

const Products = () => {
  const products = [
    { id: 1, name: 'Premium Headphones', category: 'Electronics', price: 3000, icon: '/images/headphones.png', badge: 'New' },
    { id: 2, name: 'Vintage Camera', category: 'Photography', price: 8000, icon: '/images/camera.png', badge: 'Sale' },
    { id: 3, name: 'Designer Watch', category: 'Accessories', price: 4000, icon: '/images/watch.png' },
    { id: 4, name: 'Wireless Speaker', category: 'Electronics', price: 4500, icon: '/images/speaker.png' },
    { id: 5, name: 'Laptop Backpack', category: 'Bags', price: 1500, icon: '/images/backpack.png', badge: 'Popular' },
    { id: 6, name: 'Smart Tablet', category: 'Electronics', price: 10000, icon: '/images/tablet.png' },
    { id: 7, name: 'Coffee Maker', category: 'Home', price: 15000, icon: '/images/coffeemaker.png' },
    { id: 8, name: 'Yoga Mat', category: 'Fitness', price: 2000, icon: '/images/yogamat.png' },
  ];

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Handpicked items just for you</p>
        </div>

        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-icon">
                <img src={product.icon} alt={product.name} />
              </div>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <p className="product-price">Rs{product.price}</p>
              {product.badge && <span className="product-badge">{product.badge}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
