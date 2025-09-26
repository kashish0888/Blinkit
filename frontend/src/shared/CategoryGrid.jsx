import React from "react";

const categories = [
  { title: "Paan Corner", img: "/images/paan.png" },
  { title: "Dairy, Bread & Eggs", img: "/images/eggs.png" },
  { title: "Fruits & Vegetables", img: "/images/vegetable.png" },
  { title: "Cold Drinks & Juices", img: "/images/cold.png" },
  { title: "Snacks & Munchies", img: "/images/snack.png" },
  { title: "Breakfast & Instant Food", img: "/images/breakfast.png" },
  { title: "Sweet Tooth", img: "/images/sweet.png" },
  { title: "Bakery & Biscuits", img: "/images/bakery.png" },
];

export default function CategoryGrid() {
  return (
    <div className="categories">
      {categories.map((c, idx) => (
        <div className="cat-card" key={idx}>
          <div className="cat-thumb">
            <img src={c.img} alt={c.title} className="cat-image" />
          </div>
          <div className="cat-title">{c.title}</div>
        </div>
      ))}
    </div>
  );
}
