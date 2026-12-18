import "./OrderInvoice.css";
function OrderInvoice({ order }) {
  const orderDate = order.orderDate
    ? new Date(order.orderDate).toLocaleString("en-PK")
    : "Date not available";

  return (
    <div className="order-invoice">
      <div className="invoice-header">
        <h1>BAREEZA</h1>
        <h3>Lawn & Cotton by AKS Collection</h3>
        <p>Customer Order Invoice</p>
      </div>

      <hr />

      <div className="invoice-details">
        <p><strong>Order Number:</strong> {order.orderNumber}</p>
        <p><strong>Order Date:</strong> {orderDate}</p>
        <p><strong>Order Status:</strong> {order.status || "New"}</p>
      </div>

      <div className="invoice-customer">
        <h3>Customer Information</h3>
        <p><strong>Name:</strong> {order.customer.fullName}</p>
        <p><strong>Contact:</strong> {order.customer.contactNumber}</p>
        <p><strong>WhatsApp:</strong> {order.customer.whatsappNumber}</p>
        <p><strong>City:</strong> {order.customer.city}</p>
        <p><strong>Address:</strong> {order.customer.address}</p>
      </div>

      <div className="invoice-products">
        <h3>Order Items</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Size</th>
              <th>Price</th>
            </tr>
          </thead>

          <tbody>
            {order.items.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>
                  {item.type === "stitched"
                    ? item.selectedSize
                    : "N/A"}
                </td>
                <td>
                  Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="invoice-total">
        <h2>
          Total Amount: Rs. {order.total.toLocaleString("en-PK")}
        </h2>
      </div>

     
    </div>
  );
}

export default OrderInvoice;
