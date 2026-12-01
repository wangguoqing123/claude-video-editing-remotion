import React from 'react';

export const INK = '#302d27';
export const PAPER = '#f6f3e9';
export const TEAL = '#7ebdb3';
export const GOLD = '#f2cf65';
export const RED = '#c96f58';
export const PINK = '#e795ae';
export const FONT_HAND = '"LXGW WenKai", "PingFang SC", cursive';
export const FONT_MONO = '"SF Mono", Menlo, Monaco, Consolas, monospace';

export const Label: React.FC<
  {
    x: number;
    y: number;
    children: React.ReactNode;
    size?: number;
    fill?: string;
    anchor?: 'start' | 'middle' | 'end';
    weight?: number;
  } & Omit<React.SVGProps<SVGTextElement>, 'x' | 'y' | 'fill' | 'fontSize' | 'textAnchor' | 'fontWeight'>
> = ({ x, y, children, size = 17, fill = INK, anchor = 'start', weight = 500, ...rest }) => (
  <text
    x={x}
    y={y}
    fill={fill}
    fontFamily={FONT_HAND}
    fontSize={size}
    fontWeight={weight}
    textAnchor={anchor}
    {...rest}
  >
    {children}
  </text>
);

/** Hand-inked paper card with soft 0.09 charcoal shadow + double-pass curved pencil top/left edge */
export const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  stroke?: string;
  sw?: number;
  opacity?: number;
}> = ({ x, y, w, h, r = 8, fill = PAPER, stroke = INK, sw = 2.3, opacity = 1 }) => (
  <g opacity={opacity}>
    <rect x={x + 1.6} y={y + 1.4} width={w} height={h} rx={r} fill={stroke} opacity=".09" />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} />
    <path
      d={`M ${x + r + 3} ${y + 1.4} Q ${x + w * 0.52} ${y - 1} ${x + w - r} ${y + 1} M ${x + 1} ${y + r} Q ${x - 1} ${y + h * 0.6} ${x + 1.8} ${y + h - r}`}
      fill="none"
      stroke={stroke}
      strokeWidth=".55"
      opacity=".38"
    />
  </g>
);

export const Star: React.FC<{
  x: number;
  y: number;
  r?: number;
  fill?: string;
  opacity?: number;
}> = ({ x, y, r = 7, fill = '#fff9d8', opacity = 1 }) => (
  <path
    d={`M${x} ${y - r} Q${x + 1} ${y - 1} ${x + r} ${y} Q${x + 1} ${y + 1} ${x} ${y + r} Q${x - 1} ${y + 1} ${x - r} ${y} Q${x - 1} ${y - 1} ${x} ${y - r}Z`}
    fill={fill}
    stroke={INK}
    strokeWidth="1"
    opacity={opacity}
  />
);

export const Heart: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({
  x,
  y,
  s = 1,
  fill = PINK,
}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 5 C-17 -7 -13 -20 -5 -19 C-1 -19 0 -13 0 -13 C1 -22 16 -23 13 -9 C11 -2 5 3 0 8Z"
    fill={fill}
    stroke={INK}
    strokeWidth="2.2"
  />
);

