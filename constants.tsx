import React from 'react';
import { BubbleColor, Level } from './types';

export const GAME_WIDTH = 640;
export const GAME_HEIGHT = 800;
export const BUBBLE_RADIUS = 20;
export const GRID_COLS = 14;
export const GRID_ROWS = 18;
export const SHOOTER_Y = GAME_HEIGHT - 60;

export const BUBBLE_COLORS = Object.values(BubbleColor);

export const LEVELS: Level[] = [
  {
    level: 1,
    shots: 25,
    layout: [
      [BubbleColor.Red, BubbleColor.Red, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Red, BubbleColor.Red, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Blue, BubbleColor.Blue, null, null],
      [null, BubbleColor.Red, BubbleColor.Red, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Red, BubbleColor.Red, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Blue, BubbleColor.Blue, null],
      [null, null, BubbleColor.Green, BubbleColor.Green, BubbleColor.Purple, BubbleColor.Purple, BubbleColor.Orange, BubbleColor.Orange, BubbleColor.Green, BubbleColor.Green, BubbleColor.Purple, BubbleColor.Purple, null, null],
      [null, BubbleColor.Green, BubbleColor.Green, BubbleColor.Purple, BubbleColor.Purple, BubbleColor.Orange, BubbleColor.Orange, BubbleColor.Green, BubbleColor.Green, BubbleColor.Purple, BubbleColor.Purple, null, null, null],
    ]
  },
   {
    level: 2,
    shots: 20,
    layout: [
      [null, null, BubbleColor.Red, BubbleColor.Red, null, null, BubbleColor.Blue, BubbleColor.Blue, null, null, BubbleColor.Yellow, BubbleColor.Yellow, null, null],
      [null, BubbleColor.Red, BubbleColor.Red, null, null, BubbleColor.Blue, BubbleColor.Blue, null, null, BubbleColor.Yellow, BubbleColor.Yellow, null, null, null],
      [BubbleColor.Green, BubbleColor.Green, null, null, BubbleColor.Purple, BubbleColor.Purple, null, null, BubbleColor.Orange, BubbleColor.Orange, null, null, null, null],
      [null, BubbleColor.Green, BubbleColor.Green, null, null, BubbleColor.Purple, BubbleColor.Purple, null, null, BubbleColor.Orange, BubbleColor.Orange, null, null, null],
      [null, null, null, BubbleColor.Red, BubbleColor.Blue, BubbleColor.Yellow, BubbleColor.Green, BubbleColor.Purple, BubbleColor.Orange, null, null, null, null, null],
    ]
  },
  {
    level: 3,
    shots: 30,
    layout: [
      [null, null, null, null, null, null, BubbleColor.Red, BubbleColor.Red, null, null, null, null, null, null],
      [null, null, null, null, null, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Blue, null, null, null, null, null, null],
      [null, null, null, null, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Yellow, null, null, null, null, null],
      [null, null, null, BubbleColor.Green, BubbleColor.Green, null, null, BubbleColor.Purple, BubbleColor.Purple, null, null, BubbleColor.Orange, BubbleColor.Orange, null],
      [null, null, BubbleColor.Red, BubbleColor.Red, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Yellow, BubbleColor.Yellow, BubbleColor.Green, BubbleColor.Green, BubbleColor.Purple, BubbleColor.Purple, null, null],
    ]
  },
  {
    level: 4,
    shots: 28,
    layout: [
      [BubbleColor.Red, null, BubbleColor.Blue, null, BubbleColor.Green, null, BubbleColor.Yellow, null, BubbleColor.Purple, null, BubbleColor.Orange, null, BubbleColor.Red, null],
      [null, BubbleColor.Red, null, BubbleColor.Blue, null, BubbleColor.Green, null, BubbleColor.Yellow, null, BubbleColor.Purple, null, BubbleColor.Orange, null, BubbleColor.Red],
      [BubbleColor.Blue, null, BubbleColor.Green, null, BubbleColor.Yellow, null, BubbleColor.Purple, null, BubbleColor.Orange, null, BubbleColor.Red, null, BubbleColor.Blue, null],
      [null, BubbleColor.Blue, null, BubbleColor.Green, null, BubbleColor.Yellow, null, BubbleColor.Purple, null, BubbleColor.Orange, null, BubbleColor.Red, null, BubbleColor.Blue],
      [BubbleColor.Yellow, BubbleColor.Yellow, null, BubbleColor.Red, BubbleColor.Red, null, BubbleColor.Green, BubbleColor.Green, null, BubbleColor.Purple, BubbleColor.Purple, null, BubbleColor.Orange, BubbleColor.Orange],
    ]
  },
  {
    level: 5,
    shots: 35,
    layout: [
      [null, null, BubbleColor.Yellow, BubbleColor.Yellow, null, null, null, null, null, null, BubbleColor.Yellow, BubbleColor.Yellow, null, null],
      [null, BubbleColor.Yellow, null, null, BubbleColor.Yellow, null, null, null, null, BubbleColor.Yellow, null, null, BubbleColor.Yellow, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, BubbleColor.Red, BubbleColor.Red, BubbleColor.Red, BubbleColor.Red, BubbleColor.Red, BubbleColor.Red, null, null, null, null],
      [null, null, null, BubbleColor.Blue, null, null, null, null, null, null, null, BubbleColor.Blue, null, null],
      [null, null, BubbleColor.Blue, null, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Blue, BubbleColor.Blue, null, BubbleColor.Blue, null, null],
    ]
  }
];

export const getSpecialBubbleIcons = (colorMap: Record<BubbleColor, string>): Record<string, React.ReactNode> => ({
    Bomb: (
        <text x="50%" y="50%" dy=".3em" textAnchor="middle" fontSize="24" fill="white">
            💣
        </text>
    ),
    Rainbow: (
         <g>
            <path d="M10 25 A 15 15, 0, 0, 1, 40 25" fill="none" stroke={colorMap.Red} strokeWidth="5"/>
            <path d="M14 25 A 11 11, 0, 0, 1, 36 25" fill="none" stroke={colorMap.Orange} strokeWidth="5"/>
            <path d="M18 25 A 7 7, 0, 0, 1, 32 25" fill="none" stroke={colorMap.Yellow} strokeWidth="5"/>
        </g>
    )
});