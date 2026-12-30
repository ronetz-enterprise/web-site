"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

/**
 * Fait entrer son contenu quand il arrive à l'écran, une seule fois.
 * Les animations placées à l'intérieur (`animate-rise`, `cascade`…) attendent ce moment.
 * Le HTML reçu est visible : sans JavaScript, rien ne reste caché.
 */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  children,
}: {
  as?: ElementType;
  /** En millisecondes, pour décaler des voisins. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Déjà à l'écran : on n'y touche pas, pour ne pas le faire clignoter.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ "--wait": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
