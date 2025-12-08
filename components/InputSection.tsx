import React from 'react';

interface InputSectionProps {
  fullName: string;
  birthDate: string;
  onNameChange: (val: string) => void;
  onDateChange: (val: string) => void;
  onCalculate: () => void;
}

const InputSection: React.FC<InputSectionProps> = ({
  fullName,
  birthDate,
  onNameChange,
  onDateChange,
  onCalculate,
}) => {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center px-6 animate-in fade-in duration-700">
      <div className="max-w-md w-full space-y-12">
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-6">
            <img
              src="/logo.png"
              alt="AuraCraftLab Logo"
              className="w-32 h-32 md:w-40 md:h-40 object-contain"
            />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal tracking-wide">
            AURACRAFTLAB
          </h1>
          <p className="font-sans text-sm text-charcoal/60 uppercase tracking-widest">
            Zen Data • Spiritual Blueprint
          </p>
        </div>

        <div className="space-y-8">
          <div className="group relative">
            <input
              type="text"
              value={fullName}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder=" "
              className="peer w-full bg-transparent border-b border-charcoal/20 py-3 text-lg font-serif text-charcoal focus:outline-none focus:border-gold transition-colors duration-300"
            />
            <label className="absolute left-0 top-3 text-charcoal/40 font-sans text-sm pointer-events-none transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-xs">
              Full Legal Name
            </label>
          </div>

          <div className="group relative">
            <input
              type="date"
              value={birthDate}
              onChange={(e) => onDateChange(e.target.value)}
              className="peer w-full bg-transparent border-b border-charcoal/20 py-3 text-lg font-serif text-charcoal focus:outline-none focus:border-gold transition-colors duration-300 uppercase"
            />
            <label className="absolute left-0 -top-4 text-xs text-charcoal/40 font-sans pointer-events-none">
              Birth Date
            </label>
          </div>
        </div>

        <button
          onClick={onCalculate}
          disabled={!fullName || !birthDate}
          className="w-full py-4 mt-8 bg-charcoal text-cream font-sans text-sm tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reveal My Aura
        </button>
      </div>
    </section>
  );
};

export default InputSection;