
import { useParams, Link } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ProductContext } from "../context/ProductContext";
import "./ProductDetails.css";
const sizeMeasurements = {
  Small: {
    chest: "36",
    shoulder: "14",
    shirtLength: "38",
    sleeveLength: "21",
    armhole: "16",
    waist: "28–30",
    hip: "38",
    trouserLength: "38",
    thigh: "23",
    bottom: "14",
  },

  Medium: {
    chest: "38",
    shoulder: "14.5",
    shirtLength: "39",
    sleeveLength: "21.5",
    armhole: "17",
    waist: "30–32",
    hip: "40",
    trouserLength: "39",
    thigh: "24",
    bottom: "14.5",
  },

  Large: {
    chest: "40",
    shoulder: "15",
    shirtLength: "40",
    sleeveLength: "22",
    armhole: "18",
    waist: "32–34",
    hip: "42",
    trouserLength: "40",
    thigh: "25",
    bottom: "15",
  },
};

function ProductDetails() {
  const { products } = useContext(ProductContext);
  const { code } = useParams();
const [selectedSize, setSelectedSize] = useState("");
const { addToCart } = useContext(CartContext);
const handleAddToCart = () => {
  if (product.type === "stitched" && !selectedSize) {
    alert("Please select a size first.");
    return;
  }

  addToCart(product, selectedSize);

  alert("Product added to cart successfully!");
};
  const product = products.find(
    (item) => item.code === code
  );

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  return (
    <main className="product-details-page">

      <div className="product-details-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-details-info">

        <p className="details-brand">
          BAREEZA LAWN & COTTON BY AKS COLLECTION
        </p>

        <p className="details-code">
          Product Code: {product.code}
        </p>

        <h1>{product.name}</h1>

        <h2 className="details-price">
          Rs. {product.price.toLocaleString("en-PK")}
        </h2>

        <p className="details-description">
          {product.description}
        </p>

        <p className="details-category">
          Category: {product.category}
        </p>

     
{product.type === "stitched" && (
  <div className="size-selection">
    <h3>Select Size</h3>

    {["Small", "Medium", "Large"].map((size) => (
      <button
        key={size}
        className={selectedSize === size ? "selected-size" : ""}
        onClick={() => setSelectedSize(size)}
      >
        {size}
      </button>
    ))}

    {selectedSize && (
      <div className="size-measurements">
        <h3>{selectedSize} Size Measurements (Inches)</h3>

        <h4>Shirt Measurements</h4>
        <p>Chest: {sizeMeasurements[selectedSize].chest}"</p>
        <p>Shoulder: {sizeMeasurements[selectedSize].shoulder}"</p>
        <p>Shirt Length: {sizeMeasurements[selectedSize].shirtLength}"</p>
        <p>Sleeve Length: {sizeMeasurements[selectedSize].sleeveLength}"</p>
        <p>Armhole: {sizeMeasurements[selectedSize].armhole}"</p>

        <h4>Trouser Measurements</h4>
        <p>Waist: {sizeMeasurements[selectedSize].waist}"</p>
        <p>Hip: {sizeMeasurements[selectedSize].hip}"</p>
        <p>Trouser Length: {sizeMeasurements[selectedSize].trouserLength}"</p>
        <p>Thigh: {sizeMeasurements[selectedSize].thigh}"</p>
        <p>Bottom: {sizeMeasurements[selectedSize].bottom}"</p>
      </div>
    )}
  </div>
)}


        {product.type === "unstitched" && (
          <p className="unstitched-message">
            This is an unstitched fabric suit.
          </p>
        )}

        <button
  className="add-cart-details"
  onClick={handleAddToCart}
>
  Add to Cart
</button>

        <Link to="/shop" className="back-to-shop">
          ← Continue Shopping
        </Link>

      </div>

    </main>
  );
}

export default ProductDetails;
