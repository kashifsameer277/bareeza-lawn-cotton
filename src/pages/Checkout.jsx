
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleSubmit = (event) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const order = {
    orderNumber: `BRZ-${Date.now()}`,
status: "New",
orderDate: new Date().toISOString(),
    customer: {
      fullName: formData.get("fullName"),
      contactNumber: formData.get("contactNumber"),
      whatsappNumber: formData.get("whatsappNumber"),
      city: formData.get("city"),
      address: formData.get("address"),
    },

    items: cartItems,
    total: grandTotal,
  };
addOrder(order);
  navigate("/order-confirmation", {
    state: { order },
  });
};

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <h1>Checkout</h1>
        <p>Your cart is empty. Please add products before checkout.</p>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <section className="checkout-form-section">
          <h2>Customer Information</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              required
            />

            <label>Contact Number</label>
            <input
              type="tel"
              name="contactNumber"
              placeholder="03XXXXXXXXX"
              required
            />

            <label>WhatsApp Number</label>
            <input
              type="tel"
              name="whatsappNumber"
              placeholder="Enter WhatsApp number"
              required
            />

            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="Enter your city"
              required
            />

            <label>Complete Delivery Address</label>
            <textarea
              placeholder="House number, street, area and nearby landmark"
              rows="4"
              name="address"
              required
            />

            <button type="submit">
              Continue to Order Confirmation
            </button>
          </form>
        </section>

        <section className="checkout-summary">
          <h2>Your Order</h2>

          {cartItems.map((item, index) => (
            <div
              className="checkout-item"
              key={`${item.code}-${item.selectedSize}-${index}`}
            >
              <p>
                {item.name} × {item.quantity}
              </p>

              {item.type === "stitched" && (
                <p>Size: {item.selectedSize}</p>
              )}

              <p>
                Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
              </p>
            </div>
          ))}

          <div className="checkout-total">
            <h3>
              Total: Rs. {grandTotal.toLocaleString("en-PK")}
            </h3>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Checkout;
