import React from 'react';
import { Archetype } from '../types';

interface HeroResultProps {
  number: number;
  archetype: Archetype;
}

const HeroResult: React.FC<HeroResultProps> = ({ number, archetype }) => {
  const shopUrl = `https://etsy.com/shop/auracraftlab?search_query=life+path+${number}`;

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-cream relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] border border-gold/10 rounded-full animate-pulse opacity-50 pointer-events-none"></div>
      
      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <span className="block font-sans text-xs tracking-[0.3em] text-gold uppercase mb-4">
          Your Core Frequency
        </span>
        
        <h2 className="font-serif text-9xl md:text-[10rem] text-charcoal leading-none">
          {number}
        </h2>
        
        <div className="space-y-4">
          <h3 className="font-serif text-3xl md:text-4xl italic text-charcoal">
            {archetype.name}
          </h3>
          <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed max-w-lg mx-auto">
            {archetype.description}
          </p>
        </div>

        <div className="pt-10">
          <a 
            href={shopUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block border border-charcoal/30 px-8 py-3 text-xs font-sans font-medium tracking-[0.2em] uppercase hover:bg-charcoal hover:text-cream hover:border-charcoal transition-all duration-300"
          >
            Shop Life Path {number} Collection
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroResult;