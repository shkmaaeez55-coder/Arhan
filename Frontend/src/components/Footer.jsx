import { Link } from "react-router-dom";
import { Instagram, Facebook, ArrowUpRight, Globe2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="brand footer-logo"><span className="brand-mark">
  <Globe2 size={25} strokeWidth={1.5} />
</span><span>CRYSTAL <b>WORLD</b><small>THE ART OF RARE CRYSTALS</small></span></div>
          <p>Nature, shaped by time. Discover extraordinary crystals and natural forms, thoughtfully curated for your world.</p>
        </div>
        <div><h4>EXPLORE</h4><Link to="/collections">All Collections</Link><Link to="/about">Our Story</Link><Link to="/contact">Contact</Link></div>
        <div><h4>ASSISTANCE</h4><Link to="/faq">FAQs</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
        <div><h4>FOLLOW THE WORLD</h4><p>Discover new arrivals and rare finds.</p><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram /></a><a href="https://facebook.com" aria-label="Facebook"><Facebook /></a><a href="mailto:hello@crystalworld.example" aria-label="Email"><ArrowUpRight /></a></div></div>
      </div>
      <div className="footer-bottom"><span>© 2026 CRYSTAL WORLD. ALL RIGHTS RESERVED.</span><span>CRAFTED WITH A LOVE FOR THE NATURAL WORLD</span></div>
    </footer>
  );
}