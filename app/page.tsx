"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);

  // ⏳ Loading لمدة 2 ثانية
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // 💾 حفظ الدارك مود
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDark(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // 🔥 Loading Screen
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-white text-3xl font-bold"
        >
          Ahmed Yehia 🚀
        </motion.div>
      </div>
    );
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 
      text-gray-900 transition duration-500">

        {/* 🔝 Navbar */}
        <nav className="flex justify-between items-center px-10 py-6 sticky top-0 bg-white/70 backdrop-blur-md z-50">
          <h1 className="text-2xl font-bold">Ahmed Yehia</h1>

          <div className="hidden md:flex gap-6">
            <a href="#about" className="hover:text-indigo-500">About</a>
            <a href="#projects" className="hover:text-indigo-500">Projects</a>
            <a href="#contact" className="hover:text-indigo-500">Contact</a>
          </div>

          <div className="flex gap-3 items-center">
            <button
              onClick={() => setDark(!dark)}
              className="px-4 py-2 rounded-lg border"
            >
              {dark ? "☀️" : "🌙"}
            </button>

            <a
              href="#contact"
              className="px-4 py-2 rounded-lg text-white 
              bg-gradient-to-r from-indigo-600 to-cyan-500"
            >
              Hire Me
            </a>
          </div>
        </nav>

        {/* 🚀 Hero */}
        <section className="px-10 py-24 flex flex-col md:flex-row items-center justify-center gap-10">

          <motion.img
            src="/me.jpg"
            alt="Ahmed Yehia"
            className="w-[200px] h-[200px] object-cover rounded-full shadow-2xl border-4 border-white"
            initial={{ opacity: 0, y: 100, rotate: -10 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
          />

          <div className="text-center md:text-left">

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="text-5xl md:text-6xl font-bold mb-6 
              bg-gradient-to-r from-indigo-600 to-cyan-500 
              text-transparent bg-clip-text"
            >
              Ahmed Yehia 👨‍💻 <br /> Front-End Developer
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.2 }}
              className="text-gray-600 max-w-xl mb-8"
            >
              I build modern, responsive, and high-performance web applications 
              with clean UI and smooth user experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6, delay: 0.4 }}
              className="flex gap-4 justify-center md:justify-start"
            >
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg text-white 
                bg-gradient-to-r from-indigo-600 to-cyan-500 
                shadow-lg hover:shadow-cyan-500/50 transition"
              >
                Contact Me
              </a>

              <a
                href="#projects"
                className="px-6 py-3 rounded-lg border border-gray-300 
                hover:bg-gray-100"
              >
                View Projects
              </a>
            </motion.div>

          </div>
        </section>

        {/* 🧠 About */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="px-10 py-20 text-center"
        >
          <h2 className="text-3xl font-bold mb-6">About Me</h2>

          <p className="max-w-2xl mx-auto text-gray-600">
            I am a Front-End Developer specializing in React and Next.js, certified from Route Academy.  
            I build high-quality, scalable, and visually appealing web applications with a strong focus on performance and user experience.
          </p>
        </motion.section>

        {/* 🎓 Certificates */}
        <section className="px-10 py-20 bg-gray-50 text-center">
          <h2 className="text-3xl font-bold mb-12">Certificates</h2>

          <div className="flex justify-center">
            <div className="bg-white p-6 rounded-xl shadow-lg border w-[320px] hover:scale-105 transition">

              <img src="/certificate.jpg" className="rounded-lg mb-4" />

              <h3 className="text-xl font-bold mb-2">
                Front-End Development
              </h3>

              <p className="text-gray-600 mb-4">
                Route Academy
              </p>

              <span className="px-4 py-1 text-sm rounded-full text-white 
              bg-gradient-to-r from-indigo-500 to-cyan-500">
                Certified
              </span>

            </div>
          </div>
        </section>

        {/* 💼 Projects */}
        <section id="projects" className="px-10 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.07, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-white p-4 rounded-xl shadow-lg border"
              >
                <img
                  src={`https://picsum.photos/400/250?random=${item}`}
                  className="rounded-lg mb-4"
                />

                <h3 className="font-bold mb-2">Project {item}</h3>
                <p className="text-gray-600 mb-3">
                  Modern web application built with React & Next.js
                </p>

                <button className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white rounded-lg">
                  View
                </button>
              </motion.div>
            ))}

          </div>
        </section>

        {/* 📩 Contact */}
        <section id="contact" className="px-10 py-20 text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

          <p className="text-gray-600 mb-10">
            Feel free to reach out for collaborations or freelance work.
          </p>

          <div className="flex flex-col items-center gap-6">

            <a
              href="tel:01080054299"
              className="bg-white shadow-md px-6 py-4 rounded-xl w-[300px] hover:scale-105 transition"
            >
              <p className="text-gray-500">Phone</p>
              <p className="font-bold text-lg">01080054299</p>
            </a>

            <a
              href="mailto:ahmedyehia34@icloud.com"
              className="bg-white shadow-md px-6 py-4 rounded-xl w-[300px] hover:scale-105 transition"
            >
              <p className="text-gray-500">Email</p>
              <p className="font-bold text-lg">ahmedyehia34@icloud.com</p>
            </a>

          </div>
        </section>

        {/* 🔻 Footer */}
        <footer className="text-center py-6 border-t text-gray-500">
          ©️ 2026 Ahmed Yehia. All rights reserved.
        </footer>

      </div>
    </div>
  );
}