import { Archetype } from './types';

export const ARCHETYPES: Record<number, Archetype> = {
  1: {
    number: 1,
    name: "The Leader",
    keywords: "Leader & Pioneer",
    description: "You are the primal force of individuality and aggression. You possess the raw energy to begin new projects and lead others."
  },
  2: {
    number: 2,
    name: "The Peacemaker",
    keywords: "Diplomat & Intuitive",
    description: "You are the intuitive diplomat. Your strength lies in cooperation, balance, and understanding the duality of the universe."
  },
  3: {
    number: 3,
    name: "The Communicator",
    keywords: "Expressive & Joyful",
    description: "You are the joyous creator. Self-expression through art, words, or emotion is your gateway to spiritual fulfillment."
  },
  4: {
    number: 4,
    name: "The Builder",
    keywords: "Constructor & Practical",
    description: "You are the foundation. With discipline and practicality, you turn abstract dreams into tangible reality."
  },
  5: {
    number: 5,
    name: "The Adventurer",
    keywords: "Free & Explorer",
    description: "You are the spirit of freedom. Change is your constant companion as you seek to experience all facets of the human condition."
  },
  6: {
    number: 6,
    name: "The Nurturer",
    keywords: "Protector & Responsible",
    description: "You are the cosmic parent. Responsibility, love, and protection of the community are your sacred duties."
  },
  7: {
    number: 7,
    name: "The Seeker",
    keywords: "Analytical & Mystic",
    description: "You are the searcher of truth. You bridge the gap between scientific analysis and spiritual mysticism."
  },
  8: {
    number: 8,
    name: "The Powerhouse",
    keywords: "Power & Authority",
    description: "You are the manifestation of abundance. You balance material success with spiritual wisdom to empower the world."
  },
  9: {
    number: 9,
    name: "The Humanist",
    keywords: "Healer & Universal",
    description: "You are the completion. Your soul encompasses all others, driving you toward universal love and humanitarian service."
  },
  11: {
    number: 11,
    name: "The Illuminator",
    keywords: "Master Intuition",
    description: "A Master Number. You are a channel for higher truth, inspiring others through intense intuition and spiritual insight."
  },
  22: {
    number: 22,
    name: "The Master Builder",
    keywords: "Master Constructor",
    description: "A Master Number. You possess the unique ability to turn the highest spiritual ideals into massive, lasting reality."
  },
  33: {
    number: 33,
    name: "The Master Teacher",
    keywords: "Master Healer",
    description: "A Master Number. You represent pure altruism, focusing your spiritual energy on healing and uplifting humanity."
  }
};

export const LETTER_VALUES: Record<string, number> = {
  a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9,
  j: 1, k: 2, l: 3, m: 4, n: 5, o: 6, p: 7, q: 8, r: 9,
  s: 1, t: 2, u: 3, v: 4, w: 5, x: 6, y: 7, z: 8
};