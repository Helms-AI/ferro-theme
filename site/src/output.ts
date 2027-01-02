import { readValues } from './engine';

type Form = 'css' | 'tokens' | 'terminal';
export interface Output { show(css: string, tokens: string): void }

/** Shows the theme that is on in each of the forms the engine writes. */
export function startOutput(box: HTMLElement): Output {
  const code = box.querySelector('code')!;
  let css = '', tokens = '';
  const render = (): void => {
    const form = box.querySelector<HTMLInputElement>('input[name=form]:checked')!.value as Form;
    code.textContent = form === 'css' ? css.trim() : form === 'tokens' ? JSON.stringify(JSON.parse(tokens || '{}'), null, 2) : terminal(css);
    code.parentElement!.scrollTop = 0;
  };
  box.addEventListener('change', render);
  return { show(nextCss, nextTokens) { css = nextCss; tokens = nextTokens; render(); } };
}

/** The same codes as `ansi_fg` writes, with the escape character spelled out. */
function terminal(css: string): string {
  const values = readValues(css);
  return ['text-primary', 'text-secondary', 'text-muted', 'accent', 'term-red', 'term-green', 'term-yellow', 'term-blue', 'term-magenta', 'term-cyan'].map(name => {
    const n = Number.parseInt((values.get(`--ui-${name}`) ?? '#000000').slice(1), 16);
    return `${name.replace('term-', 'ansi ').padEnd(16)}\\e[38;2;${n >> 16 & 255};${n >> 8 & 255};${n & 255}m`;
  }).join('\n');
}
