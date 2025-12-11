// components/GoodsCard.js - Product card component for Task 2
import React from 'react';

function GoodsCard({ image, title, price, description }) {
  // Product card component that receives props:
  // - image: product image
  // - title: product name
  // - price: product price
  // - description: product description
  return (
    <div className="goods-card">
      <img src={image} alt={title} className="goods-image" />
      <div className="goods-info">
        <h3 className="goods-title">{title}</h3>
        <p className="goods-description">{description}</p>
        <div className="goods-price">{price} ₴</div>
      </div>
    </div>
  );
}

export default GoodsCard;