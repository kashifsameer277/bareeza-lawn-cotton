
import { useContext } from "react";
import { Link } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";
import "./AdminOrders.css";

function AdminOrders() {
  const { orders, updateOrderStatus } = useContext(OrderContext);
  const totalSales = orders.reduce(
    (total, order) => total + order.total,
    0
  );

  return (
    <div className="admin-orders-page">

      <div className="admin-orders-header">
        <div>
          <h1>Manage Orders</h1>
          <p>View and manage customer orders.</p>
        </div>

        <Link to="/admin/dashboard">
          Back to Dashboard
        </Link>
      </div>

      <div className="order-summary-cards">

        <div className="order-summary-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="order-summary-card">
          <h3>Total Order Amount</h3>
          <h2>Rs. {totalSales.toLocaleString("en-PK")}</h2>
        </div>

      </div>

      <div className="orders-list">

        <h2>Customer Orders</h2>

        {orders.length === 0 ? (
          <p>No orders available yet.</p>
        ) : (

          orders.map((order) => (

            <div className="order-card" key={order.orderNumber}>

              <div className="order-card-header">
  <div>
    <h3>{order.orderNumber}</h3>
    <p>Order Information</p>
  </div>

  <div className="order-status-control">
    <label>Order Status:</label>

    <select
      value={order.status || "New"}
      onChange={(e) =>
        updateOrderStatus(order.orderNumber, e.target.value)
      }
    >
      <option value="New">New</option>
      <option value="Confirmed">Confirmed</option>
      <option value="Processing">Processing</option>
      <option value="Dispatched">Dispatched</option>
      <option value="Delivered">Delivered</option>
      <option value="Cancelled">Cancelled</option>
    </select>
  </div>
</div>

              <div className="order-customer-info">
                <h3>Customer Information</h3>

                <p>
                  <strong>Name:</strong> {order.customer.fullName}
                </p>

                <p>
                  <strong>Contact:</strong> {order.customer.contactNumber}
                </p>

                <p>
                  <strong>WhatsApp:</strong> {order.customer.whatsappNumber}
                </p>

                <p>
                  <strong>City:</strong> {order.customer.city}
                </p>

                <p>
                  <strong>Address:</strong> {order.customer.address}
                </p>
              </div>

              <div className="order-products">
                <h3>Ordered Products</h3>

                {order.items.map((item, index) => (
                  <div
                    className="order-product-item"
                    key={`${item.code}-${index}`}
                  >
                    <span>
                      {item.name} × {item.quantity}
                      {item.type === "stitched" &&
                        ` (Size: ${item.selectedSize})`}
                    </span>

                    <span>
                      Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="order-card-footer">
                <strong>Total Amount</strong>

                <h2>
                  Rs. {order.total.toLocaleString("en-PK")}
                </h2>
              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default AdminOrders;
