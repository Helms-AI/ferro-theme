import { reducedMotion } from './motion';

export interface Lamp { point(plate: number): void }

/** A lamp over the seven plates. It follows a mouse, and goes to the plate of the theme that is on. */
export function startLamp(box: HTMLElement): Lamp {
  let home = { x: 9, y: 58 };
  const upright = matchMedia('(max-width: 820px)');
  let plate = 0;
  const place = (x: number, y: number): void => { box.style.setProperty('--lamp-x', `${x}%`); box.style.setProperty('--lamp-y', `${y}%`); };
  const rest = (): void => { home = upright.matches ? { x: 50, y: 12.1 + plate * 12.2 } : { x: 9.2 + plate * 13.6, y: 52 }; place(home.x, home.y); };
  box.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    const area = box.getBoundingClientRect();
    place((event.clientX - area.left) / area.width * 100, (event.clientY - area.top) / area.height * 100);
  });
  box.addEventListener('pointerleave', rest);
  upright.addEventListener('change', rest);
  return { point(next) { plate = next; rest(); } };
}
