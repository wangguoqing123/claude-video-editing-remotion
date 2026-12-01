export const WIDTH = 1280;
export const HEIGHT = 720;
export const FPS = 30;
export const FRAMES = 900;
export const DURATION = FRAMES / FPS;

export const clamp = (n: number, lo = 0, hi = 1): number => Math.min(hi, Math.max(lo, n));

export const ease = (x: number): number => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};

export const easeOutCubic = (x: number): number => {
  const t = clamp(x);
  return 1 - Math.pow(1 - t, 3);
};

export const easeOutBack = (x: number, s = 1.7): number => {
  const t = clamp(x) - 1;
  return 1 + t * t * ((s + 1) * t + s);
};

export const progress = (t: number, a: number, b: number): number => {
  if (b <= a) return t >= b ? 1 : 0;
  return ease((t - a) / (b - a));
};

export const lerp = (a: number, b: number, p: number): number => a + (b - a) * p;

/** Fixed-seed deterministic pseudo-random in [0, 1) — zero Math.random() */
export const seed = (i: number): number => {
  const n = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return n - Math.floor(n);
};

export type ClipKind = 'night' | 'ramen' | 'dog' | 'disco';

export const SECTIONS = [
  { start: 0.0, end: 1.85, label: '代码窗写3行代码 → 飞出变成剪辑软件 → 小克跳进去' },
  { start: 1.85, end: 5.2, label: '开工！抓取4段素材抛物线入轨 + 卷轴展开BGM音轨' },
  { start: 5.2, end: 8.35, label: '对焦发呆zzz → 美工刀双剪唰!唰! → 垃圾桶哐当!拜拜~ → 清爽!' },
  { start: 8.35, end: 11.85, label: '转场抛物线投篮空心入网! → 旋转/翻页/全屏RGB故障' },
  { start: 11.85, end: 15.55, label: '打错字前方高能预等 → 跳踩大号Ctrl+Z撤销! → 绿章已修正' },
  { start: 15.55, end: 20.1, label: '调整滑杆：闪光70% → 饱和度拉满爆表!!太亮了 → 回110%缩放60%稳了' },
  { start: 20.1, end: 23.65, label: '戴墨镜踩节拍卡点! 点亮33枚黄金三角' },
  { start: 23.65, end: 26.35, label: '点击导出 → 99.9% → 99.999%卡死 → 巨型BONK!暴敲 → 叮!完成✓' },
  { start: 26.35, end: 30.0, label: '手机前景4段快剪回看 + 手写便签逐字落款 + 彩纸挥手收工' },
] as const;

const SHOTS: readonly (readonly [number, number, number, number])[] = [
  [0.0, 1.0, 0, 0],
  [2.15, 1.0, 0, 0],
  [2.55, 1.11, -12, -62],
  [5.15, 1.11, -12, -62],
  [5.55, 1.28, -20, -148],
  [8.15, 1.28, -20, -148],
  [8.55, 1.25, -4, -92],
  [11.55, 1.25, -4, -92],
  [12.05, 1.28, -126, -86],
  [15.35, 1.28, -126, -86],
  [15.85, 1.31, -392, -14],
  [19.85, 1.31, -392, -14],
  [20.35, 1.055, -42, -56],
  [23.35, 1.055, -42, -56],
  [23.8, 1.2, -252, 0],
  [26.15, 1.2, -252, 0],
  [26.55, 1.0, 0, 0],
  [30.0, 1.0, 0, 0],
];

