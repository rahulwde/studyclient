// src/components/SubjectCategories.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Cpu,
  Atom,
  Database,
  Network,
  Globe,
  Settings2,
} from "lucide-react";
import bg from "../assets/hero-bg.jpg"; // Your background image

const subjects = [
  { name: "C++", icon: <Cpu className="w-12 h-12 text-cyan-400" /> },
  { name: "Python", icon: <BrainCircuit className="w-12 h-12 text-emerald-400" /> },
  { name: "JavaScript", icon: <Code2 className="w-12 h-12 text-yellow-400" /> },
  { name: "TypeScript", icon: <Code2 className="w-12 h-12 text-blue-400" /> },
  { name: "Data Science", icon: <Database className="w-12 h-12 text-pink-400" /> },
  { name: "Machine Learning", icon: <Atom className="w-12 h-12 text-orange-400" /> },
  { name: "Web Development", icon: <Globe className="w-12 h-12 text-purple-400" /> },
  { name: "DevOps", icon: <Settings2 className="w-12 h-12 text-teal-400" /> },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const SubjectCategories = () => {
  return (
    <section
      className="relative py-20 text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,50,0.8), rgba(0,0,50,0.8)), url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Title */}
        <motion.h2
          className="text-4xl font-bold mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Find <span className="text-cyan-400 underline">Online Tutors</span>
        </motion.h2>
        <motion.p
          className="text-2xl font-semibold mb-12"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          In Any Subject
        </motion.p>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 mb-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {subjects.map((subject, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center gap-2"
            >
              {subject.icon}
              <p className="font-semibold text-lg">{subject.name}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Button */}
        <motion.button
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full text-lg font-medium transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          See all Subjects
        </motion.button>
      </div>
    </section>
  );
};

export default SubjectCategories;
