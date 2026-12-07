
import { useLocation, Link } from "react-router-dom";

function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <main>
        <h2>No order information found.</h2>
        <Link to="/shop">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="order-confirmation">
      <h1>Thank You for Your Order!</h1>

      <p>Your order has been prepared successfully.</p>

      <h2>Order Details</h2>

      <p>
        <strong>Order Number:</strong> {order.orderNumber}
      </p>

      <h2>Customer Information</h2>

      <p>Name: {order.customer.fullName}</p>
      <p>Contact: {order.customer.contactNumber}</p>
      <p>WhatsApp: {order.customer.whatsappNumber}</p>
      <p>City: {order.customer.city}</p>
      <p>Address: {order.customer.address}</p>

      <h2>Ordered Products</h2>

      {order.items.map((item, index) => (
        <div key={`${item.code}-${item.selectedSize}-${index}`}>
          <p>{item.name}</p>
          <p>Code: {item.code}</p>

          {item.type === "stitched" && (
            <p>Size: {item.selectedSize}</p>
          )}

          <p>Quantity: {item.quantity}</p>
          <p>
            Price: Rs.{" "}
            {(item.price * item.quantity).toLocaleString("en-PK")}
          </p>
        </div>
      ))}

      <h2>
        Total Amount: Rs.{" "}
        {order.total.toLocaleString("en-PK")}
      </h2>

      <button disabled>
        WhatsApp Order (Number Pending)
      </button>

      <Link to="/shop">Continue Shopping</Link>
    </main>
  );
}

export default OrderConfirmation;
