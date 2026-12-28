
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, SearchX } from "lucide-react";
import { products } from "../data/storeData";

export default function FlashSale({
  search,
  selectedBrand,
  selectedModel,
  selectedCategory,
  addToCart,
  clearFilters,
}) {
  const sectionRef = useRef(null);
  const isFirstRender = useRef(true);

  // Scroll only when a filter changes.
  // Skip the initial page load.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [selectedBrand, selectedModel, selectedCategory]);

  const query = search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const searchableText = [
      product.name,
      product.brand,
      product.category,
      product.partNumber || "",
      ...(product.tags || []),
      ...(product.compatibleModels || []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !query || searchableText.includes(query);

    const matchesBrand =
      selectedBrand === "All Bikes" ||
      product.brand === selectedBrand ||
      (product.compatibleBrands || []).includes(selectedBrand) ||
      product.universalFitment === true;

    const matchesModel =
      !selectedModel ||
      product.universalFitment === true ||
      (product.compatibleModels || []).includes(selectedModel);

    const matchesCategory =
      selectedCategory === "All Categories" ||
      product.category === selectedCategory;

    return (
      matchesSearch &&
      matchesBrand &&
      matchesModel &&
      matchesCategory
    );
  });

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedBrand !== "All Bikes" ||
    selectedModel !== "" ||
    selectedCategory !== "All Categories";

  return (
    <section
      ref={sectionRef}
      className="content-section sale-section"
      id="products"
    >
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">
            OUR SPARE PARTS COLLECTION
          </span>

          <h2>
            Explore <span>parts</span>
          </h2>

          <p>
            Find replacement parts and upgrades for your motorcycle.
          </p>
        </div>

        <span className="sale-highlight">
          {filtered.length} PRODUCTS
        </span>
      </div>

      {(selectedBrand !== "All Bikes" || selectedModel) && (
        <div className="active-bike-filter">
          <span>Selected bike:</span>

          <strong>
            {selectedBrand}
            {selectedModel ? ` · ${selectedModel}` : ""}
          </strong>
        </div>
      )}

      {selectedCategory !== "All Categories" && (
        <div className="active-bike-filter">
          <span>Selected category:</span>
          <strong>{selectedCategory}</strong>
        </div>
      )}

      {search.trim() && (
        <div className="active-bike-filter">
          <span>Search results for:</span>
          <strong>"{search.trim()}"</strong>
        </div>
      )}

      <div className="product-grid">
        {filtered.map((product, index) => (
          <motion.article
            className="product-card"
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: Math.min(index * 0.04, 0.25),
            }}
            whileHover={{ y: -6 }}
          >
            <div className="product-image">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
              />

              {product.discount > 0 && (
                <span className="discount-label">
                  {product.discount}% OFF
                </span>
              )}
            </div>

            <div className="product-details">
              <small>
                {product.category} · {product.brand}
              </small>

              <h3>{product.name}</h3>

              {product.partNumber && (
                <span className="product-part-number">
                  Part No: {product.partNumber}
                </span>
              )}

              <div className="product-rating">
                <Star size={14} fill="currentColor" />
                {product.rating}
              </div>

              <div className="product-prices">
                <strong>
                  ₹{product.price.toLocaleString("en-IN")}
                </strong>

                {product.oldPrice > product.price && (
                  <del>
                    ₹{product.oldPrice.toLocaleString("en-IN")}
                  </del>
                )}
              </div>

              <button
                className="add-cart-button"
                onClick={() => addToCart(product)}
                type="button"
              >
                <ShoppingCart size={17} />
                Add to cart
              </button>
            </div>
          </motion.article>
        ))}

        {filtered.length === 0 && (
          <div className="empty-products">
            <SearchX size={38} />

            <h3>No matching spare parts found</h3>

            <p>
              {selectedModel
                ? `We don't have matching products for ${selectedModel} yet.`
                : "Try changing your search or removing some selections."}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
              >
                Clear all selections
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
