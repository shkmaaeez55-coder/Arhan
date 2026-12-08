
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Gem,
  ShieldCheck,
  PackageCheck,
  Rotate3D
} from "lucide-react";

import ProductCard from "../components/ProductCard.jsx";
import { products, categories } from "../data/products.jsx";

const categoryImages = [
  "/images/blue-lace-agate-bracelet.png",
  "/images/crystal-tree-luxury.png",
  "/images/orgone.png",
  "/images/freeform-luxury.png"
];


const categoryName = (category) => {
  if (typeof category === "string") return category;
  return category?.name || category?.title || category?.label || "Explore Collection";
};

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const featuredCategories = categories.slice(0, 4);
  const featuredProduct = products[0];

  return (
    <main className="cw-home">

      {/* HERO SECTION */}
      <section className="cw-hero">
        <div className="cw-hero-bg" />

        <div className="cw-hero-overlay" />

        <motion.div
          className="cw-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
        >
          <span className="cw-eyebrow">
            <Sparkles size={14} />
            THE WORLD OF NATURAL LUXURY
          </span>

          <h1>
            Discover the
            <br />
            <em>extraordinary.</em>
          </h1>

          <p>
            A curated world of rare crystals, natural stones
            and timeless creations shaped by nature.
          </p>

          <div className="cw-hero-buttons">
            <Link to="/collections" className="cw-primary-btn">
              EXPLORE COLLECTION <ArrowUpRight size={17} />
            </Link>

            <Link to="/about" className="cw-outline-btn">
              OUR STORY
            </Link>
          </div>

          <div className="cw-hero-note">
            <span>01</span>
            <span className="cw-note-line" />
            <span>RARE BY NATURE. TIMELESS BY DESIGN.</span>
          </div>
        </motion.div>

        <div className="cw-hero-side-text">
          NATURAL BEAUTY · EXCEPTIONAL CRAFT
        </div>

        <a href="#cw-intro" className="cw-scroll">
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown size={16} />
        </a>
      </section>

      {/* INTRO STRIP */}
      <section className="cw-intro-strip" id="cw-intro">
        <div>
          <span className="cw-section-label">THE CRYSTAL WORLD EXPERIENCE</span>
          <h2>
            Nature's finest creations,
            <br />
            <em>collected for you.</em>
          </h2>
        </div>

        <p>
          Every crystal carries a story millions of years in the making.
          Explore distinctive forms, natural textures and extraordinary
          details in our curated collection.
        </p>
      </section>

      {/* FEATURED CRYSTAL */}
      {featuredProduct && (
        <section className="cw-featured">
          <div className="cw-featured-image-wrap">
            <img
              src="/images/pyrite-featured-luxury.png"
              alt="Natural Golden Pyrite Crystal Cluster"
              className="cw-featured-image"
            />

            <div className="cw-featured-image-caption">
              <span>THE FEATURED PIECE</span>
              <Gem size={18} />
            </div>
          </div>

          <motion.div
            className="cw-featured-content"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="cw-section-label">A WORLD OF RARE BEAUTY</span>

            <h2>
              Beyond ordinary.
              <br />
              <em>Beautifully natural.</em>
            </h2>

            <p>
              Discover statement pieces and distinctive natural
              formations selected for their unique character,
              beauty and timeless appeal.
            </p>

            <div className="cw-featured-points">
              <span><Gem size={16} /> Distinctive Natural Pieces</span>
              <span><Sparkles size={16} /> Curated Collections</span>
              <span><Rotate3D size={16} /> Explore Every Detail</span>
            </div>

            <Link to="/collections" className="cw-text-link">
              DISCOVER THE COLLECTION <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </section>
      )}

      {/* CATEGORY SECTION */}
      <section className="cw-categories">
        <div className="cw-section-heading">
          <div>
            <span className="cw-section-label">EXPLORE OUR WORLD</span>
            <h2>Collections of <em>distinction.</em></h2>
          </div>

          <Link to="/collections" className="cw-text-link">
            VIEW ALL COLLECTIONS <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="cw-category-grid">
          {featuredCategories.map((category, index) => (
            <Link
              to={`/collections?category=${encodeURIComponent(categoryName(category))}`}
              className="cw-category-card"
              key={categoryName(category) + index}
            >
              <img
                src={categoryImages[index % categoryImages.length]}
                alt={categoryName(category)}
              />

              <div className="cw-category-shade" />

              <div className="cw-category-info">
                <span>0{index + 1} / COLLECTION</span>
                <h3>{categoryName(category)}</h3>
                <span className="cw-category-explore">
                  EXPLORE <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="cw-arrivals">
        <div className="cw-section-heading">
          <div>
            <span className="cw-section-label">JUST DISCOVERED</span>
            <h2>New <em>arrivals.</em></h2>
            <p className="cw-heading-description">
              Explore the latest additions to our crystal world.
            </p>
          </div>

          <Link to="/collections" className="cw-text-link">
            SHOP ALL <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="cw-product-grid">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id || product.name || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="cw-story">
        <div className="cw-story-image">
          <img
            src="/images/citrine-wings-luxury.png"
            alt="Natural Citrine Crystal Wings"
          />
        </div>

        <div className="cw-story-content">
          <span className="cw-section-label">OUR PHILOSOPHY</span>

          <h2>
            Formed by nature.
            <br />
            <em>Chosen with passion.</em>
          </h2>

          <p>
            At CRYSTAL WORLD, we celebrate the extraordinary beauty
            of natural stones and crystals. Our world brings together
            distinctive pieces for those who appreciate nature's art.
          </p>

          <Link to="/about" className="cw-primary-btn">
            DISCOVER OUR STORY <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* BRAND PROMISE */}
      <section className="cw-promises">
        <div className="cw-promise-item">
          <Gem size={25} />
          <h3>Distinctive Finds</h3>
          <p>Explore unique natural forms and creations.</p>
        </div>

        <div className="cw-promise-item">
          <ShieldCheck size={25} />
          <h3>Carefully Curated</h3>
          <p>Collections selected with attention to detail.</p>
        </div>

        <div className="cw-promise-item">
          <PackageCheck size={25} />
          <h3>Thoughtful Service</h3>
          <p>A considered experience from discovery to delivery.</p>
        </div>
      </section>

    </main>
  );
}
