import Orders from "./pages/Orders.jsx";

import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Intro from "./components/Intro.jsx";

import Home from "./pages/Home.jsx";
import Collections from "./pages/Collections.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";

import { Register, Login, ForgotPassword } from "./pages/Auth.jsx";

import { Account, About, Contact, FAQ, Legal } from "./pages/Info.jsx";

import { Cart, Wishlist, Checkout } from "./pages/Cart.jsx";

// Admin page
import Admin from "./pages/Admin.jsx";

import { StoreProvider } from "./context/StoreContext.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  const noShell = [
    "/login",
    "/register",
    "/forgot-password",
    "/admin"
  ].includes(location.pathname);

  return (
    <>
      <ScrollToTop />

      {!noShell && <Navbar />}

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/product/:id" element={<ProductDetails />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<Account />} />

            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/privacy" element={<Legal title="Privacy policy." />} />
            <Route path="/terms" element={<Legal title="Terms & conditions." />} />
            <Route path="/checkout" element={<Checkout />} />
            {/* ADMIN DASHBOARD */}
            <Route path="/admin" element={<Admin />} />

            <Route
              path="*"
              element={
                <main className="simple-page">
                  <h1>Page not found.</h1>
                </main>
              }
            />
          </Routes>
        </motion.div>
      </AnimatePresence>

      {!noShell && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Intro />
      <AnimatedRoutes />
    </StoreProvider>
  );
}
