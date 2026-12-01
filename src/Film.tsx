import '@fontsource/lxgw-wenkai/500.css';
import '@fontsource/lxgw-wenkai/700.css';
import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { ArtDefs } from './components/Artwork';
import { CodeIntro } from './components/CodeIntro';
import { EditorRobot, Settings, Sidebar, Timeline, Toolbar } from './components/Editor';
import { Phone } from './components/Phone';
import { Arm, Box, FONT_HAND, GOLD, INK, Label, PAPER, Robot, Star } from './components/SketchKit';
import { TheaterState, cameraAt, lerp, progress, seed, stateAt } from './timeline';

const Ending: React.FC<{ s: TheaterState }> = ({ s }) => {
  const p = s.ending;
  const noteIn = progress(s.t, 26.55, 26.95);

  // Progressive letter-by-letter handwriting on ALL 3 lines (matching original!)
  const line1 = '30 秒剪完，'.slice(0, Math.floor(progress(s.t, 26.95, 27.65) * 8));
  const line2 = 'Opus 5.5'.slice(0, Math.floor(progress(s.t, 27.8, 28.65) * 9));
  const underlineP = progress(s.t, 28.45, 28.95);
  const line3 = '— 小克 收工'.slice(0, Math.floor(progress(s.t, 28.9, 29.45) * 8));
  const starP = progress(s.t, 29.3, 29.55);

  return (
    <g>
      <Phone
        s={s}
        x={lerp(535, 450, p)}
        y={lerp(68, 130, p)}
        w={lerp(200, 300, p)}
        h={lerp(300, 464, p)}
        final={p > 0.5}
      />

      {/* Tilted lined sticky note with translucent yellow washi tape */}
      <g opacity={noteIn} transform={`translate(${lerp(-60, 0, noteIn)} 0) rotate(-1.4 222 330)`}>
        <Box x={47} y={166} w={362} h={322} fill="#fffefa" r={9} sw={2.1} />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M61 ${227 + i * 42} H390`} stroke="#e6e3db" strokeWidth="1" />
        ))}
        <path d="M181 159 H274 L273 181 H179Z" fill={GOLD} opacity=".74" />
        <path d="M186 162 H269" stroke="#e1bd54" opacity=".6" strokeWidth="2" />

        <Label x={73} y={248} size={34} fill="#666760">
          {line1}
        </Label>
        <Label x={77} y={359} size={65} fill="#282925" fontStyle="italic">
          {line2}
        </Label>
        {underlineP > 0 && (
          <path
            d="M72 387 Q229 365 380 382"
            fill="none"
            stroke="#cd7864"
            strokeWidth="5.5"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - underlineP}
          />
        )}
        <Label x={174} y={452} size={30} fill="#78786e">
          {line3}
        </Label>
        {starP > 0 && <Star x={374} y={438} r={12 * starP} fill={GOLD} opacity={starP} />}
      </g>

      {/* Winking waving XiaoKe wearing sunglasses */}
      <g opacity={p}>
        {s.t > 28.5 && <Arm x1={1078} y1={518} x2={1099 + Math.sin(s.t * 12) * 5} y2={478} />}
        <Robot x={966} y={482} s={1.2} t={s.t} glasses mood={s.t > 28.7 ? 'wink' : 'happy'} />
        {s.t > 28.5 && <Star x={1120} y={474} r={7} fill={GOLD} />}
      </g>

      {/* Confetti shower */}
      <g opacity={progress(s.t, 26.4, 26.85)}>
        {Array.from({ length: 38 }, (_, i) => {
          const x = 310 + seed(i + 800) * 940;
          const y = (((s.t - 26) * (24 + seed(i + 500) * 47) + seed(i + 800) * 560) % 740) - 25;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={3 + seed(i) * 5}
              height="4"
              transform={`rotate(${s.t * 50 + i * 21} ${x} ${y})`}
              fill={['#e5c667', '#94b5ab', '#b4a7d0', '#df978b'][i % 4]}
              stroke={INK}
              strokeWidth=".65"
            />
          );
        })}
      </g>
    </g>
  );
};

export type FilmProps = { audioSrc?: string };

export const Film: React.FC<FilmProps> = ({ audioSrc }) => {
  const frame = useCurrentFrame();
  const s = stateAt(frame);
  const camera = cameraAt(frame);

  const [fontHandle] = useState(() => delayRender('Waiting for LXGW WenKai font'));
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        continueRender(fontHandle);
      }
    };
    const timer = setTimeout(finish, 4000);
    const SAMPLE =
      '小克的一行代码剪辑软件画出时间轴预览面板钻进去最终版打死不改已自动保存导出渲染中完成素材转场文字夜景拉面柴犬蹦迪导入旋转翻页故障缩放滑动溶解爆款前方高能预警等气泡好耶霓虹调整闪光饱和度爆表冲击速度开工这段在发呆唰哐当拜拜清爽空心入网撤销已修正拉满太亮了稳了卡点叮片段总时长对焦中拿捏了分享秒剪完收工Opus5.5BONKCtrlZ';
    if (typeof document !== 'undefined' && document.fonts?.load) {
      Promise.all([
        document.fonts.load('500 24px "LXGW WenKai"', SAMPLE),
        document.fonts.load('700 24px "LXGW WenKai"', SAMPLE),
      ])
        .then(finish)
        .catch(finish);
    } else {
      finish();
    }
    return () => clearTimeout(timer);
  }, [fontHandle]);

  const editorFadeIn = progress(s.t, 1.15, 1.55);
  const timelineFadeIn = progress(s.t, 1.42, 1.72);
  const bonkFlash = s.t >= 25.95 && s.t < 26.18 ? Math.sin(((s.t - 25.95) / 0.23) * Math.PI) * 0.45 : 0;

  // Full-canvas CSS filter during Saturation nuclear overdrive ("饱和度：拉满" / "爆表!!")
  const canvasFilter =
    s.overdriveFactor > 0.02
      ? `saturate(${(1 + s.overdriveFactor * 1.95).toFixed(2)}) contrast(${(1 + s.overdriveFactor * 0.14).toFixed(2)})`
      : undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, filter: canvasFilter }}>
      <Audio src={audioSrc ?? staticFile('soundtrack.m4a')} />
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        xmlns="http://www.w3.org/2000/svg"
        style={{ fontFamily: FONT_HAND, display: 'block' }}
      >
        <ArtDefs boilSeed={s.boilSeed} />
        <rect width="1280" height="720" fill={PAPER} />

        {/* Act 0: Hand-drawn code window flying into editor chrome */}
        <CodeIntro s={s} />

        {/* Main Editor Stage with 2D virtual camera + impact screen shake */}
        {editorFadeIn > 0.01 && (
          <g
            transform={`translate(${camera.x + s.shakeX} ${camera.y + s.shakeY}) scale(${camera.zoom})`}
            opacity={editorFadeIn}
          >
            <g opacity={1 - s.ending * 0.74}>
              {/* Outer hand-inked border with gentle 10fps line boil */}
              <g filter="url(#sketch-boil)">
                <Box x={1} y={1} w={1278} h={718} fill={PAPER} r={16} sw={2.3} />
              </g>
              <Toolbar s={s} />
              <g opacity={progress(s.t, 1.25, 1.55)}>
                <Sidebar s={s} />
                <Settings s={s} />
              </g>
              <g opacity={timelineFadeIn}>
                <Timeline s={s} />
              </g>
              {s.ending === 0 && (
                <g opacity={progress(s.t, 1.25, 1.55)}>
                  <Phone s={s} />
                </g>
              )}
              <EditorRobot s={s} />
            </g>
          </g>
        )}

        {/* Full-canvas RGB chromatic aberration & scanline glitch at 11.42–11.84s! */}
        {s.glitchIntensity > 0.05 && (
          <g pointerEvents="none" opacity={s.glitchIntensity * 0.88}>
            <rect x={-12 * s.glitchIntensity} y="0" width="1280" height="720" fill="#ff3b82" opacity=".11" />
            <rect x={12 * s.glitchIntensity} y="0" width="1280" height="720" fill="#2ee8dc" opacity=".11" />
            {Array.from({ length: 14 }, (_, i) => {
              const y = ((i * 53 + s.frame * 37) % 720);
              const h = 4 + (i % 4) * 4;
              return (
                <rect
                  key={i}
                  x={(i % 2 ? -1 : 1) * 18 * s.glitchIntensity}
                  y={y}
                  width="1280"
                  height={h}
                  fill={i % 3 === 0 ? '#ff5da2' : i % 3 === 1 ? '#57e6dc' : '#fffdf2'}
                  opacity=".38"
                />
              );
            })}
          </g>
        )}

        {/* Brief white impact flash right as BONK! forces export to Complete */}
        {bonkFlash > 0.01 && <rect width="1280" height="720" fill="#ffffff" opacity={bonkFlash} />}

        {/* Finale foreground overlay */}
        {s.ending > 0 && <Ending s={s} />}

        {/* Unified warm sketchbook paper grain across entire 1280×720 frame */}
        <rect width="1280" height="720" fill="url(#paper-grain)" pointerEvents="none" opacity=".52" />
      </svg>
    </AbsoluteFill>
  );
};
