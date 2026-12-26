import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
}

export default function AnimatedCounter({
  value,
  suffix = '',
  label,
  detail,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        const duration = 650;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="border-t border-[#E2E8EE] pt-5">
      <div className="font-mono text-3xl font-medium tracking-tight text-[#06172D] tabular-nums">
        {display}
        <span className="text-[#117F75]">{suffix}</span>
      </div>
      <div className="mt-1.5 text-sm font-semibold text-[#06172D]">{label}</div>
      <p className="mt-1 text-xs leading-relaxed text-[#06172D]/65">{detail}</p>
    </div>
  );
}
