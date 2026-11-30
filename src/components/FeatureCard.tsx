import React from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  title: string;
  description: string;
  image: string;
  color: string;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, image, color, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative rounded-3xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors duration-500"
    >
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-[#0a0e1a]/40 to-transparent" />
        <div
          className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold backdrop-blur-md"
          style={{ backgroundColor: `${color}40`, border: `1px solid ${color}60` }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-white text-lg font-semibold mb-2 font-[Syne] group-hover:text-[#40E0D0] transition-colors">
          {title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed">{description}</p>
        <div
          className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        />
      </div>
    </motion.article>
  );
};

export default FeatureCard;
