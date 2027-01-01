import { reducedMotion } from './motion';

export interface Pour {
  /** Lets a new colour run from the funnel over the old one. */
  pour(color: string, light: boolean): void;
}

/** `scene` holds the picture and one flat layer of colour behind a mask of its lamps. */
export function startPour(scene: HTMLElement): Pour {
  return {
    pour(color, light) {
      document.documentElement.dataset['scheme'] = light ? 'light' : 'dark';
      const old = [...scene.querySelectorAll<HTMLElement>('.tint')], last = old.at(-1);
      if (!last || last.style.backgroundColor === color) return;
      // The old layer keeps its colour while the page already wears the new one.
      for (const layer of old) layer.style.backgroundColor ||= 'transparent';
      const next = document.createElement('i');
      next.className = 'tint';
      next.style.backgroundColor = color;
      scene.append(next);
      const clear = (): void => { for (const layer of old) layer.remove(); };
      if (reducedMotion.matches) { clear(); return; }
      const from = getComputedStyle(scene).getPropertyValue('--from').trim();
      next.animate([{ clipPath: `circle(0% at ${from})` }, { clipPath: `circle(90% at ${from})` }], { duration: 1300, easing: 'cubic-bezier(0.45, 0, 0.3, 1)' }).finished.then(clear, clear);
    }
  };
}
