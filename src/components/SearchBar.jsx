
import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchBar({ search, setSearch, onSearch }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.();
  };

  return (
    <section className="search-section">
      <div className="search-inner">
        <form className="search-box" onSubmit={handleSubmit}>
          <Search size={21} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search bike spare parts, product name or part number..."
            aria-label="Search bike spare parts"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="search-clear"
            >
              Clear
            </button>
          )}

          <button className="search-submit" type="submit">
            <Search size={17} />
            Search
          </button>
        </form>

        <div className="search-hint">
          <span>
            <SlidersHorizontal size={13} />
            Popular searches:
          </span>

          <button type="button" onClick={() => setSearch("Brake")}>
            Brake pads
          </button>

          <button type="button" onClick={() => setSearch("Chain")}>
            Chain kit
          </button>

          <button type="button" onClick={() => setSearch("Headlight")}>
            Headlight
          </button>

          <button type="button" onClick={() => setSearch("Clutch")}>
            Clutch plate
          </button>
        </div>
      </div>
    </section>
  );
}
