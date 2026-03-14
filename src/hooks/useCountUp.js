import { useEffect, useState } from 'react';

export function useCountUp(target, duration = 2000, active = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const numeric = parseFloat(String(target).replace(/[^0-9.]/g, ''));
    if (isNaN(numeric) || numeric === 0) return;

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.floor(eased * numeric));
      if (progress < 1) requestAnimationFrame(step);
      else setValue(numeric);
    };

    requestAnimationFrame(step);
  }, [active, target, duration]);

  return value;
}
