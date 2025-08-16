import { motion } from "framer-motion";

const OurPhilosophy = () => {
  const designPrinciples = [
    "Emphasis on sustainable materials",
    "Integration of natural light",
    "Focus on functional spaces",
    "Use of geometric forms",
    "Harmonious color palettes"
  ];

  return (
    <section id="our-philosophy" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Professional Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-3xl font-bold text-blue-900 mb-4"
          >
            OUR DESIGN PHILOSOPHY
          </motion.h2>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"
          />
          
          <motion.h3
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="text-2xl font-semibold text-blue-900 max-w-3xl mx-auto leading-relaxed"
          >
            Guiding principles that shape our architectural approach and design methodology
          </motion.h3>
        </motion.div>

        {/* Professional Content Layout */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex justify-center"
        >
          {/* Centered Content */}
          <div className="w-full max-w-2xl text-center">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            >
              <h3 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
                Core Design Principles
              </h3>
              
              <div className="space-y-6 flex flex-col items-center">
                {designPrinciples.map((principle, index) => (
                  <motion.div
                    key={index}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.6, delay: 1.0 + index * 0.1, ease: "easeOut" }}
                    className="text-center"
                  >
                    <span className="text-lg text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                      {principle}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Professional Footer */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
          className="mt-20 text-center"
        >
          <div className="w-32 h-px bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 italic">
            "Excellence in design is not an act, but a habit of continuous improvement and innovation."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OurPhilosophy;
