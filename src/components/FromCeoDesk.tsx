import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const architectureImages: string[] = [
  '/images/ARCHITECTURE 1/modern-city-villa-with-chic-fence.jpg',
  '/images/ARCHITECTURE 1/beautiful-modern-building-modern-architecture.jpg',
  '/images/ARCHITECTURE 1/3d-rendering-house-model.jpg',
];

const FromCeoDesk = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [hasShownPopup, setHasShownPopup] = useState(false);

  // Show popup when section comes into view
  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('from-ceo-desk');
      if (section && !hasShownPopup) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.8 && rect.bottom >= 0) {
          setShowPopup(true);
          setHasShownPopup(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasShownPopup]);

  return (
    <section id="from-ceo-desk" className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-blue-900 mb-4"
          >
            OUR PROJECTS
          </motion.h2>
          <motion.h3
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl font-semibold text-blue-900 mb-4"
          >
            ARCHITECTURE
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {architectureImages.map((src, index) => (
            <motion.div
              key={src}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-100 rounded-lg overflow-hidden shadow-md"
            >
              <img
                src={src}
                alt={`Architecture ${index + 1}`}
                className="w-full h-64 object-cover"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Discount Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white shadow-2xl max-w-2xl w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex">
                {/* Left Section - Promotional Message */}
                <div className="w-1/2 bg-blue-900 p-6 relative overflow-hidden">
                  {/* Full background image */}
                  <div className="absolute inset-0">
                    <img src="/images/ab.jpg" alt="Interior Design" className="w-full h-full object-cover" />
        </div>

                  {/* Content overlay */}
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-white mb-3">
                      Enjoy a Special Discount on Your Dream Home!
                    </h3>
                    <p className="text-sm text-white mb-4">
                      Get 10% off your first project. Just fill out the form below to claim your discount.
                    </p>
              </div>
            </div>

                {/* Right Section - Contact Form */}
                <div className="w-1/2 bg-white p-6 relative">
                  {/* Close Button */}
                  <button
                    onClick={() => setShowPopup(false)}
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-xl font-bold"
                  >
                    ×
                  </button>
                  
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">
                    Connect with your architect today!
                  </h4>
                  
                  <form className="space-y-3">
                    <input
                      type="text"
                      placeholder="Name*"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-600"
                    />
                    
                    <div className="flex">
                      <select className="w-1/3 px-2 py-2 border border-gray-300 rounded-l-md text-sm focus:outline-none focus:border-blue-600">
                        <option value="+91">+91</option>
                        <option value="+971">+971</option>
                        <option value="+1">+1</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="Mobile*"
                        className="w-2/3 px-3 py-2 border border-l-0 border-gray-300 rounded-r-md text-sm focus:outline-none focus:border-blue-600"
                      />
        </div>

                    <input
                      type="email"
                      placeholder="Email*"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-600"
                    />
                    
                    <input
                      type="text"
                      placeholder="Enter your city*"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-600"
                    />
                    
                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                      Get My Discount
          </button>
                    
                    <p className="text-xs text-gray-500 text-center">
                      By submitting this form, you agree to the privacy policy and terms of use
                    </p>
                  </form>
        </div>
      </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FromCeoDesk;