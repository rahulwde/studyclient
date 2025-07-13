import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import slide1 from "../../assets/slide1.jpg"
import slide2 from "../../assets/slide2.jpg"
import slide3 from "../../assets/slide3.jpg"
import slide4 from "../../assets/slide4.jpg"
const slides = [
  {
    image: slide1,
    text: "Collaborative Learning Starts Here",
  },
  {
    image: slide2,
    text: "Join Live Coding Sessions",
  },
  {
    image: slide3,
    text: "Download Accessible Resources",
  },
  {
    image:  slide4,
    text: "Empowering Every Learner",
  },
];

const splitText = (text) =>
  text.split(" ").map((word, i) => (
    <motion.span
      key={i}
      className="inline-block mr-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.2 }}
    >
      {word}
    </motion.span>
  ));

const HeroSlider = () => {
  return (
    <div className="w-full h-[600px] relative">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="w-full h-full bg-center bg-cover relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20"></div>

              {/* Text Content */}
              <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                <motion.h2
                  className="text-white text-3xl md:text-5xl font-bold max-w-3xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {splitText(slide.text)}
                </motion.h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
