import React from "react";
import { useCart } from "../state/CartContext";

const PRODUCTS = [
  { id: "p1", name: "Avacado", price: 60, image: "images/avacado.png" },
  { id: "p2", name: "mint", price: 40, image: "images/mint.png" },
  { id: "p3", name: "Eggs (6)", price: 55, image: "images/eggs.png" },
  { id: "p4", name: "Banana", price: 20, image: "images/banana.png" },
  { id: "p5", name: "cakes", price: 120, image: "images/cakes.png" },
  { id: "p6", name: "popcorn", price: 90, image: "images/popcorn.png" },
  { id: "p7", name: "kiwi", price: 150, image: "images/kiwi.png" },
  { id: "p8", name: "Butter", price: 80, image: "images/butter.png" },
  { id: "p9", name: "lays", price: 110, image: "images/lays.png" },
  { id: "p10", name: "tomato", price: 70, image: "images/tomato.png" },
  { id: "p11", name: "cherry", price: 200, image: "images/cherry.png" },
  { id: "p12", name: "onion", price: 95, image: "images/onion.png" },
  { id: "p13", name: "Biscuits", price: 50, image: "images/biscuit.png" },
  { id: "p14", name: "Chocolate", price: 60, image: "images/choclate.png" },
  { id: "p15", name: "Ice Cream", price: 120, image: "images/ice-cream.png" },
];

export default function ProductStrip() {
  const { add } = useCart();

  const handleAdd = (product) => {
    add(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="product-strip">
      {PRODUCTS.map((p) => (
        <div className="product-card" key={p.id}>
          {/* Use the image URL here */}
          <div className="prod-thumb">
            <img src={p.image} alt={p.name} className="prod-image" />
          </div>
          <div className="prod-name">{p.name}</div>
          <div className="row">
            <div className="prod-price">₹{p.price}</div>
            <button
              className="btn small"
              onClick={() => handleAdd({ id: p.id, name: p.name, price: p.price })}
            >
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// // src/components/shared/ProductStrip.jsx
// import React, { useEffect, useState } from "react";
// import { useCart } from "../../state/CartContext";

// export default function ProductStrip() {
//   const { add } = useCart();
//   const [products, setProducts] = useState([]);

//   // Fetch products from backend
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await fetch("http://localhost:4000/api/products");
//         const data = await res.json();
//         setProducts(data);
//       } catch (err) {
//         console.error("Error fetching products:", err);
//       }
//     };
//     fetchProducts();
//   }, []);

//   // Add to cart with real MongoDB _id
//   const handleAdd = (product) => {
//     add({
//       _id: product._id, // 👈 MongoDB id
//       name: product.name,
//       price: product.price,
//       quantity: 1, // default qty
//     });
//   };

//   return (
//     <div className="p-4 bg-white rounded-2xl shadow-md">
//       <h2 className="text-lg font-semibold mb-3">Popular Products</h2>
//       <div className="flex space-x-4 overflow-x-auto">
//         {products.map((p) => (
//           <div
//             key={p._id}
//             className="flex flex-col items-center p-3 bg-gray-100 rounded-xl min-w-[120px]"
//           >
//             <img
//               src={p.image || "/placeholder.png"}
//               alt={p.name}
//               className="w-16 h-16 object-contain mb-2"
//             />
//             <p className="text-sm font-medium text-center">{p.name}</p>
//             <p className="text-xs text-gray-500">₹{p.price}</p>
//             <button
//               onClick={() => handleAdd(p)}
//               className="mt-2 px-3 py-1 bg-green-500 text-white text-sm rounded-xl hover:bg-green-600"
//             >
//               Add
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
