(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants & Tuning
  // ---------------------------------------------------------------------------
  const WIDTH_SPECS = [
    { idx: 0, mm: 12, label: '12mm', color: '#f2c567', dark: '#7c5c1e', px: 38, shape: 'needle' },
    { idx: 1, mm: 18, label: '18mm', color: '#6fd4ae', dark: '#21614b', px: 54, shape: 'collar' },
    { idx: 2, mm: 24, label: '24mm', color: '#eb955d', dark: '#7a3d18', px: 70, shape: 'core' },
    { idx: 3, mm: 30, label: '30mm', color: '#8cc4eb', dark: '#275273', px: 86, shape: 'spool' },
    { idx: 4, mm: 36, label: '36mm', color: '#cf95e8', dark: '#592e6b', px: 102, shape: 'crown' },
  ];

  const LEVELS = [
    {
      id: 0,
      badge: 'STAGE 1 / 5',
      name: 'Tutorial Grove',
      cols: 4,
      rows: 3,
      quota: 5,
      budget: 22,
      integrity: 3,
      maxParts: 2,
      bins: [0, 1, 2, 3],
      startCol: 1,
      startRow: 1,
      startWidth: 1,
      allowedWidths: [0, 1, 2, 3],
      sporesWakeAfterSorted: 2,
      hasGuideBeam: true,
      initialSpores: [
        {
          id: 'w_spore',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 0,
          interval: 3.3,
          telegraph: 1.25,
          activeFromStart: false,
        },
        {
          id: 'e_alcove',
          type: 'alcove',
          col: 4,
          row: 1,
          activeFromStart: true,
        },
      ],
      initialQueue: [1, 2, 0, 3, 1, 2, 0, 3],
    },
    {
      id: 1,
      badge: 'STAGE 2 / 5',
      name: 'Biolume Hollow',
      cols: 4,
      rows: 3,
      quota: 6,
      budget: 20,
      integrity: 3,
      maxParts: 2,
      bins: [2, 0, 3, 1],
      startCol: 1,
      startRow: 2,
      startWidth: 0,
      allowedWidths: [0, 1, 2, 3],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'hollow_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.6,
          telegraph: 1.1,
          activeFromStart: true,
        },
        {
          id: 'e_alcove',
          type: 'alcove',
          col: 4,
          row: 1,
          activeFromStart: true,
        },
      ],
      initialQueue: [2, 0, 3, 1, 3, 2, 1, 0],
    },
    {
      id: 2,
      badge: 'STAGE 3 / 5',
      name: 'Spore Convergence',
      cols: 5,
      rows: 3,
      quota: 7,
      budget: 20,
      integrity: 3,
      maxParts: 3,
      bins: [3, 0, 4, 1, 2],
      startCol: 2,
      startRow: 2,
      startWidth: 2,
      allowedWidths: [0, 1, 2, 3, 4],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'west_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 1,
          interval: 2.35,
          telegraph: 1.0,
          activeFromStart: true,
        },
        {
          id: 'east_patrol',
          type: 'patrol',
          path: [
            { col: 5, row: 1 },
            { col: 4, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 4, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.6,
          telegraph: 1.0,
          activeFromStart: true,
        },
        {
          id: 'bloom_stalker',
          type: 'bloom',
          targets: [
            { col: 0, row: 2 },
            { col: 4, row: 2 },
            { col: 0, row: 0 },
            { col: 4, row: 0 },
          ],
          targetIdx: 0,
          interval: 3.9,
          telegraph: 1.45,
          activeFromStart: true,
        },
      ],
      initialQueue: [4, 1, 3, 0, 2, 4, 1, 3, 2, 0, 4],
    },
    {
      id: 3,
      badge: 'STAGE 4 / 5',
      name: 'Velvet Abyss',
      cols: 5,
      rows: 3,
      quota: 8,
      budget: 18,
      integrity: 3,
      maxParts: 3,
      bins: [4, 2, 0, 3, 1],
      startCol: 2,
      startRow: 2,
      startWidth: 0,
      allowedWidths: [0, 1, 2, 3, 4],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'west_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.05,
          telegraph: 0.95,
          activeFromStart: true,
        },
        {
          id: 'east_patrol',
          type: 'patrol',
          path: [
            { col: 5, row: 1 },
            { col: 4, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 4, row: 1 },
          ],
          pathIdx: 1,
          interval: 2.25,
          telegraph: 0.95,
          activeFromStart: true,
        },
        {
          id: 'bloom_stalker',
          type: 'bloom',
          targets: [
            { col: 0, row: 2 },
            { col: 4, row: 2 },
            { col: 1, row: 0 },
            { col: 3, row: 0 },
          ],
          targetIdx: 1,
          interval: 3.3,
          telegraph: 1.3,
          activeFromStart: true,
        },
      ],
      initialQueue: [3, 0, 4, 2, 1, 4, 0, 3, 2, 1],
    },
    {
      id: 4,
      badge: 'STAGE 5 / 5',
      name: 'Elder Mycelium',
      cols: 5,
      rows: 3,
      quota: 9,
      budget: 18,
      integrity: 2,
      maxParts: 3,
      bins: [1, 4, 2, 0, 3],
      startCol: 2,
      startRow: 2,
      startWidth: 2,
      allowedWidths: [0, 1, 2, 3, 4],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'west_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 1,
          interval: 1.85,
          telegraph: 0.9,
          activeFromStart: true,
        },
        {
          id: 'east_patrol',
          type: 'patrol',
          path: [
            { col: 5, row: 1 },
            { col: 4, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 4, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.05,
          telegraph: 0.9,
          activeFromStart: true,
        },
        {
          id: 'bloom_stalker',
          type: 'bloom',
          targets: [
            { col: 0, row: 2 },
            { col: 4, row: 2 },
            { col: 0, row: 0 },
            { col: 4, row: 0 },
          ],
          targetIdx: 2,
          interval: 2.9,
          telegraph: 1.2,
          activeFromStart: true,
        },
      ],
      initialQueue: [4, 2, 0, 3, 1, 4, 3, 1, 2, 0],
    },
  ];

  // Logical scene coordinate system (responsive aspect fit inside full-bleed canvas)
  const SCENE_W = 1280;
  const SCENE_H = 720;

  // ---------------------------------------------------------------------------
  // Procedural Web Audio Engine
  // ---------------------------------------------------------------------------
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensure() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    toggle() {
      this.muted = !this.muted;
      return this.muted;
    }

    tone(freq, dur, type = 'sine', vol = 0.08, endFreq = null, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(25, endFreq), t + dur);
      }
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    drive() {
      this.tone(165, 0.085, 'triangle', 0.055, 220);
      this.tone(82, 0.07, 'sine', 0.04, 65);
    }

    jawTick(widthIdx) {
      const base = 320 + widthIdx * 68;
      this.tone(base, 0.055, 'square', 0.025, base * 1.12);
      this.tone(base * 2, 0.04, 'sine', 0.03, base * 1.8);
    }

    exactClamp() {
      this.tone(523.25, 0.14, 'triangle', 0.085, 523.25);
      this.tone(659.25, 0.18, 'sine', 0.075, 659.25, 0.055);
      this.tone(783.99, 0.22, 'sine', 0.06, 783.99, 0.11);
    }

    exactSort() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.tone(n, 0.26, 'triangle', 0.075, n * 1.005, i * 0.06);
      });
    }

    mismatch() {
      this.tone(155, 0.16, 'sawtooth', 0.06, 98);
      this.tone(112, 0.18, 'square', 0.035, 84, 0.04);
    }

    sporeWarn() {
      this.tone(140, 0.22, 'sine', 0.03, 195);
    }

    sporeWake() {
      this.tone(110, 0.55, 'sawtooth', 0.045, 72);
      this.tone(220, 0.45, 'triangle', 0.04, 150, 0.08);
    }

    sporeHit() {
      this.tone(92, 0.32, 'sawtooth', 0.1, 38);
      this.tone(210, 0.2, 'square', 0.05, 64, 0.02);
    }

    stageClear() {
      const chord = [392.0, 493.88, 587.33, 783.99, 987.77];
      chord.forEach((n, i) => {
        this.tone(n, 0.55, 'triangle', 0.07, n, i * 0.075);
      });
    }

    gameOver() {
      this.tone(261.63, 0.3, 'triangle', 0.07, 220);
      this.tone(207.65, 0.35, 'triangle', 0.065, 174.61, 0.18);
      this.tone(146.83, 0.55, 'sawtooth', 0.045, 98, 0.38);
    }
  }

  // ---------------------------------------------------------------------------
  // Utility Helpers
  // ---------------------------------------------------------------------------
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  // ---------------------------------------------------------------------------
  // Main Game Engine
  // ---------------------------------------------------------------------------
  class MyceliumCaliperGame {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.sound = new SoundEngine();

      this.mode = 'menu'; // menu | playing | levelClear | victory | gameOver
      this.levelIndex = 0;
      this.level = LEVELS[0];

      // Responsive transform
      this.dpr = 1;
      this.viewW = 1280;
      this.viewH = 720;
      this.scale = 1;
      this.offsetX = 0;
      this.offsetY = 0;

      // Ambient scene elements
      this.time = 0;
      this.lastFrame = 0;
      this.motes = [];
      this.mushrooms = [];
      this.roots = [];
      this.bgCanvas = null;

      // Game state
      this.score = 0;
      this.totalRefunds = 0;
      this.totalScoreRun = 0;
      this.sortedCount = 0;
      this.moveBudget = 22;
      this.maxBudget = 22;
      this.integrity = 3;
      this.maxIntegrity = 3;
      this.cycleSteps = 0;
      this.cycleOrigin = { col: 1, row: 1, width: 1 };
      this.streak = 0;
      this.stageRefunds = 0;
      this.stageExactCount = 0;
      this.stageMistakes = 0;
      this.sporesAwake = false;
      this.hitFlash = 0;
      this.invulnTimer = 0;
      this.shakeMag = 0;
      this.refundFlashTimer = 0;
      this.bannerTimer = 0;

      // Player vehicle state
      this.player = {
        col: 1,
        row: 1,
        x: 640,
        y: 360,
        jawWidth: 1,
        displayGap: WIDTH_SPECS[1].px,
        clampAnim: 0,
        recoilX: 0,
        recoilY: 0,
        trail: [],
      };

      // Entities
      this.parts = []; // active incoming parts on row 0
      this.carriedPart = null;
      this.partQueue = [];
      this.partIdSeq = 1;
      this.spores = [];
      this.particles = [];
      this.floaters = [];
      this.pulses = [];
      this.hoverNode = null;

      // UI refs
      this.ui = {
        hudTop: document.getElementById('hud-top'),
        hudBottom: document.getElementById('hud-bottom'),
        stageLabel: document.getElementById('hud-stage-label'),
        stageName: document.getElementById('hud-stage-name'),
        quotaPips: document.getElementById('hud-quota-pips'),
        quotaText: document.getElementById('hud-quota-text'),
        budgetPlate: document.getElementById('hud-budget-plate'),
        cycleSteps: document.getElementById('hud-cycle-steps'),
        moves: document.getElementById('hud-moves'),
        movesBar: document.getElementById('hud-moves-bar'),
        movesMax: document.getElementById('hud-moves-max'),
        integrityPips: document.getElementById('hud-integrity-pips'),
        score: document.getElementById('hud-score'),
        jawScale: document.getElementById('jaw-scale'),
        actionBtn: document.getElementById('btn-action'),
        actionLabel: document.getElementById('action-label'),
        statusPill: document.getElementById('hud-status-pill'),
        muteBtn: document.getElementById('btn-mute'),
        overlayMenu: document.getElementById('overlay-menu'),
        overlayResult: document.getElementById('overlay-result'),
        resultBadge: document.getElementById('result-badge'),
        resultTitle: document.getElementById('result-title'),
        resultSubtitle: document.getElementById('result-subtitle'),
        resultStats: document.getElementById('result-stats'),
        resultPrimary: document.getElementById('btn-result-primary'),
        resultSecondary: document.getElementById('btn-result-secondary'),
        phaseBanner: document.getElementById('phase-banner'),
      };

      this.initAmbientScene();
      this.buildBackgroundTexture();
      this.bindEvents();
      this.resize();
      this.loadLevel(0, false);

      this.lastFrame = performance.now();
      requestAnimationFrame((ts) => this.loop(ts));
    }

    // -------------------------------------------------------------------------
    // Geometry / Grid Layout
    // -------------------------------------------------------------------------
    getGridMetrics() {
      const cols = this.level.cols;
      const cellX = cols === 4 ? 210 : 170;
      const cellY = 152;
      const totalW = (cols - 1) * cellX;
      const startX = SCENE_W / 2 - totalW / 2;
      const rowY = [208, 360, 514];
      return { cols, cellX, cellY, startX, rowY };
    }

    nodeToScene(col, row) {
      const m = this.getGridMetrics();
      const x = m.startX + col * m.cellX;
      const y = m.rowY[clamp(row, 0, 2)];
      return { x, y };
    }

    sceneToClient(x, y) {
      return {
        x: this.offsetX + x * this.scale,
        y: this.offsetY + y * this.scale,
      };
    }

    clientToScene(cx, cy) {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: (cx - rect.left - this.offsetX) / this.scale,
        y: (cy - rect.top - this.offsetY) / this.scale,
      };
    }

    // -------------------------------------------------------------------------
    // Ambient Background Generation
    // -------------------------------------------------------------------------
    initAmbientScene() {
      this.motes = [];
      for (let i = 0; i < 42; i++) {
        this.motes.push({
          x: Math.random() * SCENE_W,
          y: Math.random() * SCENE_H,
          r: 1.2 + Math.random() * 2.8,
          vy: 8 + Math.random() * 14,
          phase: Math.random() * Math.PI * 2,
          sway: 10 + Math.random() * 18,
          hue: Math.random() > 0.45 ? 'amber' : 'teal',
          alpha: 0.25 + Math.random() * 0.48,
        });
      }

      this.mushrooms = [
        { x: 96, y: 632, w: 92, h: 120, tilt: -0.1, glow: 'amber' },
        { x: 162, y: 660, w: 54, h: 72, tilt: 0.14, glow: 'teal' },
        { x: 1185, y: 626, w: 104, h: 132, tilt: 0.08, glow: 'amber' },
        { x: 1110, y: 665, w: 58, h: 78, tilt: -0.16, glow: 'teal' },
        { x: 84, y: 245, w: 48, h: 40, tilt: 0.48, glow: 'teal' },
        { x: 1202, y: 262, w: 50, h: 44, tilt: -0.45, glow: 'amber' },
      ];

      this.roots = [];
      for (let i = 0; i < 14; i++) {
        const x = 40 + (i / 13) * (SCENE_W - 80) + (Math.random() - 0.5) * 40;
        const len = 58 + Math.random() * 88;
        this.roots.push({
          x,
          len,
          bend: (Math.random() - 0.5) * 46,
          width: 2 + Math.random() * 3.5,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    buildBackgroundTexture() {
      const off = document.createElement('canvas');
      off.width = SCENE_W;
      off.height = SCENE_H;
      const g = off.getContext('2d');

      // Deep subterranean loam base gradient
      const bg = g.createRadialGradient(SCENE_W / 2, SCENE_H * 0.46, 90, SCENE_W / 2, SCENE_H * 0.5, 760);
      bg.addColorStop(0, '#271e18');
      bg.addColorStop(0.5, '#19130f');
      bg.addColorStop(1, '#0c0907');
      g.fillStyle = bg;
      g.fillRect(0, 0, SCENE_W, SCENE_H);

      // Subtle layered rock grain speckles
      for (let i = 0; i < 2400; i++) {
        const x = Math.random() * SCENE_W;
        const y = Math.random() * SCENE_H;
        const r = 0.6 + Math.random() * 1.8;
        g.fillStyle = i % 3 === 0 ? 'rgba(218, 178, 120, 0.032)' : 'rgba(0, 0, 0, 0.16)';
        g.fillRect(x, y, r, r);
      }

      // Faint background mycelial webbing
      g.save();
      g.lineCap = 'round';
      for (let i = 0; i < 22; i++) {
        const sx = Math.random() * SCENE_W;
        const sy = Math.random() * SCENE_H;
        g.strokeStyle = i % 2 === 0 ? 'rgba(212, 168, 92, 0.05)' : 'rgba(79, 209, 165, 0.04)';
        g.lineWidth = 1 + Math.random() * 1.8;
        g.beginPath();
        g.moveTo(sx, sy);
        let cx = sx;
        let cy = sy;
        for (let s = 0; s < 5; s++) {
          cx += (Math.random() - 0.5) * 160;
          cy += (Math.random() - 0.5) * 120;
          g.quadraticCurveTo(
            cx + (Math.random() - 0.5) * 60,
            cy + (Math.random() - 0.5) * 60,
            cx,
            cy
          );
        }
        g.stroke();
      }
      g.restore();

      // Framed subterranean cavern arches (top + sides)
      g.save();
      g.fillStyle = '#110c09';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(SCENE_W, 0);
      g.lineTo(SCENE_W, 138);
      g.quadraticCurveTo(1110, 96, 980, 120);
      g.quadraticCurveTo(640, 42, 300, 118);
      g.quadraticCurveTo(170, 94, 0, 144);
      g.closePath();
      g.fill();

      // Left & right earthen cliff silhouettes
      g.fillStyle = '#100c09';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(84, 0);
      g.quadraticCurveTo(54, 180, 72, 340);
      g.quadraticCurveTo(32, 500, 92, SCENE_H);
      g.lineTo(0, SCENE_H);
      g.closePath();
      g.fill();

      g.beginPath();
      g.moveTo(SCENE_W, 0);
      g.lineTo(SCENE_W - 84, 0);
      g.quadraticCurveTo(SCENE_W - 50, 195, SCENE_W - 76, 355);
      g.quadraticCurveTo(SCENE_W - 36, 515, SCENE_W - 94, SCENE_H);
      g.lineTo(SCENE_W, SCENE_H);
      g.closePath();
      g.fill();

      // Soft rim light along cavern chamber floor
      const floorGrad = g.createLinearGradient(0, 560, 0, SCENE_H);
      floorGrad.addColorStop(0, 'rgba(18, 13, 10, 0)');
      floorGrad.addColorStop(0.5, 'rgba(16, 12, 9, 0.72)');
      floorGrad.addColorStop(1, 'rgba(9, 6, 4, 0.96)');
      g.fillStyle = floorGrad;
      g.fillRect(0, 560, SCENE_W, SCENE_H - 560);
      g.restore();

      // Brass measurement frame border etched faintly behind grid
      g.save();
      g.strokeStyle = 'rgba(212, 180, 124, 0.14)';
      g.lineWidth = 1.5;
      roundRectPath(g, 92, 118, SCENE_W - 184, 488, 28);
      g.stroke();
      g.restore();

      this.bgCanvas = off;
    }

    // -------------------------------------------------------------------------
    // Level Management
    // -------------------------------------------------------------------------
    loadLevel(idx, enterPlaying = true) {
      this.levelIndex = clamp(idx, 0, LEVELS.length - 1);
      this.level = LEVELS[this.levelIndex];

      this.sortedCount = 0;
      this.moveBudget = this.level.budget;
      this.maxBudget = this.level.budget;
      this.integrity = this.level.integrity;
      this.maxIntegrity = this.level.integrity;
      this.cycleSteps = 0;
      this.streak = 0;
      this.stageRefunds = 0;
      this.stageExactCount = 0;
      this.stageMistakes = 0;
      this.sporesAwake = this.level.sporesWakeAfterSorted === 0;
      this.hitFlash = 0;
      this.invulnTimer = 0;
      this.shakeMag = 0;
      this.refundFlashTimer = 0;
      this.bannerTimer = 0;
      this.ui.phaseBanner.classList.add('hidden');

      if (this.levelIndex === 0) {
        this.totalScoreRun = 0;
        this.totalRefunds = 0;
      }
      this.score = this.levelIndex === 0 ? 0 : this.totalScoreRun;

      const startPos = this.nodeToScene(this.level.startCol, this.level.startRow);
      this.player.col = this.level.startCol;
      this.player.row = this.level.startRow;
      this.player.x = startPos.x;
      this.player.y = startPos.y;
      this.player.jawWidth = this.level.startWidth;
      this.player.displayGap = WIDTH_SPECS[this.level.startWidth].px;
      this.player.clampAnim = 0;
      this.player.recoilX = 0;
      this.player.recoilY = 0;
      this.player.trail = [];

      this.cycleOrigin = {
        col: this.player.col,
        row: this.player.row,
        width: this.player.jawWidth,
      };

      this.parts = [];
      this.carriedPart = null;
      this.particles = [];
      this.floaters = [];
      this.pulses = [];
      this.partQueue = [...this.level.initialQueue];

      // Initialize dormant spore dead-ends
      this.spores = this.level.initialSpores.map((s) => {
        if (s.type === 'patrol') {
          const p = s.path[s.pathIdx];
          const pos = this.nodeToScene(p.col, p.row);
          return {
            ...s,
            col: p.col,
            row: p.row,
            x: pos.x,
            y: pos.y,
            timer: s.interval,
            warned: false,
            nextCol: p.col,
            nextRow: p.row,
            awake: s.activeFromStart,
            pulsePhase: Math.random() * Math.PI * 2,
          };
        }
        if (s.type === 'bloom') {
          const p = s.targets[s.targetIdx];
          const pos = this.nodeToScene(p.col, p.row);
          return {
            ...s,
            col: p.col,
            row: p.row,
            x: pos.x,
            y: pos.y,
            timer: s.interval,
            warned: false,
            nextIdx: (s.targetIdx + 1) % s.targets.length,
            awake: s.activeFromStart,
            bloomAlpha: 0.9,
            pulsePhase: Math.random() * Math.PI * 2,
          };
        }
        // Static flanking alcove dead-end
        const pos = this.nodeToScene(s.col, s.row);
        return {
          ...s,
          x: pos.x,
          y: pos.y,
          awake: s.activeFromStart,
          pulsePhase: Math.random() * Math.PI * 2,
        };
      });

      this.refillIncomingParts();
      this.buildJawScaleButtons();
      this.updateHUD();

      if (enterPlaying) {
        this.mode = 'playing';
        this.ui.overlayMenu.classList.add('hidden');
        this.ui.overlayResult.classList.add('hidden');
        this.ui.hudTop.classList.remove('hidden');
        this.ui.hudBottom.classList.remove('hidden');
        if (this.levelIndex === 0) {
          this.showBanner('CALIBRATE JAWS TO MATCH · SORT EXACT FOR STEP REFUND', 'teal', 3.8);
        } else {
          this.showBanner('HIGH-PRESSURE FINALE · MOVING SPORE DEAD-ENDS ACTIVE', 'spore', 3.4);
        }
      }
    }

    buildJawScaleButtons() {
      const container = this.ui.jawScale;
      container.innerHTML = '';
      this.level.allowedWidths.forEach((wIdx) => {
        const spec = WIDTH_SPECS[wIdx];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jaw-tick';
        btn.dataset.width = String(wIdx);
        btn.textContent = spec.label;
        btn.title = `Set jaws to ${spec.label} (Key ${wIdx + 1})`;
        btn.addEventListener('click', () => {
          if (this.mode !== 'playing') return;
          this.setJawWidth(wIdx);
        });
        container.appendChild(btn);
      });
    }

    nextQueuedWidth() {
      if (this.partQueue.length === 0) {
        const pool = this.level.allowedWidths;
        return pool[Math.floor(Math.random() * pool.length)];
      }
      return this.partQueue.shift();
    }

    refillIncomingParts() {
      const remainingNeeded = this.level.quota - this.sortedCount - (this.carriedPart ? 1 : 0);
      while (this.parts.length < Math.min(this.level.maxParts, Math.max(0, remainingNeeded))) {
        const occupied = new Set(this.parts.map((p) => p.col));
        // Avoid spawning on top of an active bloom spore
        const sporeCols = new Set(
          this.spores
            .filter((s) => s.awake && s.row === 0 && s.col >= 0 && s.col < this.level.cols)
            .map((s) => s.col)
        );
        const candidates = [];
        for (let c = 0; c < this.level.cols; c++) {
          if (!occupied.has(c) && !sporeCols.has(c)) candidates.push(c);
        }
        if (candidates.length === 0) break;

        // Pick a well-spaced column
        const col = candidates[Math.floor(Math.random() * candidates.length)];
        const width = this.nextQueuedWidth();
        const targetPos = this.nodeToScene(col, 0);
        this.parts.push({
          id: this.partIdSeq++,
          col,
          originCol: col,
          width,
          dropOffset: -90,
          x: targetPos.x,
          y: targetPos.y - 90,
          bobPhase: Math.random() * Math.PI * 2,
        });
      }
    }

    // -------------------------------------------------------------------------
    // Player Actions & Rules
    // -------------------------------------------------------------------------
    spendSteps(count) {
      this.moveBudget = Math.max(0, this.moveBudget - count);
      this.cycleSteps += count;
    }

    checkOutOfMoves() {
      const canRescueSort =
        this.carriedPart &&
        this.carriedPart.exactClamp &&
        this.player.row === 2 &&
        this.level.bins[this.player.col] === this.carriedPart.width;

      if (this.moveBudget <= 0 && this.mode === 'playing' && !canRescueSort) {
        this.triggerDefeat('OUT OF MOVES', 'Your hyphae-network move budget ran dry. Exact matches refund your steps!');
      } else if (canRescueSort && this.moveBudget <= 0 && this.mode === 'playing') {
        this.addFloater(this.player.x, this.player.y - 54, 'LAST STEP! PRESS SPACE TO REFUND', '#7df5cc', 13);
      }
    }

    moveBy(dc, dr) {
      if (this.mode !== 'playing') return;
      const nc = this.player.col + dc;
      const nr = this.player.row + dr;
      if (nc < 0 || nc >= this.level.cols || nr < 0 || nr >= this.level.rows) {
        // Subtle bump feedback against cavern boundary
        this.player.recoilX = dc * 10;
        this.player.recoilY = dr * 10;
        this.sound.mismatch();
        return;
      }

      const prevCol = this.player.col;
      const prevRow = this.player.row;

      // Check collision with active dormant spore dead-end
      const hitSpore = this.getActiveSporeAt(nc, nr);
      if (hitSpore) {
        this.player.recoilX = dc * 20;
        this.player.recoilY = dr * 20;
        this.onSporeHit(hitSpore, prevCol, prevRow);
        return;
      }

      this.player.col = nc;
      this.player.row = nr;
      this.spendSteps(1);
      this.sound.drive();

      const from = this.nodeToScene(prevCol, prevRow);
      const to = this.nodeToScene(nc, nr);
      this.spawnPulse(from.x, from.y, to.x, to.y, '#e8a849');
      this.spawnBurst(to.x, to.y, '#e8a849', 5, 70);

      this.updateHUD();
      this.checkOutOfMoves();
    }

    adjustJaw(delta) {
      if (this.mode !== 'playing') return;
      const maxW = this.level.allowedWidths.length - 1;
      const target = clamp(this.player.jawWidth + delta, 0, maxW);
      if (target === this.player.jawWidth) return;
      this.setJawWidth(target);
    }

    setJawWidth(targetWidth) {
      if (this.mode !== 'playing') return;
      const maxW = this.level.allowedWidths.length - 1;
      const target = clamp(targetWidth, 0, maxW);
      const stepDiff = Math.abs(target - this.player.jawWidth);
      if (stepDiff === 0) return;

      // Charge exact notch distance
      this.player.jawWidth = target;
      this.spendSteps(stepDiff);
      this.sound.jawTick(target);

      const spec = WIDTH_SPECS[target];
      this.spawnBurst(this.player.x, this.player.y - 24, spec.color, 4, 55);
      this.updateHUD();
      this.checkOutOfMoves();
    }

    performAction() {
      if (this.mode !== 'playing') return;

      // Row 0 & empty-handed -> Clamp incoming part
      if (!this.carriedPart && this.player.row === 0) {
        const partIdx = this.parts.findIndex((p) => p.col === this.player.col);
        if (partIdx === -1) {
          this.addFloater(this.player.x, this.player.y - 44, 'NO PART HERE', '#c7b8a0', 13);
          this.sound.mismatch();
          return;
        }
        const part = this.parts[partIdx];
        this.player.clampAnim = 1;

        if (this.player.jawWidth === part.width) {
          // EXACT CLAMP!
          this.parts.splice(partIdx, 1);
          this.carriedPart = {
            ...part,
            exactClamp: true,
          };
          this.sound.exactClamp();
          const spec = WIDTH_SPECS[part.width];
          this.spawnBurst(this.player.x, this.player.y - 26, '#4fd1a5', 16, 140);
          this.addFloater(this.player.x, this.player.y - 62, `EXACT LOCK · ${spec.label}`, '#7df5cc', 15);
          this.refillIncomingParts();
          this.updateHUD();
          return;
        }

        // Wrong jaw width -> Penalty & directional feedback!
        const dir = this.player.jawWidth < part.width ? 'TOO NARROW  ▸ WIDER' : 'TOO WIDE  ◂ NARROWER';
        this.stageMistakes += 1;
        this.streak = 0;
        this.spendSteps(1);
        this.shakeMag = Math.max(this.shakeMag, 6);
        this.sound.mismatch();
        this.spawnBurst(this.player.x, this.player.y - 28, '#df5b76', 10, 110);
        this.addFloater(this.player.x, this.player.y - 60, `${dir} (-1)`, '#ff93a9', 14);
        this.updateHUD();
        this.checkOutOfMoves();
        return;
      }

      // Row 2 & carrying -> Deposit / Sort into bin
      if (this.carriedPart && this.player.row === 2) {
        const binWidth = this.level.bins[this.player.col];
        const part = this.carriedPart;
        const binPos = this.nodeToScene(this.player.col, 2);

        if (binWidth === part.width && part.exactClamp) {
          // EXACT MATCH SORT -> Refund optimal steps spent on this cycle!
          const optimal =
            Math.abs(part.originCol - this.cycleOrigin.col) +
            Math.abs(0 - this.cycleOrigin.row) +
            Math.abs(part.width - this.cycleOrigin.width) +
            Math.abs(this.player.col - part.originCol) +
            Math.abs(2 - 0);

          const rawRefund = Math.min(this.cycleSteps, optimal);
          const before = this.moveBudget;
          this.moveBudget = Math.min(this.maxBudget, this.moveBudget + rawRefund);
          const actualRefund = this.moveBudget - before;

          this.carriedPart = null;
          this.sortedCount += 1;
          this.stageExactCount += 1;
          this.streak += 1;
          this.stageRefunds += rawRefund;
          this.totalRefunds += rawRefund;

          const pts = 200 + this.streak * 50 + rawRefund * 15;
          this.score += pts;

          // Reset cycle tracking from new position & width
          this.cycleSteps = 0;
          this.cycleOrigin = {
            col: this.player.col,
            row: this.player.row,
            width: this.player.jawWidth,
          };

          this.refundFlashTimer = 0.65;
          this.player.clampAnim = 1;
          this.sound.exactSort();
          this.spawnBurst(binPos.x, binPos.y + 18, '#4fd1a5', 22, 175);
          this.spawnBurst(binPos.x, binPos.y + 12, '#f2c567', 12, 130);

          const refundLabel =
            actualRefund > 0
              ? `EXACT MATCH! +${actualRefund} REFUND`
              : `EXACT MATCH! +${pts}`;
          this.addFloater(binPos.x, binPos.y - 54, refundLabel, '#7df5cc', 17);

          // In Level 1, wake up cycling dormant spore dead-ends after 2 sorts
          if (
            !this.sporesAwake &&
            this.level.sporesWakeAfterSorted > 0 &&
            this.sortedCount >= this.level.sporesWakeAfterSorted
          ) {
            this.sporesAwake = true;
            this.spores.forEach((s) => {
              s.awake = true;
              if (s.type === 'patrol') s.timer = 1.6;
            });
            this.sound.sporeWake();
            this.showBanner('SPORE DEAD-ENDS AWAKENING — STEER CLEAR!', 'spore', 3.4);
          }

          if (this.sortedCount >= this.level.quota) {
            this.triggerStageClear();
          } else {
            this.refillIncomingParts();
          }
          this.updateHUD();
          return;
        }

        // WRONG CHUTE -> 0 refund, part scrapped!
        this.carriedPart = null;
        this.stageMistakes += 1;
        this.streak = 0;
        this.spendSteps(1);
        this.cycleSteps = 0;
        this.cycleOrigin = {
          col: this.player.col,
          row: this.player.row,
          width: this.player.jawWidth,
        };
        this.shakeMag = Math.max(this.shakeMag, 9);
        this.hitFlash = 0.45;
        this.sound.mismatch();
        this.spawnBurst(binPos.x, binPos.y + 10, '#df5b76', 16, 135);
        this.addFloater(binPos.x, binPos.y - 54, 'WRONG CHUTE · 0 REFUND', '#ff8aa1', 15);
        this.refillIncomingParts();
        this.updateHUD();
        this.checkOutOfMoves();
        return;
      }

      // Friendly contextual nudge when pressing Space on Row 1
      if (!this.carriedPart) {
        this.addFloater(this.player.x, this.player.y - 48, 'DRIVE UP TO A PART ↑', '#e8c98a', 13);
      } else {
        const targetCol = this.level.bins.indexOf(this.carriedPart.width);
        const targetLabel = WIDTH_SPECS[this.carriedPart.width].label;
        const dir = targetCol < this.player.col ? '◂' : targetCol > this.player.col ? '▸' : '↓';
        this.addFloater(
          this.player.x,
          this.player.y - 48,
          `SORT TO ${targetLabel} BIN ${dir}`,
          '#7df5cc',
          13
        );
      }
    }

    getActiveSporeAt(col, row) {
      for (const s of this.spores) {
        if (!s.awake) continue;
        if (s.type === 'patrol' && s.col === col && s.row === row) return s;
        if (s.type === 'bloom' && s.col === col && s.row === row) return s;
      }
      return null;
    }

    onSporeHit(spore, fallbackCol, fallbackRow) {
      if (this.invulnTimer > 0 || this.mode !== 'playing') return;

      this.invulnTimer = 1.0;
      this.integrity = Math.max(0, this.integrity - 1);
      this.moveBudget = Math.max(0, this.moveBudget - 2);
      this.streak = 0;
      this.stageMistakes += 1;
      this.hitFlash = 0.7;
      this.shakeMag = 14;
      this.sound.sporeHit();

      const pos = this.nodeToScene(this.player.col, this.player.row);
      this.spawnBurst(spore.x, spore.y, '#df5b76', 24, 185);
      this.addFloater(pos.x, pos.y - 62, 'SPORE HIT · −1 HULL  −2 STEPS', '#ff7b96', 15);

      // Push player to a safe node if currently standing on the spore
      if (this.player.col === spore.col && this.player.row === spore.row) {
        const candidates = [
          { col: fallbackCol, row: fallbackRow },
          { col: this.player.col, row: 0 },
          { col: this.player.col, row: 2 },
          { col: this.player.col - 1, row: this.player.row },
          { col: this.player.col + 1, row: this.player.row },
        ];
        for (const c of candidates) {
          if (
            c.col >= 0 &&
            c.col < this.level.cols &&
            c.row >= 0 &&
            c.row < this.level.rows &&
            !this.getActiveSporeAt(c.col, c.row)
          ) {
            this.player.col = c.col;
            this.player.row = c.row;
            break;
          }
        }
      }

      this.updateHUD();
      if (this.integrity <= 0) {
        this.triggerDefeat(
          'SPORE OVERLOAD',
          'Dormant spore dead-ends compromised your caliper hull. Watch the pulsing arrow telegraphs!'
        );
      } else {
        this.checkOutOfMoves();
      }
    }

    // -------------------------------------------------------------------------
    // Win / Lose States
    // -------------------------------------------------------------------------
    triggerStageClear() {
      const budgetBonus = this.moveBudget * 25;
      this.score += budgetBonus;
      this.totalScoreRun = this.score;
      this.sound.stageClear();

      const isFinal = this.levelIndex === LEVELS.length - 1;
      this.mode = isFinal ? 'victory' : 'levelClear';

      this.ui.resultBadge.textContent = isFinal ? 'EXPEDITION COMPLETE' : `STAGE ${this.levelIndex + 1} COMPLETE`;
      this.ui.resultBadge.classList.remove('fail');
      this.ui.resultTitle.textContent = isFinal ? 'Elder Mycelium Mastered!' : `${this.level.name} Cleared`;
      this.ui.resultSubtitle.textContent = isFinal
        ? 'All 5 hyphae-network chambers calibrated under strict move tolerance.'
        : `Advance to Stage ${this.levelIndex + 2}: ${LEVELS[this.levelIndex + 1].name}.`;

      this.ui.resultStats.innerHTML = `
        <div class="stat-box"><span class="stat-label">PARTS SORTED</span><span class="stat-val accent">${this.sortedCount}/${this.level.quota}</span></div>
        <div class="stat-box"><span class="stat-label">STEPS REFUNDED</span><span class="stat-val accent">+${this.stageRefunds}</span></div>
        <div class="stat-box"><span class="stat-label">MOVES LEFT</span><span class="stat-val">${this.moveBudget}/${this.maxBudget}</span></div>
        <div class="stat-box"><span class="stat-label">TOTAL SCORE</span><span class="stat-val">${this.score}</span></div>
      `;

      this.ui.resultPrimary.textContent = isFinal ? 'Play Again' : `Enter Stage ${this.levelIndex + 2}`;
      this.ui.resultSecondary.textContent = 'Replay Stage';
      this.ui.overlayResult.classList.remove('hidden');
    }

    triggerDefeat(badgeText, reason) {
      this.mode = 'gameOver';
      this.sound.gameOver();
      this.ui.resultBadge.textContent = badgeText;
      this.ui.resultBadge.classList.add('fail');
      this.ui.resultTitle.textContent = 'Calibration Aborted';
      this.ui.resultSubtitle.textContent = reason;

      this.ui.resultStats.innerHTML = `
        <div class="stat-box"><span class="stat-label">PARTS SORTED</span><span class="stat-val">${this.sortedCount}/${this.level.quota}</span></div>
        <div class="stat-box"><span class="stat-label">EXACT REFUNDS</span><span class="stat-val accent">+${this.stageRefunds}</span></div>
        <div class="stat-box"><span class="stat-label">INTEGRITY</span><span class="stat-val">${this.integrity}/${this.maxIntegrity}</span></div>
        <div class="stat-box"><span class="stat-label">SCORE</span><span class="stat-val">${this.score}</span></div>
      `;

      this.ui.resultPrimary.textContent = 'Instant Restart (R)';
      this.ui.resultSecondary.textContent = 'Try Stage 1';
      this.ui.overlayResult.classList.remove('hidden');
    }

    showBanner(text, variant = 'spore', duration = 3.0) {
      const el = this.ui.phaseBanner;
      el.textContent = text;
      el.classList.remove('hidden', 'teal');
      if (variant === 'teal') el.classList.add('teal');
      this.bannerTimer = duration;
    }

    // -------------------------------------------------------------------------
    // HUD Updates
    // -------------------------------------------------------------------------
    updateHUD() {
      this.ui.stageLabel.textContent = this.level.badge;
      this.ui.stageName.textContent = this.level.name;

      // Quota pips
      let pipsHtml = '';
      for (let i = 0; i < this.level.quota; i++) {
        pipsHtml += `<span class="quota-pip${i < this.sortedCount ? ' filled' : ''}"></span>`;
      }
      this.ui.quotaPips.innerHTML = pipsHtml;
      this.ui.quotaText.textContent = `${this.sortedCount}/${this.level.quota}`;

      // Move budget
      this.ui.moves.textContent = String(this.moveBudget);
      this.ui.movesMax.textContent = `/${this.maxBudget}`;
      this.ui.cycleSteps.textContent = `CYCLE: ${this.cycleSteps}`;
      const pct = clamp((this.moveBudget / this.maxBudget) * 100, 0, 100);
      this.ui.movesBar.style.width = `${pct}%`;
      this.ui.budgetPlate.classList.toggle('low', this.moveBudget <= 6);

      // Integrity pips
      let intHtml = '';
      for (let i = 0; i < this.maxIntegrity; i++) {
        intHtml += `<span class="integrity-pip${i < this.integrity ? ' alive' : ''}"></span>`;
      }
      this.ui.integrityPips.innerHTML = intHtml;

      // Score
      this.ui.score.textContent = String(this.score);

      // Jaw ticks
      const partHere = !this.carriedPart && this.player.row === 0
        ? this.parts.find((p) => p.col === this.player.col)
        : null;
      const nearbyPart = !this.carriedPart
        ? this.parts.find((p) => p.col === this.player.col)
        : null;

      this.ui.jawScale.querySelectorAll('.jaw-tick').forEach((btn) => {
        const w = Number(btn.dataset.width);
        btn.classList.toggle('active', w === this.player.jawWidth);
        btn.classList.toggle('exact-target', Boolean(nearbyPart && w === nearbyPart.width));
      });

      // Action lever & status readout
      const lever = this.ui.actionBtn;
      const pill = this.ui.statusPill;
      lever.classList.remove('ready-exact', 'ready-mismatch');
      pill.classList.remove('exact', 'warn');

      if (this.carriedPart) {
        const binW = this.level.bins[this.player.col];
        const targetLabel = WIDTH_SPECS[this.carriedPart.width].label;
        if (this.player.row === 2 && binW === this.carriedPart.width) {
          this.ui.actionLabel.textContent = `SORT ${targetLabel}`;
          lever.classList.add('ready-exact');
          pill.textContent = 'EXACT CHUTE · +REFUND';
          pill.classList.add('exact');
        } else if (this.player.row === 2) {
          this.ui.actionLabel.textContent = 'WRONG BIN';
          lever.classList.add('ready-mismatch');
          pill.textContent = `NEED ${targetLabel} CHUTE`;
          pill.classList.add('warn');
        } else {
          this.ui.actionLabel.textContent = 'CARRYING';
          pill.textContent = `LOCKED ${targetLabel} → CHUTE`;
          pill.classList.add('exact');
        }
      } else if (partHere) {
        const pLabel = WIDTH_SPECS[partHere.width].label;
        if (this.player.jawWidth === partHere.width) {
          this.ui.actionLabel.textContent = `CLAMP ${pLabel}`;
          lever.classList.add('ready-exact');
          pill.textContent = `EXACT FIT · ${pLabel}`;
          pill.classList.add('exact');
        } else {
          const hint = this.player.jawWidth < partHere.width ? 'WIDER ▸' : '◂ NARROWER';
          this.ui.actionLabel.textContent = 'MISMATCH';
          lever.classList.add('ready-mismatch');
          pill.textContent = `${hint} (${pLabel})`;
          pill.classList.add('warn');
        }
      } else {
        this.ui.actionLabel.textContent = 'CLAMP';
        if (nearbyPart && nearbyPart.width === this.player.jawWidth) {
          pill.textContent = `CALIBRATED · DRIVE UP ↑`;
          pill.classList.add('exact');
        } else if (nearbyPart) {
          pill.textContent = `PART ABOVE: ${WIDTH_SPECS[nearbyPart.width].label}`;
        } else {
          pill.textContent = this.sporesAwake ? 'SPORES ACTIVE' : 'TUTORIAL CALM';
        }
      }
    }

    // -------------------------------------------------------------------------
    // Simulation Update
    // -------------------------------------------------------------------------
    update(dt) {
      this.time += dt;

      // Ambient motes
      for (const m of this.motes) {
        m.y -= m.vy * dt;
        if (m.y < -16) {
          m.y = SCENE_H + 16;
          m.x = Math.random() * SCENE_W;
        }
      }

      // Smooth timers
      if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt * 2.2);
      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      if (this.shakeMag > 0) this.shakeMag = Math.max(0, this.shakeMag - dt * 36);
      if (this.refundFlashTimer > 0) {
        this.refundFlashTimer = Math.max(0, this.refundFlashTimer - dt);
        this.ui.budgetPlate.classList.add('refund-flash');
      } else {
        this.ui.budgetPlate.classList.remove('refund-flash');
      }
      if (this.bannerTimer > 0) {
        this.bannerTimer -= dt;
        if (this.bannerTimer <= 0) this.ui.phaseBanner.classList.add('hidden');
      }

      // Idle live animation on menu screen
      if (this.mode === 'menu') {
        const targetPos = this.nodeToScene(1.5, 1);
        this.player.x = targetPos.x + Math.sin(this.time * 0.7) * 90;
        this.player.y = targetPos.y + Math.sin(this.time * 1.3) * 14;
        const w = 1.5 + Math.sin(this.time * 0.9) * 1.2;
        this.player.displayGap = lerp(38, 88, clamp(w / 3, 0, 1));
        this.updateParticles(dt);
        return;
      }

      // Smooth player vehicle glide & vernier jaw spring
      const targetNode = this.nodeToScene(this.player.col, this.player.row);
      const prevX = this.player.x;
      const prevY = this.player.y;
      const ease = 1 - Math.exp(-15 * dt);
      this.player.x = lerp(this.player.x, targetNode.x + this.player.recoilX, ease);
      this.player.y = lerp(this.player.y, targetNode.y + this.player.recoilY, ease);
      this.player.recoilX = lerp(this.player.recoilX, 0, 1 - Math.exp(-14 * dt));
      this.player.recoilY = lerp(this.player.recoilY, 0, 1 - Math.exp(-14 * dt));

      const targetGap = WIDTH_SPECS[this.player.jawWidth].px;
      this.player.displayGap = lerp(this.player.displayGap, targetGap, 1 - Math.exp(-18 * dt));
      if (this.player.clampAnim > 0) this.player.clampAnim = Math.max(0, this.player.clampAnim - dt * 4.2);

      if (Math.hypot(this.player.x - prevX, this.player.y - prevY) > 1.2) {
        this.player.trail.push({ x: this.player.x, y: this.player.y, alpha: 0.45 });
        if (this.player.trail.length > 10) this.player.trail.shift();
      }
      for (const tr of this.player.trail) tr.alpha -= dt * 1.8;
      this.player.trail = this.player.trail.filter((t) => t.alpha > 0.02);

      // Incoming part drop animation
      for (const p of this.parts) {
        const dest = this.nodeToScene(p.col, 0);
        p.x = dest.x;
        p.dropOffset = lerp(p.dropOffset, 0, 1 - Math.exp(-10 * dt));
        p.y = dest.y + p.dropOffset + Math.sin(this.time * 2.4 + p.bobPhase) * 3.2;
      }

      // Update dormant spore dead-ends during gameplay
      if (this.mode === 'playing') {
        this.updateSpores(dt);
      }

      this.updateParticles(dt);
    }

    updateSpores(dt) {
      for (const s of this.spores) {
        s.pulsePhase += dt * 3.2;

        if (s.type === 'patrol') {
          const dest = this.nodeToScene(s.col, s.row);
          s.x = lerp(s.x, dest.x, 1 - Math.exp(-10 * dt));
          s.y = lerp(s.y, dest.y, 1 - Math.exp(-10 * dt));

          if (!s.awake) continue;

          s.timer -= dt;
          const nextIdx = (s.pathIdx + 1) % s.path.length;
          const nextNode = s.path[nextIdx];
          s.nextCol = nextNode.col;
          s.nextRow = nextNode.row;

          if (s.timer <= s.telegraph && !s.warned) {
            s.warned = true;
            this.sound.sporeWarn();
          }

          if (s.timer <= 0) {
            // Avoid stacking directly onto another active patrol spore
            const occupied = this.spores.some(
              (o) => o !== s && o.awake && o.type === 'patrol' && o.col === nextNode.col && o.row === nextNode.row
            );
            if (!occupied) {
              s.pathIdx = nextIdx;
              s.col = nextNode.col;
              s.row = nextNode.row;
            }
            s.timer = s.interval;
            s.warned = false;

            if (s.col === this.player.col && s.row === this.player.row) {
              this.onSporeHit(s, this.cycleOrigin.col, this.cycleOrigin.row);
            }
          }
        } else if (s.type === 'bloom') {
          if (!s.awake) continue;
          s.timer -= dt;
          if (s.timer <= s.telegraph && !s.warned) {
            s.warned = true;
            // Choose next target that isn't the player's only required bin or occupied by a part
            let chosenIdx = s.nextIdx;
            for (let k = 0; k < s.targets.length; k++) {
              const candIdx = (s.targetIdx + 1 + k) % s.targets.length;
              const cand = s.targets[candIdx];
              const hasPart = cand.row === 0 && this.parts.some((p) => p.col === cand.col);
              const isNeededBin =
                cand.row === 2 && this.carriedPart && this.level.bins[cand.col] === this.carriedPart.width;
              if (!hasPart && !isNeededBin) {
                chosenIdx = candIdx;
                break;
              }
            }
            s.nextIdx = chosenIdx;
            const nt = s.targets[chosenIdx];
            s.nextCol = nt.col;
            s.nextRow = nt.row;
            this.sound.sporeWarn();
          }
          if (s.timer <= 0) {
            s.targetIdx = s.nextIdx;
            const t = s.targets[s.targetIdx];
            s.col = t.col;
            s.row = t.row;
            const pos = this.nodeToScene(t.col, t.row);
            s.x = pos.x;
            s.y = pos.y;
            s.bloomAlpha = 0.2;
            s.timer = s.interval;
            s.warned = false;
            this.spawnBurst(s.x, s.y, '#c94b67', 10, 80);

            if (s.col === this.player.col && s.row === this.player.row) {
              this.onSporeHit(s, this.player.col, 1);
            }
          }
          s.bloomAlpha = lerp(s.bloomAlpha || 1, 1, 1 - Math.exp(-8 * dt));
        }
      }
    }

    updateParticles(dt) {
      for (const p of this.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life -= dt;
      }
      this.particles = this.particles.filter((p) => p.life > 0);

      for (const f of this.floaters) {
        f.y -= f.vy * dt;
        f.life -= dt;
      }
      this.floaters = this.floaters.filter((f) => f.life > 0);

      for (const pu of this.pulses) {
        pu.t += dt * 3.4;
      }
      this.pulses = this.pulses.filter((pu) => pu.t < 1);
    }

    spawnBurst(x, y, color, count = 10, speed = 110) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const mag = speed * (0.35 + Math.random() * 0.75);
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * mag,
          vy: Math.sin(ang) * mag,
          r: 2 + Math.random() * 3.2,
          color,
          life: 0.35 + Math.random() * 0.35,
          maxLife: 0.7,
        });
      }
    }

    addFloater(x, y, text, color = '#ffe5b0', size = 14) {
      this.floaters.push({ x, y, text, color, size, vy: 36, life: 1.25, maxLife: 1.25 });
    }

    spawnPulse(x1, y1, x2, y2, color) {
      this.pulses.push({ x1, y1, x2, y2, color, t: 0 });
    }

    // -------------------------------------------------------------------------
    // Rendering
    // -------------------------------------------------------------------------
    render() {
      const ctx = this.ctx;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      // Full-bleed dark earthen backdrop
      ctx.fillStyle = '#0c0907';
      ctx.fillRect(0, 0, this.viewW, this.viewH);

      // Camera shake offset
      const sx = this.shakeMag > 0.2 ? (Math.random() - 0.5) * this.shakeMag : 0;
      const sy = this.shakeMag > 0.2 ? (Math.random() - 0.5) * this.shakeMag : 0;

      ctx.translate(this.offsetX + sx, this.offsetY + sy);
      ctx.scale(this.scale, this.scale);

      // 1. Pre-rendered cavern background texture
      if (this.bgCanvas) ctx.drawImage(this.bgCanvas, 0, 0);

      // 2. Living subterranean grove (roots + glowing mushrooms)
      this.renderAmbientGrove(ctx);

      // 3. Hyphae-network caliper rail array
      this.renderHyphaeNetwork(ctx);

      // 4. Hover path preview
      if (this.mode === 'playing' && this.hoverNode) {
        this.renderHoverPreview(ctx);
      }

      // 5. Sorting bins (Row 2)
      this.renderSortingBins(ctx);

      // 6. Incoming parts & caliper cradles (Row 0)
      this.renderIncomingParts(ctx);

      // 7. Calibration alignment hairlines (when lined up under/at a part)
      if (this.mode === 'playing') {
        this.renderCalibrationGuides(ctx);
      }

      // 8. Rail pulse effects
      for (const pu of this.pulses) {
        const px = lerp(pu.x1, pu.x2, pu.t);
        const py = lerp(pu.y1, pu.y2, pu.t);
        ctx.save();
        ctx.fillStyle = pu.color;
        ctx.globalAlpha = (1 - pu.t) * 0.9;
        ctx.beginPath();
        ctx.arc(px, py, 6 * (1 - pu.t * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 9. Dormant spore dead-ends
      this.renderSpores(ctx);

      // 10. Player vehicle: Mycelium Caliper
      this.renderCaliperVehicle(ctx);

      // 11. Particles & floating callouts
      this.renderParticlesAndFloaters(ctx);

      // 12. Hit vignette flash
      if (this.hitFlash > 0.02) {
        ctx.save();
        const vf = ctx.createRadialGradient(SCENE_W / 2, SCENE_H / 2, 200, SCENE_W / 2, SCENE_H / 2, 760);
        vf.addColorStop(0, 'rgba(223, 91, 118, 0)');
        vf.addColorStop(1, `rgba(223, 91, 118, ${this.hitFlash * 0.42})`);
        ctx.fillStyle = vf;
        ctx.fillRect(0, 0, SCENE_W, SCENE_H);
        ctx.restore();
      }

      ctx.restore();
    }

    renderAmbientGrove(ctx) {
      // Swaying hanging mycelial roots
      ctx.save();
      ctx.lineCap = 'round';
      for (const r of this.roots) {
        const sway = Math.sin(this.time * 0.9 + r.phase) * 7;
        ctx.strokeStyle = 'rgba(72, 54, 38, 0.65)';
        ctx.lineWidth = r.width;
        ctx.beginPath();
        ctx.moveTo(r.x, 22);
        ctx.quadraticCurveTo(r.x + r.bend * 0.5 + sway * 0.5, r.len * 0.55, r.x + r.bend + sway, r.len);
        ctx.stroke();

        // Bioluminescent root tip dewdrop
        ctx.fillStyle = 'rgba(242, 197, 103, 0.45)';
        ctx.beginPath();
        ctx.arc(r.x + r.bend + sway, r.len, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Background glowing mushrooms
      for (const m of this.mushrooms) {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.tilt);
        const breathe = 0.85 + Math.sin(this.time * 1.4 + m.x * 0.02) * 0.15;
        const glowColor = m.glow === 'amber' ? `rgba(242, 180, 83, ${0.14 * breathe})` : `rgba(79, 209, 165, ${0.13 * breathe})`;
        const g = ctx.createRadialGradient(0, -m.h * 0.65, 6, 0, -m.h * 0.65, m.w * 1.35);
        g.addColorStop(0, glowColor);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, -m.h * 0.65, m.w * 1.35, 0, Math.PI * 2);
        ctx.fill();

        // Stalk
        ctx.fillStyle = '#3b2f24';
        ctx.beginPath();
        ctx.moveTo(-m.w * 0.12, 0);
        ctx.quadraticCurveTo(-m.w * 0.08, -m.h * 0.45, -m.w * 0.09, -m.h * 0.65);
        ctx.lineTo(m.w * 0.09, -m.h * 0.65);
        ctx.quadraticCurveTo(m.w * 0.08, -m.h * 0.45, m.w * 0.14, 0);
        ctx.closePath();
        ctx.fill();

        // Glowing underside gills
        ctx.fillStyle = m.glow === 'amber' ? 'rgba(242, 197, 103, 0.48)' : 'rgba(79, 209, 165, 0.44)';
        ctx.beginPath();
        ctx.ellipse(0, -m.h * 0.62, m.w * 0.48, m.h * 0.11, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cap
        ctx.fillStyle = m.glow === 'amber' ? '#523420' : '#233b35';
        ctx.beginPath();
        ctx.ellipse(0, -m.h * 0.66, m.w * 0.52, m.h * 0.28, 0, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Floating spore motes
      for (const mo of this.motes) {
        const mx = mo.x + Math.sin(this.time * 0.8 + mo.phase) * mo.sway;
        ctx.fillStyle = mo.hue === 'amber'
          ? `rgba(246, 206, 118, ${mo.alpha})`
          : `rgba(105, 224, 184, ${mo.alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(mx, mo.y, mo.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    renderHyphaeNetwork(ctx) {
      const m = this.getGridMetrics();

      // Label row strata subtly along upper-left edge of chamber frame
      ctx.save();
      ctx.font = '700 9.5px ui-monospace, Menlo, monospace';
      ctx.fillStyle = 'rgba(212, 180, 124, 0.44)';
      ctx.textAlign = 'left';
      ctx.fillText('ARRAY FEEDERS', 112, m.rowY[0] - 58);
      ctx.fillText('HYPHAE JUNCTION', 112, m.rowY[1] - 56);
      ctx.fillText('TOLERANCE CHUTES', 112, m.rowY[2] + 82);
      ctx.restore();

      const drawTube = (x1, y1, x2, y2, innerColor = 'rgba(232, 174, 82, 0.42)', width = 10) => {
        ctx.save();
        ctx.lineCap = 'round';
        // Outer dark chitin sheath
        ctx.strokeStyle = '#0e0a08';
        ctx.lineWidth = width + 8;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Brass-bark rail body
        ctx.strokeStyle = '#3b2e22';
        ctx.lineWidth = width + 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Glowing hyphae inner vein
        ctx.strokeStyle = innerColor;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      };

      // Dead-end spur alcoves extending left & right from central row
      const leftSpur = this.nodeToScene(-1, 1);
      const leftEdge = this.nodeToScene(0, 1);
      const rightEdge = this.nodeToScene(m.cols - 1, 1);
      const rightSpur = this.nodeToScene(m.cols, 1);
      drawTube(leftSpur.x + 28, leftSpur.y, leftEdge.x, leftEdge.y, 'rgba(223, 91, 118, 0.38)', 8);
      drawTube(rightEdge.x, rightEdge.y, rightSpur.x - 28, rightSpur.y, 'rgba(223, 91, 118, 0.38)', 8);

      // Horizontal rails (Row 0, Row 1, Row 2)
      for (let r = 0; r < 3; r++) {
        const y = m.rowY[r];
        const tone = r === 1 ? 'rgba(242, 180, 83, 0.5)' : 'rgba(212, 180, 124, 0.34)';
        drawTube(m.startX, y, m.startX + (m.cols - 1) * m.cellX, y, tone, r === 1 ? 11 : 9);
      }

      // Vertical caliper array conduits
      for (let c = 0; c < m.cols; c++) {
        const x = m.startX + c * m.cellX;
        // Top feeder stalk rising into cavern ceiling
        drawTube(x, 82, x, m.rowY[0], 'rgba(105, 224, 184, 0.25)', 6);
        // Main playable column rails
        drawTube(x, m.rowY[0], x, m.rowY[2], 'rgba(212, 180, 124, 0.36)', 9);
      }

      // Traveling nutrient light beads along row 1
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const t = (this.time * 0.16 + i / 6) % 1;
        const x = lerp(m.startX, m.startX + (m.cols - 1) * m.cellX, t);
        ctx.fillStyle = 'rgba(246, 208, 122, 0.65)';
        ctx.beginPath();
        ctx.arc(x, m.rowY[1], 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Highlight guide vein from carried part to matching chute (stronger in Stage 1)
      if (this.carriedPart && (this.level.hasGuideBeam || this.player.row === 1)) {
        const targetCol = this.level.bins.indexOf(this.carriedPart.width);
        const targetNode = this.nodeToScene(targetCol, 2);
        ctx.save();
        ctx.strokeStyle = this.level.hasGuideBeam
          ? 'rgba(79, 209, 165, 0.65)'
          : 'rgba(79, 209, 165, 0.28)';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 7]);
        ctx.lineDashOffset = -this.time * 36;
        ctx.beginPath();
        ctx.moveTo(this.player.x, this.player.y + 18);
        ctx.lineTo(targetNode.x, this.player.y + 18);
        ctx.lineTo(targetNode.x, targetNode.y - 26);
        ctx.stroke();
        ctx.restore();
      }

      // Junction node sockets
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < m.cols; c++) {
          const p = this.nodeToScene(c, r);
          const isCurrent = this.mode === 'playing' && this.player.col === c && this.player.row === r;
          ctx.save();
          ctx.fillStyle = '#1b140f';
          ctx.strokeStyle = isCurrent ? 'rgba(246, 208, 122, 0.9)' : 'rgba(212, 180, 124, 0.42)';
          ctx.lineWidth = isCurrent ? 2.5 : 1.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r === 1 ? 18 : 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isCurrent ? '#f6cb6f' : 'rgba(212, 180, 124, 0.28)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Dead-end alcove socket caps
      [leftSpur, rightSpur].forEach((sp, i) => {
        ctx.save();
        ctx.fillStyle = '#241216';
        ctx.strokeStyle = 'rgba(223, 91, 118, 0.52)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sp.x + (i === 0 ? 12 : -12), sp.y, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(223, 91, 118, 0.45)';
        ctx.font = '700 8px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DEAD', sp.x + (i === 0 ? 12 : -12), sp.y + 38);
        ctx.fillText('END', sp.x + (i === 0 ? 12 : -12), sp.y + 47);
        ctx.restore();
      });
    }

    renderHoverPreview(ctx) {
      const h = this.hoverNode;
      if (h.col === this.player.col && h.row === this.player.row) return;
      const p = this.nodeToScene(h.col, h.row);
      const stepDist = Math.abs(h.col - this.player.col) + Math.abs(h.row - this.player.row);
      ctx.save();
      ctx.strokeStyle = 'rgba(246, 208, 122, 0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '700 10px ui-monospace, Menlo, monospace';
      ctx.fillStyle = '#f6cb6f';
      ctx.textAlign = 'center';
      ctx.fillText(stepDist === 1 ? '-1 STEP' : 'STEP →', p.x, p.y - 32);
      ctx.restore();
    }

    renderSortingBins(ctx) {
      for (let c = 0; c < this.level.cols; c++) {
        const wIdx = this.level.bins[c];
        const spec = WIDTH_SPECS[wIdx];
        const pos = this.nodeToScene(c, 2);
        const isMatch = this.carriedPart && this.carriedPart.width === wIdx;
        const pulse = isMatch ? 0.6 + Math.sin(this.time * 6) * 0.4 : 0;

        ctx.save();
        ctx.translate(pos.x, pos.y + 34);

        // Glowing aura if matching carried part
        if (isMatch) {
          const ag = ctx.createRadialGradient(0, 6, 8, 0, 6, 74);
          ag.addColorStop(0, `rgba(79, 209, 165, ${0.38 * pulse + 0.14})`);
          ag.addColorStop(1, 'rgba(79, 209, 165, 0)');
          ctx.fillStyle = ag;
          ctx.beginPath();
          ctx.arc(0, 6, 74, 0, Math.PI * 2);
          ctx.fill();
        }

        // Brass chute housing
        const boxW = Math.max(98, spec.px + 34);
        const boxH = 54;
        ctx.fillStyle = isMatch ? '#1d322b' : '#211813';
        ctx.strokeStyle = isMatch ? '#7bf0c8' : 'rgba(212, 180, 124, 0.46)';
        ctx.lineWidth = isMatch ? 2.6 : 1.6;
        roundRectPath(ctx, -boxW / 2, -6, boxW, boxH, 12);
        ctx.fill();
        ctx.stroke();

        // Recessed caliper tolerance slot matching exact physical pixel width!
        ctx.fillStyle = '#0d0907';
        roundRectPath(ctx, -spec.px / 2, -10, spec.px, 14, 4);
        ctx.fill();
        ctx.strokeStyle = spec.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Slot tick notches
        ctx.strokeStyle = isMatch ? '#8bf2ce' : 'rgba(240, 230, 210, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-spec.px / 2, -15);
        ctx.lineTo(-spec.px / 2, 7);
        ctx.moveTo(spec.px / 2, -15);
        ctx.lineTo(spec.px / 2, 7);
        ctx.stroke();

        // Tolerance label
        ctx.fillStyle = isMatch ? '#b9ffe6' : spec.color;
        ctx.font = '800 15px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(spec.label, 0, 26);

        ctx.fillStyle = 'rgba(210, 195, 174, 0.65)';
        ctx.font = '600 8.5px ui-monospace, Menlo, monospace';
        ctx.fillText(isMatch ? 'EXACT BIN' : 'TOLERANCE', 0, 40);

        ctx.restore();
      }
    }

    renderIncomingParts(ctx) {
      // Draw upper caliper cradle brackets for every column
      for (let c = 0; c < this.level.cols; c++) {
        const pos = this.nodeToScene(c, 0);
        ctx.save();
        ctx.translate(pos.x, pos.y - 46);
        ctx.fillStyle = '#241b15';
        ctx.strokeStyle = 'rgba(212, 180, 124, 0.42)';
        ctx.lineWidth = 1.6;
        roundRectPath(ctx, -38, -22, 76, 18, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(212, 180, 124, 0.5)';
        ctx.font = '700 8px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`FEED ${c + 1}`, 0, -10);
        ctx.restore();
      }

      // Draw each active specimen part
      for (const p of this.parts) {
        const isAligned = this.player.jawWidth === p.width;
        const isSameCol = this.player.col === p.col;
        this.drawSpecimenPart(ctx, p.x, p.y - 14, p.width, isAligned && isSameCol, true);
      }
    }

    drawSpecimenPart(ctx, x, y, widthIdx, highlightExact = false, showBadge = true) {
      const spec = WIDTH_SPECS[widthIdx];
      const hw = spec.px / 2;

      ctx.save();
      ctx.translate(x, y);

      if (highlightExact) {
        const g = ctx.createRadialGradient(0, 0, 6, 0, 0, hw + 28);
        g.addColorStop(0, 'rgba(79, 209, 165, 0.42)');
        g.addColorStop(1, 'rgba(79, 209, 165, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, hw + 28, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distinct bio-mechanical specimen geometry
      ctx.fillStyle = spec.dark;
      ctx.strokeStyle = highlightExact ? '#9cf7d8' : spec.color;
      ctx.lineWidth = highlightExact ? 2.8 : 2.1;

      if (spec.shape === 'needle') {
        roundRectPath(ctx, -hw, -12, spec.px, 24, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spec.color;
        roundRectPath(ctx, -hw + 6, -5, spec.px - 12, 10, 4);
        ctx.fill();
      } else if (spec.shape === 'collar') {
        ctx.beginPath();
        ctx.moveTo(-hw, 0);
        ctx.lineTo(-hw + 10, -14);
        ctx.lineTo(hw - 10, -14);
        ctx.lineTo(hw, 0);
        ctx.lineTo(hw - 10, 14);
        ctx.lineTo(-hw + 10, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spec.color;
        ctx.fillRect(-hw + 12, -5, spec.px - 24, 10);
      } else if (spec.shape === 'core') {
        roundRectPath(ctx, -hw, -15, spec.px, 30, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spec.color;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1d120a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-hw + 8, -11);
        ctx.lineTo(-hw + 8, 11);
        ctx.moveTo(hw - 8, -11);
        ctx.lineTo(hw - 8, 11);
        ctx.stroke();
      } else if (spec.shape === 'spool') {
        roundRectPath(ctx, -hw, -16, spec.px, 32, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spec.color;
        ctx.fillRect(-hw + 5, -12, 9, 24);
        ctx.fillRect(hw - 14, -12, 9, 24);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(-hw + 18, -5, spec.px - 36, 10);
      } else {
        // Elder crown
        roundRectPath(ctx, -hw, -17, spec.px, 34, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spec.color;
        for (let i = -2; i <= 2; i++) {
          ctx.fillRect(i * 17 - 4, -9, 8, 18);
        }
      }

      // Precision outer measurement caliper notches
      ctx.strokeStyle = '#fff5dc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-hw, -20);
      ctx.lineTo(-hw, 20);
      ctx.moveTo(hw, -20);
      ctx.lineTo(hw, 20);
      ctx.stroke();

      // Engraved mm badge
      if (showBadge) {
        ctx.fillStyle = 'rgba(14, 10, 8, 0.9)';
        ctx.strokeStyle = highlightExact ? '#7bf0c8' : spec.color;
        ctx.lineWidth = 1.4;
        roundRectPath(ctx, -23, -34, 46, 18, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = highlightExact ? '#b8ffe6' : spec.color;
        ctx.font = '800 10.5px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(spec.label, 0, -21);
      }

      ctx.restore();
    }

    renderCalibrationGuides(ctx) {
      if (this.carriedPart) return;
      const part = this.parts.find((p) => p.col === this.player.col);
      if (!part) return;
      const jawHalf = this.player.displayGap / 2;
      const exact = this.player.jawWidth === part.width;

      ctx.save();
      ctx.strokeStyle = exact ? 'rgba(79, 209, 165, 0.85)' : 'rgba(242, 180, 83, 0.48)';
      ctx.lineWidth = exact ? 2 : 1.3;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(this.player.x - jawHalf, this.player.y - 28);
      ctx.lineTo(this.player.x - jawHalf, part.y - 14);
      ctx.moveTo(this.player.x + jawHalf, this.player.y - 28);
      ctx.lineTo(this.player.x + jawHalf, part.y - 14);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    renderSpores(ctx) {
      for (const s of this.spores) {
        const pos = s.type === 'alcove'
          ? { x: s.x + (s.col < 0 ? 12 : -12), y: s.y }
          : { x: s.x, y: s.y };

        // Telegraph arrow / destination warning
        if (s.awake && s.warned && (s.type === 'patrol' || s.type === 'bloom')) {
          const nxt = this.nodeToScene(s.nextCol, s.nextRow);
          ctx.save();
          const blink = 0.55 + Math.sin(this.time * 18) * 0.4;
          ctx.strokeStyle = `rgba(242, 99, 126, ${blink})`;
          ctx.lineWidth = 4;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.moveTo(pos.x, pos.y);
          ctx.lineTo(nxt.x, nxt.y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Warning ring on destination node
          ctx.fillStyle = `rgba(223, 91, 118, ${0.22 * blink})`;
          ctx.beginPath();
          ctx.arc(nxt.x, nxt.y, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 130, 155, ${blink})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(nxt.x, nxt.y, 24, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#ffbcc9';
          ctx.font = '800 9px ui-monospace, Menlo, monospace';
          ctx.textAlign = 'center';
          ctx.fillText('NEXT', nxt.x, nxt.y - 30);
          ctx.restore();
        }

        // Draw spore bulb body
        const pulse = 1 + Math.sin(s.pulsePhase) * 0.08;
        const alpha = s.type === 'bloom' ? s.bloomAlpha : 1;
        const dormantDim = !s.awake;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(pos.x, pos.y);

        // Menacing bioluminescent crimson aura
        const auraR = dormantDim ? 32 : 46 * pulse;
        const ag = ctx.createRadialGradient(0, 0, 6, 0, 0, auraR);
        ag.addColorStop(0, dormantDim ? 'rgba(180, 74, 98, 0.28)' : 'rgba(223, 91, 118, 0.52)');
        ag.addColorStop(1, 'rgba(223, 91, 118, 0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Choking tendril spikes
        const spikes = 8;
        ctx.strokeStyle = dormantDim ? '#6b3240' : '#df5b76';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        for (let i = 0; i < spikes; i++) {
          const ang = (i / spikes) * Math.PI * 2 + this.time * (dormantDim ? 0.15 : 0.7);
          const inner = 14 * pulse;
          const outer = (dormantDim ? 21 : 27) * pulse;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * inner, Math.sin(ang) * inner);
          ctx.lineTo(Math.cos(ang) * outer, Math.sin(ang) * outer);
          ctx.stroke();
        }

        // Bulb core
        const bg = ctx.createRadialGradient(-4, -5, 3, 0, 0, 22 * pulse);
        bg.addColorStop(0, dormantDim ? '#a05064' : '#ff8ca3');
        bg.addColorStop(0.55, dormantDim ? '#5a2230' : '#b22e4b');
        bg.addColorStop(1, '#2d0e16');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(0, 0, 19 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Inner spore pores
        ctx.fillStyle = dormantDim ? 'rgba(255, 190, 200, 0.35)' : 'rgba(255, 224, 230, 0.72)';
        [
          [-6, -4, 3.2],
          [6, -2, 2.6],
          [0, 7, 3.0],
        ].forEach(([dx, dy, r]) => {
          ctx.beginPath();
          ctx.arc(dx, dy, r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = dormantDim ? 'rgba(255, 180, 196, 0.6)' : '#ffb4c4';
        ctx.font = '800 8.5px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(dormantDim ? 'DORMANT' : 'SPORE', 0, 32);

        ctx.restore();
      }
    }

    renderCaliperVehicle(ctx) {
      // Glide trail
      for (const tr of this.player.trail) {
        ctx.save();
        ctx.fillStyle = `rgba(79, 209, 165, ${tr.alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, 12 * tr.alpha + 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const blinkSkip = this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0;
      const spec = WIDTH_SPECS[this.player.jawWidth];
      const gap = this.player.displayGap;
      const half = gap / 2;
      const clampSqueeze = Math.sin(this.player.clampAnim * Math.PI) * 5;

      ctx.save();
      ctx.translate(this.player.x, this.player.y);
      if (blinkSkip) ctx.globalAlpha = 0.55;

      // Ground contact glow
      const glow = ctx.createRadialGradient(0, 6, 8, 0, 6, 66);
      glow.addColorStop(0, this.carriedPart ? 'rgba(79, 209, 165, 0.34)' : 'rgba(242, 180, 83, 0.25)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 6, 66, 0, Math.PI * 2);
      ctx.fill();

      // Hovering mycelial glide-fibers beneath chassis
      ctx.strokeStyle = this.carriedPart ? 'rgba(79, 209, 165, 0.65)' : 'rgba(242, 197, 103, 0.55)';
      ctx.lineWidth = 2.2;
      [-18, 0, 18].forEach((ox, i) => {
        const wave = Math.sin(this.time * 8 + i * 1.4) * 3.5;
        ctx.beginPath();
        ctx.moveTo(ox, 16);
        ctx.quadraticCurveTo(ox + wave, 28, ox * 1.15, 36);
        ctx.stroke();
      });

      // Sliding Vernier Scale Beam (spans wide enough for max jaws)
      const beamHalf = Math.max(half + 18, 60);
      ctx.fillStyle = '#2d2219';
      ctx.strokeStyle = '#c8a66e';
      ctx.lineWidth = 2;
      roundRectPath(ctx, -beamHalf, -14, beamHalf * 2, 14, 5);
      ctx.fill();
      ctx.stroke();

      // Engraved brass ruler ticks along vernier beam
      ctx.strokeStyle = 'rgba(245, 224, 178, 0.58)';
      ctx.lineWidth = 1.2;
      for (let tx = -beamHalf + 10; tx <= beamHalf - 10; tx += 8) {
        const tall = Math.abs(tx) % 16 === 0;
        ctx.beginPath();
        ctx.moveTo(tx, -12);
        ctx.lineTo(tx, tall ? -4 : -7);
        ctx.stroke();
      }

      // Articulated Left & Right Vernier Jaws
      const drawJaw = (side) => {
        const jx = side * (half - clampSqueeze * 0.4);
        ctx.save();
        ctx.translate(jx, -10);
        // Main brass caliper arm
        ctx.fillStyle = '#b99358';
        ctx.strokeStyle = '#f5dfb2';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 6);
        ctx.lineTo(side * 12, 6);
        ctx.lineTo(side * 12, -26);
        ctx.lineTo(side * 3, -38);
        ctx.lineTo(0, -34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Luminous contact tip
        ctx.fillStyle = this.carriedPart ? '#6bf0c2' : spec.color;
        ctx.beginPath();
        ctx.arc(side * 1, -30, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawJaw(-1);
      drawJaw(1);

      // Draw carried clamped part nestled snugly between jaws!
      if (this.carriedPart) {
        this.drawSpecimenPart(ctx, 0, -28, this.carriedPart.width, true, false);
      }

      // Central armored chitin & oxidized-brass vehicle chassis
      const bodyGrad = ctx.createLinearGradient(0, -10, 0, 22);
      bodyGrad.addColorStop(0, '#5a442d');
      bodyGrad.addColorStop(1, '#261b12');
      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = '#e5c68b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-34, 4);
      ctx.lineTo(-22, -8);
      ctx.lineTo(22, -8);
      ctx.lineTo(34, 4);
      ctx.lineTo(26, 20);
      ctx.lineTo(-26, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Fungal reactor core window
      ctx.fillStyle = this.carriedPart ? '#4fd1a5' : spec.color;
      ctx.beginPath();
      ctx.arc(0, 6, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#140e09';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Current jaw width readout pill etched onto chassis front
      ctx.fillStyle = '#140f0b';
      ctx.strokeStyle = 'rgba(229, 198, 139, 0.72)';
      ctx.lineWidth = 1.3;
      roundRectPath(ctx, -23, 19, 46, 17, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = this.carriedPart ? '#8ff5d1' : '#ffe9bc';
      ctx.font = '800 10px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(spec.label, 0, 31);

      ctx.restore();
    }

    renderParticlesAndFloaters(ctx) {
      for (const p of this.particles) {
        const a = clamp(p.life / p.maxLife, 0, 1);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * a, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (const f of this.floaters) {
        const a = clamp(f.life / (f.maxLife * 0.45), 0, 1);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.font = `800 ${f.size}px ui-monospace, Menlo, monospace`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(10, 7, 5, 0.9)';
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
        ctx.restore();
      }
    }

    // -------------------------------------------------------------------------
    // Main Loop
    // -------------------------------------------------------------------------
    loop(ts) {
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastFrame) / 1000));
      this.lastFrame = ts;
      this.update(dt);
      this.render();
      requestAnimationFrame((nextTs) => this.loop(nextTs));
    }

    // -------------------------------------------------------------------------
    // Input Handling & Responsive Resize
    // -------------------------------------------------------------------------
    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.viewW = Math.max(320, rect.width);
      this.viewH = Math.max(240, rect.height);
      this.canvas.width = Math.round(this.viewW * this.dpr);
      this.canvas.height = Math.round(this.viewH * this.dpr);

      const scaleX = this.viewW / SCENE_W;
      const scaleY = this.viewH / SCENE_H;
      this.scale = Math.min(scaleX, scaleY);
      this.offsetX = (this.viewW - SCENE_W * this.scale) / 2;
      this.offsetY = (this.viewH - SCENE_H * this.scale) / 2;
    }

    findNearestNode(sx, sy, maxDist = 72) {
      let best = null;
      let bestD = maxDist;
      for (let r = 0; r < this.level.rows; r++) {
        for (let c = 0; c < this.level.cols; c++) {
          const p = this.nodeToScene(c, r);
          const d = dist(sx, sy, p.x, p.y);
          // Slightly generous hit target for top parts & bottom chutes
          const binD = r === 2 ? dist(sx, sy, p.x, p.y + 42) : d;
          const partD = r === 0 ? dist(sx, sy, p.x, p.y - 20) : d;
          const effective = Math.min(d, binD, partD);
          if (effective < bestD) {
            bestD = effective;
            best = { col: c, row: r };
          }
        }
      }
      return best;
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize());

      // Keyboard controls
      window.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', ' '].includes(e.key)) {
          e.preventDefault();
        }

        const key = e.key.toLowerCase();
        if (key === 'm') {
          const muted = this.sound.toggle();
          this.ui.muteBtn.classList.toggle('muted', muted);
          return;
        }
        if (key === 'r' && (this.mode === 'playing' || this.mode === 'gameOver' || this.mode === 'levelClear')) {
          this.loadLevel(this.levelIndex, true);
          return;
        }

        if (this.mode === 'menu' && (key === 'enter' || key === ' ')) {
          this.loadLevel(0, true);
          return;
        }
        if (this.mode !== 'playing') return;

        if (key === 'arrowleft' || key === 'a') this.moveBy(-1, 0);
        else if (key === 'arrowright' || key === 'd') this.moveBy(1, 0);
        else if (key === 'arrowup' || key === 'w') this.moveBy(0, -1);
        else if (key === 'arrowdown' || key === 's') this.moveBy(0, 1);
        else if (key === 'q' || key === '[' || key === '-') this.adjustJaw(-1);
        else if (key === 'e' || key === ']' || key === '=') this.adjustJaw(1);
        else if (key === ' ' || key === 'enter') this.performAction();
        else if (['1', '2', '3', '4', '5'].includes(key)) {
          const idx = Number(key) - 1;
          if (idx < this.level.allowedWidths.length) this.setJawWidth(idx);
        }
      });

      // Mouse / pointer steering & clamping
      this.canvas.addEventListener('mousemove', (e) => {
        if (this.mode !== 'playing') {
          this.hoverNode = null;
          return;
        }
        const pt = this.clientToScene(e.clientX, e.clientY);
        this.hoverNode = this.findNearestNode(pt.x, pt.y);
      });

      this.canvas.addEventListener('mouseleave', () => {
        this.hoverNode = null;
      });

      this.canvas.addEventListener('pointerdown', (e) => {
        if (this.mode !== 'playing') return;
        const pt = this.clientToScene(e.clientX, e.clientY);
        const target = this.findNearestNode(pt.x, pt.y);
        if (!target) return;

        if (target.col === this.player.col && target.row === this.player.row) {
          this.performAction();
          return;
        }

        // Step one crisp move toward clicked node along dominant axis
        const dc = target.col - this.player.col;
        const dr = target.row - this.player.row;
        if (Math.abs(dc) >= Math.abs(dr)) {
          this.moveBy(Math.sign(dc), 0);
        } else {
          this.moveBy(0, Math.sign(dr));
        }
      });

      // Mouse wheel adjusts vernier jaws smoothly
      this.canvas.addEventListener(
        'wheel',
        (e) => {
          if (this.mode !== 'playing') return;
          e.preventDefault();
          if (Math.abs(e.deltaY) < 4) return;
          this.adjustJaw(e.deltaY < 0 ? 1 : -1);
        },
        { passive: false }
      );

      // Dock buttons
      document.getElementById('btn-jaw-dec').addEventListener('click', () => this.adjustJaw(-1));
      document.getElementById('btn-jaw-inc').addEventListener('click', () => this.adjustJaw(1));
      document.getElementById('btn-action').addEventListener('click', () => this.performAction());

      document.getElementById('btn-mute').addEventListener('click', () => {
        const muted = this.sound.toggle();
        this.ui.muteBtn.classList.toggle('muted', muted);
      });
      document.getElementById('btn-restart-hud').addEventListener('click', () => {
        if (this.mode === 'playing') this.loadLevel(this.levelIndex, true);
      });

      // Touch swipe steering for mobile browsers
      let touchStart = null;
      this.canvas.addEventListener(
        'touchstart',
        (e) => {
          if (this.mode !== 'playing' || e.touches.length !== 1) return;
          touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        },
        { passive: true }
      );
      this.canvas.addEventListener(
        'touchend',
        (e) => {
          if (this.mode !== 'playing' || !touchStart || e.changedTouches.length !== 1) return;
          const dx = e.changedTouches[0].clientX - touchStart.x;
          const dy = e.changedTouches[0].clientY - touchStart.y;
          touchStart = null;
          if (Math.hypot(dx, dy) < 28) return;
          if (Math.abs(dx) >= Math.abs(dy)) this.moveBy(Math.sign(dx), 0);
          else this.moveBy(0, Math.sign(dy));
        },
        { passive: true }
      );

      // Menu buttons
      document.getElementById('btn-play').addEventListener('click', () => this.loadLevel(0, true));
      document.querySelectorAll('.stage-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.stage || 0);
          this.loadLevel(idx, true);
        });
      });

      // Result overlay buttons
      this.ui.resultPrimary.addEventListener('click', () => {
        if (this.mode === 'levelClear') this.loadLevel(this.levelIndex + 1, true);
        else if (this.mode === 'victory') this.loadLevel(0, true);
        else this.loadLevel(this.levelIndex, true);
      });
      this.ui.resultSecondary.addEventListener('click', () => {
        if (this.mode === 'gameOver') this.loadLevel(0, true);
        else this.loadLevel(this.levelIndex, true);
      });
      document.getElementById('btn-result-menu').addEventListener('click', () => {
        this.mode = 'menu';
        this.ui.overlayResult.classList.add('hidden');
        this.ui.hudTop.classList.add('hidden');
        this.ui.hudBottom.classList.add('hidden');
        this.ui.overlayMenu.classList.remove('hidden');
      });
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('game-canvas');
    if (canvas) {
      window.__myceliumGame = new MyceliumCaliperGame(canvas);
    }
  });
})();
