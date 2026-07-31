'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Drives the [data-reveal] scroll animations defined in globals.css.
 *
 * Renders nothing. Mount once in the root layout.
 *
 * The `js-reveal` class is added to <html> here rather than in the CSS so
 * that the hidden state only ever exists when this observer is alive to undo
 * it. If JS fails to load, or IntersectionObserver is missing, the class is
 * never applied and every [data-reveal] element simply renders visible.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;

    if (typeof IntersectionObserver === 'undefined') return;

    root.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          // One-shot: elements must not re-hide when scrolled back past.
          observer.unobserve(entry.target);
        }
      },
      {
        // Fire slightly before the element reaches the bottom edge so the
        // motion reads as anticipation rather than a late catch-up.
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.1,
      }
    );

    /* Auto-stagger. Writing style={{'--i': n}} by hand on every card in every
       grid is the kind of thing that gets copy-pasted wrong the first time a
       list changes length. Any container marked data-reveal-group indexes its
       own revealing children instead, so the delay always matches the order
       actually rendered. An explicit --i already set inline is left alone. */
    document.querySelectorAll('[data-reveal-group]').forEach((group) => {
      group.querySelectorAll(':scope > [data-reveal]').forEach((child, i) => {
        if (!child.style.getPropertyValue('--i')) {
          child.style.setProperty('--i', String(i));
        }
      });
    });

    const targets = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    targets.forEach((el) => observer.observe(el));

    /* Fast-scroll safety net.
       IntersectionObserver only queues a callback when the intersection ratio
       CROSSES a threshold. An element that skips the viewport entirely between
       two frames — End key, trackpad flick, dragging the scrollbar — goes from
       ratio 0 (below the fold) to ratio 0 (above it) without ever crossing, so
       no callback fires and the element stays at opacity 0 permanently.
       This sweep reveals anything already scrolled past. rAF-throttled, passive,
       and it removes itself once nothing is left to reveal. */
    let queued = false;

    const sweep = () => {
      queued = false;
      const remaining = document.querySelectorAll('[data-reveal]:not(.is-visible)');

      if (remaining.length === 0) {
        window.removeEventListener('scroll', onScroll);
        return;
      }

      remaining.forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(sweep);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    /* Sweep once on mount as well as on scroll. A page can already be scrolled
       past content at the moment the observer attaches — the browser restoring
       a scroll position on refresh or back-navigation, or a jump to an #anchor.
       Those elements never cross a threshold and never receive a scroll event
       afterwards, so without this they stay invisible until the user happens to
       scroll again. */
    requestAnimationFrame(sweep);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  return null;
}
