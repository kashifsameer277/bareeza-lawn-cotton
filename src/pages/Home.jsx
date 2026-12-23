
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import "./Home.css";
import CategorySection from "../components/CategorySection";

function Home() {

  const products = [
    {
      code: "1001",
      name: "Floral Lawn - 2 Piece",
      price: 3499,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
    },
    {
      code: "1002",
      name: "Embroidered Lawn - 3 Piece",
      price: 4999,
      image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3"
    },
    {
      code: "1003",
      name: "Premium Cotton - 2 Piece",
      price: 2999,
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1"
    },
    {
      code: "1004",
      name: "Cotton Pret Suit",
      price: 3799,
      image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"
    }
  ];

  return (
    <main>

      {/* Homepage Banner */}
      <section className="hero">

        <div className="hero-content">
          <p className="hero-subtitle">
            THE NEW SEASON COLLECTION
          </p>

          <h1>
            Elegance in <br />
            Every Thread
          </h1>

          <p className="hero-description">
            Discover our beautiful collection of
            premium lawn and cotton suits.
          </p>

          <Link to="/shop" className="shop-button">
  EXPLORE COLLECTION
</Link>
        </div>

      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <CategorySection />
        <div className="section-heading">
          <p>OUR EXCLUSIVE COLLECTION</p>
          <h2>New Arrivals</h2>
          <span>
            Discover the latest styles from Bareeza
          </span>
        </div>

        <div className="product-grid">

          {products.map((product) => (
            <ProductCard
              key={product.code}
              product={product}
            />
          ))}

        </div>

      </section>

    </main>
  );
}

export default Home;
