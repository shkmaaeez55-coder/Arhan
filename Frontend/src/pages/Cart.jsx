
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ArrowUpRight,
  ArrowLeft,
  ShoppingBag,
  CheckCircle2,
  Package
} from "lucide-react";

import { useStore } from "../context/StoreContext.jsx";

export function Cart() {
  const { cart, changeQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  return (
    <main className="simple-page cart-page">
      <span className="eyebrow">YOUR SELECTION</span>
      <h1>Shopping <em>bag.</em></h1>

      {cart.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={36} />
          <h2>Your bag is waiting.</h2>
          <p>Discover a piece that feels uniquely yours.</p>
          <Link className="button button-gold" to="/collections">
            EXPLORE COLLECTIONS
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>

                  <b>
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </b>

                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>

                    <b>{item.quantity}</b>

                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="remove-item"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h3>ORDER SUMMARY</h3>

            <div>
              <span>Subtotal</span>
              <b>₹{total.toLocaleString("en-IN")}</b>
            </div>

            <div>
              <span>Shipping</span>
              <span>Confirmed separately</span>
            </div>

            <div className="summary-total">
              <span>Estimated total</span>
              <b>₹{total.toLocaleString("en-IN")}</b>
            </div>

            <button
              type="button"
              className="button button-gold full-button"
              onClick={() => navigate("/checkout")}
            >
              CONTINUE TO CHECKOUT
              <ArrowUpRight size={16} />
            </button>

            <p>
              Shipping charges, if applicable, will be confirmed
              before dispatch. Online payment is not enabled yet.
            </p>

            <Link className="back-link" to="/collections">
              <ArrowLeft size={15} />
              CONTINUE SHOPPING
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}


// CHECKOUT PAGE

export function Checkout() {
  const { cart, user, placeOrder } = useStore();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "COD"
  });

  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your shopping bag is empty.");
      return;
    }

    const newOrder = placeOrder({
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim()
      },
      paymentMethod: form.paymentMethod
    });

    if (!newOrder) {
      setError("Unable to place your order. Please try again.");
      return;
    }

    setOrder(newOrder);
  };

  // ORDER CONFIRMATION
  if (order) {
    return (
      <main className="simple-page checkout-page">
        <div className="order-success">
          <CheckCircle2 size={58} />

          <span className="eyebrow">ORDER CONFIRMED</span>

          <h1>Thank you for <em>choosing us.</em></h1>

          <p>
            Your order has been placed successfully.
            Thank you for shopping with CRYSTAL WORLD.
          </p>

          <div className="order-confirmation-card">
            <span>YOUR ORDER NUMBER</span>
            <h2>{order.id}</h2>

            <div>
              <span>Order total</span>
              <b>
                ₹{Number(order.total).toLocaleString("en-IN")}
              </b>
            </div>

            <div>
              <span>Payment method</span>
              <b>{order.paymentMethod}</b>
            </div>

            <div>
              <span>Order status</span>
              <b>{order.status}</b>
            </div>
          </div>

          <Link to="/orders" className="button button-gold">
            VIEW MY ORDERS
            <ArrowUpRight size={16} />
          </Link>

          <Link to="/collections" className="back-link">
            CONTINUE EXPLORING
          </Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="simple-page checkout-page">
        <span className="eyebrow">CHECKOUT</span>
        <h1>Your bag is <em>empty.</em></h1>

        <div className="empty-state">
          <p>Add products to your bag before checking out.</p>
          <Link className="button button-gold" to="/collections">
            EXPLORE COLLECTIONS
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="simple-page checkout-page">
      <span className="eyebrow">ALMOST YOURS</span>
      <h1>Secure <em>checkout.</em></h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section className="checkout-section">
            <span className="eyebrow">01 / CUSTOMER INFORMATION</span>
            <h2>Contact details</h2>

            <div className="checkout-fields">
              <label>
                Full name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Phone number
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />
              </label>
            </div>
          </section>

          <section className="checkout-section">
            <span className="eyebrow">02 / DELIVERY</span>
            <h2>Shipping address</h2>

            <div className="checkout-fields">
              <label>
                House / Street / Area
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your complete delivery address"
                  rows={3}
                  required
                />
              </label>

              <label>
                City
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Your city"
                  required
                />
              </label>

              <label>
                State
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="Your state"
                  required
                />
              </label>

              <label>
                PIN code
                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                />
              </label>
            </div>
          </section>

          <section className="checkout-section">
            <span className="eyebrow">03 / PAYMENT</span>
            <h2>Payment method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={form.paymentMethod === "COD"}
                onChange={handleChange}
              />

              <span>
                <b>Cash on Delivery</b>
                <small>Pay when your order is delivered.</small>
              </span>
            </label>

            <p className="checkout-note">
              Online payments are not available in this frontend demo.
            </p>
          </section>

          {error && (
            <p className="checkout-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="button button-gold full-button"
          >
            PLACE YOUR ORDER
            <ArrowUpRight size={16} />
          </button>

          <Link to="/cart" className="back-link">
            <ArrowLeft size={15} />
            RETURN TO BAG
          </Link>
        </form>

        <aside className="cart-summary checkout-summary">
          <h3>YOUR ORDER</h3>

          {cart.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <b>{item.name}</b>
                <span>Quantity: {item.quantity}</span>
              </div>

              <strong>
                ₹{(
                  Number(item.price) * Number(item.quantity)
                ).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}

          <div>
            <span>Subtotal</span>
            <b>₹{subtotal.toLocaleString("en-IN")}</b>
          </div>

          <div>
            <span>Shipping</span>
            <span>Confirmed separately</span>
          </div>

          <div className="summary-total">
            <span>Estimated total</span>
            <b>₹{subtotal.toLocaleString("en-IN")}</b>
          </div>

          <p>
            Final shipping charges will be confirmed before dispatch.
          </p>
        </aside>
      </div>
    </main>
  );
}


// WISHLIST PAGE

export function Wishlist() {
  const { wishlist, toggleWishlist } = useStore();

  return (
    <main className="simple-page">
      <span className="eyebrow">SAVED FOR LATER</span>
      <h1>Your <em>wishlist.</em></h1>

      {wishlist.length ? (
        <div className="product-grid">
          {wishlist.map((item) => (
            <div className="wish-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <b>
                ₹{Number(item.price).toLocaleString("en-IN")}
              </b>

              <button
                type="button"
                className="text-link"
                onClick={() => toggleWishlist(item)}
              >
                REMOVE FROM WISHLIST
              </button>

              <Link to={`/product/${item.id}`}>
                VIEW PIECE
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No saved pieces yet.</h2>
          <p>Keep the pieces you love close at hand.</p>

          <Link className="button button-gold" to="/collections">
            DISCOVER THE COLLECTION
          </Link>
        </div>
      )}
    </main>
  );
}
