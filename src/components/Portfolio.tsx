// export default Portfolio;
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';

// Project images - all 17 images from vidunnnn folder
const projectImages = [
  {
    id: 1,
    image: "/images/vidunnnn/a(1).png",
    category: "Interior Design"
  },
  {
    id: 2,
    image: "/images/vidunnnn/a(2).png",
    category: "Interior Design"
  },
  {
    id: 3,
    image: "/images/vidunnnn/a(3).png",
    category: "Interior Design"
  },
  {
    id: 4,
    image: "/images/vidunnnn/a(4).png",
    category: "Interior Design"
  },
  {
    id: 5,
    image: "/images/vidunnnn/a(5).png",
    category: "Interior Design"
  },
  {
    id: 6,
    image: "/images/vidunnnn/a(6).png",
    category: "Interior Design"
  },
  {
    id: 7,
    image: "/images/vidunnnn/a(7).png",
    category: "Interior Design"
  },
  {
    id: 8,
    image: "/images/vidunnnn/a(8).png",
    category: "Interior Design"
  },
  {
    id: 9,
    image: "/images/vidunnnn/a(9).png",
    category: "Interior Design"
  },
  {
    id: 10,
    image: "/images/vidunnnn/a(10).png",
    category: "Interior Design"
  },
  {
    id: 11,
    image: "/images/vidunnnn/a(11).png",
    category: "Interior Design"
  },
  {
    id: 12,
    image: "/images/vidunnnn/a(12).png",
    category: "Interior Design"
  },
  {
    id: 13,
    image: "/images/vidunnnn/a(13).png",
    category: "Interior Design"
  },
  {
    id: 14,
    image: "/images/vidunnnn/a(14).png",
    category: "Interior Design"
  },
  {
    id: 15,
    image: "/images/vidunnnn/a(15).png",
    category: "Interior Design"
  },
  {
    id: 16,
    image: "/images/vidunnnn/a(16).png",
    category: "Interior Design"
  },
  {
    id: 17,
    image: "/images/vidunnnn/a(17).png",
    category: "Interior Design"
  }
];

// Helper function to get current set of images based on screen size
const getCurrentImageSet = (currentIndex: number, isMobile: boolean) => {
  if (isMobile) {
    // Mobile: 3 sets (4 + 4 + 5 images)
    if (currentIndex === 0) {
      return projectImages.slice(0, 4); // First 4 images
    } else if (currentIndex === 1) {
      return projectImages.slice(4, 8); // Next 4 images
    } else {
      return projectImages.slice(8, 17); // Last 5 images
    }
  } else {
    // Desktop: 2 sets (10 + 7 images) - original behavior
    if (currentIndex === 0) {
      return projectImages.slice(0, 10);
    } else {
      return projectImages.slice(10, 17);
    }
  }
};

const Portfolio: React.FC = () => {
  const [currentSet, setCurrentSet] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const autoplayRef = useRef<number | null>(null);
  
  // Check if mobile on component mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Total sets based on screen size
  const totalSets = isMobile ? 3 : 2;

  // Handle drag/swipe
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (info.offset.x < -100) {
      setCurrentSet((prev) => (prev + 1) % totalSets);
    } else if (info.offset.x > 100) {
      setCurrentSet((prev) => (prev - 1 + totalSets) % totalSets);
    }
  };

  // Autoplay logic for desktop only
  useEffect(() => {
    if (isDragging || isMobile) return;
    autoplayRef.current = setInterval(() => {
      setCurrentSet((prev) => (prev + 1) % totalSets);
    }, 5000);
    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [isDragging, totalSets, isMobile]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.98
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const
      }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.98,
      transition: { duration: 0.5 }
    })
  };

  // Get current set of images
  const currentImages = getCurrentImageSet(currentSet, isMobile);

  return (
    <section id="portfolio" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-8 sm:mb-12"
        >
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-900 mb-3 sm:mb-4"
          >
            BEST OF OUR PROJECTS
          </motion.h2>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="w-16 sm:w-20 lg:w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-3 sm:mb-4"
          />
          
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4"
          >
            Explore our innovative architectural and interior design projects showcasing creativity and excellence
          </motion.p>
        </motion.div>

        {/* Project Grid with Sliding */}
        <div className="relative">
          <div className="w-full max-w-6xl mx-auto overflow-hidden">
            {/* Add left and right margins to prevent overlap with navigation arrows */}
            <div className="relative h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] mx-8 sm:mx-12 lg:mx-16">
              <AnimatePresence initial={false}>
                <motion.div
                  key={currentSet}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragStart={() => setIsDragging(true)}
                  onDragEnd={handleDragEnd}
                  className="absolute top-0 left-0 w-full h-full cursor-grab active:cursor-grabbing"
                >
                  {/* Grid Layout - Responsive grid for mobile and desktop */}
                  <div className={`grid gap-2 sm:gap-3 h-full ${
                    isMobile 
                      ? 'grid-cols-2 grid-rows-2' // Mobile: 2x2 grid for all sets
                      : currentSet === 0 
                        ? 'grid-cols-2 md:grid-cols-5 grid-rows-2' // Desktop: 5x2 for first set
                        : 'grid-cols-2 md:grid-cols-4 grid-rows-2' // Desktop: 4x2 for second set
                  }`}>
                    {currentImages.map((project, index) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        className="relative group col-span-1 row-span-1"
                      >
                        <img
                          src={project.image}
                          alt="Project"
                          className="w-full h-full object-cover rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300"
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
            {Array.from({ length: totalSets }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSet(index)}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentSet ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows - Hidden on mobile, visible on larger screens */}
          <button
            onClick={() => setCurrentSet((prev) => (prev - 1 + totalSets) % totalSets)}
            className="hidden sm:block absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 rounded-full p-2 sm:p-3 shadow-lg hover:bg-opacity-100 transition-all duration-300 z-10"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => setCurrentSet((prev) => (prev + 1) % totalSets)}
            className="hidden sm:block absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 rounded-full p-2 sm:p-3 shadow-lg hover:bg-opacity-100 transition-all duration-300 z-10"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          </button>

          {/* Mobile Swipe Instructions */}
          <div className="sm:hidden text-center mt-4 text-sm text-gray-500">
            <p>Swipe left or right to navigate through {totalSets} sets</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;