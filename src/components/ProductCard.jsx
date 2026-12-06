
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const [showSizeOptions, setShowSizeOptions] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");

  const handleAddToCart = () => {
    if (product.type === "stitched") {
      setShowSizeOptions(true);
      return;
    }

    addToCart(product);
    alert("Product added to cart successfully!");
  };

  const handleConfirmAdd = () => {
    if (!selectedSize) {
      alert("Please select a size first.");
      return;
    }

    addToCart(product, selectedSize);

    alert("Product added to cart successfully!");

    setSelectedSize("");
    setShowSizeOptions(false);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <p className="product-code">
          Code: {product.code}
        </p>

        <h3>{product.name}</h3>

        <p className="product-price">
          Rs. {product.price.toLocaleString("en-PK")}
        </p>

        <Link
          to={`/product/${product.code}`}
          className="view-details-button"
        >
          View Details
        </Link>

        <button onClick={handleAddToCart}>
          Add to Cart
        </button>

        {showSizeOptions && (
          <div className="card-size-selection">
            <p>Select Size:</p>

            {["Small", "Medium", "Large"].map((size) => (
              <button
                key={size}
                className={
                  selectedSize === size ? "selected-size" : ""
                }
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}

            <button onClick={handleConfirmAdd}>
              Confirm Add to Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
