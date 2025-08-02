import React from "react";

const EditProduct = ({ editForm, setEditForm, onCancel, onSubmit }) => {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={onSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl max-h-[90vh] overflow-auto"
      >
        <h2 className="text-xl font-semibold mb-4 text-[#F54A00]">Edit Product</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Product Name */}
          <div>
            <label className="block mb-2 text-sm font-medium">Product Name</label>
            <input
              name="productName"
              value={editForm.productName || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block mb-2 text-sm font-medium">Image URL</label>
            <input
              name="image"
              value={editForm.image || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          {/* Original Price */}
          <div>
            <label className="block mb-2 text-sm font-medium">Original Price</label>
            <input
              type="number"
              name="originalPrice"
              value={editForm.originalPrice || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          {/* Sale Price */}
          <div>
            <label className="block mb-2 text-sm font-medium">Sale Price</label>
            <input
              type="number"
              name="salePrice"
              value={editForm.salePrice || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          {/* Discount */}
          <div>
            <label className="block mb-2 text-sm font-medium">Discount (%)</label>
            <input
              type="number"
              name="discount"
              value={editForm.discount || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              readOnly
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block mb-2 text-sm font-medium">Rating</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              name="rating"
              value={editForm.rating || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          {/* Reviews */}
          <div>
            <label className="block mb-2 text-sm font-medium">Reviews</label>
            <input
              type="number"
              name="reviews"
              value={editForm.reviews || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          {/* Size */}
          <div>
            <label className="block mb-2 text-sm font-medium">Size</label>
            <select
              name="size"
              value={editForm.size || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="S">Small (S)</option>
              <option value="M">Medium (M)</option>
              <option value="L">Large (L)</option>
              <option value="XL">Extra Large (XL)</option>
              <option value="XXL">Double Extra Large (XXL)</option>
            </select>
          </div>

          {/* Color */}
          <div>
            <label className="block mb-2 text-sm font-medium">Color</label>
            <select
              name="color"
              value={editForm.color || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="Red">Red</option>
              <option value="Blue">Blue</option>
              <option value="Green">Green</option>
              <option value="Black">Black</option>
              <option value="White">White</option>
              <option value="Yellow">Yellow</option>
            </select>
          </div>

          {/* Deal Start Time */}
          <div>
            <label className="block mb-2 text-sm font-medium">Deal Start Time</label>
            <input
              type="datetime-local"
              name="dealStartTime"
              value={editForm.dealStartTime || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          {/* Deal End Time */}
          <div>
            <label className="block mb-2 text-sm font-medium">Deal End Time</label>
            <input
              type="datetime-local"
              name="dealEndTime"
              value={editForm.dealEndTime || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="mt-4">
          <label className="block mb-2 text-sm font-medium">Product Details</label>
          <textarea
            name="productDetails"
            value={editForm.productDetails || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows={4}
          />
        </div>

        {/* Categories */}
        <div className="mt-4">
          <label className="block mb-2 text-sm font-medium">Categories</label>
          <div className="flex flex-wrap gap-2">
            {editForm.categories?.map((category, index) => (
              <span
                key={index}
                className="bg-gray-200 px-3 py-1 rounded-full text-sm"
              >
                {category}
              </span>
            ))}
          </div>
          <input
            type="text"
            placeholder="Add new category (press Enter)"
            className="w-full border p-2 rounded mt-2"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                const newCategory = e.target.value.trim();
                if (newCategory && !editForm.categories.includes(newCategory)) {
                  setEditForm(prev => ({
                    ...prev,
                    categories: [...prev.categories, newCategory]
                  }));
                  e.target.value = '';
                }
              }
            }}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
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
  );
};

export default EditProduct;