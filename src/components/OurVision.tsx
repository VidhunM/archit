import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const OurVision = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentSet, setCurrentSet] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const totalSets = 2;

  const videoSets = [
    // First set - 2 videos
    [
      { src: "/images/video/2023018_Interior_Home_1920x1080.mp4", type: "video/mp4", fallback: "/images/video/fallback2.jpg" },
      { src: "/images/video/2140672_Expensive_Concrete_1920x1080.mp4", type: "video/mp4", fallback: "/images/video/fallback3.jpg" },
    ],
    // Second set - 2 videos
    [
      { src: "/images/video/4943662_Estate_Facade_Balcony_Railing_1920x1080.mp4", type: "video/mp4", fallback: "/images/video/fallback4.jpg" },
      { src: "/images/video/4943700_Indoor_Color_1920x1080.mp4", type: "video/mp4", fallback: "/images/video/fallback5.jpg" },
    ]
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSet((prev) => (prev + 1) % totalSets);
    }, 5000); // Auto-advance every 5 seconds
    return () => clearTimeout(timer);
  }, [currentSet, totalSets]);

  const scrollByAmount = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const amount = Math.floor(container.clientWidth * 0.9);
    const delta = direction === "left" ? -amount : amount;
    container.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section id="vision" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-3xl font-bold text-blue-900 text-center mb-8"
        >
          From concept to creation, we bring your dream alive through elevated spaces
        </motion.h2>
        
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <div className="relative">


            {/* Video Sets with Sliding Motion */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSet}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="flex gap-8 justify-center"
                >
                  {videoSets[currentSet].map((video, index) => (
                                         <motion.div
                       key={video.src}
                       initial={{ opacity: 0, y: 30 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: index * 0.2, duration: 0.6 }}
                       className="flex-none w-full sm:w-1/2 lg:w-2/5 xl:w-1/3 overflow-hidden rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300"
                       onClick={() => setSelectedVideo(video.src)}
                     >
                      <video
                        className="w-full h-full aspect-video object-cover"
                        controls
                        muted
                        playsInline
                        loop
                        autoPlay
                        onCanPlay={() => console.log(`Video loaded: ${video.src}`)}
                        onError={(e) => console.error(`Error loading video: ${video.src}`, e)}
                      >
                        <source src={video.src} type={video.type} />
                        <img src={video.fallback} alt="Video fallback" className="w-full h-full object-cover" />
                        Your browser does not support the video tag.
                      </video>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>


          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-3">
            {Array.from({ length: totalSets }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSet(i)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  i === currentSet ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Video Popup Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedVideo(null)}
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
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Video Player */}
              <video
                src={selectedVideo}
                className="w-full h-full object-contain max-h-[90vh]"
                controls
                autoPlay
                muted
                playsInline
                loop
              >
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OurVision;