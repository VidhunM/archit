import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const OurDesignMethodology: React.FC = () => {
  const [currentSet, setCurrentSet] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const totalSets = 2;

  const architectureImages = [
    "/images/architecture/2.jpg",
    "/images/architecture/3.jpg",
    "/images/architecture/4.jpg",
    "/images/architecture/5.jpg",
    "/images/architecture/6.jpg",
    "/images/architecture/7.jpg",
    "/images/architecture/8.jpg",
    "/images/architecture/9.jpg",
    "/images/architecture/10.jpg",
    "/images/architecture/11.jpg",
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSet((prev) => (prev + 1) % totalSets);
    }, 8000);
    return () => clearTimeout(timer);
  }, [currentSet]);

  const getCurrentImageSet = (index: number) =>
    index === 0 ? architectureImages.slice(0, 5) : architectureImages.slice(5, 10);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  };

  const currentImages = getCurrentImageSet(currentSet);

  return (
    <section id="our-design-methodology" className="py-4 md:py-4 pb-12 bg-white">




      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-12"
        >
          <motion.h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-3 md:mb-4">
            OUR DESIGN METHODOLOGY
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-3 md:mb-4" />
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Explore our innovative architectural design approach and methodology
          </p>
        </motion.div>

        {/* Grid Slider */}
        <div className="relative  md:mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSet}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4"
            >
              {currentImages.map((image, index) => (
                <motion.div
                  key={image}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={cardVariants}
                  className="relative group aspect-square cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image}
                    alt={`Design ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300"
                  />
                  <div className="absolute top-2 left-2 bg-gray-800 bg-opacity-70 rounded-md p-1.5">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Advanced Popup */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                className="relative max-w-6xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white text-lg font-semibold">Design Methodology</h3>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="text-white hover:text-gray-200 transition-colors p-2 rounded-full hover:bg-white/20"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Image Container */}
                <div className="relative p-6">
                  <motion.img
                    src={selectedImage}
                    alt="Selected Design"
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  />
                  
                  {/* Navigation Arrows */}
                  <button
                    onClick={() => {
                      const currentIndex = architectureImages.indexOf(selectedImage);
                      const prevIndex = (currentIndex - 1 + architectureImages.length) % architectureImages.length;
                      setSelectedImage(architectureImages[prevIndex]);
                    }}
                    className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  <button
                    onClick={() => {
                      const currentIndex = architectureImages.indexOf(selectedImage);
                      const nextIndex = (currentIndex + 1) % architectureImages.length;
                      setSelectedImage(architectureImages[nextIndex]);
                    }}
                    className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Footer with Image Info */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">
                        Image {architectureImages.indexOf(selectedImage) + 1} of {architectureImages.length}
                      </span>
                      <div className="flex space-x-2">
                        {architectureImages.map((_, index) => (
                          <div
                            key={index}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              index === architectureImages.indexOf(selectedImage) 
                                ? 'bg-blue-600 scale-125' 
                                : 'bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
                        Download
                      </button>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default OurDesignMethodology;
