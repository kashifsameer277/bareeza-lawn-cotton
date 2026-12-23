
import { useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import "./Shop.css";
import ProductCard from "../components/ProductCard";

function Shop() {
  const { products } = useContext(ProductContext);
  const location = useLocation();

  const [selectedCategory, setSelectedCategory] = useState(
    location.state?.selectedCategory || "All Products"
  );

  const categories = [
    "All Products",
    "2-Piece Stitched Suits",
    "2-Piece Embroidered Stitched Suits",
    "2-Piece Luxury Embroidered Stitched Suits",
    "2-Piece Unstitched Suits",
    "3-Piece Unstitched Suits"
  ];

  const filteredProducts = products.filter((product) => {
    return (
      selectedCategory === "All Products" ||
      product.category === selectedCategory
    );
  });

  return (
    <main className="shop-page">

      <section className="shop-heading">
        <p>BAREEZA LAWN & COTTON BY AKS COLLECTION</p>
        <h1>Our Collection</h1>
        <span>Discover elegance in every thread.</span>
      </section>

      <section className="shop-content">

        <aside className="shop-sidebar">
          <h2>Categories</h2>

          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "active-filter"
                  : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </aside>

        <div className="shop-products">
          <h2>
            {selectedCategory === "All Products"
              ? "All Products"
              : selectedCategory}
          </h2>

          <p>{filteredProducts.length} Products Found</p>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.code}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <p>No products found.</p>
          )}
        </div>

      </section>
    </main>
  );
}

export default Shop;