export const stateAt = (frame: number) => {
  const f = clamp(frame, 0, FRAMES - 1);
  const t = f / FPS;

  const ending = progress(t, 26.25, 26.95);
  const phoneOn = t >= 2.25;

  // Phone active clip kind
  let kind: ClipKind = t < 5.3 ? 'night' : t < 11.45 ? 'ramen' : t < 15.45 ? 'dog' : 'disco';
  if (t >= 10.65 && t < 11.45) kind = 'dog';
  if (t >= 11.45 && t < 12.15) kind = 'disco';
  if (t >= 12.15 && t < 15.45) kind = 'dog';
  if (t >= 26.45) {
    kind = t < 27.15 ? 'night' : t < 27.85 ? 'ramen' : t < 28.5 ? 'dog' : 'disco';
  }

  // Dual cut + trash lift + magnetic ripple close
  const cutA = progress(t, 6.45, 6.65);
  const cutB = progress(t, 6.85, 7.05);
  const segLift = progress(t, 7.02, 7.45);
  const segInBin = progress(t, 7.35, 7.58);
  const rippleClose = progress(t, 7.9, 8.22);

  // Full-canvas RGB glitch at Glitch transition
  const glitchIntensity =
    t >= 11.42 && t <= 11.84 ? Math.sin(clamp((t - 11.42) / 0.42) * Math.PI) : 0;

  // Text typing + typo ('前方高能预等') + Ctrl+Z stomp -> fixed ('前方高能预警')
  let captionText = '';
  let hasTypo = false;
  if (t >= 12.2) {
    if (t < 13.55) {
      const len = Math.floor(clamp((t - 12.2) / 1.15) * 6);
      captionText = '前方高能预等'.slice(0, len);
      hasTypo = len >= 6;
    } else if (t < 14.32) {
      captionText = '前方高能预等';
      hasTypo = true;
    } else if (t < 14.58) {
      captionText = '前方高能预';
      hasTypo = false;
    } else {
      captionText = '前方高能预警';
      hasTypo = false;
    }
  }

  // Right-panel sliders with Saturation nuclear overdrive!
  const flash = 0.7 * progress(t, 15.85, 16.55);
  const satUp = progress(t, 16.75, 17.25);
  const satDown = progress(t, 18.18, 18.55);
  const satOverdrive = t >= 17.12 && t < 18.32;
  const overdriveFactor = satOverdrive
    ? Math.min(progress(t, 17.05, 17.25), 1 - progress(t, 18.15, 18.35))
    : 0;
  const saturation =
    t < 16.75 ? 1.0 : t < 18.18 ? lerp(1.0, 2.85, satUp) : lerp(2.85, 1.1, satDown);
  const punch = 0.6 * progress(t, 18.75, 19.55);

  // Export 0..98% -> STALL 99.9% -> 99.999% -> BONK! -> Done!
  let exportPhase: 'idle' | 'rendering' | 'stall999' | 'stall99999' | 'done' = 'idle';
  let exportPct = 0;
  if (t >= 23.95 && t < 24.82) {
    exportPhase = 'rendering';
    exportPct = Math.min(98, Math.round(easeOutCubic((t - 23.95) / 0.87) * 98));
  } else if (t >= 24.82 && t < 25.35) {
    exportPhase = 'stall999';
    exportPct = 99.9;
  } else if (t >= 25.35 && t < 26.02) {
    exportPhase = 'stall99999';
    exportPct = 99.999;
  } else if (t >= 26.02) {
    exportPhase = 'done';
    exportPct = 100;
  }

  // Playhead timeline seconds (0..10.4)
  const editingPosition =
    t < 5.0
      ? 0
      : t < 8.35
        ? lerp(2.4, 4.4, progress(t, 5.0, 8.35))
        : t < 11.85
          ? lerp(2.4, 6.2, progress(t, 8.35, 11.85))
          : t < 15.55
            ? lerp(5.7, 7.2, progress(t, 11.85, 15.55))
            : t < 23.65
              ? lerp(7.2, 10.4, progress(t, 15.55, 23.65))
              : 10.4;

  // Screen shake on high-impact comedy gags (哐当 / Ctrl+Z stomp / BONK!)
  let shakeX = 0;
  let shakeY = 0;
  const addShake = (hitT: number, dur: number, amp: number) => {
    if (t >= hitT && t < hitT + dur) {
      const decay = 1 - (t - hitT) / dur;
      shakeX += Math.sin(f * 2.9) * amp * decay;
      shakeY += Math.cos(f * 3.7) * amp * decay;
    }
  };
  addShake(7.52, 0.28, 5); // 哐当!
  addShake(14.08, 0.24, 6); // Ctrl+Z stomp!
  addShake(25.68, 0.34, 11); // BONK!

  // Camera target at current t
  const next = SHOTS.findIndex((k) => k[0] > t);
  const a = SHOTS[Math.max(0, next === -1 ? SHOTS.length - 1 : next - 1)];
  const b = SHOTS[next < 0 ? SHOTS.length - 1 : next];
  const m = progress(t, a[0], b[0]);

  return {
    frame: f,
    t,
    boilSeed: (Math.floor(f / 3) % 4) + 1,
    phoneOn,
    kind,
    cutA,
    cutB,
    segLift,
    segInBin,
    rippleClose,
    glitchIntensity,
    captionText,
    hasTypo,
    ending,
    editingPosition,
    tab: (t < 8.4 ? 0 : t < 11.9 ? 1 : 2) as 0 | 1 | 2,
    zoom: lerp(a[1], b[1], m),
    focusX: lerp(a[2], b[2], m),
    focusY: lerp(a[3], b[3], m),
    flash,
    saturation,
    satOverdrive,
    overdriveFactor,
    punch,
    exportPhase,
    exportPct,
    shakeX,
    shakeY,
  };
};

export type TheaterState = ReturnType<typeof stateAt>;

/** Deterministic causal rolling-window camera smoother (zero jumps, reversible) */
export const cameraAt = (frame: number): { zoom: number; x: number; y: number } => {
  const cur = clamp(frame, 0, FRAMES - 1);
  const from = Math.max(0, cur - 11);
  let z = 0;
  let x = 0;
  let y = 0;
  let sum = 0;
  for (let f = from; f <= cur; f++) {
    const w = f - from + 1;
    const s = stateAt(f);
    z += s.zoom * w;
    x += s.focusX * w;
    y += s.focusY * w;
    sum += w;
  }
  return { zoom: z / sum, x: x / sum, y: y / sum };
};
