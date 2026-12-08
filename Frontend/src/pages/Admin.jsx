
import { useState } from "react";

import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Search,
  IndianRupee,
  Users,
  TrendingUp,
  Globe2
} from "lucide-react";

import { useStore } from "../context/StoreContext.jsx";

const emptyProduct = {
  name: "",
  category: "Bracelets",
  price: "",
  image: "",
  description: "",
  featured: false,
  available: true
};

export default function Admin() {
  const {
    products,
    categories,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    updateOrderStatus,
    updatePaymentStatus
  } = useStore();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [categoryName, setCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");

  const menu = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: Tags },
    { id: "orders", label: "Orders", icon: ShoppingBag }
  ];

  const revenue = orders
    .filter(order => order.status !== "Cancelled")
    .reduce((sum, order) => sum + Number(order.total || 0), 0);

  const pendingOrders = orders.filter(
    order => order.status === "Pending"
  ).length;

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter(order =>
    String(order.id).toLowerCase().includes(search.toLowerCase()) ||
    order.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
    order.customer?.email?.toLowerCase().includes(search.toLowerCase())
  );

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      ...emptyProduct,
      category: categories[0] || "Bracelets"
    });
    setShowProductForm(true);
  };

  const openEditProduct = product => {
    setEditingProduct(product.id);
    setProductForm({
      name: product.name || "",
      category: product.category || categories[0] || "",
      price: product.price || "",
      image: product.image || "",
      description: product.description || "",
      featured: Boolean(product.featured),
      available: product.available !== false
    });
    setShowProductForm(true);
  };

  const handleProductSubmit = event => {
    event.preventDefault();

    const productData = {
      ...productForm,
      price: Number(productForm.price),
      rating: editingProduct
        ? products.find(p => p.id === editingProduct)?.rating || 5
        : 5
    };

    if (editingProduct) {
      updateProduct(editingProduct, productData);
    } else {
      addProduct(productData);
    }

    setShowProductForm(false);
    setEditingProduct(null);
    setProductForm(emptyProduct);
  };

  const handleDeleteProduct = id => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  const handleAddCategory = event => {
    event.preventDefault();
    if (!categoryName.trim()) return;

    addCategory(categoryName.trim());
    setCategoryName("");
  };

  const handleCategoryUpdate = oldName => {
    if (!newCategoryName.trim()) return;

    updateCategory(oldName, newCategoryName.trim());
    setEditingCategory("");
    setNewCategoryName("");
  };

  const handleDeleteCategory = name => {
    const hasProducts = products.some(
      product => product.category === name
    );

    if (hasProducts) {
      alert("This category contains products. Move or delete those products first.");
      return;
    }

    if (window.confirm(`Delete ${name} category?`)) {
      deleteCategory(name);
    }
  };

  const formatPrice = price =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="brand-mark">
  <Globe2 size={22} strokeWidth={1.5} />
