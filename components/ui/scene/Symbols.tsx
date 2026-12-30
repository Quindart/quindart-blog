// Small shapes the scenes repeat, defined once per page and drawn with <use href="#scene-…">.
const PETAL = "M0 0 C-7 -4 -8 -13 0 -17 C8 -13 7 -4 0 0 Z";
const FIVE = [0, 72, 144, 216, 288];
const SIX = [0, 60, 120, 180, 240, 300];

// Five-pointed star around 0,0. The inner radius of a true star is 0.382 of the outer one.
export function starPath(radius: number) {
  return `${Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? radius * 0.382 : radius;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    return `${i ? "L" : "M"}${(r * Math.cos(angle)).toFixed(1)} ${(r * Math.sin(angle)).toFixed(1)}`;
  }).join("")}Z`;
}

function Blossom({
  id,
  petal,
  edge,
  heart,
}: {
  id: string;
  petal: string;
  edge: string;
  heart: string;
}) {
  return (
    <symbol id={id} viewBox="-20 -20 40 40">
      {FIVE.map((angle) => (
        <path
          key={angle}
          d={PETAL}
          transform={`rotate(${angle})`}
          fill={petal}
          stroke={edge}
          strokeWidth="0.8"
        />
      ))}
      {FIVE.map((angle) => (
        <g key={angle} transform={`rotate(${angle + 36})`}>
          <path d="M0 0V-6.5" stroke={heart} strokeWidth="0.8" />
          <circle cy="-7" r="1.1" fill={heart} />
        </g>
      ))}
      <circle r="2.4" fill={heart} />
    </symbol>
  );
}

