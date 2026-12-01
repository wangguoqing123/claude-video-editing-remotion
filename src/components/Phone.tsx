import React, { useId } from 'react';
import { TheaterState, progress } from '../timeline';
import { Art } from './Artwork';
import { Box, GOLD, Heart, INK, Label, Star, Sticker } from './SketchKit';

export const Phone: React.FC<{
  s: TheaterState;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  final?: boolean;
}> = ({ s, x = 535, y = 68, w = 200, h = 300, final = false }) => {
  const id = useId().replace(/:/g, '');
  const focus = s.t > 5.4 && s.t < 6.68 && !final;
  const turn = progress(s.t, 10.15, 10.75);
  const spinning = s.t > 9.1 && s.t < 9.58 ? progress(s.t, 9.1, 9.58) * 360 : 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${w / 210} ${h / 314})`}>
      <Box x={0} y={0} w={210} h={314} r={26} fill="#2b2929" sw={2.8} />
      <rect x="5" y="4" width="200" height="305" rx="24" fill="#373437" stroke="#6a6155" strokeWidth="1.1" />
      <path d="M-2 59 v18 M-2 94 v23 M211 77 v36" stroke={INK} strokeWidth="2.7" strokeLinecap="round" />
      <defs>
        <clipPath id={id}>
          <rect x="11" y="11" width="188" height="292" rx="19" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <svg x="11" y="11" width="188" height="292" viewBox="0 0 200 300" preserveAspectRatio="none">
          {!s.phoneOn && !final ? (
            <rect width="200" height="300" fill="#1e1c1c" />
          ) : (
            <g
              style={{
                filter: focus
                  ? 'grayscale(1) blur(3px)'
                  : s.kind === 'disco'
                    ? `saturate(${s.saturation})`
                    : undefined,
              }}
              transform={`rotate(${spinning} 100 150)`}
            >
              <Art kind={s.kind} t={s.t} punch={s.punch} flash={s.flash} />
            </g>
          )}

          {/* 3D corner page-curl transition */}
          {s.t > 10.15 && s.t < 10.75 && (
            <g>
              <path
                d={`M200 ${300 * (1 - turn)} L${200 * (1 - turn)} 300 H200Z`}
                fill="#d2dfc8"
                stroke={INK}
                strokeWidth="1.3"
              />
              <path
                d={`M200 ${300 * (1 - turn)} Q${125 - 70 * turn} ${260 - 140 * turn} ${200 * (1 - turn)} 300Z`}
                fill="#fffceb"
                stroke="#787166"
                strokeWidth="1.2"
              />
            </g>
          )}

          {/* Glitch horizontal bars inside phone */}
          {s.glitchIntensity > 0.05 &&
            Array.from({ length: 9 }, (_, i) => (
              <rect
                key={i}
                x={i % 2 ? -8 : 14}
                y={i * 35}
                width="200"
                height={8 + (i % 3) * 4}
                fill={i % 3 === 0 ? '#ff6ea8' : i % 3 === 1 ? '#64e5dc' : '#f2cf65'}
                opacity={0.55 * s.glitchIntensity}
              />
            ))}

          {/* Grayscale blurred autofocus UI ("对焦中..") */}
          {focus && (
            <g>
              <path
                d="M31 63 v-15 h20 M170 63 v-15 h-20 M31 165 v15 h20 M170 165 v15 h-20"
                fill="none"
                stroke={INK}
                strokeWidth="5"
              />
              <path
                d="M31 63 v-15 h20 M170 63 v-15 h-20 M31 165 v15 h20 M170 165 v15 h-20"
                fill="none"
                stroke="#fffef4"
                strokeWidth="3"
              />
              <circle cx="100" cy="105" r="16" fill="none" stroke="#e2dfd1" strokeWidth="4" opacity=".6" />
              <path
                d="M100 89 a16 16 0 0 0 -13 25"
                fill="none"
                stroke="white"
                strokeWidth="4"
                transform={`rotate(${s.t * 210} 100 105)`}
              />
              <Sticker x={100} y={149} text="对焦中.." size={21} fill="#fffdf4" />
            </g>
          )}

          {/* Live Shiba caption with authentic typo highlight before Ctrl+Z! */}
          {s.kind === 'dog' && (final || s.captionText.length > 0) && (
            <g>
              {final || !s.hasTypo ? (
                <Sticker x={99} y={final ? 223 : 221} text={final ? '前方高能预警' : s.captionText} size={final ? 23 : 21} />
              ) : (
                <>
                  <Sticker x={84} y={221} text="前方高能预" size={21} fill={GOLD} />
                  <g transform={`translate(${Math.sin(s.t * 36) * 2} 0)`}>
                    <rect x="139" y="201" width="26" height="25" rx="5" fill="#ff5b5b" opacity=".32" />
                    <Sticker x={152} y={221} text="等" size={22} fill="#ff7364" rotate={6} />
                  </g>
                </>
              )}
            </g>
          )}

          {/* Finale foreground social video overlay */}
          {final && (
            <>
              <g fill="#fffcec" stroke={INK} strokeWidth="1.2">
                <circle cx="174" cy="49" r="14" fill="#d68065" stroke="#fff8ea" strokeWidth="2" />
                <ellipse cx="170" cy="48" rx="1.5" ry="3" fill={INK} />
                <ellipse cx="178" cy="48" rx="1.5" ry="3" fill={INK} />
                <circle cx="176" cy="64" r="5" fill="#ec747b" stroke="none" />
                <Heart x={174} y={98} s={0.7 + 0.06 * Math.sin(s.t * 9)} />
                <rect x="164" y="133" width="21" height="14" rx="5" fill="#fffdf3" />
                <path d="M168 146 v5 l6 -5" fill="#fffdf3" />
                <path d="M169 139 h1 m4 0 h1 m4 0 h1" strokeWidth="2" />
                <path d="M164 188 q3 -13 15 -15 v-5 l11 9 -11 9 v-5 q-9 -1 -15 7Z" />
              </g>
              <Label x={175} y={119} size={10} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" anchor="middle">
                {s.t < 28.5 ? '9.7w' : '10.2w'}
              </Label>
              <Label x={175} y={163} size={10} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" anchor="middle">
                2333
              </Label>
              <Label x={175} y={201} size={10} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" anchor="middle">
                分享
              </Label>
              {s.kind === 'disco' && <Sticker x={99} y={125} text="拿捏了!" size={35} rotate={-5} />}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  x={12 + ((i * 37) % 145)}
                  y={18 + ((i * 53) % 238)}
                  r={3 + (i % 3) * 2.2}
                  fill={i % 2 ? GOLD : '#fffdf1'}
                  opacity={0.65 + 0.35 * Math.sin(s.t * 5 + i)}
                />
              ))}
              <Label x={11} y={269} size={12} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" weight={700}>
                @小克 · Opus 5.5
              </Label>
              <Label x={11} y={287} size={10} fill="white" stroke={INK} strokeWidth={1.5} paintOrder="stroke">
                #AI剪辑 #卡点 #code2video
              </Label>
            </>
          )}
        </svg>
      </g>
      <rect x="85" y="17" width="39" height="11" rx="5.5" fill="#242324" />
      {!final && (
        <g>
          <Label x={75} y={336} size={14} fill="#7c7e72" anchor="middle">
            Ⅰ◀
          </Label>
          <circle cx="106" cy="331" r="10" fill="none" stroke="#7c7e72" strokeWidth="1.5" />
          <Label x={106} y={336} size={14} fill="#7c7e72" anchor="middle">
            {s.t > 5 ? 'Ⅱ' : '▶'}
          </Label>
          <Label x={137} y={336} size={14} fill="#7c7e72" anchor="middle">
            ▶Ⅰ
          </Label>
        </g>
      )}
    </g>
  );
};
