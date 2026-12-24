import { useEffect, useRef } from 'react';

interface ParallaxMoteConfig {
  xPct: number; // initial horizontal % (0..100)
  yPct: number; // initial vertical % (0..100)
  size: number; // px diameter
  depth: number; // 0.16 (far) .. 1.0 (near)
  riseSpeed: number; // % viewport height per second
  swayAmp: number; // px horizontal sinusoidal sway
  swayFreq: number; // rad/s
  secondarySwayAmp: number; // px harmonic flutter
  secondarySwayFreq: number; // rad/s
  phase: number; // rad initial phase
  flickerFreq: number; // rad/s lamp breathing
  baseOpacity: number;
  color: string;
  glow: string;
  blurPx?: number;
}

// 20 warm nilavilakku oil-lamp motes distributed across far, mid, and near depth planes
const AMBIENT_MOTES: ReadonlyArray<ParallaxMoteConfig> = [
  // Far twilight layer (tiny, gentle, dreamy parallax)
  { xPct: 7, yPct: 18, size: 2.2, depth: 0.18, riseSpeed: 0.9, swayAmp: 10, swayFreq: 0.24, secondarySwayAmp: 3, secondarySwayFreq: 0.62, phase: 0.4, flickerFreq: 0.7, baseOpacity: 0.34, color: '#FEF3C7', glow: '0 0 7px 1px rgba(251, 191, 36, 0.28)', blurPx: 0.6 },
  { xPct: 24, yPct: 62, size: 2.0, depth: 0.22, riseSpeed: 0.8, swayAmp: 12, swayFreq: 0.21, secondarySwayAmp: 4, secondarySwayFreq: 0.55, phase: 1.9, flickerFreq: 0.85, baseOpacity: 0.3, color: '#FDE68A', glow: '0 0 6px 1px rgba(245, 158, 11, 0.24)', blurPx: 0.7 },
  { xPct: 43, yPct: 14, size: 2.4, depth: 0.25, riseSpeed: 1.0, swayAmp: 9, swayFreq: 0.28, secondarySwayAmp: 3, secondarySwayFreq: 0.71, phase: 3.1, flickerFreq: 0.65, baseOpacity: 0.36, color: '#FEF3C7', glow: '0 0 8px 2px rgba(251, 191, 36, 0.28)', blurPx: 0.5 },
  { xPct: 61, yPct: 76, size: 2.0, depth: 0.2, riseSpeed: 0.85, swayAmp: 11, swayFreq: 0.19, secondarySwayAmp: 3, secondarySwayFreq: 0.48, phase: 4.5, flickerFreq: 0.75, baseOpacity: 0.32, color: '#FDE68A', glow: '0 0 7px 1px rgba(245, 158, 11, 0.24)', blurPx: 0.6 },
  { xPct: 79, yPct: 27, size: 2.3, depth: 0.28, riseSpeed: 1.05, swayAmp: 12, swayFreq: 0.26, secondarySwayAmp: 4, secondarySwayFreq: 0.67, phase: 2.2, flickerFreq: 0.8, baseOpacity: 0.35, color: '#FED7AA', glow: '0 0 8px 2px rgba(245, 158, 11, 0.26)', blurPx: 0.5 },
  { xPct: 93, yPct: 54, size: 2.1, depth: 0.24, riseSpeed: 0.92, swayAmp: 10, swayFreq: 0.22, secondarySwayAmp: 3, secondarySwayFreq: 0.59, phase: 5.4, flickerFreq: 0.68, baseOpacity: 0.32, color: '#FEF3C7', glow: '0 0 7px 1px rgba(251, 191, 36, 0.25)', blurPx: 0.6 },

  // Mid sanctuary layer (balanced drift & golden glow)
  { xPct: 12, yPct: 42, size: 3.1, depth: 0.46, riseSpeed: 1.45, swayAmp: 16, swayFreq: 0.33, secondarySwayAmp: 5, secondarySwayFreq: 0.84, phase: 0.9, flickerFreq: 1.05, baseOpacity: 0.52, color: '#FDE68A', glow: '0 0 11px 2px rgba(245, 158, 11, 0.4)' },
  { xPct: 27, yPct: 15, size: 2.9, depth: 0.49, riseSpeed: 1.5, swayAmp: 14, swayFreq: 0.32, secondarySwayAmp: 5, secondarySwayFreq: 0.79, phase: 2.1, flickerFreq: 1.0, baseOpacity: 0.5, color: '#FEF3C7', glow: '0 0 11px 2px rgba(251, 191, 36, 0.38)' },
  { xPct: 35, yPct: 84, size: 3.0, depth: 0.52, riseSpeed: 1.55, swayAmp: 18, swayFreq: 0.29, secondarySwayAmp: 6, secondarySwayFreq: 0.78, phase: 2.7, flickerFreq: 0.95, baseOpacity: 0.48, color: '#FBBF24', glow: '0 0 12px 3px rgba(217, 119, 6, 0.38)' },
  { xPct: 48, yPct: 36, size: 3.3, depth: 0.48, riseSpeed: 1.38, swayAmp: 15, swayFreq: 0.31, secondarySwayAmp: 5, secondarySwayFreq: 0.9, phase: 4.1, flickerFreq: 1.12, baseOpacity: 0.54, color: '#FEF3C7', glow: '0 0 12px 3px rgba(251, 191, 36, 0.42)' },
  { xPct: 65, yPct: 58, size: 3.0, depth: 0.56, riseSpeed: 1.62, swayAmp: 19, swayFreq: 0.27, secondarySwayAmp: 6, secondarySwayFreq: 0.72, phase: 1.3, flickerFreq: 0.9, baseOpacity: 0.5, color: '#FDE68A', glow: '0 0 11px 2px rgba(245, 158, 11, 0.4)' },
  { xPct: 82, yPct: 79, size: 3.2, depth: 0.5, riseSpeed: 1.5, swayAmp: 17, swayFreq: 0.34, secondarySwayAmp: 5, secondarySwayFreq: 0.88, phase: 3.6, flickerFreq: 1.02, baseOpacity: 0.5, color: '#FED7AA', glow: '0 0 12px 3px rgba(217, 119, 6, 0.38)' },
  { xPct: 89, yPct: 21, size: 2.9, depth: 0.44, riseSpeed: 1.4, swayAmp: 15, swayFreq: 0.3, secondarySwayAmp: 4, secondarySwayFreq: 0.81, phase: 5.0, flickerFreq: 1.08, baseOpacity: 0.48, color: '#FDE68A', glow: '0 0 10px 2px rgba(245, 158, 11, 0.36)' },

  // Near courtyard layer (luminous foreground embers with crisp damped parallax & cursor wake)
  { xPct: 6, yPct: 74, size: 4.1, depth: 0.84, riseSpeed: 2.15, swayAmp: 24, swayFreq: 0.38, secondarySwayAmp: 8, secondarySwayFreq: 0.96, phase: 1.1, flickerFreq: 1.25, baseOpacity: 0.68, color: '#FEF3C7', glow: '0 0 16px 4px rgba(245, 158, 11, 0.52)' },
  { xPct: 20, yPct: 29, size: 3.8, depth: 0.78, riseSpeed: 1.98, swayAmp: 21, swayFreq: 0.35, secondarySwayAmp: 7, secondarySwayFreq: 0.91, phase: 2.4, flickerFreq: 1.18, baseOpacity: 0.62, color: '#FDE68A', glow: '0 0 14px 3px rgba(245, 158, 11, 0.48)' },
  { xPct: 39, yPct: 68, size: 4.2, depth: 0.92, riseSpeed: 2.3, swayAmp: 26, swayFreq: 0.41, secondarySwayAmp: 8, secondarySwayFreq: 1.04, phase: 4.8, flickerFreq: 1.32, baseOpacity: 0.66, color: '#FBBF24', glow: '0 0 16px 4px rgba(217, 119, 6, 0.5)' },
  { xPct: 57, yPct: 22, size: 3.9, depth: 0.82, riseSpeed: 2.05, swayAmp: 22, swayFreq: 0.36, secondarySwayAmp: 7, secondarySwayFreq: 0.94, phase: 0.6, flickerFreq: 1.2, baseOpacity: 0.64, color: '#FEF3C7', glow: '0 0 15px 4px rgba(251, 191, 36, 0.52)' },
  { xPct: 72, yPct: 86, size: 4.0, depth: 0.88, riseSpeed: 2.2, swayAmp: 23, swayFreq: 0.34, secondarySwayAmp: 7, secondarySwayFreq: 0.93, phase: 1.7, flickerFreq: 1.22, baseOpacity: 0.65, color: '#FDE68A', glow: '0 0 16px 4px rgba(245, 158, 11, 0.5)' },
  { xPct: 76, yPct: 47, size: 4.3, depth: 0.96, riseSpeed: 2.38, swayAmp: 25, swayFreq: 0.39, secondarySwayAmp: 9, secondarySwayFreq: 1.02, phase: 3.3, flickerFreq: 1.28, baseOpacity: 0.7, color: '#FDE68A', glow: '0 0 18px 4px rgba(245, 158, 11, 0.54)' },
  { xPct: 91, yPct: 69, size: 3.8, depth: 0.86, riseSpeed: 2.12, swayAmp: 20, swayFreq: 0.37, secondarySwayAmp: 7, secondarySwayFreq: 0.98, phase: 5.7, flickerFreq: 1.15, baseOpacity: 0.62, color: '#FED7AA', glow: '0 0 15px 3px rgba(217, 119, 6, 0.48)' },
];

