
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ArrowLeft
} from "lucide-react";

import { getProducts } from "../api/api.js";
import { useStore } from "../context/StoreContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function ProductDetails() {
  const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { addToCart, wishlist, toggleWishlist } = useStore();

  // LOAD PRODUCTS FROM DJANGO API
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Product Details API Error:", err);

        if (isMounted) {
          setError("Product details load nahi ho payi.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  // FIND SELECTED PRODUCT
  const product = products.find(
    item => item.id === Number(id)
  );

  // LOADING
  if (loading) {
    return (
      <main className="simple-page">
        <h1>Discovering your crystal...</h1>
        <p>Please wait while we load the product details.</p>
      </main>
    );
  }

  // API ERROR
  if (error) {
    return (
      <main className="simple-page">
        <h1>Unable to load product</h1>
        <p>{error}</p>
        <Link to="/collections">Return to collections</Link>
      </main>
    );
  }

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <main className="simple-page">
        <h1>Piece not found</h1>
        <Link to="/collections">Return to collections</Link>
      </main>
    );
  }

  const saved = wishlist.some(
    item => item.id === product.id
  );

  // RELATED PRODUCTS
  const relatedProducts = products
    .filter(
      item =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 3);

  return (
    <main className="detail-page">

      {/* BREADCRUMBS */}
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> /
        <Link to="/collections"> COLLECTIONS</Link> /
        {product.category?.toUpperCase()}
      </div>

      <div className="detail-layout">

        {/* PRODUCT IMAGE */}
        <div className="detail-image">
          <img
            src={product.image}
            alt={product.name}
          />

          <span className="detail-image-note">
            A NATURAL OBJECT · EACH PIECE IS UNIQUE
          </span>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="detail-info">

          <span className="eyebrow">
            {product.category} / CURATED PIECE
          </span>

          <h1>{product.name}</h1>

          {product.rating && (
            <div className="detail-rating">
              ★ {product.rating}
              <span> · Carefully curated selection</span>
            </div>
          )}

          <div className="detail-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </div>

          <p>{product.description}</p>

          <div className="detail-rule" />

          {/* COLLECTION */}
          <div className="detail-spec">
            <span>COLLECTION</span>
            <b>{product.category}</b>
          </div>

          {/* AVAILABILITY */}
          <div className="detail-spec">
            <span>AVAILABILITY</span>
            <b>
              {product.available
                ? "In stock"
                : "Currently unavailable"}
            </b>
          </div>

          {/* QUANTITY */}
          <div className="quantity-row">
            <span>QUANTITY</span>

            <div className="quantity-control">

              <button
                type="button"
                onClick={() =>
                  setQuantity(Math.max(1, quantity - 1))
                }
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>

              <b>{quantity}</b>

              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
                disabled={!product.available}
              >
                <Plus size={14} />
              </button>

            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="detail-actions">

            <button
              className="button button-gold"
              disabled={!product.available}
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(product);
                }
              }}
            >
              <ShoppingBag size={17} />
              ADD TO BAG
            </button>

            <button
              className={`detail-wish ${saved ? "saved" : ""}`}
              onClick={() => toggleWishlist(product)}
              aria-label="Add to wishlist"
            >
              <Heart
                fill={saved ? "currentColor" : "none"}
              />
            </button>

          </div>

          <p className="demo-note">
            Demo storefront · Checkout and payment are not enabled.
          </p>

          <Link
            className="back-link"
            to="/collections"
          >
            <ArrowLeft size={15} />
            BACK TO COLLECTIONS
          </Link>

        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="related section-pad">

          <div className="section-heading">
            <div>
              <span className="eyebrow">
                CONTINUE DISCOVERING
              </span>

              <h2>
                Related <em>pieces.</em>
              </h2>
            </div>
          </div>

          <div className="product-grid">
            {relatedProducts.map(item => (
              <ProductCard
                product={item}
                key={item.id}
              />
            ))}
          </div>

        </section>
      )}

    </main>
  );
}
