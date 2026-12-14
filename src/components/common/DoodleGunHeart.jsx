// Revólver grabado que dispara a un corazón humano; de la herida crecen enredaderas,
// rosas, pétalos y estrellas. Va dentro del <svg> de <HomeDoodles /> (viewBox 1200x700).
// Ciclo de 8s: disparo al 12%, impacto al 32%, florece, queda y se borra.

const BULLET_PATH = "M929 477 C 990 440, 1040 395, 1098 352";

const ROSE = "M0 0 c-4 -4 2 -10 6 -6 c4 4 -2 12 -8 8 c-8 -6 0 -18 10 -14 c10 6 4 22 -8 22 c-14 -2 -14 -22 0 -26 c14 -2 22 12 14 24";
const STAR = "M0 -9 l3 7 l8 0 l-6 5 l2 8 l-7 -5 l-7 5 l2 -8 l-6 -5 l8 0 Z";
const PETAL = "M0 0 c6 -8 14 -6 12 2 c-2 6 -8 6 -12 -2 Z";

const VINES = [
  { l: 220, d: "0s", path: "M0 0 c-20 -20 -40 -10 -50 -40 c-6 -20 10 -30 20 -20" },
  { l: 220, d: ".15s", path: "M0 0 c24 -14 30 -40 56 -44 c14 -2 20 14 8 20" },
  { l: 180, d: ".3s", path: "M0 0 c-4 24 -30 30 -36 50 M-20 30 c-10 -2 -14 6 -8 10" },
];
const ROSES = [
  { x: -30, y: -60, d: ".1s", s: 1 },
  { x: 64, y: -24, d: ".25s", s: 1 },
  { x: -36, y: 50, d: ".4s", s: 0.7 },
];
const FLYERS = [
  [-90, -80, 30], [80, -90, -20], [110, 10, 50], [-110, 0, -30], [10, -120, 10], [60, 70, 80],
];

