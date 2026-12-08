import { useEffect, useLayoutEffect, useState } from 'react';
import { INTRO } from './motion';

/** 0 glow, 1 name, 2 portfolio, 3 portrait, 4 hero UI, 5 done. */
export type Phase = 0 | 1 | 2 | 3 | 4 | 5;
export type IntroMode = 'full' | 'still';

export function useIntro() {
  const [mode] = useState<IntroMode>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'still' : 'full',
  );
  const [phase, setPhase] = useState<Phase>(mode === 'still' ? 5 : 0);

  useLayoutEffect(() => {
    const { history, location } = window;
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return () => {
      history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    if (mode === 'still') return;
    const marks = [INTRO.name, INTRO.portfolio, INTRO.portrait, INTRO.hero, INTRO.done];
    const timers = marks.map((time, index) =>
      window.setTimeout(() => setPhase(current => Math.max(current, index + 1) as Phase), time * 1000),
    );
    return () => timers.forEach(window.clearTimeout);
  }, [mode]);

  const locked = phase < 5;
  useEffect(() => {
    if (!locked) return;
    const style = document.documentElement.style;
    const previousOverflow = style.overflow;
    style.overflow = 'hidden';
    return () => {
      style.overflow = previousOverflow;
    };
  }, [locked]);

  return { mode, phase, skip: () => setPhase(5) };
}
