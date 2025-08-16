import Slider from 'react-slick';
import { motion } from 'framer-motion';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const services = [
  { icon: '/images/WHAT WE DO/roof.png', title: 'Architecture' },
  { icon: '/images/WHAT WE DO/END TO END INTERIOR.png', title: 'End To End Interiors' },
  { icon: '/images/WHAT WE DO/construction.png', title: 'Construction & Execution' },
  { icon: '/images/WHAT WE DO/project-management (1).png', title: 'Project Management' },
  { icon: '/images/WHAT WE DO/CONSULTATION.png', title: 'Design & Consultation' },
  { icon: '/images/WHAT WE DO/home-renovation.png', title: 'Renovation & Retrofitting' },
  { icon: '/images/WHAT WE DO/APPROVALS.png', title: 'Regulatory Approvals' }
];

const settings = {
  dots: false,
  infinite: true,
  autoplay: true,
  speed: 1000,
  autoplaySpeed: 2500,
  slidesToShow: 5,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 5,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
      },
    },
  ],
};

const WhatWeDo = () => {
  return (
    <section id="what-we-do" className="py-8 md:py-16 bg-white relative overflow-hidden px-4 sm:px-6">
      {/* Blue border lines */}
      <div className="hidden md:block absolute left-0 top-0 bottom-0 w-1 bg-blue-600"></div>
      <div className="hidden md:block absolute right-0 top-0 bottom-0 w-1 bg-blue-600"></div>
      
      <div className="text-center mb-6 md:mb-10">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-blue-900"
        >
          WHAT DO WE DO?
        </motion.h2>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <Slider {...settings}>
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex items-center justify-center"
            >
              <div className="flex flex-col items-center justify-center text-center w-full px-1 sm:px-2 py-4 gap-2">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-16 h-16 object-contain mb-2 sm:mb-3"
                  loading="lazy"
                />
                <p className="text-sm sm:text-base font-bold text-red-600 px-1">{service.title}</p>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default WhatWeDo;

