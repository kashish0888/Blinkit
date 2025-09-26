// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./Header";          
// import Footer from "./shared/Footer";   
// import CartPage from "./CartPage";
// import OrderPage from "./OrderPage";
// import LoginPage from "./LoginPage";
// import SearchPage from "./searchPage";
// import Checkout from "./pages/Checkout";

// export default function App() {
//   return (
//     <Router>
//       {/* ✅ Common header on all pages */}
//       <Header />

//       <main className="min-h-[80vh] px-4">
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <h1 className="text-center mt-10 text-2xl font-bold">
//                 Welcome to Blinkit Clone 🚀
//               </h1>
//             }
//           />
//           <Route path="/cart" element={<CartPage />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/search" element={<SearchPage />} />

//           {/* ✅ Only dynamic order route */}
//           <Route path="/order/:orderId" element={<OrderPage />} />
//           <Route path="/checkout" element={<Checkout />} />
//         </Routes>
//       </main>

//       <Footer />
//     </Router>
//   );
// }
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import Cart from "./Cart";
import Order from "./Order";
import OrdersHistory from "./OrdersHistory";
import LoginPage from "./LoginPage";
import SearchPage from "./SearchPage"; // ensure exact casing
import Checkout from "./Checkout";
import Home from "./Home";

export default function App() {
  return (
    <>
      {/* 👇 Header always visible */}
      <Header />

      <main className="min-h-[80vh] px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:orderId" element={<Order />} />
          <Route path="/orders" element={<OrdersHistory />} />
        </Routes>
      </main>

      {/* 👇 Footer always visible */}
      <Footer />
    </>
  );
}
