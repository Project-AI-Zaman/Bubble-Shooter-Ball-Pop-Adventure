import { BubbleColor } from './types';

export interface Theme {
  name: string;
  background: string;
  colorMap: Record<BubbleColor, string>;
  unlockLevel: number;
}

export const THEMES: Theme[] = [
  {
    name: 'Cosmic',
    unlockLevel: 0,
    background: 'bg-gradient-to-b from-indigo-900 via-purple-900 to-gray-900',
    colorMap: {
      [BubbleColor.Red]: '#ef4444', // red-500
      [BubbleColor.Green]: '#22c55e', // green-500
      [BubbleColor.Blue]: '#3b82f6', // blue-500
      [BubbleColor.Yellow]: '#eab308', // yellow-500
      [BubbleColor.Purple]: '#a855f7', // purple-500
      [BubbleColor.Orange]: '#f97316', // orange-500
    },
  },
  {
    name: 'Candy Land',
    unlockLevel: 1,
    background: 'bg-gradient-to-b from-pink-300 via-rose-300 to-amber-200',
    colorMap: {
      [BubbleColor.Red]: '#f472b6', // pink-400
      [BubbleColor.Green]: '#a7f3d0', // emerald-200
      [BubbleColor.Blue]: '#93c5fd', // blue-300
      [BubbleColor.Yellow]: '#fde047', // yellow-300
      [BubbleColor.Purple]: '#d8b4fe', // purple-300
      [BubbleColor.Orange]: '#fed7aa', // orange-200
    },
  },
  {
    name: 'Jungle',
    unlockLevel: 2,
    background: 'bg-gradient-to-b from-green-800 via-lime-700 to-yellow-800',
    colorMap: {
      [BubbleColor.Red]: '#d97706', // amber-600
      [BubbleColor.Green]: '#16a34a', // green-600
      [BubbleColor.Blue]: '#0ea5e9', // sky-500
      [BubbleColor.Yellow]: '#facc15', // yellow-400
      [BubbleColor.Purple]: '#7e22ce', // purple-700
      [BubbleColor.Orange]: '#f59e0b', // amber-500
    },
  },
  {
    name: 'Galaxy',
    unlockLevel: 4,
    background: 'bg-gradient-to-b from-gray-900 via-black to-gray-800',
    colorMap: {
      [BubbleColor.Red]: '#fca5a5', // red-300
      [BubbleColor.Green]: '#4ade80', // green-400
      [BubbleColor.Blue]: '#60a5fa', // blue-400
      [BubbleColor.Yellow]: '#fde047', // yellow-300
      [BubbleColor.Purple]: '#c084fc', // purple-400
      [BubbleColor.Orange]: '#fb923c', // orange-400
    },
  },
];
