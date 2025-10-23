// src/components/Loader.jsx
import { motion } from "framer-motion";

const Loader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary">
    <motion.div
      className="w-20 h-20 border-4 border-accent border-t-transparent rounded-full animate-spin"
      initial={{ scale: 0.6 }}
      animate={{ scale: 1, rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1.2 }}
    />
    {/* You can add a text or logo below if you want */}
    {/* <span className="ml-4 text-xl text-white font-bold">Loading...</span> */}
  </div>
);

export default Loader;
