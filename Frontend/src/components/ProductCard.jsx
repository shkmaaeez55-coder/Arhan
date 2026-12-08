
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { useStore } from "../context/StoreContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();

  const saved = wishlist.some(item => item.id === product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        {product.featured && (
          <span className="product-tag">CURATED</span>
        )}

        <button
          className={`wish-button ${saved ? "saved" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Add to wishlist"
        >
          <Heart
            size={17}
            fill={saved ? "currentColor" : "none"}
          />
        </button>

        <div className="product-quick">
          <Link to={`/product/${product.id}`}>
            <Eye size={16} /> QUICK VIEW
          </Link>

          <button onClick={() => addToCart(product)}>
            <ShoppingBag size={16} /> ADD TO BAG
          </button>
        </div>
      </div>

      <div className="product-info">
        <span>{product.category}</span>

        <Link to={`/product/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <div className="product-meta">
          <b>₹{Number(product.price).toLocaleString("en-IN")}</b>

          {product.rating && (
            <small>★ {product.rating}</small>
          )}
        </div>
      </div>
    </article>
  );
}
