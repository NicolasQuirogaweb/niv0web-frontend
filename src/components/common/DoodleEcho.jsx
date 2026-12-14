// Delay de cinta tipo rack dibujado a birome, en los dos homes (solo escritorio).
// Las perillas se mueven solas, la aguja del VU baila, titila el LED y giran las cintas.
// Va dentro del <svg> de <HomeDoodles /> (viewBox 1200x700).
//
// Rendimiento (medido 2026-12-14): con tres copias del eco animadas el home bajaba a ~10
// cuadros por segundo. Las copias se sacaron; no volver a repetir el frente animado.

const TICKS = Array.from({ length: 11 }, (_, i) => ((-135 + i * 27) * Math.PI) / 180);
const VU_TICKS = Array.from({ length: 7 }, (_, i) => ((-50 + i * 16.6) * Math.PI) / 180);
const MODES = ["single", "dual", "ping-pong", "rhythm"];
const SCREWS = [[16, 16], [16, 204], [504, 16], [504, 204]];
const KNOBS = [
  { x: 70, y: 130, r: 34, label: "echo time", acc: true, t: 5 },
  { x: 170, y: 130, r: 28, label: "feedback", d: -1, t: 3.4 },
  { x: 262, y: 130, r: 28, label: "mix", d: -2, t: 4.2 },
  { x: 354, y: 130, r: 24, label: "saturation", acc: true, d: -0.6, t: 2.8, a: "-60deg", b: "130deg" },
  { x: 430, y: 132, r: 16, label: "low cut", d: -1.6, t: 6 },
  { x: 484, y: 132, r: 16, label: "high cut", d: -0.3, t: 5 },
];
const f = (n) => n.toFixed(1);

const Knob = ({ x, y, r, label, acc, t = 4, d = 0, a = "-120deg", b = "100deg" }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="hd-ln" r={r} />
    <circle className="hd-ln hd-fine" r={r - 6} />
    {TICKS.map((ang) => (
      <path
        key={ang}
        className="hd-ln hd-fine"
        d={`M${f(Math.sin(ang) * (r + 4))} ${f(-Math.cos(ang) * (r + 4))} L${f(Math.sin(ang) * (r + 9))} ${f(-Math.cos(ang) * (r + 9))}`}
      />
    ))}
    <g className="hd-echo-knob" style={{ "--t": `${t}s`, "--d": `${d}s`, "--a": a, "--b": b }}>
      {/* Círculo invisible: centra la caja del grupo en la perilla para que gire sobre su eje. */}
      <circle r={r - 8} fill="none" stroke="none" />
      <path className={`hd-ln${acc ? " hd-acc" : ""}`} d={`M0 -${r - 8} L0 -${r / 3}`} />
    </g>
    <text className="hd-echo-lbl" y={r + 26} textAnchor="middle">{label}</text>
  </g>
);

// Frente del plugin en coordenadas locales 0..520 x 0..220.
const Face = () => (
  <>
    <rect className="hd-ln" x="0" y="0" width="520" height="220" rx="10" />
    <path className="hd-ln hd-fine" d="M8 0 L8 220 M512 0 L512 220" />
    {SCREWS.map(([x, y]) => (
      <g key={`${x},${y}`}>
        <circle className="hd-ln hd-fine" cx={x} cy={y} r="4" />
        <path className="hd-ln hd-fine" d={`M${x - 3} ${y} l6 0`} />
      </g>
    ))}
    <text className="hd-echo-brand" x="28" y="44">niv0</text>
    <g transform="translate(300 18)">
      <rect className="hd-ln" width="120" height="58" rx="4" />
      <path className="hd-ln hd-fine" d="M14 44 A50 50 0 0 1 106 44" />
      {VU_TICKS.map((ang) => (
        <path
          key={ang}
          className="hd-ln hd-fine"
          d={`M${f(60 + Math.sin(ang) * 46)} ${f(54 - Math.cos(ang) * 46)} l${f(Math.sin(ang) * 6)} ${f(-Math.cos(ang) * 6)}`}
        />
      ))}
      <g transform="translate(60 54)">
        <path className="hd-ln hd-acc hd-echo-needle" d="M0 0 L0 -42" />
      </g>
      <text className="hd-echo-lbl hd-echo-tiny" x="48" y="52">VU</text>
    </g>
    <g transform="translate(440 20)">
      {MODES.map((m, i) => (
        <g key={m}>
          <rect className="hd-ln hd-fine" y={i * 14} width="62" height="11" rx="2" />
          <text className="hd-echo-lbl hd-echo-tiny" x="6" y={i * 14 + 9}>{m}</text>
          {m === "ping-pong" && <circle className="hd-echo-led" cx="56" cy={i * 14 + 5.5} r="2.5" />}
        </g>
      ))}
    </g>
    {KNOBS.map((k) => <Knob key={k.label} {...k} />)}
    <g transform="translate(26 72)">
      <rect className="hd-ln hd-fine" width="110" height="14" rx="3" />
      <text className="hd-echo-lbl hd-echo-tiny" x="6" y="11">style: tape echo</text>
    </g>
  </>
);

const Reel = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <circle className="hd-ln hd-echo-reel" r="26" />
    <circle className="hd-ln" r="4" />
    <path className="hd-ln hd-fine hd-echo-reel" d="M0 -22 L0 -6 M19 11 L5 3 M-19 11 L-5 3" />
  </g>
);

export const DoodleEcho = ({ filter }) => (
  <g filter={filter} className="hd-echo hd-desktop" transform="translate(390 360) scale(.5)">
    <Face />
    <g transform="translate(60 270)">
      <Reel x={0} />
      <Reel x={100} />
      <path className="hd-ln hd-acc" d="M-26 0 C 0 40, 80 40, 126 0" />
    </g>
  </g>
);
