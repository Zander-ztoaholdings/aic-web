import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'fs';
import path from 'path';

const root = path.resolve(__dirname, '../..');
const read = (p: string) => readFileSync(path.join(root, p), 'utf8');
const engine = read('app/components/stack/engine.js');
const css = read('app/components/stack/stack.css');

describe('home page: the AIC stack', () => {
  const clips = [...engine.matchAll(/\{file:'(\w+)'/g)].map((m) => m[1]);

  it('has the footage, poster and outline data for each of the five layers', () => {
    expect(clips).toHaveLength(5);
    const traces = read('public/stack/traces.js');
    for (const c of clips) {
      expect(existsSync(path.join(root, `public/stack/clips/${c}.mp4`))).toBe(true);
      expect(existsSync(path.join(root, `public/stack/clips/${c}.jpg`))).toBe(true);
      expect(traces).toContain(`"${c}": {`);
    }
  });

  // The page takes over the wheel, touch and keys. A listener left behind would
  // stop every other page from scrolling after a visitor moves on.
  it('ties every window listener to the clean-up signal', () => {
    const listeners = engine.match(/^addEventListener\(/gm) ?? [];
    const tied = engine.match(/[{,]signal\}\);$/gm) ?? [];
    expect(listeners.length).toBeGreaterThanOrEqual(6);
    expect(tied).toHaveLength(listeners.length);
  });

  it('keeps its styles to itself', () => {
    const selectors = css
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .split('{')
      .slice(0, -1)
      .map((s) => s.split(/[;}]/).pop()!.trim())
      .filter((s) => s && !s.startsWith('@'));
    for (const s of selectors.flatMap((x) => x.split(/,\s*(?![^(]*\))/))) expect(s).toContain('.aic-stack');
  });
});
