import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const greetings = [
  "Hello!",        // English
  "नमस्ते!",       // Hindi
  "नमस्कारम्!",    // Sanskrit
  "નમસ્તે!",       // Gujarati
  "ਨਮਸਤੇ!",       // Punjabi
  "வணக்கம்!",      // Tamil
  "HELLO....!"
];

const IntroScreen = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev === greetings.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 250);

    const timeout = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950"
      initial={{ y: 0 }}
      exit={{ y: "-100vh", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.2 }}
        className="text-4xl md:text-6xl font-bold text-white tracking-widest italic"
      >
        {greetings[index]}
      </motion.span>
    </motion.div>
  );
};

export default IntroScreen;