/** Bold comic pop-out lettering with charcoal drop shadow + optional radial burst lines */
export const Sticker: React.FC<{
  x: number;
  y: number;
  text: string;
  size?: number;
  fill?: string;
  rotate?: number;
  scale?: number;
  burst?: boolean;
}> = ({ x, y, text, size = 30, fill = GOLD, rotate = 0, scale = 1, burst = false }) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate}) translate(${-x} ${-y})`}>
    {burst && (
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" opacity=".82">
        {[
          [-1.05, -0.75, -1.28, -0.96],
          [0, -0.95, 0, -1.28],
          [1.05, -0.75, 1.28, -0.96],
          [-1.12, 0.52, -1.35, 0.72],
          [0.08, 0.65, 0.12, 0.95],
          [1.12, 0.52, 1.35, 0.72],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x + x1 * size * 1.45}
            y1={y + y1 * size * 0.95}
            x2={x + x2 * size * 1.45}
            y2={y + y2 * size * 0.95}
          />
        ))}
      </g>
    )}
    <Label
      x={x + 1.5}
      y={y + 3.2}
      size={size}
      anchor="middle"
      fill={INK}
      stroke={INK}
      strokeWidth={Math.max(6, size * 0.22)}
      strokeLinejoin="round"
      weight={700}
    >
      {text}
    </Label>
    <Label
      x={x}
      y={y}
      size={size}
      anchor="middle"
      fill={fill}
      stroke={INK}
      strokeWidth={Math.max(3.6, size * 0.13)}
      paintOrder="stroke"
      strokeLinejoin="round"
      weight={700}
    >
      {text}
    </Label>
  </g>
);

/** Hand-drawn comic speech bubble */
export const SpeechBubble: React.FC<{
  x: number;
  y: number;
  text: string;
  w?: number;
  h?: number;
  scale?: number;
  tail?: 'bottom' | 'left';
  fontSize?: number;
}> = ({ x, y, text, w, h = 36, scale = 1, tail = 'bottom', fontSize = 17 }) => {
  const bw = w ?? Math.max(72, text.length * (fontSize * 0.96) + 26);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {tail === 'bottom' ? (
        <path
          d={`M${-bw / 2 + 8} ${-h} H${bw / 2 - 8} Q${bw / 2} ${-h} ${bw / 2} ${-h + 8} V${-8} Q${bw / 2} 0 ${bw / 2 - 8} 0 H8 L0 10 L-8 0 H${-bw / 2 + 8} Q${-bw / 2} 0 ${-bw / 2} -8 V${-h + 8} Q${-bw / 2} ${-h} ${-bw / 2 + 8} ${-h}Z`}
          fill="#fffdf5"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d={`M0 ${-h / 2} H${bw - 8} Q${bw} ${-h / 2} ${bw} ${-h / 2 + 8} V${h / 2 - 8} Q${bw} ${h / 2} ${bw - 8} ${h / 2} H8 Q0 ${h / 2} 0 ${h / 2 - 8} V6 L-10 0 L0 -6 V${-h / 2 + 8} Q0 ${-h / 2} 8 ${-h / 2}Z`}
          fill="#fffdf5"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      <Label
        x={tail === 'bottom' ? 0 : bw / 2}
        y={tail === 'bottom' ? -h / 2 + fontSize * 0.36 : fontSize * 0.34}
        size={fontSize}
        anchor="middle"
        weight={700}
      >
        {text}
      </Label>
    </g>
  );
};

/** Cute white cartoon dust puff clouds on landings / clip drops / stomps */
export const DustPuff: React.FC<{ x: number; y: number; progress: number; spread?: number }> = ({
  x,
  y,
  progress: p,
  spread = 28,
}) => {
  if (p <= 0 || p >= 1) return null;
  const op = Math.sin(p * Math.PI);
  const dx = spread * p;
  const r = 7 + 5 * Math.sin(p * Math.PI);
  return (
    <g opacity={op * 0.92} stroke={INK} strokeWidth="1.6" fill="#fffdf6">
      <circle cx={x - dx} cy={y - p * 8} r={r} />
      <circle cx={x - dx * 0.65} cy={y + 2 - p * 4} r={r * 0.72} />
      <circle cx={x + dx} cy={y - p * 8} r={r} />
      <circle cx={x + dx * 0.65} cy={y + 2 - p * 4} r={r * 0.72} />
    </g>
  );
};

/** Elastic stretching terracotta arm */
export const Arm: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  bend?: number;
}> = ({ x1, y1, x2, y2, bend = 0 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={`M${x1} ${y1} Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke={INK} strokeWidth="12" />
    <path d={`M${x1} ${y1} Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke={RED} strokeWidth="7.5" />
    <circle cx={x2} cy={y2} r="7" fill={RED} stroke={INK} strokeWidth="2" />
  </g>
);

/** Yellow hand-drawn utility knife / razor cutter for dual-slash gag */
export const UtilityKnife: React.FC<{ x: number; y: number; rotate?: number }> = ({ x, y, rotate = -14 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`} stroke={INK} strokeWidth="2" strokeLinejoin="round">
    <path d="M0 -6 H28 L31 0 L28 6 H0 Z" fill={GOLD} />
    <rect x="6" y="-2.5" width="12" height="5" rx="1.5" fill="#e59b3a" />
    <path d="M29 -4 L54 -1 L48 5 L29 4 Z" fill="#f2f4f7" />
    <line x1="36" y1="-3" x2="34" y2="4" stroke="#8b949e" strokeWidth="1.2" />
    <line x1="43" y1="-2" x2="41" y2="4.5" stroke="#8b949e" strokeWidth="1.2" />
  </g>
);

/** Hand-drawn ribbed metal trash can with animated hinged lid */
export const TrashCan: React.FC<{ x: number; y: number; lidOpen: number; scaleY?: number; scaleX?: number }> = ({
  x,
  y,
  lidOpen,
  scaleY = 1,
  scaleX = 1,
}) => (
  <g
    transform={`translate(${x} ${y + 92}) scale(${scaleX} ${scaleY}) translate(0 -92)`}
    stroke={INK}
    strokeWidth="2.3"
    strokeLinejoin="round"
  >
    {/* Bin body */}
    <path d="M-34 12 L-27 92 Q0 97 27 92 L34 12 Z" fill="#c7c8c2" />
    <ellipse cx="0" cy="12" rx="34" ry="8" fill="#464542" />
    <ellipse cx="0" cy="12" rx="28" ry="5" fill="#232220" stroke="none" />
    {/* Metallic vertical ribs */}
    {[-18, -6, 6, 18].map((rx) => (
      <line key={rx} x1={rx} y1="22" x2={rx * 0.82} y2="87" stroke="#8d8f89" strokeWidth="2.6" strokeLinecap="round" />
    ))}
    {/* Hinged lid rotating open on right hinge (34, 12) */}
    <g transform={`rotate(${lidOpen * 108} 34 12)`}>
      <ellipse cx="0" cy="10" rx="38" ry="8.5" fill="#d9dad3" />
      <path d="M-11 4 Q0 -6 11 4" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  </g>
);

