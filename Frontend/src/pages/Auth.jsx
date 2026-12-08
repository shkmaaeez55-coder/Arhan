
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  ArrowUpRight,
  Gem,
  ArrowLeft
} from "lucide-react";
import { useStore } from "../context/StoreContext.jsx";

export function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: ""
  });

  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const { setUser } = useStore();
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    setMessage("");

    if (form.password.length < 6) {
      return setMessage("Password must contain at least 6 characters.");
    }

    if (form.password !== form.confirm) {
      return setMessage("Passwords do not match.");
    }

    const users = JSON.parse(localStorage.getItem("cw-users") || "[]");

    if (users.some(user => user.email === form.email)) {
      return setMessage("This email is already registered.");
    }

    const user = {
      name: form.name,
      email: form.email,
      phone: form.phone
    };

    localStorage.setItem(
      "cw-users",
      JSON.stringify([...users, { ...user, password: form.password }])
    );

    setUser(user);
    navigate("/account");
  }

  return (
    <AuthShell
      label="JOIN OUR WORLD"
      title="Create your account."
      subtitle="Become a part of a world shaped by natural beauty."
      type="register"
    >
      <form onSubmit={submit} className="auth-form luxury-auth-form">

        <AuthInput
          label="FULL NAME"
          placeholder="Enter your full name"
          value={form.name}
          onChange={value => setForm({ ...form, name: value })}
        />

        <AuthInput
          label="EMAIL ADDRESS"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={value => setForm({ ...form, email: value })}
        />

        <AuthInput
          label="MOBILE NUMBER"
          placeholder="+91 00000 00000"
          value={form.phone}
          onChange={value => setForm({ ...form, phone: value })}
        />

        <PasswordInput
          label="PASSWORD"
          placeholder="Minimum 6 characters"
          value={form.password}
          onChange={value => setForm({ ...form, password: value })}
          show={show}
          toggle={() => setShow(!show)}
        />

        <PasswordInput
          label="CONFIRM PASSWORD"
          placeholder="Re-enter your password"
          value={form.confirm}
          onChange={value => setForm({ ...form, confirm: value })}
          show={show}
          toggle={() => setShow(!show)}
        />

        <label className="terms-check">
          <input type="checkbox" required />
          <span>I agree to the terms and privacy policy.</span>
        </label>

        {message && <p className="form-message">{message}</p>}

        <button className="button button-gold full-button">
          CREATE ACCOUNT <ArrowUpRight size={17} />
        </button>

        <p className="auth-switch">
          Already a member? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");

  const { setUser } = useStore();
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    setMessage("");

    const users = JSON.parse(localStorage.getItem("cw-users") || "[]");

    const found = users.find(
      user => user.email === email && user.password === password
    );

    if (!found) {
      return setMessage("Incorrect email or password. Please try again.");
    }

    setUser({
      name: found.name,
      email: found.email,
      phone: found.phone
    });

    navigate("/account");
  }

  return (
    <AuthShell
      label="WELCOME BACK"
      title="Welcome back."
      subtitle="Your journey into natural beauty continues here."
      type="login"
    >
      <form onSubmit={submit} className="auth-form luxury-auth-form">

        <AuthInput
          label="EMAIL ADDRESS"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
        />

        <PasswordInput
          label="PASSWORD"
          placeholder="Enter your password"
          value={password}
          onChange={setPassword}
          show={show}
          toggle={() => setShow(!show)}
        />

        <div className="auth-options">
          <label className="terms-check">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>

          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        {message && <p className="form-message">{message}</p>}

        <button className="button button-gold full-button">
          SIGN IN <ArrowUpRight size={17} />
        </button>

        <p className="auth-switch">
          New to Crystal World? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      label="ACCOUNT RECOVERY"
      title="Reset password."
      subtitle="Enter your registered email address."
      type="login"
    >
      <form
        className="auth-form luxury-auth-form"
        onSubmit={event => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <AuthInput
          label="EMAIL ADDRESS"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
        />

        {sent && (
          <p className="form-message">
            Demo mode: password reset email service is not connected.
          </p>
        )}

        <button className="button button-gold full-button">
          CONTINUE <ArrowUpRight size={17} />
        </button>

        <p className="auth-switch">
          <Link to="/login"><ArrowLeft size={14} /> Back to sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
}

function AuthInput({ label, type = "text", placeholder, value, onChange }) {
  return (
    <label className="luxury-input">
      <span>{label}</span>
      <input
        required
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </label>
  );
}

function PasswordInput({ label, placeholder, value, onChange, show, toggle }) {
  return (
    <label className="luxury-input">
      <span>{label}</span>
      <div className="password-field">
        <input
          required
          minLength={6}
          type={show ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={event => onChange(event.target.value)}
        />
        <button type="button" onClick={toggle} aria-label="Toggle password visibility">
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </label>
  );
}

function AuthShell({ label, title, subtitle, children, type }) {
  return (
    <main className="auth-page luxury-auth-page">

      <motion.section
        className="auth-art luxury-auth-art"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1 }}
      >
        <div className="auth-art-overlay" />

        <Link to="/" className="auth-back">
          <ArrowLeft size={16} /> BACK TO HOME
        </Link>

        <div className="auth-art-content">
          <Gem size={35} strokeWidth={1} />

          <span className="eyebrow">THE ART OF RARE CRYSTALS</span>

          <h2>
            Discover beauty.
            <br />
            <em>Discover yourself.</em>
          </h2>

          <p>
            A world of extraordinary natural formations,
            rare stones and timeless elegance.
          </p>

          <span className="auth-art-bottom">
            CRYSTAL WORLD · EST. 2026
          </span>
        </div>
      </motion.section>

      <motion.section
        className="auth-panel luxury-auth-panel"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Link to="/" className="auth-mobile-brand">
          ✧ CRYSTAL WORLD
        </Link>

        <div className="auth-heading">
          <span className="eyebrow">{label}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        {children}

        <div className="auth-footer">
          <span>✧</span>
          <p>THE BEAUTY OF NATURE, CURATED FOR YOU.</p>
        </div>
      </motion.section>
    </main>
  );
}
