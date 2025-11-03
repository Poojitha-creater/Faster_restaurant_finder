
📄 Fastor Restaurant Finder Application (Final Round Submission)
This is a single-page React application built using Vite and React Router DOM. It successfully implements the full user flow—from authentication to image manipulation and PWA sharing—as required in the Fastor Final Round assignment.
⚙ Project Setup & Flow
 * Technologies: React, Vite, React Router DOM, HTML Canvas API.
 * Authentication: Requires a 10-digit mobile number and the static OTP: 123456.
 * Data Source: Uses a mock API (Promises in data.js) to simulate a REST API for fetching nearby restaurants.
✨ Implemented Features
1. Authentication & Routing
 * Login Flow: Handles mobile input and redirects to the OTP screen.
 * OTPVerification.jsx: Checks the static OTP (123456) and sets the authenticated state.
 * Protected Routes: Ensures users cannot access restaurant lists or details without logging in.
2. Restaurant Listing
 * RestaurantList.jsx: Displays the nearby restaurants fetched from the mocked API, serving as the home screen after login.
3. Image Superimposing
 * Initial Placement: The Fastor logo is immediately superimposed in the center of the restaurant's image when the detail screen loads, fulfilling the core requirement.
4. 🏆 Competitive Advantage: Bonus Feature
 * Logo Repositioning (Drag-and-Drop): Implemented in RestaurantDetail.jsx, allowing users to click and drag the Fastor logo anywhere on the restaurant image. This demonstrates advanced event handling and state management.
5. 🚀 PWA Sharing: Composite Image Generation
 * Advanced Sharing Logic: The "Share" button utilizes the modern HTML Canvas API to:
   * Draw the base restaurant image.
   * Draw the logo at its current dragged position.
   * Convert this composite image into a sharable file (Blob).
   * Use the Web Share API (navigator.share({ files: [...] })) to trigger the native operating system's sharing dialog.
🎨 Design Notes
 * Clean & Modern: The design prioritizes clarity and a professional aesthetic, using the Poppins font.
 * Styling: All styling is consolidated in index.css for easy management.