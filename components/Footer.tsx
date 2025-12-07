import React from 'react';

interface FooterProps {
  bridgeNumber: number;
}

const Footer: React.FC<FooterProps> = ({ bridgeNumber }) => {
  return (
    <footer className="w-full py-16 px-6 bg-[#FAFAFA] border-t border-charcoal/10 text-center">
      <div className="max-w-md mx-auto space-y-8">
        <div className="space-y-2">
            <span className="block font-sans text-[10px] tracking-[0.2em] text-charcoal/40 uppercase">
              Bridge Number
            </span>
            <div className="flex items-baseline justify-center gap-2">
                <span className="font-serif text-3xl text-charcoal">{bridgeNumber}</span>
                <span className="font-sans text-xs text-charcoal/60 max-w-[200px] text-left leading-tight">
                    This number represents the bridge between your Life Path and your Expression.
                </span>
            </div>
        </div>

        <div className="pt-8 border-t border-charcoal/5">
            <p className="font-serif text-sm italic text-charcoal/80">
                Auracraftlab © 2025
            </p>
            <p className="font-sans text-[10px] text-charcoal/40 mt-2 uppercase tracking-widest">
                Your Spiritual Blueprint
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;