// src/components/RequestFreeTrial.jsx
import React from "react";
import { motion } from "framer-motion";
import freeTrialImage from "../assets/freetrial.png"; // Replace with your image

const imageFloat = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const RequestFreeTrial = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Animated Image */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center"
          variants={imageFloat}
          animate="animate"
        >
          <img
            src={freeTrialImage}
            alt="Request A Free Trial"
            className="max-w-full h-auto rounded-lg "
          />
        </motion.div>

        {/* Text Content */}
      <div className="w-full lg:w-1/2 text-center lg:text-left">
  <motion.h2
    className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    viewport={{ once: true }}
  >
    Request A Class for FREE Trial
  </motion.h2>

  <motion.p
    className="text-gray-600 text-lg"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.4 }}
    viewport={{ once: true }}
  >
    Join a free class to explore our teaching style, connect with expert tutors, and get a real taste of interactive learning — with no commitment!
  </motion.p>
</div>
      </div>
    </section>
  );
};

export default RequestFreeTrial;
