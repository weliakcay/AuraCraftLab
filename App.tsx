import React, { useState, useRef, useEffect } from 'react';
import { UserInput, NumerologyResult } from './types';
import { calculateNumerology } from './utils/numerology';
import { ARCHETYPES } from './constants';
import InputSection from './components/InputSection';
import HeroResult from './components/HeroResult';
import GridResult from './components/GridResult';
import Footer from './components/Footer';
import Solaris3D from './components/Solaris3D';

const App: React.FC = () => {
  const [input, setInput] = useState<UserInput>({ fullName: '', birthDate: '' });
  const [result, setResult] = useState<NumerologyResult | null>(null);
  
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleCalculate = () => {
    if (!input.fullName || !input.birthDate) return;
    
    const calcResult = calculateNumerology(input.fullName, input.birthDate);
    setResult(calcResult);
    
    // Smooth scroll to results after a short delay for state update
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const getArchetype = (num: number) => {
    // If exact match exists (1-9, 11, 22, 33), use it.
    // If reduced master number ends up as something else (unlikely given logic, but safe fallback), 
    // we use the number itself or default to 9 if undefined.
    // Note: The logic strictly returns 1-9, 11, 22, 33 (or reduced versions of others).
    return ARCHETYPES[num] || ARCHETYPES[reduceFallback(num)];
  };

  const reduceFallback = (n: number): number => {
    let curr = n;
    while(curr > 9) {
        curr = curr.toString().split('').reduce((a,b) => a+parseInt(b),0);
    }
    return curr;
  }

  return (
    <main className="min-h-screen bg-cream text-charcoal selection:bg-gold/20 selection:text-charcoal">
      <InputSection 
        fullName={input.fullName}
        birthDate={input.birthDate}
        onNameChange={(val) => setInput(prev => ({ ...prev, fullName: val }))}
        onDateChange={(val) => setInput(prev => ({ ...prev, birthDate: val }))}
        onCalculate={handleCalculate}
      />

      {result && (
        <div ref={resultsRef} className="animate-in fade-in duration-1000 slide-in-from-bottom-10">
          <HeroResult
            number={result.lifePath}
            archetype={getArchetype(result.lifePath)}
          />

          <section className="px-4 py-16 max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-3">
                Your Cosmic Energy
              </h2>
              <p className="text-lg text-charcoal/70">
                Experience the eternal dance of creation
              </p>
            </div>
            <Solaris3D />
          </section>

          <GridResult
            expression={{ num: result.expression, arch: getArchetype(result.expression) }}
            soulUrge={{ num: result.soulUrge, arch: getArchetype(result.soulUrge) }}
            personality={{ num: result.personality, arch: getArchetype(result.personality) }}
            birthday={{ num: result.birthday, arch: getArchetype(result.birthday) }}
          />

          <Footer bridgeNumber={result.bridge} />
        </div>
      )}
    </main>
  );
};

export default App;