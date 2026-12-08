
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gem, Sparkles } from "lucide-react";

export default function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 4600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="cw-luxury-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.025 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <div className="cw-intro-image" />
          <div className="cw-intro-shade" />
          <div className="cw-intro-glow" />

          <motion.div
            className="cw-intro-orbit cw-orbit-one"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="cw-intro-orbit cw-orbit-two"
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="cw-intro-content"
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          >
            <motion.div
              className="cw-intro-gem"
              animate={{
                y: [0, -10, 0],
                filter: [
                  "drop-shadow(0 0 8px rgba(199,166,110,.3))",
                  "drop-shadow(0 0 24px rgba(199,166,110,.8))",
                  "drop-shadow(0 0 8px rgba(199,166,110,.3))"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Gem size={52} strokeWidth={1} />
            </motion.div>

            <span className="cw-intro-kicker">
              <Sparkles size={13} />
              THE ART OF NATURAL BEAUTY
            </span>

            <h1>
              CRYSTAL <span>WORLD</span>
            </h1>

            <div className="cw-intro-divider">
              <span />
              <Gem size={12} />
              <span />
            </div>

            <p>DISCOVER THE EXTRAORDINARY</p>
          </motion.div>

          <motion.div
            className="cw-intro-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 1 }}
          >
            A WORLD SHAPED BY NATURE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
