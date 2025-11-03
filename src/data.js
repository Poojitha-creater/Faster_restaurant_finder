

export const mockRestaurants = [
  { 
      id: 1, 
      name: "The Gourmet Grill", 
      location: "Central Ave, 1.2km", 
      image: "https://images.unsplash.com/photo-1517248135465-4d228f413da0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  },
  { 
      id: 2, 
      name: "Fusion Feast Cafe", 
      location: "Tech Park Area, 0.5km", 
      image: "https://images.unsplash.com/photo-1550968940-02af2a58b85b?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  },
  { 
      id: 3, 
      name: "Pastry Paradise", 
      location: "Old Town Square, 2.8km", 
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e88cd?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  },
];

export const fetchNearbyRestaurants = () => {
  return new Promise(resolve => {
      setTimeout(() => {
          resolve(mockRestaurants);
      }, 500); 
  });
};