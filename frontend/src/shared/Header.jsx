import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault(); // prevent page reload
    if (query.trim()) {
      navigate(`/search?query=${query}`);
    }
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        {/* Brand */}
        <div className="brand">
          <span className="logo">blinkit</span>
        </div>

        {/* Search */}
        <form className="search-box" onSubmit={handleSearch}>
          <input
            placeholder='Search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        {/* Navigation actions */}
        <nav className="top-actions">
          <button onClick={handleLogin} className="text-link">Login</button>
          <Link to="/cart" className="cart-btn">🛒 My Cart</Link>
        </nav>
      </div>
    </header>
  );
}
