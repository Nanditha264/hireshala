import React, { useState, useEffect } from "react";
import Tile from "./Tile";

/*
  One card visible at a time.
  The active tile sits centre at full opacity. Every other card is at
  opacity 0, so the outgoing one fades right out as it slides away and the
  incoming one fades in as it arrives — nothing lingers behind.
*/
const GHOSTS = [
  { x: 30,  y: -250 },  // top    — 250 - 205 tall = 45px gap
  { x: 345, y: 0    },  // side   — 345 - 300 wide = 45px gap
  { x: 30,  y: 250  },  // bottom — same 45px gap
];
export default function RotatingTiles({
  tiles,
  interval = 1600,
  tileClassName = "",
  ghosts = GHOSTS,
  heightClassName = "h-[680px]",
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setI((prev) => (prev + 1) % tiles.length);
    }, interval);

    /* clears the timer if the user navigates away mid-cycle */
    return () => clearInterval(id);
  }, [tiles.length, interval]);

  const n = tiles.length;

  return (
    <div className={`relative ${heightClassName} w-full overflow-hidden`}>
      {tiles.map((tile, idx) => {
        /* 0 = the card currently in front */
        const k = (idx - i + n) % n;
        const isFront = k === 0;
        const spot = isFront ? { x: 0, y: 0 } : ghosts[(k - 1) % ghosts.length];

        return (
          <div
            key={tile.title}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%, -50%) translate(${spot.x}px, ${spot.y}px) scale(${isFront ? 1 : 0.88})`,
              opacity: isFront ? 1 : 0.12,
              zIndex: isFront ? 20 : 10,
              /* opacity resolves faster than the slide, so the card recedes
                 before it finishes travelling */
              transition: "transform 900ms ease-in-out, opacity 500ms ease-in-out",
            }}
          >
            <Tile
              {...tile}
              className={`${isFront ? "shadow-xl" : "shadow-none"} ${tileClassName}`}
            />
          </div>
        );
      })}
    </div>
  );
}