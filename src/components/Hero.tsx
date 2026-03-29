import { motion } from "framer-motion";
import heroWorkspace from "../assets/hero-workspace.jpg";

export function Hero() {
  const prefersReducedMotion = typeof window !== "undefined" 
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches 
    : false;

  const slideInLeft = {
    initial: { x: prefersReducedMotion ? 0 : -100, opacity: prefersReducedMotion ? 1 : 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: prefersReducedMotion ? 0.3 : 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }
  };

  const slideDown = {
    initial: { y: prefersReducedMotion ? 0 : -100, opacity: prefersReducedMotion ? 1 : 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: prefersReducedMotion ? 0.3 : 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }
  };

  const slideInRight = {
    initial: { x: prefersReducedMotion ? 0 : 100, opacity: prefersReducedMotion ? 1 : 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: prefersReducedMotion ? 0.3 : 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }
  };

  const fadeUp = {
    initial: { y: prefersReducedMotion ? 0 : 30, opacity: prefersReducedMotion ? 1 : 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: prefersReducedMotion ? 0.3 : 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section className="bg-white min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Top Title */}
        <motion.h1
          initial={slideInLeft.initial}
          animate={slideInLeft.animate}
          transition={slideInLeft.transition}
          className="font-cabinet font-extrabold text-5xl md:text-7xl lg:text-8xl text-black tracking-tighter leading-none mb-4 md:mb-6"
        >
          Design Studio
        </motion.h1>

        {/* Hero Image */}
        <motion.div
          initial={slideDown.initial}
          animate={slideDown.animate}
          transition={slideDown.transition}
          className="w-full overflow-hidden rounded-lg mb-6 md:mb-8"
        >
          <img
            src={heroWorkspace}
            alt="Frisbee design studio team collaborating in a modern workspace"
            className="w-full h-auto max-h-[60vh] object-cover"
          />
        </motion.div>

        {/* Bottom Title */}
        <motion.h1
          initial={slideInRight.initial}
          animate={slideInRight.animate}
          transition={slideInRight.transition}
          className="font-cabinet font-extrabold text-5xl md:text-7xl lg:text-8xl text-black tracking-tighter leading-none mb-6 md:mb-8"
        >
          with Experience
        </motion.h1>

        {/* Paragraph */}
        <motion.div
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={fadeUp.transition}
          className="max-w-xl"
        >
          <p className="font-inter text-base text-gray-600 leading-relaxed">
            We are digital agency that helps businesses develop immersive and 
            engaging user experiences that drive top level growth.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
