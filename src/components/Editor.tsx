import React from 'react';
import {
  ClipKind,
  TheaterState,
  clamp,
  easeOutBack,
  lerp,
  progress,
  seed,
} from '../timeline';
import { ArtTile } from './Artwork';
import {
  Arm,
  Box,
  DustPuff,
  GOLD,
  INK,
  Label,
  RED,
  Robot,
  RobotMood,
  SpeechBubble,
  Star,
  Sticker,
  TEAL,
  TrashCan,
  UtilityKnife,
} from './SketchKit';

export const Toolbar: React.FC<{ s: TheaterState }> = ({ s }) => {
  const sec = Math.floor(s.t);
  const frames = Math.floor((s.t - sec) * 30);
  const exportFill =
    s.exportPhase === 'idle'
      ? TEAL
      : s.exportPhase === 'done'
        ? '#8ec79e'
        : GOLD;
  const exportLabel =
    s.exportPhase === 'idle'
      ? '↥ 导出'
      : s.exportPhase === 'rendering'
        ? `渲染中 ${s.exportPct}%`
        : s.exportPhase === 'stall999'
          ? '渲染中 99.9%'
          : s.exportPhase === 'stall99999'
            ? '渲染中 99.999%'
            : '完成 ✓';

  return (
    <g>
      <Box x={26} y={14} w={1228} h={42} fill="#fcfaf4" r={10} />
      {['#de8587', '#edcf77', '#94be99'].map((c, i) => (
        <circle key={c} cx={44 + i * 16} cy="34" r="4.6" fill={c} stroke={INK} strokeWidth="1" />
      ))}
      <Robot x={95} y={27} s={0.19} mood="focus" />
      <path d="M96 25 l17 -4 m-15 -1 v-4 m6 3 v-5 m6 4 v-5" stroke={INK} strokeWidth="2" />
      <Label x={127} y={40} size={21}>
        小克剪辑_最终版_打死不改(3).mp4
      </Label>
      <Box x={566} y={18} w={148} h={33} fill="#393730" r={7} />
      <Label x={640} y={40} anchor="middle" size={20} fill="#f7f0e4">
        00:00:{String(sec).padStart(2, '0')}:{String(frames).padStart(2, '0')}
      </Label>
      <Label x={737} y={39} size={13} fill="#969387">
        · 已自动保存
      </Label>
      <Box x={990} y={21} w={61} h={27} fill="#efeadc" r={7} sw={1.6} />
      <Label x={1020} y={39} anchor="middle" size={15}>
        1080p
      </Label>
      <Box x={1064} y={18} w={176} h={33} fill={exportFill} r={8} />
      <Label
        x={1152}
        y={41}
        anchor="middle"
        size={s.exportPhase === 'stall99999' ? 15.5 : 18}
        fill={s.exportPhase === 'idle' ? 'white' : INK}
        weight={700}
      >
        {exportLabel}
      </Label>
      {/* Green sparkle burst when Export completes after BONK! */}
      {s.t > 26.0 && s.t < 26.8 && (
        <g opacity={1 - progress(s.t, 26.4, 26.8)}>
          <Star x={1060} y={16} r={9} fill="#a9e6b8" />
          <Star x={1246} y={18} r={8} fill={GOLD} />
          <Star x={1242} y={54} r={7} fill="#a9e6b8" />
        </g>
      )}
    </g>
  );
};

export const TransitionIcon: React.FC<{ index: number; x: number; y: number; s?: number }> = ({
  index,
  x,
  y,
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {index === 0 ? (
      <>
        <path
          d="M9 -16 C-10 -24 -24 1 -10 14 C5 29 26 7 14 -6 C3 -19 -11 -3 -1 6 C8 15 14 0 6 -3 C0 -6 -3 2 2 3"
          fill="none"
          stroke={TEAL}
          strokeWidth="8"
        />
        <path
          d="M9 -16 C-10 -24 -24 1 -10 14 C5 29 26 7 14 -6 C3 -19 -11 -3 -1 6 C8 15 14 0 6 -3 C0 -6 -3 2 2 3"
          fill="none"
        />
        <path d="M3 -20 l10 -1 -2 11" fill={TEAL} />
      </>
    ) : index === 1 ? (
      <>
        <path d="M-13 -17 L15 -18 L14 17 L-13 16Z" fill="#fffef5" />
        <path d="M-7 -11 H9 M-7 -4 H9 M-7 3 H6 M-7 10 H1" />
        <path d="M14 4 L3 16 L4 5Z" fill="#e4decc" />
      </>
    ) : index === 2 ? (
      <>
        <rect x="-16" y="-12" width="32" height="25" rx="5" fill="#a9a3d1" />
        <path d="M-20 -6 v10 m40 -11 v7 M-8 -12 h8 m-3 25 h9" stroke="#9dc7d2" strokeWidth="4" />
        <path d="M-8 -3 v3 m13 -3 v3 m-10 6 h7" />
      </>
    ) : index === 3 ? (
      <>
        <circle cx="-3" cy="-4" r="13" fill="#e8f3f4" />
        <path d="M6 7 l16 16" stroke={RED} strokeWidth="9" />
        <path d="M-3 -10 v12 m-6 -6 h12" />
      </>
    ) : index === 4 ? (
      <>
        <rect x="-12" y="-14" width="27" height="29" rx="3" fill={TEAL} />
        <path d="M-1 -7 l8 8 -8 7" fill="none" stroke="white" strokeWidth="4" />
        <path d="M-25 -9 h8 m-10 8 h10 m-8 8 h7" />
      </>
    ) : (
      <>
        <rect x="-13" y="-14" width="26" height="27" fill="#a99acd" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={10 + (i % 3) * 5}
            y={8 + Math.floor(i / 3) * 5}
            width="3"
            height="3"
            fill={i % 2 ? '#aca1cc' : '#d6d1e1'}
            stroke="none"
          />
        ))}
      </>
    )}
  </g>
);

