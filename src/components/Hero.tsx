import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-bold">Hi, I'm a Developer</h1>
        <p className="text-xl text-gray-600 mt-4">Building great things with code.</p>
      </motion.div>
    </section>
  );
}
