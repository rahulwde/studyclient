import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import { Star } from "lucide-react";

const defaultUserIcon =
  "https://cdn-icons-png.flaticon.com/512/147/147144.png";

const testimonials = [
  {
    name: "Rock572",
    role: "Customer",
    feedback:
      "Great HTML template with easy customization and quality coding. Support works flawlessly, with fast assistance and willing to help in every detail. Totally recommended.",
  },
  {
    name: "Shamima Nasrin",
    role: "Student",
    feedback:
      "I got personal tutoring for JavaScript and it really helped me build confidence. The experience was awesome and very beginner-friendly.",
  },
  {
    name: "Rafiq Ahmed",
    role: "Parent",
    feedback:
      "The free trial class was amazing. The tutor was patient, clear, and my child learned with excitement. Highly recommended!",
  },
  {
    name: "Tania Akter",
    role: "Student",
    feedback:
      "The study sessions are well-organized and engaging. I improved my coding skills significantly.",
  },
  {
    name: "Kamal Hossain",
    role: "Developer",
    feedback:
      "Excellent learning platform with hands-on projects and expert instructors. Highly valuable.",
  },
  {
    name: "Farzana Begum",
    role: "Teacher",
    feedback:
      "I love how the platform connects tutors and students seamlessly. Great support from the team!",
  },
  {
    name: "Jahidul Islam",
    role: "Parent",
    feedback:
      "My son loves the classes and has made noticeable progress. The tutors are very caring.",
  },
  {
    name: "Nusrat Jahan",
    role: "Student",
    feedback:
      "The flexible schedule and quality teaching helped me balance study with work perfectly.",
  },
  {
    name: "Rashed Khan",
    role: "Professional",
    feedback:
      "Top-notch tutorials and real-world examples. I recommend it to all beginners.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const ClientTestimonials = () => {
  return (
    <section className="bg-gradient-to-b from-white via-indigo-50 to-whitepy-20 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What Our Clients Say
        </motion.h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          speed={800}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          style={{ paddingBottom: "3rem" }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <motion.div
                className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 h-full flex flex-col justify-between"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 text-sm mb-6">
                  {item.feedback}
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={defaultUserIcon}
                    alt={`${item.name} avatar`}
                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500 dark:border-indigo-400"
                    loading="lazy"
                    draggable={false}
                  />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {item.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ClientTestimonials;