export const DoodleGunHeart = ({ filter }) => (
  <g className="hd-gh hd-desktop" filter={filter}>
    {/* Revólver: cañón con costilla, tambor estriado, martillo, guardamonte, cacha de nácar y grabados */}
    <g transform="translate(800 520) rotate(-20) scale(.7)">
      {/* Flota apenas, como sostenido en la mano; vuelve a su lugar justo al disparar (8s). */}
      <g className="hd-gh-float">
      <g className="hd-gh-gun">
        <path className="hd-ln" d="M0 0 L190 0 L192 6 L190 12 L118 12 L118 0" />
        <path className="hd-ln hd-fine" d="M118 4 L186 4 M120 8 L186 8" />
        <path className="hd-ln" d="M176 0 l0 -6 l8 0 l0 6" />
        <path className="hd-ln" d="M40 -6 L118 -6 L118 24 L40 24 Z" />
        <path className="hd-ln" d="M58 -10 C 64 -14 96 -14 102 -10 L106 28 C 98 34 62 34 54 28 Z" />
        <path className="hd-ln hd-fine" d="M66 -11 L64 30 M78 -12 L78 32 M90 -11 L92 30" />
        <path className="hd-ln" d="M40 -6 C 30 -8 22 -18 14 -22 l-6 4 c6 4 12 10 16 20" />
        <path className="hd-ln" d="M40 24 L46 38 C 52 50 74 50 76 34 M56 30 c2 6 6 8 10 6" />
        <path className="hd-ln" d="M40 24 C 30 30 18 50 10 82 C 6 98 26 104 36 94 C 46 80 50 56 58 34" />
        <path className="hd-ln hd-acc" d="M20 74 C 18 82 22 88 30 86 C 36 80 40 64 44 50 C 38 46 26 58 20 74 Z" />
        <circle className="hd-ln hd-acc" cx="32" cy="70" r="5" />
        <path className="hd-ln hd-fine" d="M124 18 c6 -6 12 6 18 0 c6 -6 12 6 18 0 c6 -6 12 6 18 0 M46 2 c4 4 8 -4 12 0 M108 2 c4 4 8 -4 12 0 M48 14 c4 -6 10 -2 8 4 c-2 4 -8 2 -6 -2" />
        <g className="hd-gh-flash" transform="translate(194 6)">
          <path className="hd-ln hd-acc" d="M0 0 l16 -14 l-2 10 l18 -4 l-14 10 l16 6 l-18 2 l6 14 l-16 -10" />
        </g>
        <path className="hd-ln hd-fine hd-gh-smoke" transform="translate(196 -4)" d="M0 0 c-8 -10 8 -16 0 -26 c-8 -10 8 -16 0 -26" />
      </g>
      </g>
    </g>

    {/* Trayectoria y bala: animateMotion sigue la misma línea, en unidades del SVG */}
    <path className="hd-ln hd-gh-trail" d={BULLET_PATH} />
    <g className="hd-gh-bullet">
      <path className="hd-ln" d="M-10 -3 l12 0 c6 0 6 6 0 6 l-12 0 Z" />
      <animateMotion
        dur="8s"
        repeatCount="indefinite"
        rotate="auto"
        calcMode="linear"
        keyTimes="0;.12;.32;1"
        keyPoints="0;0;1;1"
        path={BULLET_PATH}
      />
    </g>

    {/* Corazón humano: ventrículos, cayado aórtico y sus ramas, pulmonar, cava, orejuela, coronarias */}
    <g transform="translate(1120 330) scale(.55)">
      <g className="hd-gh-heart">
        <path className="hd-ln hd-acc" d="M-30 -20 C-52 -8 -54 32 -32 56 C-16 74 8 86 24 94 C32 70 52 40 48 10 C46 -10 32 -24 10 -24 Z" />
        <path className="hd-ln" d="M-6 -24 C-8 -50 0 -66 22 -68 C42 -70 54 -56 48 -40 L40 -40 C42 -50 36 -56 24 -55 C12 -54 8 -44 8 -24" />
        <path className="hd-ln" d="M12 -66 l-3 -18 l8 -1 l2 17 M24 -68 l1 -18 l8 1 l-2 17 M36 -64 l7 -15 l7 4 l-7 14" />
        <path className="hd-ln hd-fine" d="M9 -84 a4 2 0 1 0 8 0 a4 2 0 1 0 -8 0 M25 -86 a4 2 0 1 0 8 0 a4 2 0 1 0 -8 0 M42 -77 a4 2 0 1 0 8 0 a4 2 0 1 0 -8 0" />
        <path className="hd-ln" d="M8 -24 C16 -36 30 -38 42 -32 L58 -36 L60 -26 L46 -22 C40 -18 30 -16 22 -18" />
        <path className="hd-ln" d="M-28 -20 L-30 -62 L-18 -63 L-16 -24 M-30 -62 a6 2.5 0 1 0 12 0" />
        <path className="hd-ln" d="M44 -12 c12 -6 20 4 12 14 c-4 4 -8 4 -10 2" />
        <path className="hd-ln hd-fine" d="M-4 -20 C2 10 10 44 22 90 M2 8 l-10 6 M8 32 l-12 8 M14 56 l-10 10 M-28 -4 C-42 20 -36 42 -22 60 M-36 18 l8 4 M-32 38 l8 0 M-20 -14 C-6 -18 16 -18 34 -10" />
      </g>

      {/* Herida que gotea y florece */}
      <circle className="hd-gh-pop" style={{ "--d": "-1.1s" }} r="5" fill="var(--color-bg)" stroke="var(--film-white)" strokeWidth="2" />
      <path className="hd-ln hd-acc hd-gh-vine" style={{ "--l": 60, "--d": "-.9s" }} d="M0 6 c-2 10 2 18 -2 28 M-2 34 c-3 4 -3 8 0 9 c3 -1 3 -5 0 -9" />
      {VINES.map((v) => (
        <path key={v.path} className="hd-ln hd-gh-vine" style={{ "--l": v.l, "--d": v.d }} d={v.path} />
      ))}
      {ROSES.map((r) => (
        <g key={`${r.x},${r.y}`} transform={`translate(${r.x} ${r.y}) scale(${r.s})`}>
          <path className="hd-ln hd-acc hd-gh-pop" style={{ "--d": r.d }} d={ROSE} />
        </g>
      ))}
      {FLYERS.map(([x, y, rot], i) => (
        <path
          key={`${x},${y}`}
          className={`hd-ln hd-gh-fly${i % 2 ? "" : " hd-acc"}`}
          style={{ "--x": `${x}px`, "--y": `${y}px`, "--r": `${rot}deg`, "--d": `${i * 0.06}s` }}
          d={i % 2 ? STAR : PETAL}
        />
      ))}
    </g>
  </g>
);
