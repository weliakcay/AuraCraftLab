export interface Archetype {
  number: number;
  name: string;
  keywords: string;
  description: string;
}

export interface NumerologyResult {
  lifePath: number;
  expression: number;
  soulUrge: number;
  personality: number;
  birthday: number;
  bridge: number;
}

export interface UserInput {
  fullName: string;
  birthDate: string; // Format YYYY-MM-DD from input type="date"
}