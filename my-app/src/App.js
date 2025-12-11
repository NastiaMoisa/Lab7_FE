// App.js - Main application component
import React from 'react';
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';
import { goods } from './goodsData';
import './style.css';

function App() {
  return (
    <div>
      {/* Header component - function component as required */}
      <Header />
      
      {/* Content component - class component as required */}
      <Content />
      
      {/* Image component - function component as required */}
      <Image />
      
      {/* Task 2: Goods gallery implementation */}
      <h2>Product Gallery</h2>
      <div className="goods-gallery">
        {/* Map through goods data and render product cards */}
        {goods.map((item, index) => (
          <GoodsCard
            key={index}
            image={item.image}
            title={item.title}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;