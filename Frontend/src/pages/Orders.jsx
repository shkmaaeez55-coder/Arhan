
import { Link } from "react-router-dom";
import {
  Package,
  ArrowLeft,
  CalendarDays,
  MapPin,
  XCircle,
  ShoppingBag,
  CreditCard,
  ChevronRight
} from "lucide-react";

import { useStore } from "../context/StoreContext.jsx";

export default function Orders() {
  const { user, orders = [], cancelOrder } = useStore();

  const myOrders = user
    ? orders.filter(
        (order) =>
          order.customer?.email?.toLowerCase() ===
          user.email?.toLowerCase()
      )
    : [];

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const getStatusClass = (status) => {
    const value = String(status || "Pending").toLowerCase();

    if (value === "delivered") return "cw-status-delivered";
    if (value === "shipped") return "cw-status-shipped";
    if (value === "confirmed") return "cw-status-confirmed";
    if (value === "cancelled") return "cw-status-cancelled";

    return "cw-status-pending";
  };

  const handleCancel = (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (confirmed) {
      cancelOrder(orderId);
    }
  };

  if (!user) {
    return (
      <main className="cw-orders-page">
        <div className="cw-orders-heading">
          <span className="cw-orders-eyebrow">YOUR PURCHASES</span>
          <h1>My <em>orders.</em></h1>
          <p>Sign in to explore your purchase history.</p>
        </div>

        <div className="cw-orders-empty">
          <Package size={42} />
          <h2>Please sign in first</h2>
          <p>Your order history will be available after signing in.</p>
          <Link to="/login" className="cw-orders-gold-button">
            SIGN IN <ChevronRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  const sortedOrders = [...myOrders].reverse();

  return (
    <main className="cw-orders-page">

      {/* PAGE HEADING */}
      <section className="cw-orders-hero">
        <span className="cw-orders-eyebrow">
          THE CRYSTAL WORLD EXPERIENCE
        </span>

        <h1>
          My <em>orders.</em>
        </h1>

        <p>
          Welcome, {user.name || "Customer"}. Follow every detail
          of your CRYSTAL WORLD purchases.
        </p>
      </section>

      {/* ORDER SUMMARY */}
      <section className="cw-orders-toolbar">
        <div>
          <span className="cw-orders-eyebrow">YOUR PURCHASE HISTORY</span>
          <h2>
            {myOrders.length}{" "}
            {myOrders.length === 1 ? "Order" : "Orders"}
          </h2>
        </div>

        <Link to="/collections" className="cw-orders-explore">
          <ShoppingBag size={16} />
          EXPLORE COLLECTIONS
        </Link>
      </section>

      {/* EMPTY ORDERS */}
      {myOrders.length === 0 ? (
        <div className="cw-orders-empty">
          <Package size={46} />

          <h2>No orders yet.</h2>

          <p>
            Your next favourite crystal is waiting to be discovered.
          </p>

          <Link to="/collections" className="cw-orders-gold-button">
            DISCOVER THE COLLECTION
            <ChevronRight size={16} />
          </Link>
        </div>
      ) : (

        /* ORDER LIST */
        <section className="cw-orders-list">

          {sortedOrders.map((order) => {
            const items = order.items || order.cart || [];

            const productCount = items.reduce(
              (total, item) =>
                total + Number(item.quantity || 1),
              0
            );

            return (
              <article className="cw-order-card" key={order.id}>

                {/* CARD HEADER */}
                <div className="cw-order-header">

                  <div>
                    <span className="cw-order-label">
                      ORDER NUMBER
                    </span>

                    <h3>{order.id || order.order_number}</h3>
                  </div>

                  <span
                    className={`cw-order-status ${getStatusClass(
                      order.status
                    )}`}
                  >
                    {order.status || "Pending"}
                  </span>

                </div>

                {/* ORDER META */}
                <div className="cw-order-meta">

                  <span>
                    <CalendarDays size={15} />
                    {formatDate(order.createdAt || order.date || order.created_at)}
                  </span>

                  <span>
                    <Package size={15} />
                    {productCount} item(s)
                  </span>

                </div>

                {/* PRODUCTS */}
                <div className="cw-order-products">

                  {items.map((item, index) => (
                    <div
                      className="cw-order-product"
                      key={`${order.id}-${item.id || index}`}
                    >

                      <div className="cw-order-image">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name || item.product_name || "Crystal product"}
                          />
                        ) : (
                          <Package size={25} />
                        )}
                      </div>

                      <div className="cw-order-product-info">
                        <h4>
                          {item.name || item.product_name || "Crystal Product"}
                        </h4>

                        <span>
                          Quantity: {item.quantity || 1}
                        </span>

                        <span>
                          Unit price: ₹{formatPrice(item.price)}
                        </span>
                      </div>

                      <strong className="cw-order-item-price">
                        ₹
                        {formatPrice(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        )}
                      </strong>

                    </div>
                  ))}

                </div>

                {/* PAYMENT INFORMATION */}
                <div className="cw-order-information">

                  <div className="cw-order-info-item">
                    <span>PAYMENT METHOD</span>
                    <strong>
                      <CreditCard size={14} />
                      {order.paymentMethod || "COD"}
                    </strong>
                  </div>

                  <div className="cw-order-info-item">
                    <span>PAYMENT STATUS</span>
                    <strong>{order.paymentStatus || "Pending"}</strong>
                  </div>

                  <div className="cw-order-info-item cw-order-total">
                    <span>ORDER TOTAL</span>
                    <strong>₹{formatPrice(order.total)}</strong>
                  </div>

                </div>

                {/* DELIVERY ADDRESS */}
                {order.customer?.address && (
                  <div className="cw-order-address">
                    <MapPin size={17} />

                    <div>
                      <span>DELIVERY ADDRESS</span>
                      <p>
                        {order.customer.address}
                        {order.customer.city
                          ? `, ${order.customer.city}`
                          : ""}
                        {order.customer.state
                          ? `, ${order.customer.state}`
                          : ""}
                        {order.customer.pincode
                          ? ` - ${order.customer.pincode}`
                          : ""}
                      </p>
                    </div>
                  </div>
                )}

                {/* CANCEL BUTTON */}
                {order.status === "Pending" && (
                  <div className="cw-order-actions">
                    <button
                      type="button"
                      className="cw-order-cancel"
                      onClick={() => handleCancel(order.id)}
                    >
                      <XCircle size={16} />
                      CANCEL ORDER
                    </button>
                  </div>
                )}

              </article>
            );
          })}

        </section>
      )}

      {/* BACK LINK */}
      <div className="cw-orders-bottom">
        <Link to="/account">
          <ArrowLeft size={16} />
          BACK TO MY ACCOUNT
        </Link>
      </div>

    </main>
  );
}