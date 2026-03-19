import { useEffect } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";

const AnimatedBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const smoothX = useSpring(mouseX, { damping: 40, stiffness: 60 });
  const smoothY = useSpring(mouseY, { damping: 40, stiffness: 60 });

  // Generate Shooting Stars
  const generateMeteors = (count: number) => {
    return Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="absolute w-[2px] h-[50px] bg-gradient-to-b from-white to-transparent opacity-80 animate-meteor"
        style={{
          top: `${Math.random() * -100}%`,
          left: `${Math.random() * 200}%`,
          animationDelay: `${Math.random() * 15}s`,
          animationDuration: `${Math.random() * 4 + 3}s`,
        }}
      />
    ));
  };

  return (
    <div className="fixed inset-0 z-[-2] overflow-hidden pointer-events-none bg-[#0b0c10] transition-colors duration-1000">
      {/* Deep Space Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0c10] via-[#101835] to-[#1c0f24] opacity-100"></div>

      {/* Aurora Liquid Layers */}
      <div className="absolute inset-[-50%] opacity-40 mix-blend-color-dodge">
        {/* Layer 1: Teal Glow */}
        <motion.div 
          animate={{ 
            rotate: [0, 360], 
            scale: [1, 1.2, 1],
            x: ['-5%', '5%', '-5%'],
            y: ['-5%', '10%', '-5%'] 
          }} 
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[20%] w-[60%] h-[70%] bg-gradient-to-tr from-[#14b8a6]/40 to-transparent rounded-[40%_60%_70%_30%] filter blur-[100px]" 
        />
        {/* Layer 2: Indigo Liquid */}
        <motion.div 
          animate={{ 
            rotate: [360, 0], 
            scale: [1, 1.5, 1],
            x: ['10%', '-5%', '10%'],
            y: ['0%', '15%', '0%'] 
          }} 
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[10%] w-[50%] h-[60%] bg-gradient-to-bl from-[#6366f1]/30 to-transparent rounded-[60%_40%_30%_70%] filter blur-[120px]" 
        />
        {/* Layer 3: Soft Magenta Flow */}
        <motion.div 
          animate={{ 
            rotate: [0, -360], 
            scale: [1.2, 1, 1.2],
            x: ['-10%', '0%', '-10%'],
            y: ['-15%', '0%', '-15%'] 
          }} 
          transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[0%] left-[30%] w-[70%] h-[50%] bg-gradient-to-tr from-[#d946ef]/20 to-transparent rounded-[30%_70%_50%_50%] filter blur-[110px]" 
        />
      </div>

      {/* Shooting Stars Galaxy Effect */}
      <div className="absolute inset-0 z-[0] transform rotate-12">
        {generateMeteors(12)}
      </div>

      {/* Floating Dust Particles */}
      <div className="absolute inset-0 overflow-hidden mix-blend-color-dodge z-[1]">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={`dust-${i}`}
            className="absolute rounded-full bg-white opacity-30 filter blur-[1.5px]"
            style={{
              width: Math.random() * 4 + 1 + "px",
              height: Math.random() * 4 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -150 - Math.random() * 150],
              x: [0, (Math.random() - 0.5) * 150],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 15,
            }}
          />
        ))}
      </div>

      {/* Interactive Flashlight Glow representing Depth */}
      <motion.div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none mix-blend-color-dodge z-[10]"
        style={{
          background: "radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, rgba(0,0,0,0) 60%)",
          x: useTransform(smoothX, value => value - 250),
          y: useTransform(smoothY, value => value - 250),
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
