
import { Link } from "react-router-dom";
import "./CategorySection.css";

function CategorySection() {
  const categories = [
    {
      name: "2-Piece Stitched Suits",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c",
    },
    {
      name: "2-Piece Embroidered Stitched Suits",
      image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3",
    },
    {
      name: "2-Piece Luxury Embroidered Stitched Suits",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1",
    },
    {
      name: "2-Piece Unstitched Suits",
      image: "https://images.unsplash.com/photo-1605763240000-7e93b172d754",
    },
    {
      name: "3-Piece Unstitched Suits",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
    },
  ];

  return (
    <section className="category-section">
      <div className="section-heading">
        <p>EXPLORE OUR STYLE</p>
        <h2>Shop By Category</h2>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            to="/shop"
            state={{ selectedCategory: category.name }}
            className="category-card"
            key={category.name}
          >
            <img src={category.image} alt={category.name} />

            <div className="category-overlay">
              <h3>{category.name}</h3>
              <span>EXPLORE NOW</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
