// src/components/WhatWeOffer.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaHome, FaLaptop, FaUsers, FaBoxOpen } from "react-icons/fa";
 import imgHome from "../assets/hometutor.png";
import imgOnline from "../assets/onlinetutor.png";
import imgGroup from "../assets/groupttutor.png";
import imgPackage from "../assets/packagetutuor.png";

const cards = [
  {
    title: "Home Tutoring",
    icon: <FaHome className="text-blue-600 text-3xl mb-3" />,
    description: "Personalized one-on-one sessions at home for effective learning.",
    direction: "left",
    image: imgHome,
  },
  {
    title: "Online Tutoring",
    icon: <FaLaptop className="text-green-600 text-3xl mb-3" />,
    description: "Interactive and flexible virtual sessions from anywhere.",
    direction: "right",
    image: imgOnline,
  },
  {
    title: "Group Tutoring",
    icon: <FaUsers className="text-purple-600 text-3xl mb-3" />,
    description: "Collaborative sessions with peers to enhance teamwork and learning.",
    direction: "left",
    image: imgGroup,
  },
  {
    title: "Package Tutoring",
    icon: <FaBoxOpen className="text-orange-600 text-3xl mb-3" />,
    description: "Structured and bundled sessions with guided progress.",
    direction: "right",
    image: imgPackage,
  },
];

const fadeVariant = (direction) => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? -100 : 100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
});

const WhatWeOffer = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What We Offer
        </motion.h2>

        {/* Image */}
        

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
              variants={fadeVariant(card.direction)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
             <div className="flex justify-center">
               <img
                src={card.image}
                alt={card.title}
                className="w-30  h-20 object-cover"
              />
             </div>
              <div className="p-4">
                {card.icon}
                <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                <p className="text-sm text-gray-600">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;