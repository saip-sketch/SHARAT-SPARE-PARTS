
import { motion } from "framer-motion";
import { Bike } from "lucide-react";
import { bikeBrands } from "../data/storeData";

export default function PopularBrands({ setSelectedBrand }) {
  return (
    <section className="brands-section">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">PARTS FOR YOUR MOTORCYCLE</span>
          <h2>Shop by <span>bike brand</span></h2>
          <p>Explore parts for popular motorcycle manufacturers.</p>
        </div>
      </div>

      <div className="popular-brand-grid">
        {bikeBrands.slice(1).map((brand, index) => (
          <motion.button
            key={brand}
            className="popular-brand-card"
            onClick={() => {
              setSelectedBrand(brand);
              document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ y: -5, scale: 1.02 }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
          >
            <Bike size={25} />
            <strong>{brand}</strong>
            <span>Explore parts</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
