import { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import "./AdminEditProduct.css";

function AdminEditProduct() {
  const { code } = useParams();
  const { products, updateProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.code === code
  );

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

const handleSubmit = (event) => {
  event.preventDefault();

  const updatedProduct = {
    code: product.code,
    name: formData.name,
    category: formData.category,
    price: Number(formData.price),
    image: formData.image,
    description: formData.description,
    type: formData.type,
  };

  updateProduct(updatedProduct);

  alert("Product updated successfully!");

  navigate("/admin/products");
};
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        description: product.description,
        type: product.type,
      });
    }
  }, [product]);

 return (
  <main className="admin-edit-product">
    <h1>Edit Product</h1>

    {!product ? (
      <p>Product not found.</p>
    ) : (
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
          <option value="2-Piece Stitched Suits">2-Piece Stitched Suits</option>
          <option value="2-Piece Embroidered Stitched Suits">2-Piece Embroidered Stitched Suits</option>
          <option value="2-Piece Luxury Embroidered Stitched Suits">2-Piece Luxury Embroidered Stitched Suits</option>
          <option value="2-Piece Unstitched Suits">2-Piece Unstitched Suits</option>
          <option value="3-Piece Unstitched Suits">3-Piece Unstitched Suits</option>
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

        <label>Product Image URL</label>
        <input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
          required
        />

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
          <option value="stitched">Stitched</option>
          <option value="unstitched">Unstitched</option>
        </select>

        <button type="submit">Update Product</button>

        <button
          type="button"
          onClick={() => navigate("/admin/products")}
        >
          Cancel
        </button>
      </form>
    )}
  </main>
);
}

export default AdminEditProduct;