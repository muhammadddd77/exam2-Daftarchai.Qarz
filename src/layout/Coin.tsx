import type { CSSProperties } from "react";

const layers = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];

export default function Coin() {
  return (
    <div className="coin">
      {layers.map((z) => <span key={z} style={{ "--z": z + "px" } as CSSProperties}></span>)}
      <img src="/coin.svg" alt="" />
    </div>
  );
}
