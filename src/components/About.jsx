import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'motion/react';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      id="About"
      className="container mx-auto px-6 md:px-20 lg:px-32 py-20 w-full"
    >
      <h1 className="text-3xl sm:text-5xl font-bold text-center mb-4">
        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Our Brand</span>
      </h1>
      <p className="text-gray-500 text-center max-w-md mx-auto mb-12">
        Passionate About Properties, Dedicated to Your Vision
      </p>

      <div className="flex flex-col md:flex-row gap-10 items-center">
        <motion.img
          src={assets.brand_img}
          alt="brand"
          className="w-full max-w-md rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
          whileHover={{ scale: 1.05 }}
        />

        <div className="flex-1 text-center md:text-left">
          <div className="grid grid-cols-2 gap-6 mb-8">
            {[
              { value: '10+', label: 'Years of Experience' },
              { value: '12+', label: 'Projects Completed' },
              { value: '20Mn+', label: 'Sq. Ft. Delivered' },
              { value: '25+', label: 'Ongoing Projects' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * idx }}
              >
                <p className="text-4xl font-bold text-gray-800">{item.value}</p>
                <p className="text-gray-600">{item.label}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">
            We specialize in helping individuals and families find their perfect property—whether you're buying your first home, investing in real estate, or searching for a luxurious dream residence. With a deep understanding of the local market, a commitment to transparency, and a passion for helping people, we turn real estate transactions into rewarding experiences.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg shadow-md hover:shadow-xl transition"
          >
            Learn More
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
