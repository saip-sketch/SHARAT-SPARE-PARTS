
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Bike,
  Search,
  X,
} from "lucide-react";

import { bikeBrands, bikeModels } from "../data/storeData";

export default function BikeBrandNav({
  selectedBrand,
  setSelectedBrand,
  selectedModel,
  setSelectedModel,
}) {
  const [openBrand, setOpenBrand] = useState(null);
  const [modelSearch, setModelSearch] = useState("");

  const handleBrandClick = (brand) => {
    setSelectedBrand(brand);
    setSelectedModel("");
    setOpenBrand((current) => current === brand ? null : brand);
    setModelSearch("");
  };

  const handleModelSelect = (brand, model) => {
    setSelectedBrand(brand);
    setSelectedModel(model);
    setOpenBrand(null);
    setModelSearch("");
  };

  const closeDropdown = () => {
    setOpenBrand(null);
    setModelSearch("");
  };

  return (
    <nav className="bike-brand-nav">
      <div className="brand-nav-inner">
        {bikeBrands.map((brand, index) => {
          const hasModels = Boolean(bikeModels[brand]);
          const isOpen = openBrand === brand;
          const isActive = selectedBrand === brand;
          const isLastBrand = index === bikeBrands.length - 1;

          const filteredModels = (bikeModels[brand] || []).filter(
            (model) =>
              model.toLowerCase().includes(modelSearch.toLowerCase())
          );

          return (
            <div
              key={brand}
              className={`brand-nav-wrapper ${
                isOpen ? "dropdown-open" : ""
              } ${isLastBrand ? "last-brand-wrapper" : ""}`}
              onMouseEnter={() => {
                if (hasModels) setOpenBrand(brand);
              }}
              onMouseLeave={closeDropdown}
            >
              <button
                className={`brand-nav-item ${isActive ? "active" : ""}`}
                onClick={() => {
                  if (hasModels) {
                    handleBrandClick(brand);
                  } else {
                    setSelectedBrand("All Bikes");
                    setSelectedModel("");
                    closeDropdown();
                  }
                }}
                aria-expanded={hasModels ? isOpen : undefined}
              >
                <span>{brand}</span>

                {hasModels && (
                  <ChevronDown
                    size={14}
                    className={`brand-chevron ${isOpen ? "rotated" : ""}`}
                  />
                )}
              </button>

              <AnimatePresence>
                {hasModels && isOpen && (
                  <motion.div
                    className="brand-dropdown"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  >
                    <div className="dropdown-heading">
                      <div className="dropdown-brand-icon">
                        <Bike size={22} />
                      </div>

                      <div>
                        <h3>{brand} Bikes</h3>
                        <p>Select your motorcycle model</p>
                      </div>

                      <button
                        className="dropdown-close"
                        onClick={closeDropdown}
                        aria-label="Close dropdown"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="dropdown-search">
                      <Search size={17} />

                      <input
                        type="text"
                        placeholder={`Search ${brand} models...`}
                        value={modelSearch}
                        onChange={(event) =>
                          setModelSearch(event.target.value)
                        }
                        onClick={(event) => event.stopPropagation()}
                      />
                    </div>

                    <div className="dropdown-model-list">
                      {filteredModels.length > 0 ? (
                        filteredModels.map((model) => (
                          <button
                            key={model}
                            className={`dropdown-model-item ${
                              selectedModel === model ? "selected" : ""
                            }`}
                            onClick={() => handleModelSelect(brand, model)}
                          >
                            <span className="model-bike-icon">
                              <Bike size={17} />
                            </span>

                            <span>{model}</span>

                            {selectedModel === model && (
                              <span className="model-selected-check">✓</span>
                            )}
                          </button>
                        ))
                      ) : (
                        <div className="no-models">No models found.</div>
                      )}
                    </div>

                    <div className="dropdown-footer">
                      <span>{filteredModels.length} models available</span>
                      <span>SHARAT SPARE PARTS</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
