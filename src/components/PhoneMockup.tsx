import React from 'react';
import { motion } from 'framer-motion';
import ProgressGauge from './ProgressGauge';

const PhoneMockup: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateY: -15 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto"
      style={{ perspective: 1200 }}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[260px] sm:w-[280px] md:w-[300px]"
      >
        <div className="absolute -inset-8 bg-gradient-to-br from-[#00C9FF]/30 via-[#7B1FA2]/20 to-[#92FE9D]/20 rounded-[3rem] blur-3xl opacity-60" />

        <div className="relative rounded-[2.5rem] border-[3px] border-white/15 bg-[#0d1220] shadow-2xl shadow-black/50 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-20" />

          <div className="pt-10 pb-6 px-4 min-h-[520px] sm:min-h-[560px] flex flex-col">
            <div className="flex items-center justify-between mb-6 px-1">
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-widest">Bonjour</p>
                <p className="text-white font-semibold text-sm">Alexandre</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00C9FF] to-[#7B1FA2] flex items-center justify-center text-white text-xs font-bold">
                A
              </div>
            </div>

            <div className="flex justify-center mb-5">
              <ProgressGauge target={72} size={180} stroke={12} label="Cette semaine" />
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl bg-gradient-to-br from-[#007BFF]/20 to-[#007BFF]/5 border border-[#007BFF]/30 p-3 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#007BFF]/30 flex items-center justify-center mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C9FF" strokeWidth="2">
                    <polygon points="5 3 19 12 5 21 5 3" fill="#00C9FF" />
                  </svg>
                </div>
                <p className="text-white text-xs font-semibold">Vidéos</p>
                <p className="text-white/40 text-[10px]">3 restantes</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl bg-gradient-to-br from-[#7B1FA2]/20 to-[#7B1FA2]/5 border border-[#7B1FA2]/30 p-3 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#7B1FA2]/30 flex items-center justify-center mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C084FC" strokeWidth="2">
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="text-white text-xs font-semibold">Sondages</p>
                <p className="text-white/40 text-[10px]">5 disponibles</p>
              </motion.div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-3 mt-auto">
              <div className="flex items-center justify-between mb-2">
                <p className="text-white/50 text-[10px] uppercase tracking-wider">Prochain tirage</p>
                <span className="text-[#92FE9D] text-[10px] font-semibold">3j 14h</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '62%' }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                />
              </div>
              <p className="text-white/30 text-[10px] mt-2">1 ticket actif · Semaine 48</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PhoneMockup;
