export type Screen = 'menu' | 'materi' | 'simulasi' | 'quiz' | 'fun-game' | 'farm-game';
export type Gender = 'boy' | 'girl';
export type Language = 'id' | 'en';

export interface GameState {
  screen: Screen;
  gender: Gender;
  language: Language;
  score: number;
  level: number;
  rewards: string[];
  isMusicPlaying: boolean;
}
