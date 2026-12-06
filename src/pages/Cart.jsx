
import "./Cart.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="cart-page">
      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your shopping cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div className="cart-item" key={`${item.code}-${item.selectedSize}-${index}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  width="120"
                />

                <div>
                  <h3>{item.name}</h3>

                  <p>Product Code: {item.code}</p>

                  {item.type === "stitched" && (
                    <p>Size: {item.selectedSize}</p>
                  )}

                  <p>
                    Price: Rs.{" "}
                    {item.price.toLocaleString("en-PK")}
                  </p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.code,
                          item.selectedSize,
                          -1
                        )
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.code,
                          item.selectedSize,
                          1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <p>
                    Subtotal: Rs.{" "}
                    {(item.price * item.quantity).toLocaleString("en-PK")}
                  </p>

                  <button
                    className="remove-cart-button"
                    onClick={() =>
                      removeFromCart(
                        item.code,
                        item.selectedSize
                      )
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

         <div className="cart-total">
  <h2>
    Grand Total: Rs.{" "}
    {grandTotal.toLocaleString("en-PK")}
  </h2>

  <Link to="/checkout" className="checkout-button">
    Proceed to Checkout
  </Link>
</div>
        </>
      )}
    </main>
  );
}

export default Cart;
