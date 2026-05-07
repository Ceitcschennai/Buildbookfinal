import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Sample product data (same as your project)
const PRODUCTS = [
  { id: 1, name: "Employee Management System", slug: "employee-management" },
  { id: 2, name: "Attendance Management", slug: "attendance-management" },
  { id: 3, name: "Payroll Management System", slug: "payroll-management" },
  { id: 4, name: "Material Management", slug: "material-management" },
  { id: 5, name: "Payment Gateway", slug: "payment-gateway" },
  { id: 6, name: "Data Code Bridge", slug: "data-code-bridge" }
];

function SearchPage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // 🔍 Filter products
  const filteredProducts = PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen p-10 bg-gray-50">
      <h1 className="mb-6 text-3xl font-bold text-center">Search Products</h1>

      {/* 🔍 Search Input */}
      <div className="max-w-xl mx-auto mb-8">
        <input
          type="text"
          placeholder="Search your products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {/* 🔍 Results */}
      <div className="max-w-xl mx-auto">
        {query === "" ? (
          <p className="text-center text-gray-500">Start typing to search...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center text-red-500">No products found</p>
        ) : (
          <ul className="space-y-4">
            {filteredProducts.map((product) => (
              <li
                key={product.id}
                className="p-4 bg-white rounded-lg shadow cursor-pointer hover:bg-gray-100"
                onClick={() => navigate(`/products/${product.slug}`)}
              >
                {product.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default SearchPage;