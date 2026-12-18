
import "./AdminDashboard.css";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { OrderContext } from "../context/OrderContext";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const { products } = useContext(ProductContext);
  const { orders } = useContext(OrderContext);
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("bareeza-admin");
  alert("You have logged out successfully!");
  navigate("/admin/login");
};
  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>Bareeza Admin</h2>

        <nav>
          <a href="/admin/dashboard">Dashboard</a>
          <a href="/admin/products">Products</a>
          <a href="/admin/categories">Categories</a>
          <a href="/admin/orders">Orders</a>
          <a href="/admin/customers">Customers</a>
          <a href="/admin/reports">Sales Reports</a>
          <a href="/admin/settings">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        <header className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to Bareeza Lawn & Cotton Admin Panel</p>
          </div>

          <h3>Administrator</h3>
          <button onClick={handleLogout}>Logout</button>
        </header>

        {/* Dashboard Cards */}
        <section className="admin-stats">

          <div className="admin-card">
            <h3>Total Products</h3>
            <h2>{products.length}</h2>
          </div>

          <div className="admin-card">
            <h3>Total Orders</h3>
             <h2>{orders.length}</h2>
          </div>

          <div className="admin-card">
            <h3>Total Customers</h3>
            <h2>0</h2>
          </div>

          <div className="admin-card">
            <h3>Total Sales</h3>
            <h2>Rs. 0</h2>
          </div>

        </section>

        {/* Recent Orders */}
        <section className="admin-recent-orders">
          <h2>Recent Orders</h2>
          <p>No orders available yet.</p>
        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
