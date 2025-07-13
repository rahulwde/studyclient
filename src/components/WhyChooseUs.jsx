import { motion } from "framer-motion";
import { FaUsers, FaLaptopCode, FaUniversalAccess, FaBookOpen } from "react-icons/fa";

const features = [
  {
    title: "Beginner Friendly",
    description: "Designed for absolute beginners with step-by-step guidance.",
    icon: <FaLaptopCode className="text-4xl text-blue-600" />,
  },
  {
    title: "Inclusive for Everyone",
    description: "Accessible design for visually and physically challenged learners.",
    icon: <FaUniversalAccess className="text-4xl text-green-600" />,
  },
  {
    title: "Collaborative Learning",
    description: "Study together with peers and tutors in live or group sessions.",
    icon: <FaUsers className="text-4xl text-purple-600" />,
  },
  {
    title: "Free Resources",
    description: "Get access to open-source materials and downloadable notes.",
    icon: <FaBookOpen className="text-4xl text-yellow-600" />,
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const WhyChooseUs = () => {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Why Choose <span className="text-blue-600">Us</span>
        </h2>
        <p className="text-gray-600 mt-2">
          Empowering every learner through inclusive and collaborative education.
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={item}
            className="bg-white rounded-lg shadow-md p-6 text-center"
          >
            <div className="mb-4 flex justify-center">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WhyChooseUs;
