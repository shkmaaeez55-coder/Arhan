
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  ChevronDown,
  ArrowRight,
  Globe2,
  Package
} from "lucide-react";

import { useStore } from "../context/StoreContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();
  const { cart, wishlist, user } = useStore();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const closeMenu = () => {
    setOpen(false);
    setAccountOpen(false);
    setSearchOpen(false);
  };

  const submitSearch = (event) => {
    event.preventDefault();

    const query = searchText.trim();

    if (!query) return;

    navigate(`/collections?search=${encodeURIComponent(query)}`);
    setSearchText("");
    closeMenu();
  };

  return (
    <header className="navbar">

      {/* BRAND LOGO */}
      <Link to="/" className="brand" onClick={closeMenu}>
        <Globe2
          className="brand-globe"
          size={32}
          strokeWidth={1.3}
        />

        <span className="brand-text">
          <span className="brand-name">CRYSTAL WORLD</span>
          <small>THE ART OF RARE CRYSTALS</small>
        </span>
      </Link>

      {/* MAIN NAVIGATION */}
      <nav className={open ? "nav-links active" : "nav-links"}>
        <NavLink to="/" onClick={closeMenu}>
          HOME
        </NavLink>

        <NavLink to="/collections" onClick={closeMenu}>
          COLLECTIONS
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          OUR STORY
        </NavLink>

        <NavLink to="/contact" onClick={closeMenu}>
          CONTACT
        </NavLink>
      </nav>

      {/* ACTIONS */}
      <div className="nav-actions">

        {/* SEARCH */}
        <button
          type="button"
          className="nav-search-trigger"
          onClick={() => {
            setSearchOpen(!searchOpen);
            setAccountOpen(false);
          }}
          aria-label="Search products"
        >
          {searchOpen ? <X size={19} /> : <Search size={19} />}
        </button>

        {/* ACCOUNT MENU */}
        <div className="account-menu-wrap">
          <button
            type="button"
            className="account-trigger"
            onClick={() => {
              setAccountOpen(!accountOpen);
              setSearchOpen(false);
            }}
            aria-label="Open account menu"
            aria-expanded={accountOpen}
          >
            <UserRound size={19} />
            <ChevronDown size={13} />
          </button>

          {accountOpen && (
            <div className="account-menu-panel">

              <span className="account-menu-label">
                YOUR CRYSTAL WORLD
              </span>

              {user ? (
                <>
                  <p className="account-welcome">
                    Welcome, {user.name}!
                  </p>

                  <Link
                    to="/account"
                    onClick={closeMenu}
                    className="account-menu-primary"
                  >
                    MY ACCOUNT
                  </Link>

                  <Link
                    to="/orders"
                    onClick={closeMenu}
                    className="account-menu-secondary"
                  >
                    <Package size={15} />
                    MY ORDERS
                  </Link>
                </>
              ) : (
                <>
                  <p className="account-welcome">
                    Welcome to a world of rare beauty.
                  </p>

                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="account-menu-primary"
                  >
                    SIGN IN
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="account-menu-secondary"
                  >
                    CREATE AN ACCOUNT
                  </Link>
                </>
              )}

            </div>
          )}
        </div>

        {/* WISHLIST */}
        <Link
          to="/wishlist"
          className="count-link"
          aria-label="Wishlist"
        >
          <Heart size={18} />
          <i>{wishlist.length}</i>
        </Link>

        {/* CART */}
        <Link
          to="/cart"
          className="count-link"
          aria-label="Shopping bag"
        >
          <ShoppingBag size={18} />
          <i>{cartCount}</i>
        </Link>

        {/* MOBILE MENU */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>

      {/* SEARCH PANEL */}
      {searchOpen && (
        <div className="cw-search-panel">
          <form
            onSubmit={submitSearch}
            className="cw-search-form"
          >
            <Search size={21} />

            <input
              type="search"
              autoFocus
              placeholder="Search crystals, stones, bracelets..."
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
            />

            <button type="submit" aria-label="Submit search">
              <ArrowRight size={20} />
            </button>
          </form>

          <p className="cw-search-hint">
            SEARCH OUR COLLECTION OF NATURAL CRYSTALS
          </p>
        </div>
      )}

    </header>
  );
}
