import { useEffect, useState } from 'react';

export function useDrawerDirection(breakpoint = 600) {
  const [direction, setDirection] = useState<'right' | 'bottom'>('right');

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const update = () => setDirection(mql.matches ? 'right' : 'bottom');

    mql.addEventListener('change', update);
    update(); // set initial value
    return () => mql.removeEventListener('change', update);
  }, [breakpoint]);

  return direction;
}
