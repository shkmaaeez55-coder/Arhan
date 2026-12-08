
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  SlidersHorizontal,
  X,
  Search,
  ArrowUpRight
} from "lucide-react";

import ProductCard from "../components/ProductCard.jsx";
import { getProducts, getCategories } from "../api/api.js";

const BACKEND_URL = "http://127.0.0.1:8000";

// Convert Django image path into a usable image URL
function getImageUrl(image) {
  if (!image) return "/images/placeholder.png";

  if (image.startsWith("http")) {
    return image;
  }

  return `${BACKEND_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

// Convert Django product data into frontend format
function formatProduct(item, categoryMap) {
  return {
    ...item,
    id: item.id,
    name: item.name,
    category:
      item.category_name ||
      item.category ||
      categoryMap[item.category] ||
      "Uncategorized",
    description: item.description || "",
    price: Number(item.price || 0),
    original_price: item.original_price
      ? Number(item.original_price)
      : null,
    image: getImageUrl(item.image),
    featured: Boolean(item.featured ?? item.is_featured),
    available: item.available ?? (Number(item.stock) > 0),
    rating: null
  };
}

export default function Collections() {
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [available, setAvailable] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);

  // LOAD PRODUCTS AND CATEGORIES FROM DJANGO
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);

        if (!Array.isArray(productData) || !Array.isArray(categoryData)) {
          throw new Error("Invalid API response");
        }

        // Create category ID -> category name mapping
        const categoryMap = {};

        categoryData.forEach((item) => {
          categoryMap[item.id] = item.name;
        });

        // Format products
        const formattedProducts = productData.map((item) =>
          formatProduct(item, categoryMap)
        );

        // Get category names
        const formattedCategories = categoryData
  .map((item) =>
    typeof item === "string" ? item : item.name
  )
  .filter(Boolean);

        if (isMounted) {
          setProducts(formattedProducts);
          setCategories(formattedCategories);
        }
      } catch (err) {
        console.error("CRYSTAL WORLD API ERROR:", err);

        if (isMounted) {
          setError(
            "Products load nahi ho paye. Backend server aur API connection check karo."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // HANDLE URL SEARCH AND CATEGORY
  useEffect(() => {
    setSearch(searchParams.get("search") || "");

    const requestedCategory = searchParams.get("category");

    if (requestedCategory) {
      setCategory(requestedCategory);
    } else {
      setCategory("All");
    }
  }, [searchParams]);

  // COMBINE BACKEND CATEGORIES AND PRODUCT CATEGORIES
  const allCategories = useMemo(() => {
    const productCategories = products
      .map((product) => product.category)
      .filter(Boolean);

    return [
      ...new Set([
        ...categories,
        ...productCategories
      ])
    ];
  }, [categories, products]);

  // SEARCH, FILTER AND SORT PRODUCTS
  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = products.filter((product) => {
      const matchesCategory =
        category === "All" ||
        product.category?.toLowerCase() === category.toLowerCase();

      const matchesPrice =
        Number(product.price) <= maxPrice;

      const matchesAvailability =
        !available || product.available;

      const searchableText = [
        product.name,
        product.category,
        product.description
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      return (
        matchesCategory &&
        matchesPrice &&
        matchesAvailability &&
        matchesSearch
      );
    });

    if (sort === "low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "featured") {
      result = [...result].sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
    }

    return result;
  }, [products, category, search, sort, maxPrice, available]);

  // CLEAR ALL FILTERS
  function clearFilters() {
    setCategory("All");
    setSearch("");
    setSort("featured");
    setMaxPrice(10000);
    setAvailable(false);
  }

  return (
    <main className="collection-page">

      {/* COLLECTION HERO */}
      <section className="collection-hero">
        <span className="eyebrow">
          THE CRYSTAL WORLD EDIT
        </span>

        <h1>
          Explore the world
          <br />
          <em>of crystals.</em>
        </h1>

        <p>
          A collection of natural forms, rare details and timeless character.
        </p>
      </section>

      <div className="collection-layout">

        {/* FILTER SIDEBAR */}
        <aside
          className={`filters ${
            mobileFilters ? "filters-open" : ""
          }`}
        >

          <div className="filter-title">
            <h3>REFINE YOUR SEARCH</h3>

            <button
              type="button"
              onClick={() => setMobileFilters(false)}
              className="close-filter"
              aria-label="Close filters"
            >
              <X />
            </button>
          </div>

          {/* CATEGORY FILTER */}
          <div className="filter-group">
            <h4>COLLECTION</h4>

            <button
              type="button"
              className={
                category === "All"
                  ? "filter-option selected"
                  : "filter-option"
              }
              onClick={() => setCategory("All")}
            >
              All Collections
              <span>{products.length}</span>
            </button>

            {allCategories.map((item, index) => (
              <button
                type="button"
                key={item}
                className={
                  category === item
                    ? "filter-option selected"
                    : "filter-option"
                }
                onClick={() => setCategory(item)}
              >
                {item}

                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          {/* PRICE FILTER */}
          <div className="filter-group">
            <h4>PRICE RANGE</h4>

            <input
              type="range"
              min="500"
              max="10000"
              step="100"
              value={maxPrice}
              onChange={(event) =>
                setMaxPrice(Number(event.target.value))
              }
            />

            <div className="range-label">
              <span>₹500</span>

              <b>
                ₹{maxPrice.toLocaleString("en-IN")}
              </b>
            </div>
          </div>

          {/* STOCK FILTER */}
          <div className="filter-group">
            <label className="availability">
              <input
                type="checkbox"
                checked={available}
                onChange={(event) =>
                  setAvailable(event.target.checked)
                }
              />

              In stock only
            </label>
          </div>

          <button
            type="button"
            className="clear-filter"
            onClick={clearFilters}
          >
            CLEAR ALL FILTERS
          </button>
        </aside>

        {/* MOBILE FILTER BACKDROP */}
        {mobileFilters && (
          <button
            type="button"
            className="filter-backdrop"
            onClick={() => setMobileFilters(false)}
            aria-label="Close filters"
          />
        )}

        {/* PRODUCT RESULTS */}
        <section className="collection-results">

          <div className="results-toolbar">

            <div>
              <span className="eyebrow">
                THE COMPLETE EDIT
              </span>

              <h2>
                {category === "All"
                  ? "All collections"
                  : category}
              </h2>

              <p>
                {loading
                  ? "Loading products..."
                  : `${visible.length} considered pieces`}
              </p>
            </div>

            <div className="sort-tools">

              <button
                type="button"
                className="mobile-filter-button"
                onClick={() => setMobileFilters(true)}
              >
                <SlidersHorizontal size={16} />
                FILTER
              </button>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>

            </div>
          </div>

          {/* COLLECTION SEARCH */}
          <form
            className="cw-collection-search"
            onSubmit={(event) => event.preventDefault()}
          >
            <Search size={19} />

            <input
              type="search"
              placeholder="Search by product, crystal or category..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </form>

          {search && (
            <p className="cw-search-results-label">
              SEARCH RESULTS FOR: <strong>{search}</strong>
            </p>
          )}

          {/* LOADING STATE */}
          {loading ? (
            <div className="empty-state">
              <p>Discovering our crystal collection...</p>
            </div>

          ) : error ? (
            <div className="empty-state">
              <h3>Unable to load collection</h3>
              <p>{error}</p>
            </div>

          ) : visible.length > 0 ? (
            <div className="product-grid collection-grid">
              {visible.map((product) => (
                <ProductCard
                  product={product}
                  key={product.id}
                />
              ))}
            </div>

          ) : (
            <div className="empty-state">
              <Search size={30} />

              <h3>No pieces found</h3>

              <p>
                We couldn't find a matching crystal. Try another name
                or adjust your filters.
              </p>

              <button
                type="button"
                className="button button-gold"
                onClick={clearFilters}
              >
                CLEAR SEARCH & FILTERS
                <ArrowUpRight size={16} />
              </button>
            </div>
          )}

        </section>
      </div>
    </main>
  );
}
