"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  productCategory: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  brand: string;
}

export default function ProductSearch() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = ["books", "coffee mug", "sunglasses"];

  const fetchProducts = async (query: string = "", category: string = "") => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query) params.append("q", query);
      if (category) params.append("category", category);

      const response = await fetch(`/api/search?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts(searchQuery, selectedCategory);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    fetchProducts(searchQuery, category);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    fetchProducts("", "");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold">Amazon Clone</h1>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products..."
              className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 px-6 py-2 rounded-lg font-semibold text-gray-900 transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar - Categories */}
          <aside className="md:w-64 bg-white p-4 rounded-lg shadow h-fit">
            <h2 className="text-xl font-bold mb-4">Categories</h2>
            <div className="space-y-2">
              <button
                onClick={() => handleCategoryChange("")}
                className={`w-full text-left px-3 py-2 rounded transition-colors ${
                  selectedCategory === ""
                    ? "bg-yellow-500 text-gray-900 font-semibold"
                    : "hover:bg-gray-100"
                }`}
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`w-full text-left px-3 py-2 rounded transition-colors capitalize ${
                    selectedCategory === category
                      ? "bg-yellow-500 text-gray-900 font-semibold"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {(searchQuery || selectedCategory) && (
              <button
                onClick={clearFilters}
                className="w-full mt-4 px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded transition-colors text-sm"
              >
                Clear Filters
              </button>
            )}
          </aside>

          {/* Main Content - Product Grid */}
          <main className="flex-1">
            <div className="mb-4">
              <h2 className="text-2xl font-bold">
                {selectedCategory
                  ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`
                  : "All Products"}
              </h2>
              <p className="text-gray-600 mt-1">
                {loading ? "Loading..." : `${products.length} products found`}
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="text-xl text-gray-500">Loading products...</div>
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-xl text-gray-600">No products found</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-6 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-lg font-semibold text-gray-900 transition-colors"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/productDetail?id=${product.id}`}
                    className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow overflow-hidden group"
                  >
                    <div className="aspect-square overflow-hidden bg-gray-100">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-gray-500 uppercase mb-1">
                        {product.brand}
                      </div>
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-yellow-600 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          <span className="text-yellow-500 text-sm">★</span>
                          <span className="ml-1 text-sm font-medium">
                            {product.rating}
                          </span>
                        </div>
                        <span className="ml-2 text-sm text-gray-500">
                          ({product.reviewCount})
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-gray-900">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.inStock ? (
                          <span className="text-sm text-green-600 font-semibold">
                            In Stock
                          </span>
                        ) : (
                          <span className="text-sm text-red-600 font-semibold">
                            Out of Stock
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
