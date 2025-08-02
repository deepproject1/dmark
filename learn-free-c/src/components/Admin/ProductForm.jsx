import { useState } from "react";

// Default options
const colorOptions = ["Red", "Blue", "Green", "Black", "White", "Yellow"];
const sizeOptions = ["S", "M", "L", "XL", "XXL","All Size Available"];
const defaultCategories = ["Electronics", "Clothing", "Home", "Beauty", "Sports"];

const ProductForm = () => {
  const [formData, setFormData] = useState({
    productName: "",
    image: "",
    originalPrice: "",
    salePrice: "",
    discount: "",
    dealStartTime: "",
    dealEndTime: "",
    rating: 0,
    reviews: "",
    size: sizeOptions[0],
    color: colorOptions[0],
    productDetails: "",
    categories: []
  });

  const [customCategory, setCustomCategory] = useState("");
  const [availableCategories, setAvailableCategories] = useState(defaultCategories);

  // Add custom category
  const addCustomCategory = () => {
    if (customCategory.trim() && !availableCategories.includes(customCategory)) {
      setAvailableCategories([...availableCategories, customCategory]);
      setCustomCategory("");
    }
  };

  // Handle input field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      if (name === 'categories') {
        setFormData(prev => {
          const newCategories = checked 
            ? [...prev.categories, value]
            : prev.categories.filter(cat => cat !== value);
          return { ...prev, categories: newCategories };
        });
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Calculate discount if sale price changes
  const handleSalePriceChange = (e) => {
    const salePrice = parseFloat(e.target.value);
    const originalPrice = parseFloat(formData.originalPrice);
    
    let discount = 0;
    if (originalPrice > 0 && salePrice > 0) {
      discount = Math.round(((originalPrice - salePrice) / originalPrice) * 100);
    }
    
    setFormData(prev => ({
      ...prev,
      salePrice: e.target.value,
      discount: discount.toString()
    }));
  };

  // Submit form to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const productPayload = {
      ...formData,
      originalPrice: parseFloat(formData.originalPrice),
      salePrice: parseFloat(formData.salePrice),
      discount: parseInt(formData.discount),
      rating: parseFloat(formData.rating),
      reviews: parseInt(formData.reviews) || 0,
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productPayload),
      });

      const data = await res.json();
      if (data.success) {
        alert(`✅ Product "${formData.productName}" created successfully!`);
        // Reset form
        setFormData({
          productName: "",
          image: "",
          originalPrice: "",
          salePrice: "",
          discount: "",
          dealStartTime: "",
          dealEndTime: "",
          rating: 0,
          reviews: "",
          size: sizeOptions[0],
          color: colorOptions[0],
          productDetails: "",
          categories: []
        });
      } else {
        alert("❌ Failed to create product.");
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("❌ Something went wrong while creating the product.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Product Name */}
        <div>
          <label className="block mb-2 font-medium">Product Name</label>
          <input
            type="text"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-2 font-medium">Image URL</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Original Price */}
        <div>
          <label className="block mb-2 font-medium">Original Price</label>
          <input
            type="number"
            name="originalPrice"
            value={formData.originalPrice}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            min="0"
          />
        </div>

        {/* Sale Price */}
        <div>
          <label className="block mb-2 font-medium">Sale Price</label>
          <input
            type="number"
            name="salePrice"
            value={formData.salePrice}
            onChange={handleSalePriceChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            min="0"
          />
        </div>

        {/* Discount (auto-calculated) */}
        <div>
          <label className="block mb-2 font-medium">Discount (%)</label>
          <input
            type="text"
            name="discount"
            value={formData.discount}
            readOnly
            className="w-full border px-3 py-2 rounded bg-gray-100"
          />
        </div>

        {/* Deal Start Time */}
        <div>
          <label className="block mb-2 font-medium">Deal Start Time</label>
          <input
            type="datetime-local"
            name="dealStartTime"
            value={formData.dealStartTime}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Deal End Time */}
        <div>
          <label className="block mb-2 font-medium">Deal End Time</label>
          <input
            type="datetime-local"
            name="dealEndTime"
            value={formData.dealEndTime}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block mb-2 font-medium">Rating</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="0"
            max="5"
            step="0.1"
          />
        </div>

        {/* Reviews */}
        <div>
          <label className="block mb-2 font-medium">Reviews</label>
          <input
            type="number"
            name="reviews"
            value={formData.reviews}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="0"
          />
        </div>

        {/* Size */}
        <div>
          <label className="block mb-2 font-medium">Size</label>
          <select
            name="size"
            value={formData.size}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {sizeOptions.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        {/* Color */}
        <div>
          <label className="block mb-2 font-medium">Color</label>
          <select
            name="color"
            value={formData.color}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {colorOptions.map((color) => (
              <option key={color} value={color}>{color}</option>
            ))}
          </select>
        </div>

        {/* Product Details */}
        <div>
          <label className="block mb-2 font-medium">Product Details</label>
          <textarea
            name="productDetails"
            value={formData.productDetails}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>

        {/* Categories with custom input */}
        <div>
          <label className="block mb-2 font-medium">Categories</label>
          
          {/* Custom category input */}
          <div className="flex mb-3">
            <input
              type="text"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              placeholder="Add new category"
              className="flex-1 border px-3 py-2 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addCustomCategory}
              className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700 transition"
            >
              Add
            </button>
          </div>
          
          {/* Categories checkboxes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {availableCategories.map((category, idx) => (
              <div key={idx} className="flex items-center">
                <input
                  type="checkbox"
                  id={`category-${idx}`}
                  name="categories"
                  value={category}
                  checked={formData.categories.includes(category)}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor={`category-${idx}`}>{category}</label>
              </div>
            ))}
          </div>
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium text-lg"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default ProductForm;