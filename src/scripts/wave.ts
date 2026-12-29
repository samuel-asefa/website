/**
 * DexArm waves once when it first comes into view, and again whenever its hand or the button that
 * says to get in touch is hovered. A wave always finishes, so moving in and out never cuts it off.
 */
export const initWave = (hands: HTMLElement[]): void => {
  const wave = (hand: HTMLElement, how: 'is-hello' | 'is-waving'): void => {
    if (!hand.matches('.is-hello, .is-waving')) hand.classList.add(how);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        wave(e.target as HTMLElement, 'is-hello');
      }
    },
    { threshold: 0.7 },
  );

  for (const hand of hands) {
    io.observe(hand);
    hand.addEventListener('animationend', () => hand.classList.remove('is-hello', 'is-waving'));
    const again = (): void => {
      io.unobserve(hand);
      wave(hand, 'is-waving');
    };
    const triggers = [hand.closest('a'), ...(hand.closest('.closing')?.querySelectorAll('.btn') ?? [])];
    for (const t of triggers) {
      t?.addEventListener('pointerenter', again);
      t?.addEventListener('focus', () => t.matches(':focus-visible') && again());
    }
  }
};
