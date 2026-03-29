import { motion } from "framer-motion";

export function Navbar() {
  const navLinks = ["Home", "Pages", "Portfolio", "Blog", "Contact"];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-20"
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <a href="/" className="font-cabinet font-bold text-2xl text-black tracking-tighter">
          Frisbee
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="relative font-inter text-sm font-medium text-gray-900 hover:text-black transition-colors duration-300 group"
            >
              {link.toUpperCase()}
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
            </a>
          ))}
        </div>

        <motion.button
          whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
          whileTap={{ scale: 0.98 }}
          className="font-inter text-sm font-medium bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors duration-300"
        >
          WORKS WITH US
        </motion.button>
      </div>
    </motion.nav>
  );
}
