import React from 'react';
import { TheaterState, clamp, easeOutBack, lerp, progress } from '../timeline';
import { Box, FONT_HAND, GOLD, INK, Label, RED, TEAL } from './SketchKit';

const LINES: readonly (readonly [string, string][])[] = [
  [
    ['const ', '#8474c9'],
    ['剪辑软件 ', INK],
    ['= ', '#8d8477'],
    ['小克', RED],
    ['.写代码()', INK],
  ],
  [
    ['剪辑软件', INK],
    ['.画出(', INK],
    ['时间轴, 预览, 面板', '#5b9e93'],
    [')', INK],
  ],
  [
    ['小克', RED],
    ['.钻进去()', INK],
  ],
];

function sliceSegments(segments: readonly (readonly [string, string])[], maxChars: number) {
  let rem = Math.max(0, maxChars);
  const out: { text: string; color: string }[] = [];
  for (const [txt, color] of segments) {
    if (rem <= 0) break;
    const take = txt.slice(0, rem);
    out.push({ text: take, color });
    rem -= take.length;
  }
  return out;
}

/**
 * Act 0 (0.0s–1.65s):
 * Hand-drawn mini code window "小克的一行代码" types 3 lines -> tilts & zips upward
 * with comic speed lines as the yellow pencil traces the outer editor window!
 */
export const CodeIntro: React.FC<{ s: TheaterState }> = ({ s }) => {
  const t = s.t;
  if (t >= 1.72) return null;

  const pop = easeOutBack(clamp(t / 0.16), 1.4);
  const fly = progress(t, 0.78, 1.18);
  const winOpacity = 1 - progress(t, 1.04, 1.24);

  const l1Chars = Math.round(clamp((t - 0.06) / 0.28) * 18);
  const l2Chars = Math.round(clamp((t - 0.34) / 0.26) * 18);
  const l3Chars = Math.round(clamp((t - 0.6) / 0.17) * 9);

  const activeLine = t < 0.34 ? 0 : t < 0.6 ? 1 : 2;
  const cursorVisible = Math.floor(t * 10) % 2 === 0;

  // Pencil sketches the outer editor border right as the code window zips away
  const borderDraw = progress(t, 0.86, 1.48);
  const pencilVisible = t >= 0.85 && t < 1.56;
  const pEdge = borderDraw;
  const px = pEdge < 0.4 ? lerp(26, 1254, pEdge / 0.4) : pEdge < 0.65 ? 1254 : lerp(1254, 26, (pEdge - 0.65) / 0.35);
  const py = pEdge < 0.4 ? 14 : pEdge < 0.65 ? lerp(14, 704, (pEdge - 0.4) / 0.25) : 704;

  const winX = lerp(330, 210, fly);
  const winY = lerp(228, 18, fly);
  const winScale = pop * lerp(1, 0.62, fly);
  const winRot = lerp(0, -4.5, fly);

  return (
    <g>
      {/* Pencil tracing outer rounded editor frame */}
      {borderDraw > 0 && (
        <g opacity={1 - progress(t, 1.45, 1.68)}>
          <rect
            x="16"
            y="10"
            width="1248"
            height="700"
            rx="16"
            fill="none"
            stroke={INK}
            strokeWidth="2.6"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - borderDraw}
          />
          {pencilVisible && (
            <g transform={`translate(${px} ${py}) rotate(-32)`}>
              <path d="M0 0 h28 v9 H0 l-9 -4.5Z" fill={GOLD} stroke={INK} strokeWidth="1.6" />
              <path d="M23 0 h6 v9 h-6" fill="#d58d9b" stroke={INK} strokeWidth="1.4" />
              <circle cx="-9" cy="4.5" r="1.5" fill={INK} />
            </g>
          )}
        </g>
      )}

      {/* Speed lines beneath the flying code window */}
      {fly > 0.08 && fly < 0.95 && (
        <g
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity={Math.sin(fly * Math.PI) * 0.85}
          transform={`translate(${winX + 260} ${winY + 180})`}
        >
          <line x1="-18" y1="-10" x2="36" y2="52" />
          <line x1="12" y1="-18" x2="86" y2="66" />
          <line x1="56" y1="-12" x2="98" y2="36" />
        </g>
      )}

      {/* Hand-drawn code window */}
      {winOpacity > 0.01 && (
        <g
          opacity={winOpacity}
          transform={`translate(${winX + 310} ${winY + 108}) scale(${winScale}) rotate(${winRot}) translate(-310 -108)`}
        >
          <Box x={0} y={0} w={620} h={216} r={14} fill="#fffdf7" sw={2.6} />
          <path d="M0 38 H620" stroke={INK} strokeWidth="2" />
          {['#de8587', '#edcf77', '#94be99'].map((c, i) => (
            <circle key={c} cx={22 + i * 16} cy={19} r="5" fill={c} stroke={INK} strokeWidth="1.3" />
          ))}
          <Label x={310} y={24} size={16} fill="#8a8275" anchor="middle">
            小克的一行代码
          </Label>

          {[l1Chars, l2Chars, l3Chars].map((cnt, row) => {
            const segs = sliceSegments(LINES[row], cnt);
            const y = 84 + row * 46;
            return (
              <g key={row}>
                <Label x={28} y={y} size={18} fill="#b5afa3">
                  {row + 1}
                </Label>
                <text x={58} y={y} fontFamily={FONT_HAND} fontSize={26} fontWeight={700}>
                  {segs.map((seg, idx) => (
                    <tspan key={idx} fill={seg.color}>
                      {seg.text}
                    </tspan>
                  ))}
                  {row === activeLine && cursorVisible && (
                    <tspan fill={RED}>▌</tspan>
                  )}
                </text>
              </g>
            );
          })}

          {/* Subtle warm accent underline */}
          {l2Chars > 10 && (
            <path d="M222 138 Q320 135 426 138" stroke={TEAL} strokeWidth="2.4" opacity=".45" fill="none" />
          )}
        </g>
      )}
    </g>
  );
};
