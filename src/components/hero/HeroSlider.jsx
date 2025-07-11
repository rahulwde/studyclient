// HeroSlider.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';

// Dummy banner data
const slides = [
  {
    id: 1,
    image: 'https://i.ibb.co/S7m8ckLZ/stdy2.jpg',
    heading: 'Collaborate & Learn Together',
    subtext: 'Join live study sessions with tutors and classmates.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1581090700227-1e8e1b9b3473?auto=format&fit=crop&w=1400&q=80',
    heading: 'Access Materials Anytime',
    subtext: 'Get notes and resources shared by tutors.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=1400&q=80',
    heading: 'Book Your Sessions Easily',
    subtext: 'One-click booking for free or paid study sessions.'
  },
];

const HeroSlider = () => {
  return (
    <div className="w-full h-[600px] relative">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 4000 }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-full bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center px-4 text-white text-center">
                <motion.h2
                  className="text-4xl md:text-5xl font-bold mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                >
                  {slide.heading}
                </motion.h2>
                <motion.p
                  className="text-lg md:text-xl mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                >
                  {slide.subtext}
                </motion.p>
                <motion.button
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Sessions
                </motion.button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
