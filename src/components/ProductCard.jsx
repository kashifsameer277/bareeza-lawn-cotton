import "./ProductCard.css";
function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">

        <p className="product-code">
          Code: {product.code}
        </p>

        <h3>{product.name}</h3>

        <p className="product-price">
          Rs. {product.price.toLocaleString("en-PK")}
        </p>

        <button>
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;
