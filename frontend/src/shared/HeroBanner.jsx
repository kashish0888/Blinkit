import React from "react";

export default function HeroBanner() {
  return (
    <div className="hero">
      <div className="hero-left">
        <h1>Pet Care supplies in minutes</h1>
        <p>Food, treats, toys & more</p>
        <button className="btn">Shop Now</button>
      </div>
      <div className="hero-right">
        {/* Replace placeholder with actual image */}
        <img
          src="https://mypetz.co.in/wp-content/uploads/2023/04/5.jpg" // <-- Add your image link here
          alt="Pet supplies"
          className="hero-image"
        />
      </div>
    </div>
  );
}