export const Sidebar: React.FC<{ s: TheaterState }> = ({ s }) => (
  <g>
    <Box x={26} y={66} w={254} h={314} fill="#faf7ef" />
    {['素材', '转场', '文字'].map((word, i) => (
      <g key={word}>
        <Box x={38 + i * 80} y={76} w={73} h={25} r={5} fill={s.tab === i ? GOLD : '#f0ece2'} sw={1.5} />
        <Label x={74 + i * 80} y={94} anchor="middle" size={16} fill={s.tab === i ? INK : '#989285'}>
          {word}
        </Label>
      </g>
    ))}
    {s.tab === 0 ? (
      <>
        {(['night', 'ramen', 'dog', 'disco'] as ClipKind[]).map((kind, i) => {
          const x = 39 + (i % 2) * 123;
          const y = 112 + Math.floor(i / 2) * 99;
          return (
            <g key={kind}>
              <Box x={x} y={y} w={109} h={67} fill="white" r={6} />
              <ArtTile x={x + 2} y={y + 2} w={105} h={63} kind={kind} />
              <rect x={x + 78} y={y + 49} width="28" height="16" rx="4" fill="#302d2788" />
              <Label x={x + 92} y={y + 61} size={11} fill="white" anchor="middle">
                {[2.4, 4.6, 2.4, 2.8][i]}s
              </Label>
              <Label x={x + 54} y={y + 84} size={14} anchor="middle">
                {['夜景.mp4', '拉面.mp4', '柴犬.mov', '小克蹦迪.mp4'][i]}
              </Label>
              {s.t > 2.0 + i * 0.56 && s.t < 2.48 + i * 0.56 && (
                <rect x={x - 4} y={y - 4} width="117" height="75" rx="8" fill="none" stroke={GOLD} strokeWidth="3" />
              )}
            </g>
          );
        })}
        {[0, 1].map((i) => (
          <g key={i}>
            <rect
              x={39 + i * 123}
              y="309"
              width="109"
              height="48"
              rx="6"
              fill="none"
              stroke="#c3bcaf"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <Label x={93 + i * 123} y={341} anchor="middle" size={30} fill="#a9a596">
              ＋
            </Label>
            <Label x={93 + i * 123} y={373} anchor="middle" size={13} fill="#aaa596">
              导入素材
            </Label>
          </g>
        ))}
      </>
    ) : s.tab === 1 ? (
      <>
        {['旋转', '翻页', '故障', '缩放', '滑动', '溶解'].map((name, i) => {
          const x = 40 + (i % 2) * 122;
          const y = 113 + Math.floor(i / 2) * 85;
          const hl =
            (i === 0 && s.t >= 8.55 && s.t < 9.35) ||
            (i === 1 && s.t >= 9.65 && s.t < 10.45) ||
            (i === 2 && s.t >= 10.75 && s.t < 11.45);
          return (
            <g key={name}>
              <Box
                x={x}
                y={y}
                w={108}
                h={62}
                r={5}
                fill={['#c9c3df', '#d6eee0', '#f5d8e1', '#d6eaf3', '#f7e8bc', '#eee8db'][i]}
                sw={hl ? 2.8 : 1.7}
              />
              <TransitionIcon index={i} x={x + 54} y={y + 31} s={0.72} />
              <Label x={x + 54} y={y + 77} anchor="middle" size={14}>
                {name}
              </Label>
            </g>
          );
        })}
      </>
    ) : (
      <>
        {['#fff3d2', '#fbe5ee', '#31283e'].map((color, i) => (
          <g key={color}>
            <Box x={40} y={112 + i * 85} w={226} h={76} fill={color} sw={1.7} />
            <Label x={49} y={128 + i * 85} size={10} fill={i === 2 ? '#d0b3d3' : '#b2ab98'}>
              {['爆款', '气泡', '霓虹'][i]}
            </Label>
            {i === 0 ? (
              <Sticker x={153} y={161} text="前方高能" size={26} />
            ) : i === 1 ? (
              <>
                <Box x={91} y={220} w={122} h={34} r={16} fill="#fffafd" stroke="#d58b9e" sw={1.8} />
                <Label x={152} y={245} size={25} anchor="middle" fill="#d2809b" weight={700}>
                  好耶～
                </Label>
              </>
            ) : (
              <>
                <Label
                  x={153}
                  y={330}
                  size={24}
                  anchor="middle"
                  fill="#c999e6"
                  stroke="#bb8cc9"
                  strokeWidth="7"
                  opacity=".28"
                >
                  霓虹 NEON
                </Label>
                <Label x={153} y={330} size={24} anchor="middle" fill="#fff5ff" weight={700}>
                  霓虹 NEON
                </Label>
              </>
            )}
          </g>
        ))}
      </>
    )}
  </g>
);