export default function Symbols() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <Blossom
        id="scene-peach"
        petal="#f7a8bd"
        edge="#e97f9d"
        heart="#c2375f"
      />
      <Blossom
        id="scene-apricot"
        petal="#fbcf45"
        edge="#eaae1c"
        heart="#c05a12"
      />

      <symbol id="scene-petal-pink" viewBox="-10 -19 20 20">
        <path d={PETAL} fill="#f59ab3" stroke="#e5718f" strokeWidth="0.7" />
        <path d="M0 -2V-11" stroke="#e5718f" strokeWidth="0.6" />
      </symbol>
      <symbol id="scene-petal-gold" viewBox="-10 -19 20 20">
        <path d={PETAL} fill="#fbc73a" stroke="#e2a216" strokeWidth="0.7" />
        <path d="M0 -2V-11" stroke="#e2a216" strokeWidth="0.6" />
      </symbol>

      {/* The blue edge keeps snow visible on a white page. */}
      <symbol id="scene-flake" viewBox="-12 -12 24 24">
        {SIX.map((angle) => (
          <path
            key={angle}
            d="M0 0V-10M0 -5L-3 -8M0 -5L3 -8"
            transform={`rotate(${angle})`}
            fill="none"
            stroke="#9cc0e6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
      </symbol>
      <symbol id="scene-snow" viewBox="-12 -12 24 24">
        <circle r="8" fill="#e6f1fc" stroke="#a9c8e8" strokeWidth="1.5" />
      </symbol>

      {[
        ["green", "#6fae5c", "#3f7d3a"],
        ["amber", "#e3a640", "#a86a17"],
        ["rust", "#cf7043", "#8e4020"],
      ].map(([name, fill, vein]) => (
        <symbol key={name} id={`scene-leaf-${name}`} viewBox="-12 -24 24 32">
          <path d="M0 0C-10 -5 -10 -16 0 -23C10 -16 10 -5 0 0Z" fill={fill} />
          <path
            d="M0 6V-19M0 -5L-5 -9M0 -5L5 -9M0 -11L-4 -15M0 -11L4 -15"
            fill="none"
            stroke={vein}
            strokeWidth="1"
            strokeLinecap="round"
          />
        </symbol>
      ))}

      <symbol id="scene-sparkle" viewBox="-12 -12 24 24">
        <path
          d="M0 -11C1.2 -3 3 -1.2 11 0C3 1.2 1.2 3 0 11C-1.2 3 -3 1.2 -11 0C-3 -1.2 -1.2 -3 0 -11Z"
          fill="#e9b949"
        />
      </symbol>

      {/* Round silk lantern, hung from its top. */}
      <symbol id="scene-lantern" viewBox="0 0 80 150">
        <path d="M40 0V24" stroke="#b98a2f" strokeWidth="2" />
        <rect x="26" y="22" width="28" height="7" rx="2" fill="#e0a72e" />
        <ellipse cx="40" cy="57" rx="36" ry="30" fill="#d7372f" />
        <path
          d="M40 27C16 32 16 82 40 87M40 27C64 32 64 82 40 87M40 27V87"
          fill="none"
          stroke="#a8231f"
          strokeWidth="1.6"
        />
        <ellipse cx="29" cy="47" rx="6" ry="11" fill="#fff" opacity="0.22" />
        <rect x="26" y="85" width="28" height="7" rx="2" fill="#e0a72e" />
        <path
          d="M34 92V126M40 92V134M46 92V126"
          stroke="#e0a72e"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </symbol>

      {/* Đèn ông sao: a star of colored film in a ring, on a string. */}
      <symbol id="scene-star-lantern" viewBox="0 0 120 170">
        <path d="M60 0V34" stroke="#b98a2f" strokeWidth="2" />
        <g transform="translate(60 84)">
          <circle r="50" fill="none" stroke="#e0a72e" strokeWidth="4" />
          <path d={starPath(49)} fill="#d7372f" />
          <path d={starPath(33)} fill="#f3b63a" />
          <circle r="7" fill="#fff3cf" />
        </g>
        <path
          d="M52 134V156M60 134V164M68 134V156"
          stroke="#d7372f"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </symbol>

      <symbol id="scene-drop" viewBox="-12 -12 24 24">
        <circle r="9" fill="#8cc9e8" opacity="0.35" />
        <circle r="9" fill="none" stroke="#5fa9d3" strokeWidth="1.4" />
        <circle cx="-3" cy="-3.4" r="2" fill="#fff" />
      </symbol>
      {/* A dandelion seed under its parachute. */}
      <symbol id="scene-seed" viewBox="-12 -14 24 30">
        <path
          d="M0 14V0M0 0L-10 -5M0 0L-7 -10M0 0L-2.5 -12.5M0 0L2.5 -12.5M0 0L7 -10M0 0L10 -5"
          fill="none"
          stroke="#c9a08a"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <ellipse cy="13" rx="1.3" ry="2.6" fill="#9a6b52" />
      </symbol>
      <symbol id="scene-ember" viewBox="-12 -12 24 24">
        <circle r="11" fill="#f6a04d" opacity="0.25" />
        <circle r="5" fill="#f2913a" />
      </symbol>
      <symbol id="scene-bamboo" viewBox="-6 -24 12 28">
        <path d="M0 3C-5 -5 -4 -16 0 -23C4 -16 5 -5 0 3Z" fill="#8aa84a" />
        <path d="M0 3V-18" stroke="#5f7a2c" strokeWidth="0.8" />
      </symbol>
      {[
        ["gold", "#f2bd55"],
        ["blue", "#7fa6e0"],
      ].map(([name, fill]) => (
        <symbol key={name} id={`scene-light-${name}`} viewBox="-12 -12 24 24">
          <circle r="11" fill={fill} opacity="0.3" />
          <circle r="7" fill={fill} opacity="0.45" />
        </symbol>
      ))}

      <symbol id="scene-sky-lantern" viewBox="0 0 40 52">
        <path d="M8 8C12 1 28 1 32 8L36 38C30 44 10 44 4 38Z" fill="#f0913a" />
        <path
          d="M13 10C15 5 25 5 27 10L28 39C24 42 16 42 12 39Z"
          fill="#fbc56a"
        />
        <ellipse cx="20" cy="41" rx="11" ry="3" fill="#fff0c2" />
        <path d="M20 44V49" stroke="#b5561c" strokeWidth="2" />
      </symbol>
    </svg>
  );
}
