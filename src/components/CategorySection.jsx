
import "./CategorySection.css";

function CategorySection() {

  const categories = [
    {
      name: "Lawn Collection",
      image: "https://images.unsplash.com/photo-1605763240000-7e93b172d754",
      link: "/lawn"
    },
    {
      name: "Cotton Collection",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
      link: "/cotton"
    },
    {
      name: "Ready to Wear",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1",
      link: "/ready-to-wear"
    }
  ];

  return (
    <section className="category-section">

      <div className="section-heading">
        <p>EXPLORE OUR STYLE</p>
        <h2>Shop By Category</h2>
      </div>

      <div className="category-grid">

        {categories.map((category) => (
          <a
            href={category.link}
            className="category-card"
            key={category.name}
          >
            <img
              src={category.image}
              alt={category.name}
            />

            <div className="category-overlay">
              <h3>{category.name}</h3>
              <span>EXPLORE NOW</span>
            </div>

          </a>
        ))}

      </div>

    </section>
  );
}

export default CategorySection;
