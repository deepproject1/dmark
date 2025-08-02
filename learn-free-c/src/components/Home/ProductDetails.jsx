// src/components/ProductDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaShoppingCart, FaHeart, FaRegHeart, FaChevronLeft } from 'react-icons/fa';
import { useCart } from './context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/products/${id}`);
        setProduct(response.data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    navigate('/cart');
  };

  const handleBuyNow = () => {
    addToCart({ ...product, quantity });
    navigate('/checkout');
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div></div>;
  if (error) return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  if (!product) return <div className="text-center py-10">Product not found</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 mb-6 hover:text-orange-500 transition"
        >
          <FaChevronLeft className="mr-2" /> Back to Products
        </button>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
            <div>
              <div className="border rounded-lg overflow-hidden mb-4 h-96 flex items-center justify-center bg-white">
                <img
                  src={product.image || 'https://via.placeholder.com/500'}
                  alt={product.productName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto py-2">
                {[product.image, ...(product.additionalImages || [])].map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`border rounded-md p-1 ${selectedImage === idx ? 'border-orange-500' : 'border-gray-200'}`}
                  >
                    <img
                      src={img || 'https://via.placeholder.com/100'}
                      alt=""
                      className="h-16 w-16 object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-start">
                <h1 className="text-2xl font-bold text-gray-900">{product.productName}</h1>
                <button
                  onClick={() => setWishlist(!wishlist)}
                  className="text-2xl text-gray-400 hover:text-red-500 transition"
                >
                  {wishlist ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                </button>
              </div>

              <div className="flex items-center my-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"} />
                  ))}
                </div>
                <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
              </div>

              {product.discount > 0 && (
                <div className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-full inline-block mb-4">
                  {product.discount}% OFF
                </div>
              )}

              <div className="mb-6">
                <span className="text-3xl font-bold text-gray-900">₹{product.salePrice}</span>
                {product.originalPrice > product.salePrice && (
                  <span className="text-lg text-gray-500 line-through ml-2">₹{product.originalPrice}</span>
                )}
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600">{product.productDetails}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Color</h4>
                  <p className="text-gray-900">{product.color}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Size</h4>
                  <p className="text-gray-900">{product.size}</p>
                </div>
              </div>

              <div className="flex items-center mb-8">
                <span className="mr-4">Quantity:</span>
                <div className="flex border rounded-md">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 text-lg border-r"
                  >
                    -
                  </button>
                  <span className="px-4 py-1">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 text-lg border-l"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 py-3 px-6 rounded-md font-medium flex items-center justify-center transition"
                >
                  <FaShoppingCart className="mr-2" /> Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-md font-medium transition"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;