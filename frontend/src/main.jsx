// import React from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Cart from "./pages/Cart";
// import Order from "./pages/Order";
// import LoginPage from "./pages/LoginPage";   // ✅ import login page
// import SearchPage from "./pages/searchPage"; // ✅ import search page
// import { CartProvider } from "./state/CartContext";
// import "./styles.css";

// createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <CartProvider>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/order/:orderId" element={<Order />} />
//           <Route path="/login" element={<LoginPage />} />    {/* ✅ added */}
//           <Route path="/search" element={<SearchPage />} />  {/* ✅ added */}
//         </Routes>
//       </BrowserRouter>
//     </CartProvider>
//   </React.StrictMode>
// );
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./pages/App";
import { CartProvider } from "./state/CartContext";  // ✅ import CartProvider
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  // <React.StrictMode>
    <BrowserRouter>
      <CartProvider>   {/* ✅ Wrap entire app */}
        <App />
      </CartProvider>
    </BrowserRouter>
  // </React.StrictMode>
);
