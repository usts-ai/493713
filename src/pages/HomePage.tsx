import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PhoneMockup from '../components/PhoneMockup';
import FeatureCard from '../components/FeatureCard';
import ProgressGauge from '../components/ProgressGauge';
import { features, steps, tickets, stats } from '../data/mockData';

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [activeTicket, setActiveTicket] = useState(0);
  const [gaugeVal, setGaugeVal] = useState(72);

  return (
    <div className="min-h-screen bg-[#060910] text-white overflow-x-hidden">
      <Header />

      <section
        id="accueil"
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#007BFF]/15 rounded-full blur-[140px]" />
          <div className="absolute top-[30%] right-[-15%] w-[600px] h-[600px] bg-[#7B1FA2]/20 rounded-full blur-[160px]" />
          <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] bg-[#40E0D0]/10 rounded-full blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <motion.div style={{ y: parallaxY, opacity: parallaxOpacity }} className="relative w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <div className="text-center lg:text-left order-2 lg:order-1">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#40E0D0] mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#92FE9D] animate-pulse" />
                    iOS &amp; Android · 100 % gratuit
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className="font-[Syne] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
                >
                  <span className="block text-white">Remplissez.</span>
                  <span className="block bg-gradient-to-r from-[#00C9FF] via-[#7B1FA2] to-[#92FE9D] bg-clip-text text-transparent">
                    Gagnez.
                  </span>
                  <span className="block text-white/90">Chaque semaine.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="text-white/50 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
                >
                  Regardez des vidéos, répondez à des sondages, remplissez votre jauge et obtenez un ticket de tirage hebdomadaire. Zéro frais, 100 % chance.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
                >
                  <motion.a
                    href="#jauge"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] shadow-xl shadow-blue-500/30 text-center"
                  >
                    Découvrir l&apos;app
                  </motion.a>
                  <motion.a
                    href="#comment"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm border border-white/15 bg-white/5 hover:bg-white/10 transition-colors text-center"
                  >
                    Comment ça marche
                  </motion.a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-10 flex items-center gap-6 justify-center lg:justify-start"
                >
                  <div className="flex -space-x-2">
                    {[
                      'https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?w=100&q=80',
                      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=100&q=80',
                      'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=100',
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt=""
                        className="w-8 h-8 rounded-full border-2 border-[#060910] object-cover"
                      />
                    ))}
                  </div>
                  <p className="text-white/40 text-xs sm:text-sm">
                    <span className="text-white font-semibold">48 000+</span> joueurs actifs
                  </p>
                </motion.div>
              </div>

              <div className="order-1 lg:order-2 flex justify-center">
                <PhoneMockup />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        >
          <span className="text-white/30 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-[#40E0D0]" />
          </motion.div>
        </motion.div>
      </section>

      <section className="relative py-16 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-[Syne] text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                  {s.value}
                  <span className="text-2xl">{s.suffix}</span>
                </p>
                <p className="text-white/40 text-xs sm:text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="fonctionnalites" className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-[#40E0D0] text-xs uppercase tracking-[0.2em] font-medium">Fonctionnalités</span>
            <h2 className="font-[Syne] text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
              Tout pour remplir votre jauge
            </h2>
            <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base">
              Une expérience fluide, sécurisée et pensée pour maximiser vos chances chaque semaine.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {features.map((f, i) => (
              <FeatureCard key={f.id} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="comment" className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#007BFF]/10 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-[#40E0D0] text-xs uppercase tracking-[0.2em] font-medium">Parcours</span>
            <h2 className="font-[Syne] text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
              Quatre étapes vers le gain
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#40E0D0]/30 to-transparent" />
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative text-center sm:text-left"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00C9FF]/20 to-[#7B1FA2]/20 border border-white/10 mb-5 relative z-10">
                  <span className="font-[Syne] text-lg font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2 font-[Syne]">{step.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="jauge" className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-2 lg:order-1"
            >
              <span className="text-[#40E0D0] text-xs uppercase tracking-[0.2em] font-medium">Écran principal</span>
              <h2 className="font-[Syne] text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-5">
                Votre jauge, votre ticket
              </h2>
              <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-8">
                Suivez votre progression en temps réel. Chaque vidéo regardée et chaque sondage complété crédite votre jauge après validation serveur. À 100 %, le ticket est généré automatiquement.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {[40, 60, 72, 90, 100].map((v) => (
                  <motion.button
                    key={v}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setGaugeVal(v)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      gaugeVal === v
                        ? 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white shadow-lg shadow-blue-500/25'
                        : 'bg-white/5 text-white/50 border border-white/10 hover:border-white/25'
                    }`}
                  >
                    {v}%
                  </motion.button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Vidéos du jour', value: '3 / 5', color: '#007BFF' },
                  { label: 'Sondages', value: '2 / 8', color: '#7B1FA2' },
                  { label: 'Ticket actif', value: 'Oui', color: '#40E0D0' },
                  { label: 'Anti-fraude', value: 'Actif', color: '#92FE9D' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-4"
                  >
                    <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="font-semibold text-sm" style={{ color: item.color }}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-1 lg:order-2 flex justify-center"
            >
              <div className="relative">
                <div className="absolute -inset-12 bg-gradient-to-br from-[#00C9FF]/20 via-[#7B1FA2]/15 to-[#92FE9D]/20 rounded-full blur-3xl" />
                <div className="relative rounded-[2rem] bg-[#0d1220] border border-white/10 p-8 sm:p-12 shadow-2xl">
                  <ProgressGauge key={gaugeVal} target={gaugeVal} size={240} stroke={16} label="Progression" />
                  <AnimatePresence mode="wait">
                    {gaugeVal >= 100 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-6 text-center"
                      >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#92FE9D]/15 border border-[#92FE9D]/30 text-[#92FE9D] text-xs font-semibold">
                          Ticket généré !
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="tirage" className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-[#7B1FA2]/15 rounded-full blur-[140px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#40E0D0] text-xs uppercase tracking-[0.2em] font-medium">Tirage hebdomadaire</span>
              <h2 className="font-[Syne] text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-5">
                Un tirage. Des gagnants. Chaque lundi.
              </h2>
              <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-6">
                Générateur aléatoire cryptographiquement sûr (CSPRNG). Journal d&apos;audit immuable. Notification push dès le résultat. Les gagnants soumettent identité et RIB via un formulaire chiffré.
              </p>
              <div className="relative rounded-3xl overflow-hidden h-48 sm:h-56 mb-6">
                <img
                  src="https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Tirage au sort mobile"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060910] via-[#060910]/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-white text-sm font-semibold">Prochain tirage</span>
                  <span className="px-3 py-1 rounded-full bg-[#007BFF]/80 text-xs font-bold backdrop-blur-sm">
                    Lundi 01 déc.
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              <p className="text-white/40 text-xs uppercase tracking-wider mb-4">Historique des tickets</p>
              {tickets.map((t, i) => (
                <motion.button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTicket(i)}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 ${
                    activeTicket === i
                      ? 'bg-gradient-to-r from-[#007BFF]/15 to-[#7B1FA2]/15 border-[#40E0D0]/40'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-white font-semibold text-sm font-[Syne]">{t.id}</p>
                      <p className="text-white/40 text-xs mt-0.5">
                        {t.week} · {t.date}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full text-[10px] font-semibold ${
                        t.status === 'En lice'
                          ? 'bg-[#92FE9D]/15 text-[#92FE9D] border border-[#92FE9D]/30'
                          : 'bg-white/5 text-white/40 border border-white/10'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden p-10 sm:p-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/30 via-[#7B1FA2]/40 to-[#40E0D0]/20" />
            <div className="absolute inset-0 backdrop-blur-sm" />
            <div className="absolute inset-[1px] rounded-[2rem] bg-[#0a0e1a]/80" />
            <div className="relative">
              <h2 className="font-[Syne] text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Prêt à tenter votre chance ?
              </h2>
              <p className="text-white/50 text-sm sm:text-base mb-8 max-w-md mx-auto">
                Téléchargez Loty gratuitement. Inscrivez-vous en 30 secondes. Remplissez votre première jauge dès aujourd&apos;hui.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <motion.a
                  href="#accueil"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-[#060910] font-semibold text-sm"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 16.99 2.93997 12.44 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                  </svg>
                  App Store
                </motion.a>
                <motion.a
                  href="#accueil"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white font-semibold text-sm"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.18 23.76c.172.16.1.2.95.24.33 0 .68-.1.99-.3l.1-.06 4.8-2.73-6.84-6.84v9.69zm0-13.58l6.84 6.84 4.8-2.73L3.18 2.24v7.94zm17.64 2.32l-2.74-1.57-5.2 2.95 5.2 2.95 2.74-1.57c.9-.51.9-1.85 0-2.76zM10.02 12l4.8 2.73 5.2-2.95-5.2-2.95L10.02 12z" />
                  </svg>
                  Google Play
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
