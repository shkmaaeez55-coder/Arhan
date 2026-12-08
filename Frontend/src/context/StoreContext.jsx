
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  products as initialProducts,
  categories as initialCategories
} from "../data/products.jsx";

import {
  getProducts,
  getCategories
} from "../api/api.js";

const StoreContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() =>
    readStorage("cw-cart", [])
  );

  const [wishlist, setWishlist] = useState(() =>
    readStorage("cw-wishlist", [])
  );

  const [user, setUser] = useState(() =>
    readStorage("cw-user", null)
  );

  const [products, setProducts] = useState(() =>
    readStorage("cw-products", initialProducts)
  );

  const [categories, setCategories] = useState(() =>
    readStorage("cw-categories", initialCategories)
  );

  const [orders, setOrders] = useState(() =>
    readStorage("cw-orders", [])
  );

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // LOAD DATA FROM DJANGO API
  useEffect(() => {
    let active = true;

    async function loadStoreData() {
      try {
        setLoading(true);
        setApiError("");

        const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);

        if (!active) return;

        // api.js already formats the product data
        setProducts(productData);

        // api.js returns category names as strings
        setCategories(categoryData);

      } catch (error) {
        console.error("Django API Error:", error);

        if (active) {
          setApiError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadStoreData();

    return () => {
      active = false;
    };
  }, []);

  // SAVE DATA IN LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("cw-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("cw-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("cw-user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("cw-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("cw-categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("cw-orders", JSON.stringify(orders));
  }, [orders]);

  // CART FUNCTIONS
  const addToCart = (product) => {
    if (!product || product.available === false) return;

    setCart(previous => {
      const existing = previous.find(
        item => item.id === product.id
      );

      if (existing) {
        return previous.map(item =>
          item.id === product.id
            ? {
                ...item,
                quantity: (item.quantity || 1) + 1
              }
            : item
        );
      }

      return [
        ...previous,
        { ...product, quantity: 1 }
      ];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart(previous =>
      previous.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(
                1,
                (item.quantity || 1) + amount
              )
            }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart(previous =>
      previous.filter(item => item.id !== id)
    );
  };

  const clearCart = () => setCart([]);

  // WISHLIST FUNCTIONS
  const toggleWishlist = (product) => {
    setWishlist(previous => {
      const exists = previous.some(
        item => item.id === product.id
      );

      return exists
        ? previous.filter(item => item.id !== product.id)
        : [...previous, product];
    });
  };

  // ORDER FUNCTIONS (LOCAL FOR NOW)
  const placeOrder = (checkoutDetails = {}) => {
    if (cart.length === 0) return null;

    const total = cart.reduce(
      (sum, item) =>
        sum +
        Number(item.price || 0) *
        Number(item.quantity || 1),
      0
    );

    const customer = checkoutDetails.customer || {
      name: checkoutDetails.name || user?.name || "",
      email: checkoutDetails.email || user?.email || "",
      phone: checkoutDetails.phone || user?.phone || "",
      address: checkoutDetails.address || "",
      city: checkoutDetails.city || "",
      state: checkoutDetails.state || "",
      pincode: checkoutDetails.pincode || ""
    };

    const order = {
      id: `CW${Date.now()}`,
      date: new Date().toISOString(),
      customer,
      items: cart.map(item => ({ ...item })),
      subtotal: total,
      total,
      paymentMethod: "COD",
      paymentStatus: "Pending",
      status: "Pending"
    };

    setOrders(previous => [order, ...previous]);
    setCart([]);

    return order;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(previous =>
      previous.map(order =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const updatePaymentStatus = (orderId, newStatus) => {
    setOrders(previous =>
      previous.map(order =>
        order.id === orderId
          ? { ...order, paymentStatus: newStatus }
          : order
      )
    );
  };

  const cancelOrder = (orderId) => {
    setOrders(previous =>
      previous.map(order =>
        order.id === orderId &&
        order.status === "Pending"
          ? { ...order, status: "Cancelled" }
          : order
      )
    );
  };

  // LOCAL PRODUCT MANAGEMENT
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now()
    };

    setProducts(previous => [
      newProduct,
      ...previous
    ]);

    return newProduct;
  };

  const updateProduct = (id, updatedData) => {
    setProducts(previous =>
      previous.map(product =>
        product.id === id
          ? { ...product, ...updatedData, id }
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts(previous =>
      previous.filter(product => product.id !== id)
    );

    setCart(previous =>
      previous.filter(item => item.id !== id)
    );

    setWishlist(previous =>
      previous.filter(item => item.id !== id)
    );
  };

  // CATEGORY MANAGEMENT
  const addCategory = (category) => {
    const name = String(category).trim();

    if (!name) return;

    setCategories(previous => {
      const exists = previous.some(
        item => item.toLowerCase() === name.toLowerCase()
      );

      return exists ? previous : [...previous, name];
    });
  };

  const updateCategory = (oldName, newName) => {
    const name = String(newName).trim();

    if (!name) return;

    setCategories(previous =>
      previous.map(item =>
        item === oldName ? name : item
      )
    );

    setProducts(previous =>
      previous.map(product =>
        product.category === oldName
          ? { ...product, category: name }
          : product
      )
    );
  };

  const deleteCategory = (categoryName) => {
    setCategories(previous =>
      previous.filter(item => item !== categoryName)
    );
  };

  const value = {
    cart,
    setCart,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,

    wishlist,
    toggleWishlist,

    user,
    setUser,

    products,
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,

    categories,
    setCategories,
    addCategory,
    updateCategory,
    deleteCategory,

    orders,
    setOrders,
    placeOrder,
    updateOrderStatus,
    updatePaymentStatus,
    cancelOrder,

    loading,
    apiError
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error(
      "useStore must be used inside StoreProvider"
    );
  }

  return context;
}
