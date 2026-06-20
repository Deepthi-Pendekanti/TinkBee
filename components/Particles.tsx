"use client";

import { CSSProperties, useMemo } from "react";

type Particle = {
  animationDelay: string;
  animationDuration: string;
  height: string;
  opacity: string;
  width: string;
  x: string;
  y: string;
};

type ParticleStyle = CSSProperties & {
  "--particle-delay": string;
  "--particle-duration": string;
  "--particle-x": string;
  "--particle-y": string;
};

function seededRandom(seed: number) {
  const value = Math.sin(seed) * 10000;

  return value - Math.floor(value);
}

function rounded(value: number, digits = 3) {
  return value.toFixed(digits);
}

export default function Particles() {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 64 }, (_, index) => {
        const seed = index + 1;
        const size = seededRandom(seed * 3) * 4 + 1;
        const left = seededRandom(seed * 13) * 100;
        const top = seededRandom(seed * 19) * 100;

        return {
          animationDelay: `-${rounded(seededRandom(seed * 11) * 14)}s`,
          animationDuration: `${rounded(seededRandom(seed * 7) * 12 + 10)}s`,
          height: `${rounded(size)}px`,
          opacity: rounded(seededRandom(seed * 17) * 0.58 + 0.18),
          width: `${rounded(size)}px`,
          x: `${rounded(left)}vw`,
          y: `${rounded(top)}vh`,
        };
      }),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle, index) => (
        <div
          key={index}
          className="scene-particle absolute rounded-full bg-yellow-200 shadow-[0_0_14px_rgba(253,224,71,0.65)]"
          style={
            {
              "--particle-delay": particle.animationDelay,
              "--particle-duration": particle.animationDuration,
              "--particle-x": particle.x,
              "--particle-y": particle.y,
              height: particle.height,
              opacity: particle.opacity,
              width: particle.width,
            } as ParticleStyle
          }
        />
      ))}
    </div>
  );
}
