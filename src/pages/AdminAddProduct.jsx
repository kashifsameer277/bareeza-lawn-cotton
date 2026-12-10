
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import "./AdminAddProduct.css";

function AdminAddProduct() {
  const { products, addProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    type: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };
const handleImageChange = (event) => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image.");
    return;
  }

  if (file.size > 1024 * 1024) {
    alert("Image size must be less than 1 MB.");
    return;
  }

  const reader = new FileReader();

  reader.onloadend = () => {
    setFormData((previousData) => ({
      ...previousData,
      image: reader.result,
    }));
  };

  reader.readAsDataURL(file);
};
  const handleSubmit = (event) => {
    event.preventDefault();

    const newCode = String(
      Math.max(
        1000,
        ...products.map((product) => Number(product.code) || 1000)
      ) + 1
    );

    const newProduct = {
      code: newCode,
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      image: formData.image,
      description: formData.description,
      type: formData.type,
    };

    addProduct(newProduct);

    alert("New product added successfully!");

    navigate("/admin/products");
  };

  return (
    <main className="admin-add-product">
      <h1>Add New Product</h1>

      <form onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Product Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="2-Piece Stitched Suits">
            2-Piece Stitched Suits
          </option>
          <option value="2-Piece Embroidered Stitched Suits">
            2-Piece Embroidered Stitched Suits
          </option>
          <option value="2-Piece Luxury Embroidered Stitched Suits">
            2-Piece Luxury Embroidered Stitched Suits
          </option>
          <option value="2-Piece Unstitched Suits">
            2-Piece Unstitched Suits
          </option>
          <option value="3-Piece Unstitched Suits">
            3-Piece Unstitched Suits
          </option>
        </select>

        <label>Price (Rs.)</label>
        <input
          type="number"
          name="price"
          min="1"
          value={formData.price}
          onChange={handleChange}
          required
        />

       <label>Upload Product Image</label>

<input
  type="file"
  accept="image/*"
  onChange={handleImageChange}
  required
/>

{formData.image && (
  <div className="image-preview">
    <p>Image Preview:</p>
    <img
      src={formData.image}
      alt="Product Preview"
      width="200"
    />
  </div>
)}

        <label>Product Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          required
        />

        <label>Product Type</label>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="">Select Type</option>
          <option value="stitched">Stitched</option>
          <option value="unstitched">Unstitched</option>
        </select>

        <button type="submit">Save Product</button>

        <button
          type="button"
          onClick={() => navigate("/admin/products")}
        >
          Cancel
        </button>
      </form>
    </main>
  );
}

export default AdminAddProduct;
