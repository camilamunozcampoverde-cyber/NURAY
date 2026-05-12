import { motion, useScroll, useTransform } from "motion/react";

export const LifestyleSidebars = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <>
      <motion.div 
        style={{ y: y1 }}
        className="fixed top-0 left-0 w-[30vw] h-screen bg-cover bg-center z-0 opacity-15 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.5 }}
      >
        <div 
          className="w-full h-full"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=1000')" }}
        />
      </motion.div>
      <motion.div 
        style={{ y: y2 }}
        className="fixed top-0 right-0 w-[30vw] h-screen bg-cover bg-center z-0 opacity-15 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.5 }}
      >
        <div 
          className="w-full h-full"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000')" }}
        />
      </motion.div>
    </>
  );
};

export const GoldenRunes = () => {
  const runes = ["᚛", "᚜", "ᚠ", "ᚢ", "ᚦ", "ᚨ", "ᚱ", "ᚲ", "ᚷ", "ᚹ", "ᚺ", "ᚻ", "ᚼ", "ᚽ", "ᚾ", "ᚿ"];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 0.3, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, delay: i * 0.1 }}
          className="absolute text-gold font-serif text-4xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: "blur(1px)",
          }}
        >
          {runes[i % runes.length]}
        </motion.div>
      ))}
    </div>
  );
};

export const FloatingTaco = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden h-screen w-full">
      <motion.div
        style={{ y, rotate }}
        className="opacity-5 scale-125 lg:scale-150"
      >
        <img 
          src="https://i.ibb.co/JjvjWFCf/tacobirria.png" 
          alt="tacobirria" 
          className="w-full max-w-2xl object-contain"
        />
      </motion.div>
    </div>
  );
};

export const InfiniteCollage = () => {
  const images = [
    "https://i.ibb.co/Q3z0fk03/nuray1.png",
    "https://i.ibb.co/FkskR8CX/nuray2.png",
    "https://i.ibb.co/TqbRMgh8/nuray3.png",
    "https://i.ibb.co/5Wd6FcCn/nuray4.png",
    "https://i.ibb.co/twtxZ8qC/nuray5.png",
  ];

  // Double the images for seamless loop
  const displayImages = [...images, ...images];

  return (
    <div className="w-full overflow-hidden py-10 relative">
      <motion.div 
        animate={{ x: [0, -1350] }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex gap-4 px-4 w-max"
      >
        {displayImages.map((src, i) => (
          <div key={i} className="relative group shrink-0">
            <img 
              src={src} 
              alt={`Nuray ${i}`} 
              className="w-64 h-44 object-cover rounded-2xl shadow-lg border-2 border-gold/10 group-hover:border-gold/30 transition-all duration-300"
            />
            <div className="absolute inset-0 rounded-2xl bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-cream to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-cream to-transparent z-10" />
    </div>
  );
};
