import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

export default function useLenisScroll({ duration = 1.2, offset = 0, enabled = true } = {}) {
  useEffect(() => {
    if (!enabled) return;

    const lenis = new Lenis({
      duration,
      smooth: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const clickHandlers = [];
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      const handler = (e) => {
        const href = link.getAttribute('href');
        if (href && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset });
          }
        }
      };
      link.addEventListener('click', handler);
      clickHandlers.push({ link, handler });
    });

    return () => {
      cancelAnimationFrame(rafId);
      clickHandlers.forEach(({ link, handler }) => {
        link.removeEventListener('click', handler);
      });
      lenis.destroy();
    };
  }, [duration, offset, enabled]);
}
