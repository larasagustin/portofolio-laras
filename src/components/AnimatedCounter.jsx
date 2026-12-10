import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

export default function AnimatedCounter({ target, decimals = 0, suffix = '', prefix = '', separator = ',' }) {
  const [ref, isVisible] = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 900;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, target]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals).replace('.', separator)
      : Math.round(value).toString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
