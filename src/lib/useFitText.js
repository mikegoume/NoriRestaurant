import { useLayoutEffect } from 'react';

/**
 * Μικραίνει τη γραμματοσειρά ενός τίτλου (με white-space: pre) ώστε η μεγαλύτερη
 * γραμμή του να χωράει στο πλάτος του γονέα. Αν χωράει ήδη, μένει το μέγεθος του CSS.
 * Έτσι ένας μεγάλος τίτλος σε άλλον πελάτη/γλώσσα δεν κόβεται ούτε σπάει σε 4 γραμμές.
 */
export default function useFitText(ref, text) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const fit = () => {
      el.style.fontSize = '';
      const available = el.parentElement.clientWidth;
      const natural = el.scrollWidth;
      if (natural > available && available > 0) {
        const base = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${Math.floor(base * (available / natural) * 100) / 100}px`;
      }
    };

    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [ref, text]);
}
