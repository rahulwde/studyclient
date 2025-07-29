"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-zinc-900 text-gray-800 dark:text-gray-300 py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo + Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
           ProgAccess
          </h2>
          <p>
            Empowering learners through accessible and expert tutoring. Your success starts here.
          </p>
          <div className="flex gap-3 text-gray-600 dark:text-gray-300">
            <Facebook className="hover:text-blue-600 cursor-pointer" />
            <Instagram className="hover:text-pink-500 cursor-pointer" />
            <Twitter className="hover:text-sky-500 cursor-pointer" />
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">Find Tutor</a></li>
            <li><a href="#" className="hover:underline">Join as Tutor</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </motion.div>

        {/* Subjects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="font-semibold text-lg mb-3">Popular Subjects</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Web Development</a></li>
            <li><a href="#" className="hover:underline">Python</a></li>
            <li><a href="#" className="hover:underline">Data Science</a></li>
            <li><a href="#" className="hover:underline">ASP.Net</a></li>
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="font-semibold text-lg mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Dhaka, Bangladesh</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +880 1234-567890</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@tutorpro.com</li>
          </ul>
        </motion.div>
      </div>

      {/* Bottom */}
      <div className="border-t mt-10 pt-6 text-sm text-center text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} TutorPro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
