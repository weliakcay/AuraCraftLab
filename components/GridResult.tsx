import React from 'react';
import { Archetype } from '../types';

interface GridItemProps {
  title: string;
  number: number;
  label: string;
}

const GridItem: React.FC<GridItemProps> = ({ title, number, label }) => {
  const shopUrl = `https://etsy.com/shop/auracraftlab?search_query=${encodeURIComponent(title.toLowerCase())}+${number}`;

  return (
    <div className="flex flex-col items-center justify-center p-12 border border-charcoal/5 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 group">
      <span className="font-sans text-[10px] tracking-[0.2em] text-charcoal/40 uppercase mb-4">
        {title}
      </span>
      <span className="font-serif text-6xl text-charcoal mb-2 group-hover:scale-110 transition-transform duration-500">
        {number}
      </span>
      <span className="font-serif text-lg italic text-gold mb-6">
        {label}
      </span>
      <a 
        href={shopUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-sans text-[10px] uppercase tracking-widest border-b border-transparent group-hover:border-charcoal transition-all"
      >
        Shop {number} Energy
      </a>
    </div>
  );
};

interface GridResultProps {
  expression: { num: number; arch: Archetype };
  soulUrge: { num: number; arch: Archetype };
  personality: { num: number; arch: Archetype };
  birthday: { num: number; arch: Archetype };
}

const GridResult: React.FC<GridResultProps> = ({ expression, soulUrge, personality, birthday }) => {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl mx-auto border-t border-charcoal/10">
        <GridItem 
          title="Expression" 
          number={expression.num} 
          label={expression.arch.keywords.split('&')[0].trim()} 
        />
        <GridItem 
          title="Soul Urge" 
          number={soulUrge.num} 
          label={soulUrge.arch.keywords.split('&')[0].trim()} 
        />
        <GridItem 
          title="Personality" 
          number={personality.num} 
          label={personality.arch.keywords.split('&')[0].trim()} 
        />
        <GridItem 
          title="Birthday" 
          number={birthday.num} 
          label={birthday.arch.keywords.split('&')[0].trim()} 
        />
      </div>
    </section>
  );
};

export default GridResult;