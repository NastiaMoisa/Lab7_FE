// components/Image.js - Function component implementation
import React, { useState } from 'react';
import '../style.css';

function Image() {
  // State to manage images array with their properties
  const [images, setImages] = useState([
    { id: 1, width: 500, isOriginal: true, border: '2px solid blue' }
  ]);
  const maxClones = 3;

  // Add button handler - creates a copy of the image
  const handleAdd = () => {
    if (images.length - 1 < maxClones) {
      const newId = images.length + 1;
      const updatedImages = images.map(img => ({
        ...img,
        border: 'none'
      }));
      updatedImages.push({ 
        id: newId, 
        width: 500, 
        isOriginal: false, 
        border: '2px solid blue' 
      });
      setImages(updatedImages);
    } else {
      alert(`Maximum number of clones reached (${maxClones})`);
    }
  };

  // Increase button handler - increases width of current image
  const handleIncrease = () => {
    const activeImage = images.find(img => img.border === '2px solid blue');
    if (activeImage) {
      setImages(images.map(img => 
        img.id === activeImage.id 
          ? { ...img, width: img.width + 50 }
          : img
      ));
    }
  };

  // Decrease button handler - decreases width of current image
  const handleDecrease = () => {
    const activeImage = images.find(img => img.border === '2px solid blue');
    if (activeImage) {
      setImages(images.map(img => 
        img.id === activeImage.id 
          ? { ...img, width: Math.max(50, img.width - 50) }
          : img
      ));
    }
  };

  // Remove button handler - removes current image (except original)
  const handleRemove = () => {
    const activeImage = images.find(img => img.border === '2px solid blue');
    
    if (activeImage && !activeImage.isOriginal) {
      const filteredImages = images.filter(img => img.id !== activeImage.id);
      
      if (filteredImages.length > 0) {
        const updatedImages = filteredImages.map((img, index) => ({
          ...img,
          border: index === filteredImages.length - 1 ? '2px solid blue' : 'none'
        }));
        setImages(updatedImages);
      }
    } else if (activeImage && activeImage.isOriginal) {
      alert('Cannot delete the original image');
    }
  };

  // Image click handler - makes clicked image active
  const handleImageClick = (id) => {
    setImages(images.map(img => ({
      ...img,
      border: img.id === id ? '2px solid blue' : 'none'
    })));
  };

  return (
    <div className="image-container">
      {/* Render all images from state */}
      {images.map(img => (
        <img
          key={img.id}
          src="lviv.jpg" // Local image from public folder
          alt="Фото Львова"
          width={img.width}
          style={{
            display: 'block',
            marginTop: '10px',
            border: img.border, // Active image has blue border
            cursor: 'pointer',
            borderRadius: '4px'
          }}
          onClick={() => handleImageClick(img.id)}
        />
      ))}
      
      {/* Control buttons for image manipulation */}
      <div className="buttons">
        <button onClick={handleAdd}>Додати</button>
        <button onClick={handleIncrease}>Збільшити</button>
        <button onClick={handleDecrease}>Зменшити</button>
        <button onClick={handleRemove}>Видалити</button>
      </div>
    </div>
  );
}

export default Image;