export const Settings: React.FC<{ s: TheaterState }> = ({ s }) => {
  const satRatio = clamp(s.satOverdrive ? 1.0 : s.saturation / 2.85, 0, 1);
  return (
    <g>
      <Box x={1000} y={66} w={254} h={314} fill="#faf7ef" />
      <Label x={1015} y={94} size={21}>
        调整
      </Label>
      <Star x={1075} y={87} r={8} fill={GOLD} />
      <path d="M1016 111 H1240" stroke="#aaa79c" strokeWidth="1" />
      {['闪光', '饱和度', '缩放冲击', '速度'].map((name, i) => {
        const v = [s.flash, satRatio, s.punch, 0.5][i];
        const y = 155 + i * 60;
        const isSatHot = i === 1 && s.satOverdrive;
        const valText =
          i === 0
            ? `${Math.round(s.flash * 100)}%`
            : i === 1
              ? isSatHot
                ? '爆表!!'
                : `${Math.round(s.saturation * 100)}%`
              : i === 2
                ? `${Math.round(s.punch * 100)}%`
                : '1.0x';
        return (
          <g key={name}>
            <Label x={1016} y={y - 21} size={17}>
              {name}
            </Label>
            <Label
              x={1238}
              y={y - 21}
              size={isSatHot ? 17 : 14}
              anchor="end"
              fill={isSatHot ? '#d92626' : '#77786e'}
              weight={isSatHot ? 700 : 400}
            >
              {valText}
            </Label>
            <rect x="1018" y={y - 3} width="215" height="7" rx="3.5" fill="#e2e0d6" stroke={INK} strokeWidth="1.3" />
            <rect
              x="1018"
              y={y - 2}
              width={215 * v}
              height="5"
              rx="2.5"
              fill={isSatHot ? '#e62e2e' : TEAL}
            />
            <circle
              cx={1018 + 215 * v}
              cy={y}
              r="9"
              fill={isSatHot ? '#ffe86b' : '#fffdf6'}
              stroke={INK}
              strokeWidth="1.8"
            />
            <circle cx={1018 + 215 * v} cy={y} r="1.4" fill="#8b8b7f" />
          </g>
        );
      })}
      {/* Spark burst on Flash slider knob when dragged to 70% */}
      {s.t > 16.45 && s.t < 16.82 && (
        <g opacity={1 - progress(s.t, 16.65, 16.82)}>
          <Star x={1018 + 215 * 0.7} y={140} r={11} fill="#fff9d6" />
          <Star x={1018 + 215 * 0.7 + 16} y={160} r={6} fill={GOLD} />
        </g>
      )}
    </g>
  );
};

const clipLabel = (kind: ClipKind) =>
  ({ night: '夜景.mp4', ramen: '拉面.mp4', dog: '柴犬.mov', disco: '小克蹦迪.mp4' })[kind];

