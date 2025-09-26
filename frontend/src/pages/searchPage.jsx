import React from "react";
import { useLocation } from "react-router-dom";

export default function SearchPage() {
  const query = new URLSearchParams(useLocation().search).get("query");

  return (
    <div>
      <h2>🔍 Search Results for: {query}</h2>
      {/* Later you can fetch & display items */}
    </div>
  );
}
