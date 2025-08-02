// src/components/Home/Products.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, cartCount } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/products");
        setProducts(response.data.data || []);
      } catch (err) {
        setError("Failed to fetch products. Please try again later.");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Our Products</h1>
          <Link 
            to="/cart" 
            className="relative p-2 text-gray-700 hover:text-orange-500"
          >
            <FaShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-48 w-full overflow-hidden bg-white flex items-center justify-center">
                {product.discount > 0 && (
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
                    {product.discount}% OFF
                  </div>
                )}
                <img
                  src={
                    product.image ||
                    "https://via.placeholder.com/300x300?text=No+Image"
                  }
                  alt={product.productName}
                  className="w-full h-full object-contain p-2"
                />
              </div>

              <div className="p-4">
                <h3 className="font-medium text-gray-900 mb-1 line-clamp-2 h-12">
                  {product.productName}
                </h3>

                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(product.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-gray-500 text-sm">
                    ({product.reviews || 0})
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{product.salePrice}
                  </span>
                  {product.originalPrice > product.salePrice && (
                    <span className="text-sm text-gray-500 line-through ml-2">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 py-2 rounded-md font-medium flex items-center justify-center transition-colors duration-300"
                  >
                    <FaShoppingCart className="mr-2" /> Add
                  </button>
                  <Link
                    to={`/product/${product._id}`}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md font-medium transition-colors duration-300 text-center"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;