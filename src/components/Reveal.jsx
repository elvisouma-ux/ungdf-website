import React from 'react';
import { useInView } from '@/hooks/useInView';

const Reveal = ({ children, delay = 0, direction = 'up', className = '' }) => {
  const [ref, inView] = useInView();

  const dirClass = direction === 'left'
    ? 'reveal-left'
    : direction === 'right'
      ? 'reveal-right'
      : 'reveal';

  return (
    <div
      ref={ref}
      className={`${dirClass} ${inView ? 'in-view' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : {}}
    >
      {children}
    </div>
  );
};

export default Reveal;
