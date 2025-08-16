import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const imageData = {
  "Living Room": [
    "/images/LIVING/modern-luxury-living-room-interior.jpg",
    "/images/LIVING/modern-luxury-living-room-interior (1).jpg",
    "/images/LIVING/modern-living-room-interior-design.jpg",
    "/images/LIVING/modern-classic-style-hotel-room-with-lounge-dining-area-designer-furniture-3d-rendering.jpg",
  ],
  "Modular Kitchen": [
    "/images/Kitchen/3d-render-kitchen-interior-design.jpg",
    "/images/Kitchen/669e5d0ae18eb2a161bbce59e4ad19a9.jpg",
    "/images/Kitchen/c864e712e6ec9e83d7f28287f0f54f29.jpg",
    "/images/Kitchen/dbb97bf61f13d77f7cced7ceb740b3df.jpg",
  ],
  "Master Bedroom": [
    "/images/Bedroom/modern-bedroom-interior-with-gray-accents.jpg",
    "/images/Bedroom/modern-elegant-bedroom-interior.jpg",
    "/images/Bedroom/room-interior-hotel-bedroom.jpg",
    "/images/Bedroom/ddd.jpg",
  ],
  "Kids Room": [
    "/images/KIDS BEDROOM/soft-pastel-hues-room-children.jpg",
    "/images/KIDS BEDROOM/small-juvenile-bedroom-arrangement.jpg",
    "/images/KIDS BEDROOM/small-juvenile-bedroom-arrangement (1).jpg",
    "/images/KIDS BEDROOM/small-juvenile-bedroom-arrangement (2).jpg",
  ],
} as const;

type Category = keyof typeof imageData;

const Architecture: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("Master Bedroom");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="architecture" className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          
          <motion.h3
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl font-semibold text-blue-900 mb-4"
          >
            Interior Design
          </motion.h3>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-blue-900"
          >
            Design Ideas for Every Space.
          </motion.p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {(Object.keys(imageData) as Category[]).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full border font-medium transition-colors ${
                activeCategory === category ? 'bg-blue-900 text-white' : 'text-blue-900 border-blue-900 hover:bg-blue-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {imageData[activeCategory].map((imgUrl: string, index: number) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-100 rounded-lg overflow-hidden shadow-md cursor-pointer hover:shadow-lg transition-all duration-300"
              onClick={() => setSelectedImage(imgUrl)}
            >
              <img src={imgUrl} alt={activeCategory} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 text-blue-900">{activeCategory} Design #{index + 1}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Button */}
        <div className="text-center">
          <button className="px-8 py-3 text-blue-900 border border-blue-900 hover:bg-blue-50 font-medium rounded-full transition-colors shadow-lg">
            Explore More {activeCategory} Designs
          </button>
        </div>
      </div>

      {/* Image Popup Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <img
                src={selectedImage}
                alt="Interior Design"
                className="w-full h-full object-contain max-h-[90vh]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Architecture;


