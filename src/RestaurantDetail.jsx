

import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockRestaurants } from './data';


const FASTOR_LOGO = 'https://upload.wikimedia.org/wikipedia/commons/4/47/React.js_logo.svg'; 
const LOGO_SIZE = 100;

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = mockRestaurants.find(r => r.id === parseInt(id));
  
  
  const imageContainerRef = useRef(null);
  const logoRef = useRef(null);

  const [logoPos, setLogoPos] = useState({ 
    x: `calc(50% - ${LOGO_SIZE / 2}px)`, 
    y: `calc(50% - ${LOGO_SIZE / 2}px)` 
  }); 
  
 
  const [isDragging, setIsDragging] = useState(false);
  const offsetRef = useRef({ x: 0, y: 0 });

  if (!restaurant) return <div>Restaurant not found.</div>;

  
  const handleMouseDown = (e) => {
    setIsDragging(true);
    const logoRect = e.currentTarget.getBoundingClientRect();
    offsetRef.current = {
        x: e.clientX - logoRect.left,
        y: e.clientY - logoRect.top,
    };
    e.preventDefault(); 
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !imageContainerRef.current) return;
    
    const containerBounds = imageContainerRef.current.getBoundingClientRect();
    let newX = e.clientX - containerBounds.left - offsetRef.current.x;
    let newY = e.clientY - containerBounds.top - offsetRef.current.y;

    
    newX = Math.max(0, Math.min(newX, containerBounds.width - LOGO_SIZE));
    newY = Math.max(0, Math.min(newY, containerBounds.height - LOGO_SIZE));
    
    setLogoPos({ x: `${newX}px, y: ${newY}px })`;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };
 
  
  
  const shareCompositeImage = async () => {
    if (!navigator.share || !imageContainerRef.current) {
      alert("Sharing is not supported on this device or browser.");
      return;
    }

    const container = imageContainerRef.current;
    const width = container.offsetWidth;
    const height = container.offsetHeight;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

   
    const restaurantImg = new Image();
    restaurantImg.crossOrigin = 'Anonymous'; 
    restaurantImg.src = restaurant.image;

    await new Promise((resolve, reject) => {
        restaurantImg.onload = resolve;
        restaurantImg.onerror = () => reject('Failed to load restaurant image.');
    });
    
    
    ctx.drawImage(restaurantImg, 0, 0, width, height);

    
    const logoImg = logoRef.current;
    const style = window.getComputedStyle(logoImg);
    const logoX = parseFloat(style.left);
    const logoY = parseFloat(style.top);
    
    ctx.drawImage(logoImg, logoX, logoY, LOGO_SIZE, LOGO_SIZE);

    
    const file = await new Promise(resolve => {
        canvas.toBlob(blob => {
            resolve(new File([blob], 'fastor-share.png', { type: 'image/png' }));
        }, 'image/png');
    });

    
    try {
        await navigator.share({
            files: [file],
            title: 'Fastor Photo Share',
            text: Sharing a photo from ${restaurant.name} (via Fastor)!,
        });
    } catch (error) {
        console.error('Error sharing file:', error);
    }
  };
  

  return (
    <div 
        className="detail-container" 
        onMouseMove={handleMouseMove} 
        onMouseUp={handleMouseUp} 
        onMouseLeave={handleMouseUp} 
    >
      <button onClick={() => navigate('/restaurants')} className="back-button">← Back to List</button>
      <h2>{restaurant.name}</h2>

      {/* Image Container */}
      <div 
        ref={imageContainerRef}
        className="restaurant-image-container"
        style={{ backgroundImage: url(${restaurant.image}) }}
      >
        {/* Fastor Logo (Drag Handler) */}
        <img
          ref={logoRef} 
          src={FASTOR_LOGO}
          alt="Fastor Logo"
          className={fastor-logo ${isDragging ? 'dragging' : ''}}
          style={{ 
            left: logoPos.x, 
            top: logoPos.y,
            width: LOGO_SIZE,
            height: LOGO_SIZE,
          }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown} 
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
        />
      </div>
      
      <p className="drag-tip">Click and drag the Fastor logo to reposition it!</p>

      <button onClick={shareCompositeImage} className="share-button">
        Share Composite Image 🚀 (PWA)
      </button>
    </div>
  );
};

export default RestaurantDetail;