import { useEffect, useState } from 'react';
import { recitationAudio } from '../utils/recitationAudio';

interface AudioReactiveWaveProps {
  playing: boolean;
  accentColor: string;
  barCount?: number;
  heightClass?: string;
  barWidthClass?: string;
  idleColor?: string;
  onEnergyChange?: (energy: number) => void;
}

/**
 * Lightweight, real-time Web Audio reactive wave bars driven by RecitationAudioEngine's AnalyserNode.
 * Runs requestAnimationFrame only while playing, falls back smoothly when speech-only audio is active,
 * and respects prefers-reduced-motion.
 */
export function AudioReactiveWave({
  playing,
  accentColor,
  barCount = 5,
  heightClass = 'h-4',
  barWidthClass = 'w-[2.5px]',
  idleColor = '#C5B49A',
  onEnergyChange,
}: AudioReactiveWaveProps) {
  const [levels, setLevels] = useState<number[]>(() => new Array<number>(barCount).fill(0.22));

  useEffect(() => {
    if (!playing) {
      setLevels(new Array<number>(barCount).fill(0.22));
      onEnergyChange?.(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLevels(new Array<number>(barCount).fill(0.55));
      onEnergyChange?.(0.35);
      return;
    }

    let rafId = 0;
    let lastEmit = 0;

    const tick = (now: number) => {
      if (now - lastEmit >= 55) {
        lastEmit = now;
        const real = recitationAudio.getAudioLevels(barCount);
        const t = now * 0.0042;
        const blended = real.map((val, idx) => {
          const gentleBreath = 0.24 + 0.22 * (0.5 + 0.5 * Math.sin(t + idx * 0.85));
          return Math.min(1, Math.max(0.16, val * 1.15 + gentleBreath * (1 - val * 0.5)));
        });
        setLevels(blended);
        if (onEnergyChange) {
          const avg = blended.reduce((acc, v) => acc + v, 0) / blended.length;
          onEnergyChange(avg);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [playing, barCount, onEnergyChange]);

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-end gap-[2.5px] ${heightClass} shrink-0`}
    >
      {levels.map((level, idx) => (
        <span
          key={idx}
          style={{
            backgroundColor: playing ? accentColor : idleColor,
            transform: `scaleY(${level.toFixed(2)})`,
            opacity: playing ? 0.72 + level * 0.28 : 0.7,
            boxShadow: playing && level > 0.55 ? `0 0 6px ${accentColor}66` : undefined,
          }}
          className={`${barWidthClass} h-full rounded-full origin-bottom transition-[transform,opacity] duration-75 ease-out`}
        />
      ))}
    </span>
  );
}
