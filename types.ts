
export enum BubbleColor {
  Red = 'Red',
  Green = 'Green',
  Blue = 'Blue',
  Yellow = 'Yellow',
  Purple = 'Purple',
  Orange = 'Orange',
}

export enum SpecialBubble {
  None = 'None',
  Rainbow = 'Rainbow',
  Bomb = 'Bomb',
}

export interface Bubble {
  id: number;
  color: BubbleColor | null;
  special: SpecialBubble;
  row: number;
  col: number;
}

export interface Level {
  level: number;
  layout: (BubbleColor | null)[][];
  shots: number;
}

export type GameState = 'start' | 'playing' | 'won' | 'lost' | 'paused';
