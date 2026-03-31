/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

const CrownLogo = () => (
  <svg viewBox="0 0 100 100" className="w-32 h-32 mx-auto drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
    <path 
      d="M15 75 L15 45 L35 60 L50 25 L65 60 L85 45 L85 75 Z" 
      fill="none" 
      stroke="#D4AF37" 
      strokeWidth="2" 
      strokeLinejoin="round"
    />
    <line x1="15" y1="82" x2="85" y2="82" stroke="#D4AF37" strokeWidth="2" />
    <circle cx="50" cy="15" r="2" fill="#D4AF37" />
    <circle cx="15" cy="35" r="2" fill="#D4AF37" />
    <circle cx="85" cy="35" r="2" fill="#D4AF37" />
  </svg>
);

const MonogramLogo = () => (
  <svg viewBox="0 0 100 100" className="w-32 h-32 mx-auto drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
    <circle cx="50" cy="50" r="45" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" />
    <circle cx="50" cy="50" r="38" fill="none" stroke="#D4AF37" strokeWidth="2" />
    <text x="50" y="62" fontFamily="Cinzel" fontSize="36" fontWeight="600" textAnchor="middle" fill="#D4AF37" letterSpacing="-2">
      SB
    </text>
  </svg>
);

const ArchLogo = () => (
  <svg viewBox="0 0 100 100" className="w-32 h-32 mx-auto drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
    <path 
      d="M25 90 L25 50 C 25 20, 75 20, 75 50 L75 90" 
      fill="none" 
      stroke="#D4AF37" 
      strokeWidth="2" 
    />
    <path 
      d="M35 90 L35 55 C 35 35, 65 35, 65 55 L65 90" 
      fill="none" 
      stroke="#D4AF37" 
      strokeWidth="1" 
      opacity="0.5"
    />
    <path 
      d="M50 75 Q 42 60 50 45 Q 58 60 50 75 Z" 
      fill="#D4AF37" 
    />
  </svg>
);

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-champagne selection:bg-sultan-gold selection:text-obsidian pb-20">
      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 text-center"
        >
          <CrownLogo />
          <h1 className="font-serif text-5xl md:text-7xl tracking-[0.2em] text-sultan-gold mt-8 mb-4 uppercase">
            Sultanbaba
          </h1>
          <p className="font-sans text-sm md:text-base tracking-[0.3em] text-champagne/70 uppercase">
            Premium Restaurant & Lounge
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-xs tracking-widest text-champagne/50 uppercase mb-2">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-sultan-gold to-transparent" />
        </motion.div>
      </header>

      <main className="max-w-6xl mx-auto px-6 space-y-32 pt-20">
        
        {/* Brand Story */}
        <section className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-sultan-gold mb-8 flex items-center justify-center gap-4">
            <span className="w-12 h-[1px] bg-sultan-gold/30"></span>
            The Identity
            <span className="w-12 h-[1px] bg-sultan-gold/30"></span>
          </h2>
          <p className="font-sans text-lg leading-relaxed text-champagne/80 font-light">
            Sultanbaba translates to a blend of royalty and paternal warmth. The brand identity represents an upscale, authentic dining experience that marries traditional culinary mastery with modern, minimalist luxury.
          </p>
        </section>

        {/* Logo Concepts */}
        <section>
          <h2 className="font-serif text-3xl text-sultan-gold mb-16 text-center">Logo Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Concept 1 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-charcoal/30 p-10 rounded-2xl border border-sultan-gold/10 flex flex-col items-center text-center group transition-colors hover:border-sultan-gold/30"
            >
              <div className="h-40 flex items-center justify-center mb-6">
                <CrownLogo />
              </div>
              <h3 className="font-serif text-xl text-sultan-gold mb-3">The Culinary Crown</h3>
              <p className="text-sm text-champagne/60 font-light leading-relaxed">
                A sleek geometric crown made of thin elegant lines. Represents mastery and premium quality.
              </p>
            </motion.div>

            {/* Concept 2 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-charcoal/30 p-10 rounded-2xl border border-sultan-gold/10 flex flex-col items-center text-center group transition-colors hover:border-sultan-gold/30"
            >
              <div className="h-40 flex items-center justify-center mb-6">
                <MonogramLogo />
              </div>
              <h3 className="font-serif text-xl text-sultan-gold mb-3">The Royal Monogram</h3>
              <p className="text-sm text-champagne/60 font-light leading-relaxed">
                An interlocking "S" and "B" enclosed in a delicate double ring. Classic, sophisticated, and timeless.
              </p>
            </motion.div>

            {/* Concept 3 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-charcoal/30 p-10 rounded-2xl border border-sultan-gold/10 flex flex-col items-center text-center group transition-colors hover:border-sultan-gold/30"
            >
              <div className="h-40 flex items-center justify-center mb-6">
                <ArchLogo />
              </div>
              <h3 className="font-serif text-xl text-sultan-gold mb-3">The Minimalist Arch</h3>
              <p className="text-sm text-champagne/60 font-light leading-relaxed">
                A continuous gold line forming a palace archway with a stylized flame/leaf inside. Architectural and modern.
              </p>
            </motion.div>

          </div>
        </section>

        {/* Colors & Typography */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-20">
          
          {/* Colors */}
          <div>
            <h2 className="font-serif text-3xl text-sultan-gold mb-8">Color Palette</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-[#0A0A0A] border border-sultan-gold/20 shadow-lg"></div>
                <div>
                  <h4 className="font-serif text-lg text-white">Obsidian Black</h4>
                  <p className="font-mono text-sm text-champagne/50">#0A0A0A</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
                <div>
                  <h4 className="font-serif text-lg text-sultan-gold">Sultan Gold</h4>
                  <p className="font-mono text-sm text-champagne/50">#D4AF37</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-[#F3E5AB]"></div>
                <div>
                  <h4 className="font-serif text-lg text-[#F3E5AB]">Champagne Gold</h4>
                  <p className="font-mono text-sm text-champagne/50">#F3E5AB</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-[#2C2C2C] border border-white/10"></div>
                <div>
                  <h4 className="font-serif text-lg text-[#2C2C2C]">Charcoal Grey</h4>
                  <p className="font-mono text-sm text-champagne/50">#2C2C2C</p>
                </div>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div>
            <h2 className="font-serif text-3xl text-sultan-gold mb-8">Typography</h2>
            <div className="space-y-10">
              <div className="border-b border-sultan-gold/20 pb-8">
                <p className="text-xs tracking-widest text-champagne/50 uppercase mb-4">Primary / Headings</p>
                <h3 className="font-serif text-5xl text-sultan-gold mb-2">Cinzel</h3>
                <p className="font-serif text-xl text-champagne/80">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</p>
                <p className="font-serif text-xl text-champagne/80 mt-2">0 1 2 3 4 5 6 7 8 9</p>
              </div>
              <div>
                <p className="text-xs tracking-widest text-champagne/50 uppercase mb-4">Secondary / Body</p>
                <h3 className="font-sans text-4xl text-white mb-2 font-light">Montserrat</h3>
                <p className="font-sans text-lg text-champagne/80 font-light">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</p>
                <p className="font-sans text-lg text-champagne/80 font-light mt-2">a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
                <p className="font-sans text-lg text-champagne/80 font-light mt-2">0 1 2 3 4 5 6 7 8 9</p>
              </div>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}
