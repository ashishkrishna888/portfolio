// src/components/ParallaxTextWrapper.jsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const ParallaxTextWrapper = ({ children, offset = ["0%", "100%"], range = [0, 1] }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  // Text moves slightly as scroll progresses
  const y = useTransform(scrollYProgress, range, ["0%", "-40%"]);

  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
};

export default ParallaxTextWrapper;
