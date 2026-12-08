
import { Link } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import "./AdminProducts.css";

function AdminProducts() {
    const { products, deleteProduct } = useContext(ProductContext);
  return (
    <div className="admin-products-page">

      <div className="admin-products-header">
  <div>
    <h1>Manage Products</h1>
    <p>View and manage your clothing collection.</p>
  </div>

  <div>
    <Link to="/admin/add-product">Add New Product</Link>
    {" "}
    <Link to="/admin/dashboard">Back to Dashboard</Link>
  </div>
</div>

      <div className="admin-products-table">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
  {products.map((product) => (
    <tr key={product.code}>
      <td>{product.code}</td>
      <td>{product.name}</td>
      <td>{product.category}</td>
      <td>Rs. {product.price.toLocaleString("en-PK")}</td>
      <td>{product.type}</td>

      <td>
        <Link
  to={`/admin/products/edit/${product.code}`}
  className="edit-product-btn"
>
  Edit
</Link>

        {" "}

        <button
          onClick={() => {
            const confirmDelete = window.confirm(
              "Are you sure you want to delete this product?"
            );

            if (confirmDelete) {
              deleteProduct(product.code);
            }
          }}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
        </table>
      </div>

      <p className="admin-products-note">
        Currently displaying sample products from your frontend.
      </p>

    </div>
  );
}

export default AdminProducts;
