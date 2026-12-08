
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";
import {
  Gem,
  Sparkles,
  Globe2,
  Heart,
  Mountain,
  ArrowUpRight
} from "lucide-react";

export function Account() {
  const { user, setUser } = useStore();

  return (
    <main className="simple-page">
      <span className="eyebrow">YOUR CRYSTAL WORLD</span>
      <h1>My <em>account.</em></h1>

      {user ? (
        <div className="account-card">
          <h2>Welcome, {user.name}</h2>
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <button
            className="button button-outline"
            onClick={() => setUser(null)}
          >
            SIGN OUT
          </button>
        </div>
      ) : (
        <div className="empty-state">
          <h2>Your world awaits.</h2>
          <p>Sign in or create an account to continue.</p>
          <Link className="button button-gold" to="/login">
            SIGN IN
          </Link>{" "}
          <Link className="text-link" to="/register">
            CREATE ACCOUNT
          </Link>
        </div>
      )}
    </main>
  );
}

export function About() {
  return (
    <main className="cw-about">

      {/* OUR STORY HERO */}
      <section className="about-hero">
        <img
          src="/images/our-story-collection.png"
          alt="CRYSTAL WORLD natural crystal collection"
          className="about-hero-image"
        />
        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <span className="eyebrow">DISCOVER OUR WORLD</span>
          <h1>
            A world shaped
            <br />
            by <em>nature.</em>
          </h1>
          <p>
            Every crystal tells a story.
            Discover the extraordinary beauty
            of Earth's natural creations.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-introduction">
        <span className="eyebrow">THE STORY OF CRYSTAL WORLD</span>
        <h2>
          More than stones.
          <br />
          <em>Expressions of nature.</em>
        </h2>

        <p>
          CRYSTAL WORLD is a celebration of the extraordinary
          forms found in nature. From delicate crystal details
          to dramatic mineral formations, our collection brings
          together distinctive pieces chosen for their character,
          colour and individuality.
        </p>

        <p>
          Every natural stone carries its own patterns,
          textures and variations. No two natural formations
          are exactly alike — and that is what makes them special.
        </p>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy">
        <div className="about-philosophy-image">
          <img
            src="/images/our-story-collection.png"
            alt="Natural crystals and gemstones"
          />
        </div>

        <div className="about-philosophy-content">
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h2>
            Nature creates.
            <br />
            <em>We simply curate.</em>
          </h2>
          <p>
            Millions of years of natural processes create
            extraordinary colours, formations and patterns.
            We celebrate these details and bring together
            pieces that deserve to be discovered.
          </p>
          <Link to="/collections" className="about-link">
            EXPLORE OUR COLLECTION <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* WHAT WE CELEBRATE */}
      <section className="about-values">
        <div className="about-section-heading">
          <span className="eyebrow">WHAT DEFINES OUR WORLD</span>
          <h2>Beauty in every <em>formation.</em></h2>
          <p>
            A collection inspired by the diversity and
            individuality of natural stones.
          </p>
        </div>

        <div className="about-values-grid">
          <div className="about-value-card">
            <Gem />
            <h3>Natural Beauty</h3>
            <p>
              Discover distinctive colours, patterns
              and textures shaped by nature.
            </p>
          </div>

          <div className="about-value-card">
            <Sparkles />
            <h3>Unique Character</h3>
            <p>
              Every formation has its own appearance
              and individual character.
            </p>
          </div>

          <div className="about-value-card">
            <Mountain />
            <h3>Earth's Creations</h3>
            <p>
              Explore the fascinating world of minerals,
              crystals and agates.
            </p>
          </div>

          <div className="about-value-card">
            <Heart />
            <h3>Curated with Care</h3>
            <p>
              We celebrate thoughtful selection,
              presentation and attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* COLLECTION SHOWCASE */}
      <section className="about-collection">
        <div className="about-collection-image">
          <img
            src="/images/our-story-collection.png"
            alt="Crystal World collection showcase"
          />
        </div>

        <div className="about-collection-content">
          <span className="eyebrow">EXPLORE THE EXTRAORDINARY</span>
          <h2>
            Find your own
            <br />
            <em>piece of nature.</em>
          </h2>
          <p>
            From crystal spheres and towers to geodes,
            pyramids, agates and gemstone creations,
            explore a world of natural forms and timeless beauty.
          </p>

          <Link to="/collections" className="button button-gold">
            EXPLORE COLLECTION <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* VISION */}
      <section className="about-vision">
        <Globe2 />
        <span className="eyebrow">OUR VISION</span>
        <h2>
          Discover Nature.
          <br />
          <em>Explore Rarity.</em>
        </h2>
        <p>
          To create a destination where the extraordinary
          beauty of natural crystals, gemstones and agates
          can be discovered, appreciated and collected.
        </p>
        <strong>CRYSTAL WORLD</strong>
      </section>

    </main>
  );
}

export function Contact() {
  return (
    <main className="simple-page">
      <span className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>
      <h1>Get in <em>touch.</em></h1>
      <div className="contact-card">
        <p>
          For product enquiries, collection details or
          general assistance, reach out to our team.
        </p>
        <a href="mailto:hello@crystalworld.example">
          hello@crystalworld.example
        </a>
        <p className="demo-note">
          Replace this demo email with your official business
          contact before publishing.
        </p>
      </div>
    </main>
  );
}

export function FAQ() {
  const questions = [
    [
      "Are all crystals identical?",
      "No. Natural crystals vary in shape, colour, texture and pattern. These variations are part of their natural character."
    ],
    [
      "Can I place an order online?",
      "This is a frontend college project demo. Real checkout and payment are not enabled."
    ],
    [
      "How can I ask about a product?",
      "Use the Contact page to reach out with your product enquiry."
    ]
  ];

  return (
    <main className="simple-page">
      <span className="eyebrow">A LITTLE MORE INFORMATION</span>
      <h1>Frequently <em>asked.</em></h1>
      <div className="faq-list">
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}

export function Legal({ title }) {
  return (
    <main className="simple-page">
      <span className="eyebrow">CRYSTAL WORLD</span>
      <h1>{title}</h1>
      <div className="info-copy">
        <p>
          This is a demonstration policy page for the
          CRYSTAL WORLD college project. Replace this text
          with your final business policy before using the
          website commercially.
        </p>
        <p>
          Product images, descriptions and prices in this
          demo are illustrative. Actual product availability,
          shipping, returns and customer support terms should
          be confirmed by the business.
        </p>
      </div>
    </main>
  );
}