</span>
          <div>
            <h2>CRYSTAL WORLD</h2>
            <small>ADMIN PANEL</small>
          </div>
        </div>

        <div className="admin-menu-label">MAIN MENU</div>

        <nav className="admin-menu">
          {menu.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={activeTab === item.id ? "active" : ""}
                onClick={() => {
                  setActiveTab(item.id);
                  setSearch("");
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.id === "orders" && orders.length > 0 && (
                  <small>{orders.length}</small>
                )}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <span>CRYSTAL WORLD</span>
          <small>Store Management System</small>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <span>STORE MANAGEMENT</span>
            <h1>
              {menu.find(item => item.id === activeTab)?.label}
            </h1>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-live-dot"></span>
            <span>Admin Panel</span>
          </div>
        </header>

        <div className="admin-content">

          {/* DASHBOARD */}
          {activeTab === "dashboard" && (
            <>
              <div className="admin-welcome">
                <div>
                  <span>WELCOME BACK</span>
                  <h2>Store Overview</h2>
                  <p>Manage your CRYSTAL WORLD store from one place.</p>
                </div>
                <button onClick={() => setActiveTab("products")}>
                  <Package size={17} /> Manage Products
                </button>
              </div>

              <div className="admin-stats">
                <div className="admin-stat-card">
                  <span className="admin-stat-icon"><Package /></span>
                  <p>Total Products</p>
                  <h2>{products.length}</h2>
                  <small>Products in your store</small>
                </div>

                <div className="admin-stat-card">
                  <span className="admin-stat-icon"><Tags /></span>
                  <p>Total Categories</p>
                  <h2>{categories.length}</h2>
                  <small>Active collections</small>
                </div>

                <div className="admin-stat-card">
                  <span className="admin-stat-icon"><ShoppingBag /></span>
                  <p>Total Orders</p>
                  <h2>{orders.length}</h2>
                  <small>{pendingOrders} pending orders</small>
                </div>

                <div className="admin-stat-card">
                  <span className="admin-stat-icon"><IndianRupee /></span>
                  <p>Order Value</p>
                  <h2>{formatPrice(revenue)}</h2>
                  <small>Excluding cancelled orders</small>
                </div>
              </div>

              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <div>
                    <span>RECENT ACTIVITY</span>
                    <h3>Recent Orders</h3>
                  </div>
                  <button onClick={() => setActiveTab("orders")}>
                    View All Orders →
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="admin-empty">
                    <ShoppingBag size={35} />
                    <h3>No orders yet</h3>
                    <p>Customer orders will appear here.</p>
                  </div>
                ) : (
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>ORDER ID</th>
                          <th>CUSTOMER</th>
                          <th>DATE</th>
                          <th>AMOUNT</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map(order => (
                          <tr key={order.id}>
                            <td>#{order.id}</td>
                            <td>{order.customer?.name || "Customer"}</td>
                            <td>
                              {order.date
                                ? new Date(order.date).toLocaleDateString("en-IN")
                                : "—"}
                            </td>
                            <td>{formatPrice(order.total)}</td>
                            <td>
                              <span className={`admin-status ${order.status?.toLowerCase()}`}>
                                {order.status || "Pending"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {/* PRODUCTS */}
          {activeTab === "products" && (
            <>
              <div className="admin-section-heading">
                <div>
                  <span>YOUR INVENTORY</span>
                  <h2>Product Management</h2>
                  <p>Add and manage your crystal products.</p>
                </div>
                <button className="admin-primary-btn" onClick={openAddProduct}>
                  <Plus size={18} /> Add Product
                </button>
              </div>

              <div className="admin-search">
                <Search size={18} />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search products..."
                />
              </div>

              <div className="admin-panel">
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>PRODUCT</th>
                        <th>CATEGORY</th>
                        <th>PRICE</th>
                        <th>AVAILABILITY</th>
                        <th>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map(product => (
                        <tr key={product.id}>
                          <td>
                            <div className="admin-product-cell">
                              <img
                                src={product.image}
                                alt={product.name}
                                onError={e => {
                                  e.currentTarget.style.visibility = "hidden";
                                }}
                              />
                              <span>{product.name}</span>
                            </div>
                          </td>
                          <td>{product.category}</td>
                          <td>{formatPrice(product.price)}</td>
                          <td>
                            <span className={`admin-status ${product.available === false ? "cancelled" : "delivered"}`}>
                              {product.available === false ? "Unavailable" : "Available"}
                            </span>
                          </td>
                          <td>
                            <div className="admin-actions">
                              <button title="Edit" onClick={() => openEditProduct(product)}>
                                <Pencil size={16} />
                              </button>
                              <button title="Delete" onClick={() => handleDeleteProduct(product.id)}>
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredProducts.length === 0 && (
                    <div className="admin-empty">
                      <Package size={32} />
                      <p>No products found.</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* CATEGORIES */}
          {activeTab === "categories" && (
            <>
              <div className="admin-section-heading">
                <div>
                  <span>STORE COLLECTIONS</span>
                  <h2>Category Management</h2>
                  <p>Organise your products into collections.</p>
                </div>
              </div>

              <div className="admin-panel admin-category-panel">
                <h3>Add New Category</h3>
                <form className="admin-category-form" onSubmit={handleAddCategory}>
                  <input
                    value={categoryName}
                    onChange={e => setCategoryName(e.target.value)}
                    placeholder="Enter category name"
                    required
                  />
                  <button className="admin-primary-btn" type="submit">
                    <Plus size={17} /> Add Category
                  </button>
                </form>
              </div>

              <div className="admin-panel">
                <div className="admin-panel-heading">
                  <div>
                    <span>COLLECTION LIST</span>
                    <h3>{categories.length} Categories</h3>
                  </div>
                </div>

                <div className="admin-category-list">
                  {categories.map(category => (
                    <div className="admin-category-item" key={category}>
                      <div className="admin-category-icon"><Tags size={19} /></div>

                      {editingCategory === category ? (
                        <input
                          value={newCategoryName}
                          onChange={e => setNewCategoryName(e.target.value)}
                          autoFocus
                        />
                      ) : (
                        <div className="admin-category-info">
                          <strong>{category}</strong>
                          <small>
                            {products.filter(p => p.category === category).length} products
                          </small>
                        </div>
                      )}

                      <div className="admin-actions">
                        {editingCategory === category ? (
                          <>
                            <button onClick={() => handleCategoryUpdate(category)} title="Save">
                              <Save size={16} />
                            </button>
                            <button onClick={() => setEditingCategory("")} title="Cancel">
                              <X size={16} />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              title="Rename"
                              onClick={() => {
                                setEditingCategory(category);
                                setNewCategoryName(category);
                              }}
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              title="Delete"
                              onClick={() => handleDeleteCategory(category)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ORDERS */}
          {activeTab === "orders" && (
            <>
              <div className="admin-section-heading">
                <div>
                  <span>SALES MANAGEMENT</span>
                  <h2>Order Management</h2>
                  <p>Review customer orders and update their status.</p>
                </div>
              </div>

              <div className="admin-search">
                <Search size={18} />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search order ID or customer..."
                />
              </div>

              {filteredOrders.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <ShoppingBag size={35} />
                  <h3>No orders found</h3>
                  <p>New customer orders will appear here.</p>
                </div>
              ) : (
                <div className="admin-order-list">
                  {filteredOrders.map(order => (
                    <article className="admin-order-card" key={order.id}>
                      <div className="admin-order-heading">
                        <div>
                          <span>ORDER ID</span>
                          <h3>#{order.id}</h3>
                          <small>
                            {order.date
                              ? new Date(order.date).toLocaleString("en-IN")
                              : "Date unavailable"}
                          </small>
                        </div>
                        <strong>{formatPrice(order.total)}</strong>
                      </div>

                      <div className="admin-order-customer">
                        <h4>Customer Details</h4>
                        <p><strong>{order.customer?.name || "—"}</strong></p>
                        <p>{order.customer?.email || "—"}</p>
                        <p>{order.customer?.phone || "—"}</p>
                        <p>
                          {[
                            order.customer?.address,
                            order.customer?.city,
                            order.customer?.state,
                            order.customer?.pincode
                          ].filter(Boolean).join(", ") || "Address unavailable"}
                        </p>
                      </div>

                      <div className="admin-order-items">
                        <h4>Ordered Products</h4>
                        {(order.items || order.cart || []).map((item, index) => (
                          <div className="admin-order-product" key={`${item.id}-${index}`}>
                            <span>{item.name} × {item.quantity || 1}</span>
                            <strong>
                              {formatPrice(Number(item.price || 0) * Number(item.quantity || 1))}
                            </strong>
                          </div>
                        ))}
                      </div>

                      <div className="admin-order-controls">
                        <label>
                          Order Status
                          <select
                            value={order.status || "Pending"}
                            onChange={e => updateOrderStatus(order.id, e.target.value)}
                          >
                            <option>Pending</option>
                            <option>Processing</option>
                            <option>Shipped</option>
                            <option>Delivered</option>
                            <option>Cancelled</option>
                          </select>
                        </label>

                        <label>
                          Payment Status
                          <select
                            value={order.paymentStatus || "Pending"}
                            onChange={e => updatePaymentStatus(order.id, e.target.value)}
                          >
                            <option>Pending</option>
                            <option>Paid</option>
                            <option>Failed</option>
                            <option>Refunded</option>
                          </select>
                        </label>
                      </div>

                      <div className="admin-order-payment">
                        <span>Payment Method: <strong>{order.paymentMethod || "COD"}</strong></span>
                        <span>Payment: <strong>{order.paymentStatus || "Pending"}</strong></span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* PRODUCT FORM */}
      {showProductForm && (
        <div className="admin-modal-backdrop" onClick={() => setShowProductForm(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-heading">
              <div>
                <span>INVENTORY MANAGEMENT</span>
                <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
              </div>
              <button onClick={() => setShowProductForm(false)}>
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleProductSubmit}>
              <label>
                Product Name
                <input
                  value={productForm.name}
                  onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="Enter product name"
                  required
                />
              </label>

              <label>
                Category
                <select
                  value={productForm.category}
                  onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                  required
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </label>

              <label>
                Price (₹)
                <input
                  type="number"
                  min="1"
                  value={productForm.price}
                  onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                  placeholder="Enter price"
                  required
                />
              </label>

              <label>
                Product Image Path
                <input
                  value={productForm.image}
                  onChange={e => setProductForm({ ...productForm, image: e.target.value })}
                  placeholder="/images/bracelets/product.png"
                />
              </label>

              <label>
                Description
                <textarea
                  value={productForm.description}
                  onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Write product description..."
                  rows="4"
                />
              </label>

              <label className="admin-check-label">
                <input
                  type="checkbox"
                  checked={productForm.featured}
                  onChange={e => setProductForm({ ...productForm, featured: e.target.checked })}
                />
                Featured Product
              </label>

              <label className="admin-check-label">
                <input
                  type="checkbox"
                  checked={productForm.available}
                  onChange={e => setProductForm({ ...productForm, available: e.target.checked })}
                />
                Available for sale
              </label>

              <button className="admin-primary-btn admin-save-btn" type="submit">
                <Save size={17} />
                {editingProduct ? "Save Changes" : "Add Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
