/** Ferro Theme 0.3.1, compiled to WebAssembly from `ferro/live_tests.ferro`. */
export const THEMES = ['ferro', 'ferro-light', 'obsidian', 'paper', 'cobalt', 'cobalt-light', 'high-contrast'] as const;
export type ThemeId = (typeof THEMES)[number];

interface LiveExports extends WebAssembly.Exports {
  readonly memory: WebAssembly.Memory;
  theme(result: number, number: bigint, form: bigint): void;
  recolor(result: number, number: bigint, accent: bigint, label: bigint): void;
}

export interface Check { readonly name: string; readonly measured: number; readonly needed: number }
export interface Recolored { readonly accepted: boolean; readonly checks: readonly Check[]; readonly css: string }
export interface Engine {
  css(id: ThemeId): string;
  tokens(id: ThemeId): string;
  recolor(id: ThemeId, accent: string, label: string): Recolored;
}

let loading: Promise<Engine> | undefined;

export function loadEngine(): Promise<Engine> { return loading ??= start(); }

async function start(): Promise<Engine> {
  const response = await fetch(`${import.meta.env.BASE_URL}wasm/live.wasm`);
  if (!response.ok) throw new Error(`live.wasm: ${response.status}`);
  const program = await WebAssembly.compile(await response.arrayBuffer());
  // The program never frees its 1 MB, so each call gets a new copy.
  const run = (work: (live: LiveExports, result: number) => void): string => {
    const live = new WebAssembly.Instance(program).exports as LiveExports, result = live.memory.buffer.byteLength;
    live.memory.grow(1);
    work(live, result);
    const record = new DataView(live.memory.buffer, result);
    return new TextDecoder().decode(new Uint8Array(live.memory.buffer, record.getUint32(0, true), Number(record.getBigInt64(8, true))));
  };
  const index = (id: ThemeId): bigint => BigInt(THEMES.indexOf(id)), pack = (hex: string): bigint => BigInt(`0x${hex.slice(1)}`);
  return {
    css: id => run((live, result) => live.theme(result, index(id), 0n)),
    tokens: id => run((live, result) => live.theme(result, index(id), 1n)),
    recolor(id, accent, label) {
      const text = run((live, result) => live.recolor(result, index(id), pack(accent), pack(label)));
      const [head = '', css = ''] = text.split('\n\n'), [verdict, ...lines] = head.trim().split('\n');
      return {
        accepted: verdict === 'ok', css,
        checks: lines.map(line => { const [name = '', measured, needed] = line.split(' '); return { name, measured: Number(measured) / 100, needed: Number(needed) / 100 }; })
      };
    }
  };
}

/** The values of a theme, in the order the engine writes them. */
export function readValues(css: string): ReadonlyMap<string, string> {
  return new Map([...css.matchAll(/^\s*(--ui-[\w-]+): (.+);$/gm)].map(([, name = '', value = '']) => [name, value]));
}