interface MotePhysicsState {
  yPct: number;
  offsetX: number;
  offsetY: number;
  velX: number;
  velY: number;
  // Separate impulse channels for cursor wake / tap breeze ripples so they settle organically
  reactX: number;
  reactY: number;
  reactVx: number;
  reactVy: number;
  proximityGlow: number;
}

interface RipplePulse {
  x: number;
  y: number;
  age: number;
  duration: number;
}

const MAX_PULSE_COUNT = 3;

/**
 * Renders serene twilight ambient light pools, a soft cursor-following lamp glow,
 * and multi-depth oil-lamp motes driven by critically-damped spring parallax,
 * scroll inertia, localized cursor vortex wakes, and gentle tap breeze ripples
 * exclusively when Temple Night Mode (html.dark) is active.
 */
export function TempleNightAmbience() {
  const moteRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const topGlowRef = useRef<HTMLDivElement | null>(null);
  const leftHaloRef = useRef<HTMLDivElement | null>(null);
  const rightGlowRef = useRef<HTMLDivElement | null>(null);
  const cursorHaloRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;
    let lastTs = 0;
    let elapsed = 0;

    // Normalized pointer targets (-1..1) & raw screen coords with velocity tracking
    let targetPx = 0;
    let targetPy = 0;
    let smoothPx = 0;
    let smoothPy = 0;

    let pointerActive = false;
    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.5;
    let lastPointerX = pointerX;
    let lastPointerY = pointerY;
    let smoothCursorX = pointerX;
    let smoothCursorY = pointerY;
    let cursorVx = 0;
    let cursorVy = 0;
    let cursorHaloOpacity = 0;

    // Active gentle click/tap breeze ripples
    const pulses: RipplePulse[] = [];

    // Scroll inertia tracking
    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;
    let smoothScrollY = window.scrollY;

    // Per-mote physical states (zero React re-renders per frame)
    const states: MotePhysicsState[] = AMBIENT_MOTES.map((m) => ({
      yPct: m.yPct,
      offsetX: 0,
      offsetY: 0,
      velX: 0,
      velY: 0,
      reactX: 0,
      reactY: 0,
      reactVx: 0,
      reactVy: 0,
      proximityGlow: 0,
    }));

    const isEligibleToAnimate = () =>
      document.documentElement.classList.contains('dark') &&
      !document.hidden &&
      !motionQuery.matches;

    const onPointerMove = (e: PointerEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw <= 0 || vh <= 0) return;

      pointerActive = e.pointerType !== 'touch';
      pointerX = e.clientX;
      pointerY = e.clientY;

      targetPx = (e.clientX / vw) * 2 - 1;
      targetPy = (e.clientY / vh) * 2 - 1;

      const dvx = e.clientX - lastPointerX;
      const dvy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      // Blend pointer velocity smoothly for gentle swirling wake trails
      cursorVx = Math.max(-90, Math.min(90, cursorVx * 0.45 + dvx * 1.4));
      cursorVy = Math.max(-90, Math.min(90, cursorVy * 0.45 + dvy * 1.4));
    };

    const onPointerLeave = () => {
      pointerActive = false;
      targetPx = 0;
      targetPy = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!isEligibleToAnimate()) return;
      pulses.push({ x: e.clientX, y: e.clientY, age: 0, duration: 1.15 });
      if (pulses.length > MAX_PULSE_COUNT) pulses.shift();
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollImpulse = Math.max(-44, Math.min(44, scrollImpulse + delta * 0.25));
    };

    const tick = (ts: number) => {
      if (!isEligibleToAnimate()) {
        rafId = null;
        return;
      }

      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(0.045, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      elapsed += dt;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Exponential frame-rate-independent damping for pointer, cursor halo & scroll tracking
      const pointerLerp = 1 - Math.exp(-3.8 * dt);
      smoothPx += (targetPx - smoothPx) * pointerLerp;
      smoothPy += (targetPy - smoothPy) * pointerLerp;

      const haloLerp = 1 - Math.exp(-6.5 * dt);
      smoothCursorX += (pointerX - smoothCursorX) * haloLerp;
      smoothCursorY += (pointerY - smoothCursorY) * haloLerp;
      const targetHaloAlpha = pointerActive ? 1 : 0;
      cursorHaloOpacity += (targetHaloAlpha - cursorHaloOpacity) * (1 - Math.exp(-4.0 * dt));

      cursorVx *= Math.exp(-5.8 * dt);
      cursorVy *= Math.exp(-5.8 * dt);

      const scrollLerp = 1 - Math.exp(-4.8 * dt);
      smoothScrollY += (window.scrollY - smoothScrollY) * scrollLerp;
      scrollImpulse *= Math.exp(-4.2 * dt);

      // Update active tap breeze ripples
      for (let p = pulses.length - 1; p >= 0; p--) {
        pulses[p].age += dt;
        if (pulses[p].age >= pulses[p].duration) {
          pulses.splice(p, 1);
        }
      }

      // Gentle ambient horizon parallax (depth 0.08..0.14)
      if (topGlowRef.current) {
        topGlowRef.current.style.transform = `translate3d(calc(-50% + ${(smoothPx * 20).toFixed(2)}px), ${(smoothPy * 13).toFixed(2)}px, 0)`;
      }
      if (leftHaloRef.current) {
        leftHaloRef.current.style.transform = `translate3d(${(smoothPx * -24).toFixed(2)}px, ${(smoothPy * -18 + Math.sin(elapsed * 0.25) * 10).toFixed(2)}px, 0)`;
      }
      if (rightGlowRef.current) {
        rightGlowRef.current.style.transform = `translate3d(${(smoothPx * 28).toFixed(2)}px, ${(smoothPy * 22 + Math.cos(elapsed * 0.22) * 12).toFixed(2)}px, 0)`;
      }
      if (cursorHaloRef.current) {
        cursorHaloRef.current.style.transform = `translate3d(${(smoothCursorX - 180).toFixed(1)}px, ${(smoothCursorY - 180).toFixed(1)}px, 0)`;
        cursorHaloRef.current.style.opacity = (cursorHaloOpacity * 0.85).toFixed(3);
      }

      const maxPointerShiftX = 52;
      const maxPointerShiftY = 38;

      for (let i = 0; i < AMBIENT_MOTES.length; i++) {
        const el = moteRefs.current[i];
        if (!el) continue;
        const m = AMBIENT_MOTES[i];
        const s = states[i];

        // Steady upward convection drift with smooth vertical edge wrap
        s.yPct -= m.riseSpeed * dt;
        if (s.yPct < -6) {
          s.yPct = 106;
        } else if (s.yPct > 108) {
          s.yPct = -4;
        }

        // Dual-harmonic convection sway + global parallax target
        const swayX =
          Math.sin(elapsed * m.swayFreq + m.phase) * m.swayAmp +
          Math.sin(elapsed * m.secondarySwayFreq + m.phase * 1.7) * m.secondarySwayAmp;
        const bobY = Math.cos(elapsed * (m.swayFreq * 0.8) + m.phase) * (m.swayAmp * 0.28);

        const targetX = swayX - smoothPx * maxPointerShiftX * m.depth;
        const wrappedScrollOffset = ((smoothScrollY * 0.045 * m.depth) % 28) - 14;
        const targetY =
          bobY -
          smoothPy * maxPointerShiftY * m.depth -
          scrollImpulse * (1.25 * m.depth) -
          wrappedScrollOffset;

        // Critically-damped spring toward ambient parallax equilibrium
        const stiffness = 15 + m.depth * 24;
        const damping = 5.8 + m.depth * 3.0;
        s.velX += ((targetX - s.offsetX) * stiffness - s.velX * damping) * dt;
        s.velY += ((targetY - s.offsetY) * stiffness - s.velY * damping) * dt;
        s.offsetX += s.velX * dt;
        s.offsetY += s.velY * dt;

        // Mote's current screen coordinates for interactive cursor wake & ripple calculation
        const moteScreenX = (m.xPct / 100) * vw + s.offsetX + s.reactX;
        const moteScreenY = (s.yPct / 100) * vh + s.offsetY + s.reactY;

        let targetGlow = 0;

        // Localized cursor repulsion + velocity vortex trail
        if (pointerActive) {
          const dx = moteScreenX - smoothCursorX;
          const dy = moteScreenY - smoothCursorY;
          const distSq = dx * dx + dy * dy;
          const radius = 125 + m.depth * 95;
          if (distSq < radius * radius) {
            const dist = Math.sqrt(distSq) || 1;
            const falloff = 1 - dist / radius;
            const eased = falloff * falloff;
            const nx = dx / dist;
            const ny = dy / dist;

            // Gentle radial parting force + subtle wake swirl from pointer motion
            const pushStrength = (85 + m.depth * 145) * eased;
            s.reactVx += (nx * pushStrength + cursorVx * 1.15 * eased * m.depth) * dt;
            s.reactVy += (ny * pushStrength + cursorVy * 1.15 * eased * m.depth) * dt;
            targetGlow = Math.max(targetGlow, eased);
          }
        }

        // Expanding breeze wave on click / tap
        for (let p = 0; p < pulses.length; p++) {
          const pulse = pulses[p];
          const dx = moteScreenX - pulse.x;
          const dy = moteScreenY - pulse.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const waveRadius = (pulse.age / pulse.duration) * 340;
          const bandDelta = Math.abs(dist - waveRadius);
          if (bandDelta < 68) {
            const envelope = (1 - bandDelta / 68) * (1 - pulse.age / pulse.duration);
            const strength = (160 + m.depth * 190) * envelope;
            s.reactVx += (dx / dist) * strength * dt;
            s.reactVy += (dy / dist) * strength * dt;
            targetGlow = Math.max(targetGlow, envelope * 0.9);
          }
        }

        // Spring reactive displacement smoothly back to rest (zero jitter, soft oil-in-water feel)
        const reactReturnK = 9.5 + m.depth * 5.0;
        const reactDamping = 4.6 + m.depth * 1.4;
        s.reactVx += (-s.reactX * reactReturnK - s.reactVx * reactDamping) * dt;
        s.reactVy += (-s.reactY * reactReturnK - s.reactVy * reactDamping) * dt;
        s.reactVx = Math.max(-180, Math.min(180, s.reactVx));
        s.reactVy = Math.max(-180, Math.min(180, s.reactVy));
        s.reactX += s.reactVx * dt;
        s.reactY += s.reactVy * dt;

        // Smooth proximity bloom response when cursor or ripple warms nearby embers
        s.proximityGlow += (targetGlow - s.proximityGlow) * (1 - Math.exp(-7.2 * dt));

        // Soft nilavilakku breathing flicker + interactive proximity bloom
        const flicker =
          0.74 +
          0.26 * Math.sin(elapsed * m.flickerFreq + m.phase) * 0.75 +
          0.1 * Math.cos(elapsed * (m.flickerFreq * 2.15) + m.phase * 0.6);
        const edgeFade =
          s.yPct < 8
            ? Math.max(0, s.yPct / 8)
            : s.yPct > 92
              ? Math.max(0, (100 - s.yPct) / 8)
              : 1;
        const opacity = Math.max(
          0.05,
          Math.min(1, (m.baseOpacity * flicker + s.proximityGlow * 0.36) * edgeFade),
        );
        const scale =
          0.86 +
          0.26 * (0.5 + 0.5 * Math.sin(elapsed * m.flickerFreq + m.phase)) +
          s.proximityGlow * 0.42;

        el.style.top = `${s.yPct.toFixed(2)}%`;
        el.style.transform = `translate3d(${(s.offsetX + s.reactX).toFixed(2)}px, ${(s.offsetY + s.reactY).toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (isEligibleToAnimate()) {
        if (rafId === null) {
          lastTs = 0;
          rafId = window.requestAnimationFrame(tick);
        }
      } else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    // Watch html.dark class toggle so daylight mode uses 0% animation overhead
    const classObserver = new MutationObserver(syncLoop);
    classObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', syncLoop);
    motionQuery.addEventListener('change', syncLoop);

    syncLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      classObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', syncLoop);
      motionQuery.removeEventListener('change', syncLoop);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden hidden dark:block"
    >
      {/* Top golden nilavilakku horizon glow */}
      <div
        ref={topGlowRef}
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[78vw] max-w-5xl h-[420px] rounded-full will-change-transform"
      >
        <div
          className="w-full h-full rounded-full animate-temple-halo-pulse"
          style={
            {
              '--halo-dur': '11s',
              '--halo-delay': '0s',
              background:
                'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.14) 0%, rgba(185, 28, 28, 0.08) 45%, transparent 72%)',
            } as React.CSSProperties
          }
        />
      </div>

      {/* Left deep twilight moonlight halo */}
      <div
        ref={leftHaloRef}
        className="absolute top-[22%] -left-40 w-[44vw] max-w-xl h-[44vw] max-h-[520px] rounded-full will-change-transform"
      >
        <div
          className="w-full h-full rounded-full animate-temple-halo-pulse"
          style={
            {
              '--halo-dur': '13.5s',
              '--halo-delay': '-3.2s',
              background:
                'radial-gradient(circle at center, rgba(59, 130, 246, 0.10) 0%, rgba(30, 58, 95, 0.12) 45%, transparent 74%)',
            } as React.CSSProperties
          }
        />
      </div>

      {/* Bottom-right warm courtyard brass lamp reflection */}
      <div
        ref={rightGlowRef}
        className="absolute -bottom-28 -right-24 w-[48vw] max-w-xl h-[380px] rounded-full will-change-transform"
      >
        <div
          className="w-full h-full rounded-full animate-temple-halo-pulse"
          style={
            {
              '--halo-dur': '12s',
              '--halo-delay': '-5.5s',
              background:
                'radial-gradient(circle at center, rgba(217, 119, 6, 0.13) 0%, rgba(127, 29, 29, 0.09) 48%, transparent 74%)',
            } as React.CSSProperties
          }
        />
      </div>

      {/* Subtle warm cursor-following candlelight aura */}
      <div
        ref={cursorHaloRef}
        className="absolute top-0 left-0 w-[360px] h-[360px] rounded-full will-change-transform opacity-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(251, 191, 36, 0.09) 0%, rgba(217, 119, 6, 0.04) 42%, transparent 72%)',
        }}
      />

      {/* Multi-depth spring-damped parallax & cursor-reactive oil-lamp light motes with CSS shimmer cores */}
      {AMBIENT_MOTES.map((m, idx) => (
        <span
          key={idx}
          ref={(el) => {
            moteRefs.current[idx] = el;
          }}
          className="absolute rounded-full will-change-transform"
          style={{
            left: `${m.xPct}%`,
            top: `${m.yPct}%`,
            width: m.size,
            height: m.size,
            opacity: m.baseOpacity,
            filter: m.blurPx ? `blur(${m.blurPx}px)` : undefined,
          }}
        >
          <span
            className="block w-full h-full rounded-full animate-temple-mote-shimmer will-change-transform"
            style={
              {
                backgroundColor: m.color,
                boxShadow: m.glow,
                '--shimmer-dur': `${(4.2 + (idx % 5) * 0.9).toFixed(1)}s`,
                '--shimmer-delay': `${(-(idx * 0.7)).toFixed(1)}s`,
              } as React.CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}
