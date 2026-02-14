import React, { useEffect, useState } from 'react';
interface FloatingItem {
  id: number;
  emoji: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  rotation: number;
  opacity: number;
}
const EMOJIS = ['❤️', '💕', '💖', '🌸', '🌹', '💗', '🌷', '💝'];
function createFloatingItem(id: number): FloatingItem {
  return {
    id,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    left: Math.random() * 100,
    size: 14 + Math.random() * 22,
    duration: 6 + Math.random() * 8,
    delay: Math.random() * 10,
    sway: -40 + Math.random() * 80,
    rotation: -60 + Math.random() * 120,
    opacity: 0.4 + Math.random() * 0.5
  };
}
export function FloatingHearts() {
  const [items] = useState<FloatingItem[]>(() =>
  Array.from(
    {
      length: 18
    },
    (_, i) => createFloatingItem(i)
  )
  );
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        zIndex: 0
      }}
      aria-hidden="true">

      {items.map((item) =>
      <span
        key={item.id}
        className="absolute"
        style={{
          left: `${item.left}%`,
          bottom: '-5%',
          fontSize: `${item.size}px`,
          opacity: item.opacity,
          animation: `floatUp ${item.duration}s ${item.delay}s linear infinite`,
          ['--sway' as string]: `${item.sway}px`,
          ['--rotation' as string]: `${item.rotation}deg`
        }}>

          {item.emoji}
        </span>
      )}
    </div>);

}