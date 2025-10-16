import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import resume from "../assets/ranjan_java_resume.pdf";


export default function Hero() {
 const handleDownload = () => {
  window.open(resume, "_blank"); // Correct usage
};


  const roles = [
    "Computer Science Student",
    "Software Developer",
    "Website Designer",
    "Full Stack Developer",
  ];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 50 : 160; // typing/deleting speed
    let timeout;

    if (!isDeleting && text === currentRole) {
      // Pause before deleting
      timeout = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && text === "") {
      // Move to next role
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      // Typing or deleting
      timeout = setTimeout(() => {
        setText(
          isDeleting
            ? currentRole.substring(0, text.length - 1)
            : currentRole.substring(0, text.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <section className="text-center py-24 sm:py-32 px-4">
      {/* Hero Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
      >
        I'm{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500">
          {text}
          {" "}
          <span className="animate-blink bg-slate-500 font-light">|</span>
        </span>
        
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto"
      >
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-wrap justify-center gap-4"
      >
        <button
          onClick={handleDownload}
          className="px-6 py-3 bg-black text-white dark:bg-white dark:text-black rounded-lg font-medium 
                     hover:scale-105 transition-transform active:scale-95"
        >
          Download Resume
        </button>

        <a
          href="mailto:luvranjan030@gmail.com"
          className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium 
                     hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors"
        >
          Email
        </a>

        <Link
          to="/projects"
          className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium 
                     hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors"
        >
          View Projects
        </Link>
      </motion.div>
    </section>
  );
}
