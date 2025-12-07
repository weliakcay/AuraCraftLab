import { LETTER_VALUES } from '../constants';
import { NumerologyResult } from '../types';

/**
 * Reduces a number to a single digit, preserving Master Numbers (11, 22, 33).
 */
const reduceNumber = (num: number): number => {
  if (num === 0) return 0;
  let current = num;
  while (current > 9 && current !== 11 && current !== 22 && current !== 33) {
    current = current
      .toString()
      .split('')
      .reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  }
  return current;
};

/**
 * Reduces a number strictly to a single digit (no Master Numbers).
 * Used for final Bridge calculation steps if needed, though Bridge usually preserves logic until end.
 * Based on prompt: "Bridge Number: Reduced to single digit"
 */
const reduceToStrictSingle = (num: number): number => {
  let current = num;
  while (current > 9) {
    current = current
      .toString()
      .split('')
      .reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  }
  return current;
};

const getLetterValue = (char: string): number => {
  const lower = char.toLowerCase();
  return LETTER_VALUES[lower] || 0;
};

const isVowel = (char: string, nextChar?: string): boolean => {
  const c = char.toLowerCase();
  if (['a', 'e', 'i', 'o', 'u'].includes(c)) return true;
  // Prompt Rule: Y is a vowel if no other vowel follows it.
  // Interpretation: We check the specific prompt logic.
  // In many names "Kay" -> Y follows A (vowel), so Y is consonant?
  // "Lynn" -> Y is vowel?
  // We will implement the prompt's specific logic: "Y is a vowel if no other vowel follows it"
  // This implies we need to know the *next* letter.
  if (c === 'y') {
    if (!nextChar) return true; // End of string, treat as vowel
    const next = nextChar.toLowerCase();
    const nextIsVowel = ['a', 'e', 'i', 'o', 'u'].includes(next);
    return !nextIsVowel;
  }
  return false;
};

export const calculateNumerology = (fullName: string, birthDate: string): NumerologyResult => {
  // --- Life Path (Vertical Method) ---
  // Input YYYY-MM-DD
  const [yearStr, monthStr, dayStr] = birthDate.split('-');
  
  const monthVal = parseInt(monthStr, 10);
  const dayVal = parseInt(dayStr, 10);
  const yearVal = parseInt(yearStr, 10);

  // Reduce individually first
  const reducedMonth = reduceNumber(monthVal);
  const reducedDay = reduceNumber(dayVal);
  const reducedYear = reduceNumber(yearVal);

  // Sum them up
  const lifePathSum = reducedMonth + reducedDay + reducedYear;
  
  // Reduce the sum
  const lifePath = reduceNumber(lifePathSum);


  // --- Name Based Calculations ---
  const cleanName = fullName.replace(/[^a-zA-Z]/g, '');
  
  let expressionSum = 0;
  let soulUrgeSum = 0;
  let personalitySum = 0;

  for (let i = 0; i < cleanName.length; i++) {
    const char = cleanName[i];
    const val = getLetterValue(char);
    const nextChar = cleanName[i + 1]; // undefined if last
    
    // Expression: Sum of all
    expressionSum += val;

    // Vowel check
    if (isVowel(char, nextChar)) {
      soulUrgeSum += val;
    } else {
      personalitySum += val;
    }
  }

  const expression = reduceNumber(expressionSum);
  const soulUrge = reduceNumber(soulUrgeSum);
  const personality = reduceNumber(personalitySum);

  // --- Birthday Number ---
  // The day of birth (Reduced, unless 11 or 22).
  // Note: 29 -> 11, 22 -> 22.
  // Our reduceNumber preserves 11, 22, 33.
  const birthday = reduceNumber(dayVal);

  // --- Bridge Number ---
  // Absolute difference between Life Path and Expression (Reduced to single digit).
  const bridgeDiff = Math.abs(lifePath - expression);
  const bridge = reduceToStrictSingle(bridgeDiff);

  return {
    lifePath,
    expression,
    soulUrge,
    personality,
    birthday,
    bridge
  };
};