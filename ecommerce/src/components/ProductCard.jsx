import React, { useState } from 'react';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image">
        <div className="product-placeholder">
          <span>{product.icon}</span>
        </div>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <div className={`product-overlay ${isHovered ? 'active' : ''}`}>
          <button className="btn btn-small">Quick View</button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button className="btn-icon" aria-label="Add to wishlist">♥</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;