export const Timeline: React.FC<{ s: TheaterState }> = ({ s }) => {
  // Ramen clip is split into Left (119px) + Dead Middle (123px) + Right (71px)!
  const deadGap = 123 * (1 - s.rippleClose);
  const nightX = 96;
  const nightW = 163;
  const ramenLX = nightX + nightW + 3; // 262
  const ramenLW = 119;
  const deadX = ramenLX + ramenLW; // 381
  const ramenRX = deadX + deadGap;
  const ramenRW = 71;
  const dogX = ramenRX + ramenRW + 3;
  const dogW = 163;
  const discoX = dogX + dogW + 3;
  const discoW = 191;

  // Seam X coordinates for transition badges
  const seamXs = [ramenLX - 1.5, dogX - 1.5, discoX - 1.5];

  // BGM scroll unroll animation (4.15s -> 4.82s)
  const bgmUnroll = progress(s.t, 4.15, 4.82);
  const bgmW = 1136 * bgmUnroll;

  // Dead clip detach + tumble into trash can (7.02s -> 7.58s)
  const deadHidden = s.t >= 7.58;
  const deadDetached = s.t >= 7.02;
  const deadTx = deadDetached ? lerp(0, 62, s.segInBin) : 0;
  const deadTy = deadDetached
    ? lerp(0, -18, s.segLift) + lerp(0, 128, s.segInBin * s.segInBin)
    : 0;
  const deadRot = deadDetached ? lerp(0, -6, s.segLift) + lerp(0, 38, s.segInBin) : 0;
  const deadScale = deadDetached ? lerp(1, 0.52, s.segInBin) : 1;

  // Trash can pops up below timeline (7.05s -> 8.15s)
  const trashVisible = s.t >= 7.04 && s.t < 8.3;
  const trashEnter = easeOutBack(clamp((s.t - 7.04) / 0.22), 1.5);
  const trashExit = 1 - progress(s.t, 8.02, 8.28);
  const lidOpen =
    s.t < 7.48
      ? progress(s.t, 7.12, 7.36)
      : 1 - progress(s.t, 7.46, 7.58);
  const trashBounce =
    s.t >= 7.52 && s.t < 7.82 ? Math.sin(((s.t - 7.52) / 0.3) * Math.PI) : 0;

  return (
    <g>
      <Box x={26} y={392} w={1228} h={310} fill="#faf8f0" />
      <path d="M96 433 H1238" stroke="#55564c" strokeWidth="1.3" />
      {Array.from({ length: 65 }, (_, i) => (
        <g key={i}>
          <path d={`M${96 + i * 17} 433 v${i % 4 === 0 ? -17 : -7}`} stroke="#a7a496" strokeWidth="1" />
          {i % 8 === 0 && (
            <Label x={96 + i * 17} y={413} size={13} fill="#77796e" anchor="middle">
              0:{String(i / 4).padStart(2, '0')}
            </Label>
          )}
        </g>
      ))}
      <rect x="95" y="441" width="1144" height="29" rx="4" fill="#eeece4" />
      <rect x="95" y="481" width="1144" height="70" rx="4" fill="#edeae3" />
      <rect x="95" y="563" width="1144" height="45" rx="4" fill="#efede7" />

      {[
        { y: 442, h: 28, c: '#faf0ce', v: 'T' },
        { y: 481, h: 68, c: '#d7eee3', v: '▶' },
        { y: 563, h: 41, c: '#e4dff0', v: '♪' },
      ].map((row) => (
        <g key={row.y}>
          <Box x={38} y={row.y} w={39} h={row.h} fill={row.c} r={5} sw={1.8} />
          <Label x={57} y={row.y + row.h / 2 + 8} size={row.v === '♪' ? 28 : 21} anchor="middle">
            {row.v}
          </Label>
        </g>
      ))}

      {/* Clip 0: Night */}
      {s.t >= 2.38 && (
        <g opacity={progress(s.t, 2.38, 2.52)}>
          <Box x={nightX} y={482} w={nightW} h={67} fill="#8580b4" r={5} sw={2} />
          {[0, 1, 2].map((k) => (
            <ArtTile key={k} x={nightX + 2 + k * ((nightW - 4) / 3)} y={484} w={(nightW - 4) / 3} h={63} kind="night" />
          ))}
          <rect x={nightX + 5} y="486" width="60" height="16" rx="7" fill="#fffdf5" stroke="#999182" strokeWidth=".7" />
          <Label x={nightX + 11} y={498} size={11}>
            {clipLabel('night')}
          </Label>
        </g>
      )}

      {/* Clip 1: Ramen — Left & Right intact parts + Middle dead slice that lifts & drops into TrashCan */}
      {s.t >= 2.98 && (
        <g opacity={progress(s.t, 2.98, 3.12)}>
          {/* Before split: unified block */}
          {!deadDetached ? (
            <>
              <Box x={ramenLX} y={482} w={ramenLW + 123 + ramenRW} h={67} fill={GOLD} r={5} sw={2} />
              {[0, 1, 2, 3].map((k) => (
                <ArtTile key={k} x={ramenLX + 2 + k * ((313 - 4) / 4)} y={484} w={(313 - 4) / 4} h={63} kind="ramen" />
              ))}
              {/* Hatched dead segment preview once playhead reaches ramen */}
              {s.t > 5.2 && (
                <g opacity={progress(s.t, 5.2, 5.55)}>
                  <rect x={deadX} y="484" width="123" height="63" fill="#8f8b80" opacity=".78" />
                  <rect x={deadX} y="484" width="123" height="63" fill="url(#hatch)" />
                  <Label x={deadX + 44} y={524} size={28} fill="#ccc7b9">
                    z z
                  </Label>
                </g>
              )}
              {s.cutA > 0 && <line x1={deadX} y1="480" x2={deadX} y2="551" stroke={INK} strokeWidth="2.8" />}
              {s.cutB > 0 && <line x1={deadX + 123} y1="480" x2={deadX + 123} y2="551" stroke={INK} strokeWidth="2.8" />}
            </>
          ) : (
            <>
              {/* Left intact ramen clip */}
              <Box x={ramenLX} y={482} w={ramenLW} h={67} fill={GOLD} r={5} sw={2} />
              {[0, 1].map((k) => (
                <ArtTile key={k} x={ramenLX + 2 + k * ((ramenLW - 4) / 2)} y={484} w={(ramenLW - 4) / 2} h={63} kind="ramen" />
              ))}
              {/* Right intact ramen clip (slides left on rippleClose!) */}
              <Box x={ramenRX} y={482} w={ramenRW} h={67} fill={GOLD} r={5} sw={2} />
              <ArtTile x={ramenRX + 2} y={484} w={ramenRW - 4} h={63} kind="ramen" />
              {/* Seam flash when magnetic ripple snaps shut */}
              {s.t >= 8.08 && s.t < 8.38 && (
                <g opacity={Math.sin(clamp((s.t - 8.08) / 0.3) * Math.PI)}>
                  <line x1={ramenLX + ramenLW} y1="474" x2={ramenLX + ramenLW} y2="558" stroke="#fffef4" strokeWidth="7" />
                  <Star x={ramenLX + ramenLW} y={486} r={10} fill={GOLD} />
                  <Star x={ramenLX + ramenLW} y={548} r={8} fill="#fffef4" />
                </g>
              )}
            </>
          )}
          <rect x={ramenLX + 5} y="486" width="60" height="16" rx="7" fill="#fffdf5" stroke="#999182" strokeWidth=".7" />
          <Label x={ramenLX + 11} y={498} size={11}>
            {clipLabel('ramen')}
          </Label>
        </g>
      )}

      {/* Clip 2: Dog */}
      {s.t >= 3.52 && (
        <g opacity={progress(s.t, 3.52, 3.66)}>
          <Box x={dogX} y={482} w={dogW} h={67} fill="#99d5c2" r={5} sw={2} />
          {[0, 1, 2].map((k) => (
            <ArtTile key={k} x={dogX + 2 + k * ((dogW - 4) / 3)} y={484} w={(dogW - 4) / 3} h={63} kind="dog" />
          ))}
          <rect x={dogX + 5} y="486" width="60" height="16" rx="7" fill="#fffdf5" stroke="#999182" strokeWidth=".7" />
          <Label x={dogX + 11} y={498} size={11}>
            {clipLabel('dog')}
          </Label>
        </g>
      )}

      {/* Clip 3: Disco */}
      {s.t >= 4.02 && (
        <g opacity={progress(s.t, 4.02, 4.16)}>
          <Box x={discoX} y={482} w={discoW} h={67} fill="#d18bae" r={5} sw={2} />
          {[0, 1, 2].map((k) => (
            <ArtTile key={k} x={discoX + 2 + k * ((discoW - 4) / 3)} y={484} w={(discoW - 4) / 3} h={63} kind="disco" />
          ))}
          <rect x={discoX + 5} y="486" width="88" height="16" rx="7" fill="#fffdf5" stroke="#999182" strokeWidth=".7" />
          <Label x={discoX + 11} y={498} size={11}>
            {clipLabel('disco')}
          </Label>
        </g>
      )}

      {/* Landing cartoon dust puffs as each clip drops onto timeline */}
      <DustPuff x={nightX + 80} y={548} progress={clamp((s.t - 2.38) / 0.34)} />
      <DustPuff x={ramenLX + 130} y={548} progress={clamp((s.t - 2.98) / 0.34)} />
      <DustPuff x={dogX + 80} y={548} progress={clamp((s.t - 3.52) / 0.34)} />
      <DustPuff x={discoX + 90} y={548} progress={clamp((s.t - 4.02) / 0.34)} />

      {/* BGM track unrolling left-to-right like a paper tape scroll! */}
      {bgmUnroll > 0.01 && (
        <g>
          <Box x={96} y={565} w={Math.max(24, bgmW)} h={38} fill="#eae3f5" r={5} sw={1.6} />
          {bgmW > 95 && (
            <Label x={104} y={578} size={11}>
              ♪ bgm_小克.wav
            </Label>
          )}
          {Array.from({ length: Math.floor(345 * bgmUnroll) }, (_, i) => {
            const a = (4 + seed(i + 90) * 18) * (i < 40 ? 0.3 : 1);
            return (
              <path key={i} d={`M${100 + i * 3.27} ${586 - a / 2} v${a}`} stroke="#a195c5" strokeWidth="1.4" />
            );
          })}
          {/* Spinning scroll roll at leading edge while unrolling */}
          {bgmUnroll < 0.99 && (
            <g transform={`translate(${96 + bgmW} 584) rotate(${bgmUnroll * 720})`}>
              <circle r="13" fill="#dcd2f0" stroke={INK} strokeWidth="2" />
              <path d="M0 -8 A8 8 0 1 1 -7 4 A4 4 0 1 1 3 0" fill="none" stroke={INK} strokeWidth="1.8" />
            </g>
          )}
        </g>
      )}

      {/* Detached dead segment flying out of timeline into the metal TrashCan */}
      {deadDetached && !deadHidden && (
        <g
          transform={`translate(${deadX + 61 + deadTx} ${515 + deadTy}) rotate(${deadRot}) scale(${deadScale}) translate(-61 -33)`}
          opacity={1 - progress(s.t, 7.46, 7.58)}
        >
          <Box x={0} y={0} w={123} h={66} fill="#8a867c" r={5} sw={2.2} />
          <rect x="2" y="2" width="119" height="62" rx="4" fill="url(#hatch)" />
          <Label x={44} y={42} size={28} fill="#d7d2c4">
            z z
          </Label>
        </g>
      )}

      {/* Hand-drawn ribbed metal TrashCan + "哐当!" + "拜拜~" */}
      {trashVisible && (
        <g opacity={trashExit}>
          <TrashCan
            x={504}
            y={lerp(710, 566, trashEnter)}
            lidOpen={lidOpen}
            scaleX={1 + trashBounce * 0.14}
            scaleY={1 - trashBounce * 0.12}
          />
          {s.t >= 7.52 && s.t < 8.15 && (
            <Sticker
              x={582}
              y={638}
              text="哐当!"
              size={30}
              fill={GOLD}
              rotate={-6}
              burst
              scale={easeOutBack(clamp((s.t - 7.52) / 0.14), 1.8)}
            />
          )}
          {s.t >= 7.62 && s.t < 8.18 && (
            <SpeechBubble
              x={576}
              y={594}
              text="拜拜~"
              h={28}
              fontSize={14}
              scale={easeOutBack(clamp((s.t - 7.62) / 0.14), 1.6)}
            />
          )}
        </g>
      )}

      {/* Seam transition circular badges */}
      {[0, 1, 2].map((i) =>
        s.t < [9.25, 10.35, 11.42][i] ? null : (
          <g key={i}>
            <circle cx={seamXs[i]} cy="519" r="14" fill="#fffdf4" stroke={INK} strokeWidth="1.8" />
            <TransitionIcon index={i} x={seamXs[i]} y={519} s={0.48} />
          </g>
        ),
      )}

      {/* Text track clip */}
      {s.captionText.length > 0 && (
        <g>
          <Box x={dogX + 3} y={443} w={163} h={26} fill={GOLD} r={5} sw={1.5} />
          <Label x={dogX + 10} y={461} size={13}>
            T {s.captionText}
          </Label>
        </g>
      )}

      {/* Playhead */}
      <path d={`M${96 + s.editingPosition * 68} 405 V624`} stroke="#e4637c" strokeWidth="2.3" />
      <path
        d={`M${89 + s.editingPosition * 68} 402 h14 v11 l-7 7 -7 -7Z`}
        fill="#e5687c"
        stroke={INK}
        strokeWidth="1.5"
      />

      {/* Beat-sync 33 golden triangles popping in a wave + golden flash glow */}
      {s.t > 20.6 && (
        <g>
          {Array.from({ length: 33 }, (_, i) => {
            const p = clamp((s.t - 20.6 - i * 0.022) / 0.14);
            if (p <= 0) return null;
            return (
              <path
                key={i}
                d={`M${97 + i * 34} 615 l6 12 6 -12Z`}
                fill={GOLD}
                stroke={INK}
                strokeWidth="1"
                opacity={p}
              />
            );
          })}
          <g opacity={progress(s.t, 20.7, 21.15)}>
            <Box x={1140} y={566} w={98} h={36} fill={GOLD} r={6} />
            <Label x={1187} y={591} anchor="middle" size={18}>
              ▽ 卡点
            </Label>
          </g>
          {/* Beat pulse flash across playhead during beat-sync */}
          {s.t > 21.0 && s.t < 23.4 && Math.sin(s.t * Math.PI * 4) > 0.72 && (
            <rect
              x={96 + s.editingPosition * 68 - 22}
              y="482"
              width="44"
              height="68"
              rx="8"
              fill={GOLD}
              opacity=".34"
            />
          )}
        </g>
      )}

      <path d="M50 676 h7 m10 0 h86 m14 -4 v8 m-4 -4 h8" stroke="#b6b3a8" strokeWidth="1.2" />
      <circle cx="107" cy="676" r="4" fill="#fffdf9" stroke="#b6b3a8" />
      <Label x={1230} y={678} size={11} fill="#c5c0b4" anchor="end">
        片段 4 · 总时长 0:{(12.2 - s.rippleClose * 1.8).toFixed(1)}
      </Label>
    </g>
  );
};

