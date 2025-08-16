// import React, { useEffect, useRef, useState } from 'react';
// import { motion } from 'framer-motion';
// import logo from '/images/frontV.mp4';

// type SplashScreenProps = {
//   onFinish?: () => void;
//   durationMs?: number;
// };

// const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish, durationMs = 3000 }) => {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const [videoLoaded, setVideoLoaded] = useState(false);
//   const [needsUserAction, setNeedsUserAction] = useState(false);

//   useEffect(() => {
//     // try autoplay (desktop)
//     const tryAutoplay = async () => {
//       if (videoRef.current) {
//         try {
//           await videoRef.current.play();
//           setVideoLoaded(true);
//         } catch {
//           // Autoplay blocked → show tap overlay
//           setNeedsUserAction(true);
//         }
//       }
//     };

//     tryAutoplay();

//     const timer = setTimeout(() => {
//       if (onFinish) onFinish();
//     }, durationMs);

//     return () => clearTimeout(timer);
//   }, [onFinish, durationMs]);

//   const handleTapToStart = () => {
//     if (videoRef.current) {
//       videoRef.current
//         .play()
//         .then(() => {
//           setVideoLoaded(true);
//           setNeedsUserAction(false);
//         })
//         .catch((e) => console.log('Manual play failed:', e));
//     }
//   };

//   return (
//     <motion.div
//       className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.4 }}
//     >
//       <video
//         ref={videoRef}
//         src={logo}
//         loop
//         muted
//         playsInline
//         preload="auto"
//         className="w-full h-full object-cover"
//         onLoadedData={() => setVideoLoaded(true)}
//       />

//       {/* Show overlay if mobile needs user action */}
//       {needsUserAction && (
//         <motion.div
//           className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 z-10"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.3 }}
//           onClick={handleTapToStart}
//         >
//           {/* <div className="text-center text-white">
//             <div className="text-4xl mb-4">🎬</div>
//             <p className="text-lg font-semibold mb-2">Tap to Start</p>
//             <p className="text-sm opacity-80">Tap anywhere to begin</p>
//           </div> */}
//         </motion.div>
//       )}
//     </motion.div>
//   );
// };

// export default SplashScreen;
import { motion } from 'framer-motion';
import logo from '/images/frontV.mp4';
export default function SplashScreen({ onFinish, durationMs = 3000 }) {
    setTimeout(() => {
         if (onFinish) onFinish();
    }, durationMs);
    return(

        <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
<video  loop
        muted
        playsInline
        autoPlay
        preload="auto"
        className="w-full h-full object-contain object-center" >
    <source src={logo} type='video/mp4' />
    bowser not support
</video>
    </motion.div>
    )
}