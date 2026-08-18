/**
 * NEON SYNTHWAVE POMODORO — a complete, self-contained single-file website.
 * Every byte of CSS and JS lives inside this one HTML document, so it can be
 * saved to disk and opened directly in any browser with zero dependencies.
 * The app shell serves this exact string (via srcDoc) and offers it as a download.
 */
export const TIMER_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>25:00 · FOCUS — Neon Pomodoro</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='46' r='38' fill='%23ff2d95'/%3E%3Crect y='52' width='100' height='5' fill='%2314002b'/%3E%3Crect y='64' width='100' height='7' fill='%2314002b'/%3E%3Crect y='80' width='100' height='9' fill='%2314002b'/%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Monoton&family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;600;700&display=swap" rel="stylesheet" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --pink: #ff2d95; --pink-soft: #ff7ac1;
    --cyan: #00f0ff; --cyan-soft: #8df6ff;
    --bg-0: #07000f; --bg-1: #14002b;
    --accent: var(--pink); --accent-2: var(--cyan);
    --grid-line: rgba(255, 45, 149, 0.42);
    --ink: #f6ecff;
  }
  body[data-mode="break"] {
    --accent: var(--cyan); --accent-2: var(--pink);
    --grid-line: rgba(0, 240, 255, 0.42);
  }
  html { height: 100%; }
  body {
    min-height: 100dvh; display: flex; flex-direction: column;
    font-family: 'Rajdhani', 'Segoe UI', sans-serif; color: var(--ink);
    background: linear-gradient(180deg, #05000c 0%, #150027 34%, #34085e 55%, #1b0336 58%, #0b0018 100%);
    overflow-x: hidden;
  }
  button { font-family: inherit; }

  /* ============ SYNTHWAVE SCENE ============ */
  .scene { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .stars span { position: absolute; border-radius: 50%; background: #fff; animation: twinkle 3s ease-in-out infinite; }
  @keyframes twinkle {
    0%, 100% { opacity: 0.12; transform: scale(0.75); }
    50% { opacity: 0.95; transform: scale(1.2); }
  }
  .sun {
    position: absolute; left: 50%; top: 58%;
    width: min(52vmin, 430px); height: min(52vmin, 430px);
    transform: translate(-50%, -52%); border-radius: 50%;
    background: linear-gradient(180deg, #ffd319 0%, #ff901f 28%, #ff2975 60%, #b026ff 100%);
    box-shadow: 0 0 70px 18px rgba(255, 41, 117, 0.4), 0 0 190px 60px rgba(176, 38, 255, 0.28);
    animation: sunFloat 11s ease-in-out infinite;
  }
  .sun::after {
    content: ""; position: absolute; inset: 0; border-radius: 50%;
    background: repeating-linear-gradient(180deg, transparent 0 11px, #1b0336 11px 17px);
    -webkit-mask-image: linear-gradient(180deg, transparent 42%, #000 78%);
    mask-image: linear-gradient(180deg, transparent 42%, #000 78%);
  }
  @keyframes sunFloat {
    0%, 100% { transform: translate(-50%, -52%); }
    50% { transform: translate(-50%, -55%); }
  }
  .horizon-cover { position: absolute; left: 0; right: 0; top: 58%; bottom: 0; background: linear-gradient(180deg, #1e0440 0%, #0b0018 72%); }
  .grid-floor {
    position: absolute; left: -35%; right: -35%; top: 58%; height: 78%;
    background-image:
      linear-gradient(90deg, var(--grid-line) 2px, transparent 2px),
      linear-gradient(180deg, var(--grid-line) 2px, transparent 2px);
    background-size: 58px 44px;
    transform: perspective(380px) rotateX(58deg);
    transform-origin: 50% 0%;
    animation: gridMove 2.4s linear infinite;
    -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0,0,0,0.85) 34%, transparent 96%);
    mask-image: linear-gradient(180deg, #000 0%, rgba(0,0,0,0.85) 34%, transparent 96%);
  }
  @keyframes gridMove { from { background-position: 0 0; } to { background-position: 0 44px; } }
  .floor-side-fade {
    position: absolute; left: 0; right: 0; top: 58%; bottom: 0;
    background: linear-gradient(90deg, #0b0018 0%, transparent 20%, transparent 80%, #0b0018 100%);
  }
  .horizon {
    position: absolute; left: 0; right: 0; top: calc(58% - 1px); height: 3px;
    background: linear-gradient(90deg, transparent 4%, var(--cyan) 30%, #fff 50%, var(--pink) 72%, transparent 96%);
    box-shadow: 0 0 22px 3px rgba(255, 45, 149, 0.65), 0 0 60px 10px rgba(0, 240, 255, 0.35);
    animation: horizonGlow 4s ease-in-out infinite;
  }
  @keyframes horizonGlow { 0%, 100% { opacity: 0.82; } 50% { opacity: 1; } }
  .scanlines {
    position: fixed; inset: 0; z-index: 25; pointer-events: none;
    background: repeating-linear-gradient(180deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 3px);
    animation: scanFlicker 4s linear infinite;
  }
  @keyframes scanFlicker { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.4; } }
  .vignette {
    position: fixed; inset: 0; z-index: 24; pointer-events: none;
    background: radial-gradient(ellipse 120% 90% at 50% 45%, transparent 55%, rgba(2, 0, 8, 0.62) 100%);
  }
  .flashfx {
    position: fixed; inset: 0; z-index: 28; pointer-events: none; opacity: 0;
    background: radial-gradient(circle at 50% 58%, rgba(255, 45, 149, 0.55), rgba(0, 240, 255, 0.28) 42%, transparent 72%);
  }
  .flashfx.on { animation: flashFade 0.9s ease-out; }
  @keyframes flashFade { 0% { opacity: 0.95; } 100% { opacity: 0; } }

  /* ============ TOP BAR ============ */
  .topbar {
    position: relative; z-index: 2;
    display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
    padding: 1rem clamp(1rem, 4vw, 2.4rem);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  .brand { display: flex; align-items: baseline; gap: 0.7rem; }
  .brand-neon { font-weight: 700; letter-spacing: 0.42em; font-size: 0.95rem; color: var(--cyan); text-shadow: 0 0 12px rgba(0, 240, 255, 0.8); }
  .brand-word {
    font-family: 'Monoton', cursive; font-size: 1.25rem; letter-spacing: 0.04em;
    color: var(--pink); text-shadow: 0 0 10px rgba(255, 45, 149, 0.9), 0 0 30px rgba(255, 45, 149, 0.5);
  }
  .brand-tag { font-size: 0.66rem; letter-spacing: 0.3em; color: rgba(246, 236, 255, 0.4); }
  .top-right { display: flex; align-items: center; gap: 0.8rem; flex-wrap: wrap; }
  .modes { position: relative; display: flex; border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(9, 0, 22, 0.66); }
  .mode {
    flex: 1 1 auto; min-width: 8.5rem; padding: 0.55em 1.1em;
    background: none; border: 0; cursor: pointer; position: relative; z-index: 1;
    font-weight: 700; font-size: 0.82rem; letter-spacing: 0.24em; color: rgba(246, 236, 255, 0.5);
    transition: color 0.3s;
  }
  .mode.is-active { color: #0b0118; }
  .glider {
    position: absolute; top: 0; bottom: 0; left: 0; width: 50%; z-index: 0;
    background: linear-gradient(90deg, #ff2d95, #ff7ac1);
    box-shadow: 0 0 18px rgba(255, 45, 149, 0.55);
    transition: transform 0.38s cubic-bezier(0.65, 0, 0.25, 1), background 0.38s, box-shadow 0.38s;
  }
  body[data-mode="break"] .glider {
    transform: translateX(100%);
    background: linear-gradient(90deg, #8df6ff, #00f0ff);
    box-shadow: 0 0 18px rgba(0, 240, 255, 0.55);
  }
  .snd {
    background: rgba(9, 0, 22, 0.66); border: 1px solid rgba(255, 255, 255, 0.16);
    color: rgba(246, 236, 255, 0.6); cursor: pointer;
    padding: 0.55em 1em; font-weight: 700; font-size: 0.72rem; letter-spacing: 0.22em;
    transition: color 0.2s, border-color 0.2s, box-shadow 0.2s;
  }
  .snd:hover { color: var(--cyan); border-color: var(--cyan); box-shadow: 0 0 14px rgba(0, 240, 255, 0.35); }
  .snd[aria-pressed="false"] { color: rgba(246, 236, 255, 0.32); text-decoration: line-through; }

  /* ============ CONSOLE ============ */
  .console {
    position: relative; z-index: 2; flex: 1;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: clamp(1rem, 2.6vh, 1.7rem); padding: clamp(1rem, 3vh, 2rem) 1rem; text-align: center;
  }
  .status-line {
    font-weight: 600; font-size: clamp(0.82rem, 1.6vw, 1.02rem);
    letter-spacing: 0.34em; text-transform: uppercase;
    color: var(--accent-2); text-shadow: 0 0 16px rgba(255, 255, 255, 0.15);
    transition: color 0.4s;
  }
  .cursor {
    display: inline-block; width: 0.55em; height: 1em; margin-left: 0.5em;
    background: var(--accent-2); vertical-align: -0.12em; animation: blink 1.1s steps(2, start) infinite;
  }
  @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }

  .timer-frame {
    position: relative;
    padding: clamp(1.4rem, 4vh, 2.6rem) clamp(1.8rem, 7vw, 4.5rem);
    background: linear-gradient(180deg, rgba(13, 1, 28, 0.78), rgba(20, 0, 40, 0.55));
    border: 1px solid rgba(255, 45, 149, 0.32);
    clip-path: polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px);
    box-shadow: 0 0 34px rgba(176, 38, 255, 0.16);
    transition: box-shadow 0.5s, border-color 0.5s;
  }
  body[data-mode="break"] .timer-frame { border-color: rgba(0, 240, 255, 0.32); }
  body[data-state="running"] .timer-frame { box-shadow: 0 0 60px rgba(255, 45, 149, 0.3); }
  body[data-state="running"][data-mode="break"] .timer-frame { box-shadow: 0 0 60px rgba(0, 240, 255, 0.28); }
  .corner { position: absolute; width: 20px; height: 20px; border: 2px solid var(--accent-2); filter: drop-shadow(0 0 6px var(--accent-2)); transition: border-color 0.4s; }
  .corner.tl { top: 6px; left: 6px; border-right: 0; border-bottom: 0; }
  .corner.tr { top: 6px; right: 6px; border-left: 0; border-bottom: 0; }
  .corner.bl { bottom: 6px; left: 6px; border-right: 0; border-top: 0; }
  .corner.br { bottom: 6px; right: 6px; border-left: 0; border-top: 0; }

  .time {
    font-family: 'Orbitron', monospace; font-weight: 900;
    font-size: clamp(3.4rem, 15vw, 10rem); line-height: 1; letter-spacing: 0.05em;
    color: #fff; font-variant-numeric: tabular-nums;
    text-shadow: 0 0 6px rgba(255, 255, 255, 0.6), 0 0 18px var(--accent), 0 0 44px var(--accent), 0 0 95px var(--accent);
    transition: opacity 0.4s;
  }
  body[data-state="running"] .time { animation: glowPulse 2.4s ease-in-out infinite; }
  body[data-state="paused"] .time { opacity: 0.5; animation: none; }
  @keyframes glowPulse {
    0%, 100% { text-shadow: 0 0 6px rgba(255,255,255,0.55), 0 0 16px var(--accent), 0 0 40px var(--accent), 0 0 80px var(--accent); }
    50% { text-shadow: 0 0 12px rgba(255,255,255,0.95), 0 0 34px var(--accent), 0 0 75px var(--accent), 0 0 150px var(--accent); }
  }
  .mode-tag { margin-top: 0.9rem; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.5em; color: var(--accent); text-shadow: 0 0 12px var(--accent); transition: color 0.4s; }
  .progress { margin-top: 1.1rem; height: 7px; border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.06); overflow: hidden; }
  .progress i {
    display: block; height: 100%; width: 0%;
    background-image: linear-gradient(90deg, var(--cyan), var(--pink));
    box-shadow: 0 0 14px var(--accent);
    transition: width 0.25s linear;
  }
  body[data-state="running"] .progress i {
    background-image:
      linear-gradient(90deg, var(--cyan), var(--pink)),
      repeating-linear-gradient(115deg, rgba(255, 255, 255, 0.28) 0 9px, transparent 9px 18px);
    animation: stripes 0.7s linear infinite;
  }
  @keyframes stripes { from { background-position: 0 0, 0 0; } to { background-position: 0 0, 25px 0; } }

  .rounds { display: flex; align-items: center; gap: 1.1rem; }
  .diamonds { display: flex; gap: 14px; }
  .diamond { width: 11px; height: 11px; transform: rotate(45deg); border: 1px solid var(--accent); opacity: 0.55; transition: all 0.35s; }
  .diamond.lit { background: var(--accent); opacity: 1; box-shadow: 0 0 12px var(--accent), 0 0 26px var(--accent); }
  .cycle-info { font-size: 0.74rem; font-weight: 600; letter-spacing: 0.3em; color: rgba(246, 236, 255, 0.55); }

  /* ============ ARCADE KEYS ============ */
  .controls { display: flex; gap: clamp(0.7rem, 2vw, 1.2rem); flex-wrap: wrap; justify-content: center; }
  .key {
    --kc: var(--pink); --kglow: rgba(255, 45, 149, 0.5);
    position: relative; cursor: pointer; border: 1px solid var(--kc); color: var(--kc);
    padding: 0.9em 2.1em 0.8em; font-weight: 700; font-size: 1rem; letter-spacing: 0.26em;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0) 42%, rgba(0, 0, 0, 0.38));
    clip-path: polygon(11px 0, 100% 0, 100% calc(100% - 11px), calc(100% - 11px) 100%, 0 100%, 0 11px);
    box-shadow: 0 5px 0 rgba(0, 0, 0, 0.5);
    text-shadow: 0 0 10px var(--kglow);
    transition: transform 0.16s, box-shadow 0.25s, filter 0.25s, opacity 0.25s;
  }
  .key:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 7px 0 rgba(0, 0, 0, 0.5), 0 0 26px var(--kglow); filter: brightness(1.18); }
  .key:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0, 0, 0, 0.5), 0 0 18px var(--kglow); }
  .key:disabled { opacity: 0.3; cursor: not-allowed; filter: saturate(0.35); }
  .key:focus-visible { outline: 2px solid var(--cyan); outline-offset: 3px; }
  .key-pause { --kc: var(--cyan); --kglow: rgba(0, 240, 255, 0.5); }
  .key-reset { --kc: #cfc3e6; --kglow: rgba(207, 195, 230, 0.4); }
  .hints { font-size: 0.72rem; letter-spacing: 0.3em; color: rgba(246, 236, 255, 0.34); }
  .hints b { color: rgba(246, 236, 255, 0.62); font-weight: 700; }

  /* ============ TICKER ============ */
  .ticker { position: relative; z-index: 2; border-top: 1px solid rgba(255, 255, 255, 0.09); background: rgba(7, 0, 16, 0.72); overflow: hidden; padding: 0.55rem 0; }
  .ticker-track { display: flex; width: max-content; animation: tickerMove 30s linear infinite; }
  .ticker:hover .ticker-track { animation-play-state: paused; }
  .ticker-group { display: flex; white-space: nowrap; }
  .ticker-group span { font-weight: 600; font-size: 0.74rem; letter-spacing: 0.34em; padding: 0 1.4rem; color: var(--pink); opacity: 0.75; }
  .ticker-group span:nth-child(even) { color: var(--cyan); }
  @keyframes tickerMove { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  @media (max-width: 560px) {
    .brand-tag { display: none; }
    .mode { min-width: 7rem; letter-spacing: 0.14em; }
  }
  @media (prefers-reduced-motion: reduce) {
    .grid-floor, .sun, .ticker-track, .stars span, .horizon, .cursor, .scanlines { animation: none !important; }
    body[data-state="running"] .time { animation: none; }
    .progress i { animation: none !important; }
  }
</style>
</head>
<body data-mode="focus" data-state="idle">

<div class="scene" aria-hidden="true">
  <div class="stars" id="stars"></div>
  <div class="sun"></div>
  <div class="horizon-cover"></div>
  <div class="grid-floor"></div>
  <div class="floor-side-fade"></div>
  <div class="horizon"></div>
</div>
<div class="vignette" aria-hidden="true"></div>
<div class="scanlines" aria-hidden="true"></div>
<div class="flashfx" id="flashfx" aria-hidden="true"></div>

<header class="topbar">
  <div class="brand">
    <span class="brand-neon">NEON</span>
    <span class="brand-word">Pomodoro</span>
    <span class="brand-tag">EST · 1984</span>
  </div>
  <div class="top-right">
    <nav class="modes" aria-label="Timer mode">
      <span class="glider"></span>
      <button type="button" class="mode is-active" data-mode="focus">FOCUS · 25</button>
      <button type="button" class="mode" data-mode="break">BREAK · 5</button>
    </nav>
    <button type="button" class="snd" id="sndBtn" aria-pressed="true">SND ON</button>
  </div>
</header>

<main class="console">
  <p class="status-line"><span id="statusText">READY // PRESS START TO JACK IN</span><span class="cursor"></span></p>

  <div class="timer-frame">
    <span class="corner tl"></span><span class="corner tr"></span>
    <span class="corner bl"></span><span class="corner br"></span>
    <div class="time" id="time" role="timer">25:00</div>
    <div class="mode-tag" id="modeTag">DEEP WORK</div>
    <div class="progress" aria-hidden="true"><i id="progressFill"></i></div>
  </div>

  <div class="rounds">
    <div class="diamonds" id="diamonds">
      <span class="diamond"></span><span class="diamond"></span>
      <span class="diamond"></span><span class="diamond"></span>
    </div>
    <span class="cycle-info" id="cycleInfo">CYCLE 0/4 · TOTAL 0</span>
  </div>

  <div class="controls">
    <button type="button" class="key key-start" id="startBtn">START</button>
    <button type="button" class="key key-pause" id="pauseBtn" disabled>PAUSE</button>
    <button type="button" class="key key-reset" id="resetBtn">RESET</button>
  </div>

  <p class="hints"><b>SPACE</b> START/PAUSE&nbsp;&nbsp;·&nbsp;&nbsp;<b>R</b> RESET&nbsp;&nbsp;·&nbsp;&nbsp;<b>M</b> MODE</p>
</main>

<footer class="ticker" aria-hidden="true">
  <div class="ticker-track">
    <div class="ticker-group">
      <span>STAY FOCUSED //</span><span>25 MIN HEAT //</span><span>5 MIN COOLDOWN //</span><span>THE GRID REMEMBERS //</span>
      <span>NEON MINDSET //</span><span>NO REWIND //</span><span>RIDE THE SYNTH //</span><span>PRESS START //</span>
    </div>
    <div class="ticker-group">
      <span>STAY FOCUSED //</span><span>25 MIN HEAT //</span><span>5 MIN COOLDOWN //</span><span>THE GRID REMEMBERS //</span>
      <span>NEON MINDSET //</span><span>NO REWIND //</span><span>RIDE THE SYNTH //</span><span>PRESS START //</span>
    </div>
  </div>
</footer>

<script>
(function () {
  'use strict';
  var FOCUS_SECS = 25 * 60;
  var BREAK_SECS = 5 * 60;

  var body = document.body;
  var timeEl = document.getElementById('time');
  var fillEl = document.getElementById('progressFill');
  var statusEl = document.getElementById('statusText');
  var modeTagEl = document.getElementById('modeTag');
  var cycleEl = document.getElementById('cycleInfo');
  var flashEl = document.getElementById('flashfx');
  var startBtn = document.getElementById('startBtn');
  var pauseBtn = document.getElementById('pauseBtn');
  var resetBtn = document.getElementById('resetBtn');
  var sndBtn = document.getElementById('sndBtn');
  var modeBtns = Array.prototype.slice.call(document.querySelectorAll('.mode'));
  var diamonds = Array.prototype.slice.call(document.querySelectorAll('.diamond'));

  var state = { mode: 'focus', total: FOCUS_SECS, remaining: FOCUS_SECS, running: false, endAt: 0, completed: 0 };
  var ticker = null;
  var soundOn = true;
  var actx = null;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(s) { return pad(Math.floor(s / 60)) + ':' + pad(s % 60); }

  function getCtx() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) { try { actx = new AC(); } catch (e) { actx = null; } }
    }
    return actx;
  }
  function tone(freq, dur, delay, type, vol) {
    if (!soundOn) return;
    var a = getCtx();
    if (!a) return;
    if (a.state === 'suspended') a.resume();
    var t0 = a.currentTime + delay;
    var o = a.createOscillator();
    var g = a.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function click() { tone(1180, 0.07, 0, 'square', 0.045); }
  function chime(toBreak) {
    var seq = toBreak ? [523.25, 659.25, 783.99, 1046.5] : [783.99, 659.25, 523.25, 392.0];
    for (var i = 0; i < seq.length; i++) tone(seq[i], 0.2, i * 0.15, 'sawtooth', 0.055);
  }

  function statusText() {
    if (state.mode === 'focus') {
      if (state.running) return 'DEEP WORK // STAY ON THE GRID';
      if (state.remaining < state.total) return 'PAUSED // THE GRID WAITS';
      return 'READY // PRESS START TO JACK IN';
    }
    if (state.running) return 'RECHARGING // BREATHE IN NEON';
    if (state.remaining < state.total) return 'PAUSED // BREAK ON HOLD';
    return 'BREAK LOADED // 5 MINUTES OF CHILL';
  }

  function render() {
    timeEl.textContent = fmt(state.remaining);
    var elapsed = state.total - state.remaining;
    fillEl.style.width = Math.min(100, (elapsed / state.total) * 100) + '%';
    body.setAttribute('data-mode', state.mode);
    body.setAttribute('data-state', state.running ? 'running' : (elapsed > 0 ? 'paused' : 'idle'));
    statusEl.textContent = statusText();
    modeTagEl.textContent = state.mode === 'focus' ? 'DEEP WORK' : 'COOL DOWN';
    document.title = fmt(state.remaining) + (state.mode === 'focus' ? ' · FOCUS' : ' · BREAK') + ' — Neon Pomodoro';
    startBtn.disabled = state.running;
    pauseBtn.disabled = !state.running;
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].classList.toggle('is-active', modeBtns[i].getAttribute('data-mode') === state.mode);
    }
    var shown = state.completed % 4;
    if (shown === 0 && state.completed > 0 && state.mode === 'break') shown = 4;
    for (var d = 0; d < diamonds.length; d++) diamonds[d].classList.toggle('lit', d < shown);
    cycleEl.textContent = 'CYCLE ' + shown + '/4 · TOTAL ' + state.completed;
  }

  function stopTicker() { if (ticker) { clearInterval(ticker); ticker = null; } }
  function tick() {
    var rem = Math.max(0, Math.ceil((state.endAt - Date.now()) / 1000));
    if (rem !== state.remaining) { state.remaining = rem; render(); }
    if (rem <= 0) complete();
  }
  function start() {
    if (state.running || state.remaining <= 0) return;
    getCtx(); click();
    state.endAt = Date.now() + state.remaining * 1000;
    state.running = true;
    stopTicker();
    ticker = setInterval(tick, 200);
    render();
  }
  function pause() {
    if (!state.running) return;
    click();
    state.running = false;
    stopTicker();
    render();
  }
  function reset() {
    click();
    state.running = false;
    stopTicker();
    state.remaining = state.total;
    render();
  }
  function setMode(mode) {
    state.running = false;
    stopTicker();
    state.mode = mode;
    state.total = mode === 'focus' ? FOCUS_SECS : BREAK_SECS;
    state.remaining = state.total;
    click();
    render();
  }
  function flash() {
    flashEl.classList.remove('on');
    void flashEl.offsetWidth;
    flashEl.classList.add('on');
  }
  function complete() {
    state.running = false;
    stopTicker();
    var toBreak = state.mode === 'focus';
    if (toBreak) state.completed += 1;
    chime(toBreak);
    flash();
    state.mode = toBreak ? 'break' : 'focus';
    state.total = toBreak ? BREAK_SECS : FOCUS_SECS;
    state.remaining = state.total;
    render();
  }

  startBtn.addEventListener('click', start);
  pauseBtn.addEventListener('click', pause);
  resetBtn.addEventListener('click', reset);
  for (var i = 0; i < modeBtns.length; i++) {
    modeBtns[i].addEventListener('click', function (e) {
      setMode(e.currentTarget.getAttribute('data-mode'));
    });
  }
  sndBtn.addEventListener('click', function () {
    soundOn = !soundOn;
    sndBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    sndBtn.textContent = soundOn ? 'SND ON' : 'SND OFF';
    if (soundOn) click();
  });
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Space') { e.preventDefault(); if (state.running) { pause(); } else { start(); } }
    else if (e.code === 'KeyR') { reset(); }
    else if (e.code === 'KeyM') { setMode(state.mode === 'focus' ? 'break' : 'focus'); }
  });

  var starsEl = document.getElementById('stars');
  var frag = document.createDocumentFragment();
  for (var s = 0; s < 70; s++) {
    var st = document.createElement('span');
    var size = Math.random() * 1.8 + 0.8;
    st.style.width = size + 'px';
    st.style.height = size + 'px';
    st.style.left = (Math.random() * 100) + '%';
    st.style.top = (Math.random() * 54) + '%';
    st.style.animationDelay = (Math.random() * 4) + 's';
    st.style.animationDuration = (2 + Math.random() * 3.5) + 's';
    if (Math.random() > 0.82) st.style.background = Math.random() > 0.5 ? '#00f0ff' : '#ff7ac1';
    frag.appendChild(st);
  }
  starsEl.appendChild(frag);

  render();
})();
</script>
</body>
</html>`;
