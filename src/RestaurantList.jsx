// src/RestaurantList.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchNearbyRestaurants } from './data'; 

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchNearbyRestaurants().then(data => {
      setRestaurants(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="loading-state">Finding nearby places...</div>;

  return (
    <div className="list-container">
      <h1>📍 Nearby Restaurants</h1>
      <div className="restaurant-grid">
        {restaurants.map(rest => (
          <Link to={/restaurant/${rest.id}} key={rest.id} className="restaurant-card">
            <img src={rest.image} alt={rest.name} className="restaurant-image"/>
            <div className="card-info">
                <h3>{rest.name}</h3>
                <p>{rest.location}</p>
            </div>
        </Link>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;