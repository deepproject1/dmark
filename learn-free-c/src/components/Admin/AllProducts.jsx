import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiEdit, FiTrash2, FiRefreshCw } from "react-icons/fi";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({});

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get("http://localhost:5000/products");
      
      // Access the data array from the response
      if (response.data && response.data.success && Array.isArray(response.data.data)) {
        setProducts(response.data.data);
      } else {
        setProducts([]);
        console.warn("Unexpected API response format");
      }
    } catch (err) {
      setError(err.message);
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/products/${id}`);
      fetchProducts();
      alert("Product deleted successfully");
    } catch (err) {
      setError(err.message);
      alert("Failed to delete product");
      console.error("Delete failed:", err);
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product._id);
    setEditForm(product);
  };

const handleEditSubmit = async (e) => {
  e.preventDefault();
  try {
    // Create a copy of editForm without the _id field
    const { _id, ...updateData } = editForm;
    
    const response = await axios.put(
      `http://localhost:5000/products/${editingProduct}`,
      updateData,  // Send only the fields that can be updated
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data.success) {
      setEditingProduct(null);
      fetchProducts();
      alert('Product updated successfully');
    } else {
      throw new Error(response.data.message || 'Failed to update product');
    }
  } catch (err) {
    console.error('Update error:', err.response?.data || err.message);
    alert(`Error: ${err.response?.data?.message || err.message}`);
  }
};

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F54A00]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-screen p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md">
          <h2 className="font-bold">Error Loading Products</h2>
          <p className="mt-2">{error}</p>
          <button
            onClick={fetchProducts}
            className="mt-4 px-4 py-2 bg-[#F54A00] text-white rounded flex items-center gap-2"
          >
            <FiRefreshCw /> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold text-[#F54A00]">All Products</h1>
          <button
            onClick={fetchProducts}
            className="bg-[#F54A00] text-white px-4 py-2 rounded hover:bg-orange-600 transition flex items-center gap-2"
          >
            <FiRefreshCw /> Refresh
          </button>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-500 text-lg">No products available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-lg shadow-md border overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image || "https://via.placeholder.com/300x180?text=No+Image"}
                    alt={product.productName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/300x180?text=No+Image";
                    }}
                  />
                  {product.discount > 0 && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                      {product.discount}% OFF
                    </div>
                  )}
                </div>

                <div className="p-4 flex-grow flex flex-col">
                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                    {product.productName}
                  </h3>
                  
                  <div className="flex items-center mb-2">
                    <span className="text-gray-500 line-through mr-2">
                      ₹{product.originalPrice}
                    </span>
                    <span className="text-[#F54A00] font-bold">
                      ₹{product.salePrice}
                    </span>
                  </div>

                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>
                          {i < Math.floor(product.rating) ? "★" : "☆"}
                        </span>
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm ml-2">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="text-sm text-gray-600 mb-2">
                    <p>Size: {product.size}</p>
                    <p>Color: {product.color}</p>
                  </div>

                  <div className="mt-auto flex justify-between items-center">
                    <div className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {product.categories?.join(", ")}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(product)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                        title="Edit"
                      >
                        <FiEdit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="text-red-600 hover:text-red-800 p-1"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold text-[#F54A00] mb-4">Edit Product</h2>
              
              <form onSubmit={handleEditSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Product Name</label>
                    <input
                      type="text"
                      name="productName"
                      value={editForm.productName || ""}
                      onChange={(e) => setEditForm({...editForm, productName: e.target.value})}
                      className="w-full border p-2 rounded"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Image URL</label>
                    <input
                      type="text"
                      name="image"
                      value={editForm.image || ""}
                      onChange={(e) => setEditForm({...editForm, image: e.target.value})}
                      className="w-full border p-2 rounded"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Original Price</label>
                      <input
                        type="number"
                        name="originalPrice"
                        value={editForm.originalPrice || ""}
                        onChange={(e) => setEditForm({...editForm, originalPrice: e.target.value})}
                        className="w-full border p-2 rounded"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Sale Price</label>
                      <input
                        type="number"
                        name="salePrice"
                        value={editForm.salePrice || ""}
                        onChange={(e) => setEditForm({...editForm, salePrice: e.target.value})}
                        className="w-full border p-2 rounded"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Rating</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        name="rating"
                        value={editForm.rating || ""}
                        onChange={(e) => setEditForm({...editForm, rating: e.target.value})}
                        className="w-full border p-2 rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Reviews</label>
                      <input
                        type="number"
                        name="reviews"
                        value={editForm.reviews || ""}
                        onChange={(e) => setEditForm({...editForm, reviews: e.target.value})}
                        className="w-full border p-2 rounded"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Product Details</label>
                    <textarea
                      name="productDetails"
                      value={editForm.productDetails || ""}
                      onChange={(e) => setEditForm({...editForm, productDetails: e.target.value})}
                      className="w-full border p-2 rounded"
                      rows="4"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#F54A00] text-white rounded hover:bg-orange-600"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProducts;