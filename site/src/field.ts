export interface Field { show(values: ReadonlyMap<string, string>): void }

/** Every value of the theme as one tile. The ones that just changed light up. */
export function startField(box: HTMLElement): Field {
  const grid = box.querySelector<HTMLElement>('.tiles')!, caption = box.querySelector<HTMLElement>('.named')!, resting = caption.textContent ?? '';
  let last: ReadonlyMap<string, string> = new Map();
  grid.addEventListener('pointerover', event => {
    const tile = event.target instanceof HTMLElement ? event.target.closest<HTMLElement>('[data-name]') : null;
    if (tile) caption.textContent = `${tile.dataset['name']}: ${tile.dataset['value']}`;
  });
  grid.addEventListener('pointerleave', () => { caption.textContent = resting; });
  return {
    show(values) {
      const accent = values.get('--ui-accent'), soft = values.get('--ui-accent-soft');
      grid.replaceChildren(...[...values].map(([name, value]) => {
        const tile = document.createElement('i'), px = /^(\d+)px$/.exec(value)?.[1];
        tile.dataset['name'] = name; tile.dataset['value'] = value;
        if (value.startsWith('#')) { tile.style.setProperty('--tile', value); tile.className = 'color'; }
        else if (px) { tile.style.setProperty('--size', `${Math.max(2, Math.min(24, Number(px)))}px`); tile.className = 'size'; }
        if (FOLLOWERS.has(name) && (value === accent || value === soft)) tile.classList.add('follows');
        if (last.size > 0 && last.get(name) !== value) tile.classList.add('changed');
        return tile;
      }));
      last = values;
    }
  };
}

/** What AccentThemePatch moves in Ferro Theme 0.3.1. */
const FOLLOWERS: ReadonlySet<string> = new Set(['accent', 'focus-ring', 'accent-soft', 'edgetab-edge', 'reserve-fill', 'splitter-active', 'chart-s1', 'term-cursor', 'term-selection', 'term-dock-edge'].map(name => `--ui-${name}`));