export type RobotMood = 'happy' | 'focus' | 'sleep' | 'wink' | 'dizzy' | 'shock' | 'angry';

export const Robot: React.FC<{
  x?: number;
  y?: number;
  s?: number;
  t?: number;
  mood?: RobotMood;
  dance?: boolean;
  cheer?: boolean;
  glasses?: boolean;
  sweat?: boolean;
  rotate?: number;
}> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  mood = 'happy',
  dance = false,
  cheer = false,
  glasses = false,
  sweat = false,
  rotate = 0,
}) => {
  const sway = dance ? Math.sin(t * 8) * 7 : 0;
  const hop = dance ? -Math.abs(Math.sin(t * 8)) * 8 : 0;
  const armsUp = dance || cheer;
  return (
    <g
      transform={`translate(${x} ${y + hop}) scale(${s}) rotate(${rotate + sway} 50 35)`}
      stroke={INK}
      strokeWidth="2.2"
      strokeLinejoin="round"
    >
      {armsUp && (
        <>
          <Arm x1={6} y1={35} x2={-12} y2={-2 + Math.sin(t * 8) * 5} bend={-12} />
          <Arm x1={96} y1={35} x2={113} y2={-8 - Math.sin(t * 8) * 5} bend={15} />
        </>
      )}
      <path
        d="M12 57 L13 84 L22 85 L23 59 M27 59 L28 86 L38 85 L38 59 M68 59 L69 85 L78 85 L79 59 M82 58 L83 83 L91 83 L92 56"
        fill={RED}
      />
      {!armsUp && <path d="M0 26 H-10 V38 H0 M100 26 H110 V38 H100" fill={RED} />}
      <path d="M0 0 Q47 -3 100 0 L101 63 Q49 65 0 63Z" fill={RED} />
      <path d="M6 6 L92 4 M6 9 L22 9" stroke="#e8977a" strokeWidth="2.5" opacity=".8" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${7 + i * 6} 15 l-5 12`} opacity=".13" stroke="#edaa85" strokeWidth="1" />
      ))}

      {/* Eyes by mood */}
      {mood === 'focus' || mood === 'angry' ? (
        <path
          d={mood === 'angry' ? 'M26 21 l14 6 M74 21 l-14 6' : 'M29 22 l10 3 M62 25 l10 -3'}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ) : mood === 'sleep' ? (
        <path d="M29 26 h9 M63 26 h9" strokeWidth="4" strokeLinecap="round" />
      ) : mood === 'happy' ? (
        <path d="M29 29 Q34 16 40 29 M62 29 Q68 16 74 29" fill="none" strokeWidth="3.3" strokeLinecap="round" />
      ) : mood === 'dizzy' ? (
        <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round">
          <path d="M34 26 m-6 0 a6 6 0 1 0 12 0 a4 4 0 1 0 -8 0 a2 2 0 1 0 4 0" />
          <path d="M68 26 m-6 0 a6 6 0 1 0 12 0 a4 4 0 1 0 -8 0 a2 2 0 1 0 4 0" />
        </g>
      ) : mood === 'shock' ? (
        <>
          <circle cx="34" cy="26" r="7" fill="#fffdf5" />
          <circle cx="34" cy="26" r="2.5" fill={INK} />
          <circle cx="68" cy="26" r="7" fill="#fffdf5" />
          <circle cx="68" cy="26" r="2.5" fill={INK} />
          <ellipse cx="51" cy="44" rx="6" ry="7" fill={INK} />
        </>
      ) : (
        <>
          <ellipse cx="34" cy="26" rx="3" ry="7" fill={INK} />
          <path d="M62 28 Q67 17 73 28" fill="none" strokeWidth="3" />
          <circle cx="34" cy="23" r="1" fill="white" stroke="none" />
        </>
      )}

      {(mood === 'happy' || mood === 'wink') && (
        <>
          <ellipse cx="25" cy="37" rx="8" ry="4" fill="#e88792" stroke="none" opacity=".65" />
          <ellipse cx="78" cy="37" rx="8" ry="4" fill="#e88792" stroke="none" opacity=".65" />
        </>
      )}

      {sweat && (
        <path
          d="M-5 8 Q-12 20 -5 25 Q2 20 -5 8Z"
          fill="#9ad4f5"
          stroke={INK}
          strokeWidth="1.6"
          transform={`translate(0 ${Math.sin(t * 14) * 2})`}
        />
      )}

      {glasses && (
        <g transform="translate(23 -7) rotate(-4)">
          <path d="M0 0 H63 L57 12 H42 L32 4 L25 12 H8Z" fill={INK} />
          <path d="M11 3 l-5 5 m10 -5 l-5 5 m33 -5 l-5 5 m10 -5 l-5 5" stroke="#faf6e9" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
};
