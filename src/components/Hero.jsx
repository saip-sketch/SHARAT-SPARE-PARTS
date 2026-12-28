
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  PackageCheck,
  Wrench,
  Settings,
  Zap,
  Disc,
  Bike,
  CheckCircle2,
} from "lucide-react";

const highlights = [
  {
    icon: Settings,
    label: "Engine Parts",
  },
  {
    icon: Disc,
    label: "Brake Parts",
  },
  {
    icon: Zap,
    label: "Electrical Parts",
  },
  {
    icon: Wrench,
    label: "Everyday Essentials",
  },
];

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <span className="hero-label">
            <Wrench size={15} />
            YOUR COMPLETE BIKE SPARE PARTS DESTINATION
          </span>

          <h1>
            EVERY BIKE.
            <br />
            EVERY PART.
            <br />
            <span>ONE DESTINATION.</span>
          </h1>

          <p>
            From classic motorcycles to the latest models,
            find the spare parts you need in one place.
            Engine components, brakes, electricals, body parts,
            accessories and much more — we've got your ride covered.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="primary-button">
              Explore spare parts
              <ArrowRight size={18} />
            </a>

            <a href="#categories" className="secondary-button">
              Browse categories
            </a>
          </div>

          <div className="hero-trust">
            <span>
              <ShieldCheck size={17} />
              Wide parts selection
            </span>

            <span>
              <PackageCheck size={17} />
              Old to latest models
            </span>
          </div>

          <div className="hero-parts-list">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="hero-part-item"
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.55 + index * 0.12,
                  }}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.94, x: 35 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <img
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1400"
            alt="Motorcycle representing the Sharat Spare Parts collection"
          />

          <div className="hero-image-overlay" />

          <div className="hero-image-caption">
            <span>FROM CLASSIC TO CURRENT</span>
            <strong>WE KEEP YOUR RIDE MOVING.</strong>
          </div>

          <motion.div
            className="hero-sale-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <div className="hero-sale-icon">
              <Bike size={23} />
            </div>

            <div>
              <small>ONE PLACE FOR YOUR BIKE</small>
              <strong>ALL PARTS. ALL RIDES.</strong>
              <span>
                <CheckCircle2 size={13} />
                Find your perfect fit
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