export const EditorRobot: React.FC<{ s: TheaterState }> = ({ s }) => {
  const t = s.t;
  if (t < 1.55 || s.ending >= 0.98) return null;

  // 1. Robot position & jump choreography across all 10 acts
  let x = 146;
  let y = 422;
  let scale = 0.77;

  if (t < 1.92) {
    // Leaps out of the sidebar and drops onto the timeline!
    const dp = progress(t, 1.56, 1.9);
    x = lerp(128, 146, dp);
    y = lerp(240, 422, dp * dp) - Math.sin(dp * Math.PI) * 56;
  } else if (t >= 13.78 && t < 14.55) {
    // Jumps UP onto giant Ctrl+Z keycap and STOMPS it down!
    x = 186;
    const stompUp = progress(t, 13.82, 14.0);
    const stompDown = progress(t, 14.0, 14.12);
    y = 422 - stompUp * 56 + stompDown * 64;
  } else if (t >= 15.45 && t < 20.3) {
    x = lerp(146, 458, progress(t, 15.45, 15.85));
    y = 438;
  } else if (t >= 20.3 && t < 23.6) {
    x = lerp(458, 690, progress(t, 20.3, 23.5));
    y = 507 - 11 * Math.abs(Math.sin(t * 8.4));
  } else if (t >= 23.6) {
    x = lerp(690, 956, progress(t, 23.6, 24.1));
    // BONK jump!
    if (t >= 25.55 && t < 26.05) {
      const bp = clamp((t - 25.55) / 0.5);
      y = 493 - Math.sin(bp * Math.PI) * 72;
    } else {
      y = 493;
    }
  }

  const sx = x + 75;
  const sy = y + 29;

  // 2. Elastic arm target
  let target: [number, number] | null = null;
  let holdingKnife = false;

  // Act 1: Grabbing & tossing 4 clips onto timeline
  if (t >= 2.02 && t < 4.2) {
    const i = clamp(Math.floor((t - 2.02) / 0.54), 0, 3);
    const p = ((t - 2.02) / 0.54) % 1;
    const fromX = 90 + (i % 2) * 123;
    const fromY = 145 + Math.floor(i / 2) * 100;
    const toX = 165 + i * 175;
    const toY = 505;
    const arcP = progress(p, 0.25, 0.85);
    target = [lerp(fromX, toX, arcP), lerp(fromY, toY, arcP) - Math.sin(arcP * Math.PI) * 65];
  }

  // Act 2: Dual-slash utility knife (Cut A on left edge, Cut B on right edge!)
  if (t >= 6.25 && t < 7.12) {
    holdingKnife = true;
    if (t < 6.68) {
      const p = progress(t, 6.32, 6.56);
      target = [lerp(330, 381, p), lerp(460, 542, p)];
    } else {
      const p = progress(t, 6.72, 6.96);
      target = [lerp(425, 504, p), lerp(460, 542, p)];
    }
  }

  // Act 3: Reaching to sidebar to grab each transition icon before basketball toss!
  if (t >= 8.55 && t < 8.95) target = [94, 144];
  if (t >= 9.65 && t < 10.0) target = [216, 144];
  if (t >= 10.75 && t < 11.08) target = [94, 230];

  // Act 4: Dragging text strip from sidebar onto T track
  if (t >= 11.95 && t < 12.35) {
    const p = progress(t, 11.98, 12.32);
    target = [lerp(153, 520, p), lerp(150, 456, p)];
  }

  // Act 5: Pulling Flash, Saturation (overdrive -> back to 110%), Zoom Punch
  const satRatio = clamp(s.satOverdrive ? 1.0 : s.saturation / 2.85, 0, 1);
  if (t >= 15.8 && t < 16.65) target = [1018 + 215 * s.flash, 155];
  if (t >= 16.7 && t < 18.6) target = [1018 + 215 * satRatio, 215];
  if (t >= 18.7 && t < 19.65) target = [1018 + 215 * s.punch, 275];

  // Act 7: Stretching UP to press Export button
  if (t >= 23.85 && t < 24.85) target = [1152, 36];

  // Basketball parabolic arc projectile for transitions ("空心入网!")
  const renderToss = (idx: number, startT: number, endT: number, x0: number, y0: number, x1: number, y1: number) => {
    if (t < startT || t > endT) return null;
    const p = clamp((t - startT) / (endT - startT));
    const px = lerp(x0, x1, p);
    const py = lerp(y0, y1, p) - Math.sin(p * Math.PI) * 145;
    return (
      <g>
        <path
          d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.min(y0, y1) - 165} ${x1} ${y1}`}
          fill="none"
          stroke="#9e988c"
          strokeWidth="2"
          strokeDasharray="5 6"
          opacity=".75"
        />
        <g transform={`translate(${px} ${py}) rotate(${p * 360})`}>
          <circle r="18" fill="#fffdf2" stroke={INK} strokeWidth="1.8" />
          <TransitionIcon index={idx} x={0} y={0} s={0.62} />
        </g>
      </g>
    );
  };

  // Mood & accessories selection
  const glasses = (t >= 17.75 && t < 18.52) || t >= 20.15;
  const cheer = (t >= 4.45 && t < 5.05) || s.glitchIntensity > 0.05 || (t >= 26.05 && t < 26.45);
  const sweat = (t >= 25.35 && t < 25.95) || (t >= 13.8 && t < 14.35);
  let mood: RobotMood = 'happy';
  if (t < 4.5) mood = 'wink';
  else if (t >= 5.2 && t < 7.2) mood = 'sleep';
  else if (s.glitchIntensity > 0.05) mood = 'shock';
  else if (t >= 17.15 && t < 17.78) mood = 'dizzy';
  else if (t >= 25.35 && t < 25.95) mood = 'angry';
  else if (t >= 8.4 && t < 15.6) mood = 'focus';

  return (
    <g opacity={1 - s.ending}>
      {/* Landing dust puff when XiaoKe drops into timeline */}
      <DustPuff x={184} y={488} progress={clamp((t - 1.88) / 0.34)} spread={36} />

      {/* Elastic stretching arm */}
      {target && <Arm x1={sx} y1={sy} x2={target[0]} y2={target[1]} />}

      {/* Utility knife at tip of arm during dual-slash */}
      {holdingKnife && target && <UtilityKnife x={target[0] - 4} y={target[1] - 4} rotate={-16} />}

      {/* Holding thumbnail card while dragging into timeline */}
      {t >= 2.02 && t < 4.18 && target && (
        <g transform={`rotate(${Math.sin(t * 7) * 9} ${target[0]} ${target[1]})`}>
          <Box x={target[0] - 36} y={target[1] - 20} w={72} h={43} r={3} fill={GOLD} sw={1.5} />
          <ArtTile
            x={target[0] - 34}
            y={target[1] - 18}
            w={68}
            h={39}
            kind={(['night', 'ramen', 'dog', 'disco'] as ClipKind[])[clamp(Math.floor((t - 2.02) / 0.54), 0, 3)]}
          />
        </g>
      )}

      {/* Transition basketball parabolic tosses! */}
      {renderToss(0, 8.85, 9.28, 120, 210, 261, 519)}
      {renderToss(1, 9.95, 10.38, 220, 210, 454, 519)}
      {renderToss(2, 11.02, 11.44, 120, 260, 620, 519)}

      {/* Gold ring halo when pulling right-panel sliders */}
      {t >= 15.8 && t < 19.65 && target && (
        <circle cx={target[0]} cy={target[1]} r="13" fill="none" stroke={GOLD} strokeWidth="4" opacity=".85" />
      )}

      {/* Giant 3D Ctrl+Z keycap underneath XiaoKe when stomping! */}
      {t >= 13.75 && t < 14.55 && (
        <g
          transform={`translate(158 ${484 + (t > 14.08 && t < 14.28 ? 8 : 0)}) scale(${easeOutBack(clamp((t - 13.75) / 0.14), 1.5)})`}
        >
          <Box x={0} y={0} w={132} h={72} r={11} fill="#d4d0c1" sw={2.3} />
          <Box x={7} y={5} w={118} h={58} r={9} fill="#fffdf2" sw={2.1} />
          <Label x={66} y={44} size={27} anchor="middle" weight={700}>
            Ctrl+Z
          </Label>
        </g>
      )}

      {/* Robot body */}
      <Robot x={x} y={y} s={scale} t={t} mood={mood} cheer={cheer} glasses={glasses} sweat={sweat} />

      {/* Impact dust puffs on Ctrl+Z stomp and BONK jump */}
      <DustPuff x={224} y={492} progress={clamp((t - 14.08) / 0.3)} spread={40} />
      <DustPuff x={995} y={562} progress={clamp((t - 25.95) / 0.34)} spread={44} />

      {/* === COMEDY BUBBLES & STICKERS === */}
      {/* Act 1: "开工!" */}
      {t >= 1.92 && t < 2.75 && (
        <SpeechBubble x={198} y={406} text="开工!" scale={easeOutBack(clamp((t - 1.92) / 0.15), 1.6)} />
      )}

      {/* Act 2: "这段在发呆 zzz" + dual "唰!" + "清爽!" */}
      {t >= 5.55 && t < 6.45 && (
        <SpeechBubble x={445} y={432} text="这段在发呆 zzz" w={168} scale={easeOutBack(clamp((t - 5.55) / 0.15), 1.5)} />
      )}
      {t >= 6.48 && t < 7.22 && (
        <Sticker
          x={405}
          y={408}
          text="唰!"
          fill="#e6a0b8"
          size={34}
          rotate={-11}
          scale={easeOutBack(clamp((t - 6.48) / 0.12), 1.7)}
        />
      )}
      {t >= 6.88 && t < 7.36 && (
        <Sticker
          x={522}
          y={414}
          text="唰!"
          fill="#e6a0b8"
          size={34}
          rotate={8}
          scale={easeOutBack(clamp((t - 6.88) / 0.12), 1.7)}
        />
      )}
      {t >= 8.08 && t < 8.55 && (
        <SpeechBubble x={196} y={406} text="清爽!" scale={easeOutBack(clamp((t - 8.08) / 0.14), 1.6)} />
      )}

      {/* Act 3: "空心入网!" */}
      {t >= 9.22 && t < 9.95 && (
        <Sticker
          x={386}
          y={394}
          text="空心入网!"
          fill={TEAL}
          size={32}
          rotate={-6}
          scale={easeOutBack(clamp((t - 9.22) / 0.14), 1.6)}
        />
      )}

      {/* Act 4: "撤销!" + green double-border stamp "已修正" */}
      {t >= 14.05 && t < 14.58 && (
        <Sticker
          x={240}
          y={376}
          text="撤销!"
          fill={TEAL}
          size={34}
          rotate={-9}
          burst
          scale={easeOutBack(clamp((t - 14.05) / 0.12), 1.7)}
        />
      )}
      {t >= 14.62 && t < 15.48 && (
        <g transform={`translate(830 218) rotate(-12) scale(${easeOutBack(clamp((t - 14.62) / 0.14), 1.5)})`}>
          <rect x="-56" y="-25" width="122" height="44" rx="4" fill="#fffdf6cc" stroke="#6f9468" strokeWidth="3" />
          <rect x="-51" y="-20" width="112" height="34" rx="3" fill="none" stroke="#6f9468" strokeWidth="1.4" />
          <Label x={5} y={7} anchor="middle" size={25} fill="#6f9468" weight={700}>
            已修正
          </Label>
        </g>
      )}

      {/* Act 5: "饱和度：拉满" + "……太亮了" + "稳了" */}
      {s.satOverdrive && (
        <Sticker
          x={846}
          y={114}
          text="饱和度：拉满"
          fill="#ff5c93"
          size={40}
          rotate={-4}
          burst
          scale={easeOutBack(clamp((t - 17.12) / 0.14), 1.6)}
        />
      )}
      {t >= 17.78 && t < 18.38 && (
        <SpeechBubble x={515} y={422} text="……太亮了" w={122} scale={easeOutBack(clamp((t - 17.78) / 0.14), 1.5)} />
      )}
      {t >= 19.45 && t < 20.1 && (
        <SpeechBubble x={508} y={422} text="稳了" w={72} scale={easeOutBack(clamp((t - 19.45) / 0.14), 1.6)} />
      )}

      {/* Act 6: "卡点!" */}
      {t >= 21.05 && t < 22.75 && (
        <Sticker
          x={262}
          y={442}
          text="卡点!"
          fill={TEAL}
          size={35}
          rotate={-7}
          scale={easeOutBack(clamp((t - 21.05) / 0.14), 1.6)}
        />
      )}

      {/* Act 7: "..." -> MASSIVE "BONK!" -> green "叮!" */}
      {t >= 24.92 && t < 25.55 && (
        <SpeechBubble x={1000} y={474} text="..." w={64} scale={easeOutBack(clamp((t - 24.92) / 0.12), 1.6)} />
      )}
      {t >= 25.66 && t < 26.22 && (
        <Sticker
          x={1012}
          y={334}
          text="BONK!"
          fill={GOLD}
          size={72}
          rotate={-9}
          burst
          scale={easeOutBack(clamp((t - 25.66) / 0.12), 1.9)}
        />
      )}
      {t >= 26.02 && t < 26.55 && (
        <Sticker
          x={1035}
          y={94}
          text="叮!"
          fill="#8ad49c"
          size={38}
          rotate={-6}
          scale={easeOutBack(clamp((t - 26.02) / 0.12), 1.7)}
        />
      )}
    </g>
  );
};
