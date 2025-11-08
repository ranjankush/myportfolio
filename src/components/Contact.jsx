import { useState } from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_bjcgzcd",      // example: service_xa12b3c
        "template_3fiisqt",     // example: template_k9v4d7q
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "A7_XE8UVooqzdOzUd"       // example: 6faRANDOMKEYt3
      )
      .then(() => {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("Email error:", error);
        alert("Failed to send message. Try again.");
      });
  };

  return (
    <>
      <Helmet>
        <title>Contact – Ranjan Kumar</title>
        <meta
          name="description"
          content="Get in touch for product engineering roles and collaborations."
        />
        <link rel="canonical" href="https://yourdomain.com/contact" />
      </Helmet>

      <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-xl bg-white/80 dark:bg-neutral-900/80 rounded-2xl shadow-xl p-8 backdrop-blur-md"
        >
          <h1 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-400">
            Contact
          </h1>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Email:{" "}
            <a
              href="mailto:raazkush028@gmail.com"
              className="underline hover:text-indigo-600"
            >
              raazkush028@gmail.com
            </a>
          </p>

          {sent ? (
            <motion.div
              key="thankyou"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-600 dark:text-green-400 font-semibold py-6 text-center"
            >
              Thank you! Your message was sent.
            </motion.div>
          ) : (
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <input
                name="name"
                type="text"
                required
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-neutral-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-neutral-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <textarea
                name="message"
                required
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-neutral-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-5 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              >
                Send Message
              </motion.button>
            </form>
          )}

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-6 mt-8 text-2xl text-gray-700 dark:text-gray-300">
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://www.linkedin.com/in/ranjankush028"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition"
            >
              <FaLinkedinIn />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://github.com/ranjankush"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <FaGithub />
            </motion.a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
