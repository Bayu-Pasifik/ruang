import { useRef } from 'react';
import { gsap, useGSAP, reduced } from './gsap.js';

// text-scramble: huruf diacak lalu mengendap, satu kali saat masuk layar.
export default function Scramble({ text, as: Tag = 'span', className = '' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.to(ref.current, {
        duration: 1.4,
        scrambleText: { text, chars: 'abcdefghijklmnopqrstuvwxyz', speed: 0.5, revealDelay: 0.2 },
        scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
