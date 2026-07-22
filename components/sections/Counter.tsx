"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  to: number;
  sufixo?: string;
  /** Duração da contagem em ms. */
  duracao?: number;
};

/** Contador que anima de 0 até `to` quando entra na viewport. */
export default function Counter({ to, sufixo = "", duracao = 1600 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [valor, setValor] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const semAnimacao =
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (semAnimacao) {
      setValor(to);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const inicio = performance.now();
        const tick = (agora: number) => {
          const t = Math.min((agora - inicio) / duracao, 1);
          // easeOutCubic
          const eased = 1 - Math.pow(1 - t, 3);
          setValor(Math.round(eased * to));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duracao]);

  return (
    <span ref={ref}>
      {valor.toLocaleString("pt-BR")}
      {sufixo}
    </span>
  );
}
