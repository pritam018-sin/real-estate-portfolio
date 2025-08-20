import React from 'react';
import { assets, testimonialsData } from '../assets/assets';
import { motion } from 'framer-motion';

const Testimonials = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      id="Testimonials"
      className="container mx-auto py-20 px-6 md:px-16 lg:px-32 w-full"
    >
      <h1 className="text-3xl sm:text-5xl font-bold text-center mb-4">
        What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Clients Say</span>
      </h1>
      <p className="text-gray-500 mb-12 max-w-md text-center mx-auto">
        Real Stories from Real Customers
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={index}
            className="bg-white/80 shadow-xl rounded-2xl px-6 py-8 text-center backdrop-blur-md border border-gray-100 hover:shadow-2xl transition-all duration-300"
            whileHover={{ scale: 1.03 }}
          >
            <img
              src={testimonial.image}
              alt={testimonial.alt}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-blue-400"
            />
            <h2 className="text-xl font-semibold text-gray-800 mb-1">{testimonial.name}</h2>
            <p className="text-sm text-gray-500">{testimonial.title}</p>
            <div className="flex justify-center gap-1 my-3">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <img key={i} src={assets.star_icon} alt="star" className="w-4 h-4" />
              ))}
            </div>
            <p className="text-gray-600 text-sm">{testimonial.text}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Testimonials;

