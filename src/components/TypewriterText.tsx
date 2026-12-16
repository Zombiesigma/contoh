import { useEffect, useRef, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  className?: string;
}

export function TypewriterText({ text, speed = 12, className = '' }: TypewriterTextProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleCount(text.length);
      setStarted(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [text]);

  useEffect(() => {
    if (!started || visibleCount >= text.length) return;
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(text.length, prev + 3));
    }, speed * 2);
    return () => window.clearTimeout(timer);
  }, [started, visibleCount, text.length, speed]);

  const isDone = visibleCount >= text.length;

  return (
    <p ref={ref} className={`relative ${className}`} aria-label={text}>
      {/* Reserve final layout height so scrolling never jumps */}
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {text.slice(0, visibleCount)}
        {started && !isDone && (
          <span className="animate-caret ml-0.5 inline-block h-[1em] w-[1.5px] translate-y-[0.12em] bg-maroon/75" />
        )}
      </span>
    </p>
  );
}
