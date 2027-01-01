import './fonts';
import './themes.css';
import './base.css';
import './site.css';
import { startCopy } from './copy';
import { loadEngine, readValues, THEMES, type ThemeId } from './engine';
import { startField } from './field';
import { startLamp } from './lamp';
import { startMotion } from './motion';
import { startOutput } from './output';
import { startPour } from './pour';

const root = document.documentElement;
const pick = <E extends Element>(selector: string): E => document.querySelector<E>(selector)!;
const value = (name: string): string => getComputedStyle(root).getPropertyValue(name).trim();

startMotion();
startCopy();
const pour = startPour(pick('.mould')), lamp = startLamp(pick('.plates')), field = startField(pick('#field')), output = startOutput(pick('#output'));
const color = pick<HTMLInputElement>('#accent'), verdict = pick<HTMLElement>('#verdict'), checks = pick<HTMLElement>('#checks');
const hex = pick<HTMLElement>('#accent-hex');
let theme: ThemeId = 'ferro';

const isTheme = (id: string): id is ThemeId => (THEMES as readonly string[]).includes(id);
const label = (): string => pick<HTMLInputElement>('input[name=label]:checked').value;
const NAMES: Readonly<Record<string, string>> = {
  metadata_non_empty: 'It has a name and typefaces', text_primary_on_bg_canvas: 'Text on the page', text_primary_on_bg_surface: 'Text on a panel',
  text_secondary_on_bg_surface: 'Second text on a panel', text_muted_on_bg_elevated_aa: 'Quiet text on a raised panel', accent_fg_on_accent: 'Words on the accent',
  reason_on_bg_surface_aa: 'Reasoning text on a panel', terminal_fg_on_terminal_bg: 'Terminal text', chart_tooltip_fg_on_tooltip_bg: 'Chart label',
  autonomy_read_only_fg_on_bg: 'Read-only badge', autonomy_workspace_fg_on_bg: 'Workspace badge', autonomy_unrestricted_fg_on_bg: 'Unrestricted badge'
};

function repaint(css: string): void {
  const light = value('color-scheme') === 'light';
  pour.pour(value('--ui-accent'), light);
  field.show(readValues(css));
}

async function wear(id: ThemeId): Promise<void> {
  theme = id;
  root.removeAttribute('style');
  root.dataset['ui'] = id;
  for (const input of document.querySelectorAll<HTMLInputElement>('input[name^=theme]')) input.checked = input.value === id;
  lamp.point(THEMES.indexOf(id));
  color.value = value('--ui-accent');
  hex.textContent = color.value;
  const dark = value('--ui-accent-fg') !== '#ffffff';
  pick<HTMLInputElement>(`input[name=label][value="${dark ? '#0b0d12' : '#ffffff'}"]`).checked = true;
  const engine = await loadEngine();
  repaint(engine.css(id));
  output.show(engine.css(id), engine.tokens(id));
  const { checks: results } = engine.recolor(id, color.value, value('--ui-accent-fg'));
  tell(true, results, 'This is the theme as it ships.');
}

function tell(accepted: boolean, results: readonly { readonly name: string; readonly measured: number; readonly needed: number }[], words: string): void {
  verdict.dataset['accepted'] = String(accepted);
  verdict.textContent = words;
  checks.replaceChildren(...results.slice(1).map(({ name, measured, needed }) => {
    const row = document.createElement('li'), what = document.createElement('span'), ratio = document.createElement('span');
    row.dataset['pass'] = String(measured >= needed);
    what.textContent = NAMES[name] ?? name;
    ratio.textContent = `${measured.toFixed(2)} to 1`;
    row.append(what, ratio);
    return row;
  }));
}

async function recolor(): Promise<void> {
  const engine = await loadEngine(), result = engine.recolor(theme, color.value, label());
  const words = result.checks.find(check => check.name === 'accent_fg_on_accent');
  hex.textContent = color.value;
  if (!result.accepted) {
    tell(false, result.checks, `Refused. The words on it reach ${words?.measured.toFixed(2)} to 1, and need 4.50. The page keeps its last colour.`);
    return;
  }
  for (const [name, next] of readValues(result.css)) root.style.setProperty(name, next);
  tell(true, result.checks, `Accepted. The words on it reach ${words?.measured.toFixed(2)} to 1, and need 4.50.`);
  repaint(result.css);
  output.show(result.css, engine.tokens(theme));
}

document.addEventListener('change', event => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  if (input.name.startsWith('theme') && isTheme(input.value)) void wear(input.value);
  if (input === color || input.name === 'label') void recolor();
});
pick('#bad').addEventListener('click', () => {
  color.value = '#ffe600';
  pick<HTMLInputElement>('input[name=label][value="#ffffff"]').checked = true;
  void recolor();
});
void wear('ferro');
