/**
 * Labels in the homepage group photo. Hover and keyboard focus are plain CSS; this adds touch,
 * where the first tap shows a label and the second one opens the project.
 */
export const initLineup = (root: HTMLElement): void => {
  let touch = false;
  const open = (item: Element | null): void => {
    root.querySelectorAll('.is-open').forEach((el) => el.classList.toggle('is-open', el === item));
    item?.classList.add('is-open');
  };
  document.addEventListener('pointerdown', (e) => {
    touch = e.pointerType === 'touch';
    if (!(e.target as Element).closest('.lineup-item')) open(null);
  });
  root.addEventListener('click', (e) => {
    const item = (e.target as Element).closest('.lineup-item');
    if (!item || !touch || item.classList.contains('is-open')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    open(item);
  });
};
