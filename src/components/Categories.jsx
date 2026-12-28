
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../data/storeData";

export default function Categories({
  selectedCategory,
  setSelectedCategory,
}) {
  const showProducts = () => {
    document.querySelector(".sale-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="content-section" id="categories">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">EXPLORE OUR COLLECTION</span>

          <h2>
            Shop by <span>category</span>
          </h2>

          <p>
            Find the right replacement parts and upgrades for your motorcycle.
          </p>
        </div>

        <button
          type="button"
          className="view-all"
          onClick={() => {
            setSelectedCategory("All Categories");
            showProducts();
          }}
        >
          View all parts <ArrowUpRight size={17} />
        </button>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => {
          const isSelected = selectedCategory === category.name;

          return (
            <motion.button
              type="button"
              className={`category-card ${isSelected ? "category-selected" : ""}`}
              key={category.name}
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedCategory(
                  isSelected ? "All Categories" : category.name
                );
                showProducts();
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              whileHover={{ y: -5 }}
            >
              <span className="category-emoji">
                {category.icon}
              </span>

              <div className="category-info">
                <h3>{category.name}</h3>
                <small>{category.count}</small>
              </div>

              <ArrowUpRight
                className="category-arrow"
                size={19}
              />
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
