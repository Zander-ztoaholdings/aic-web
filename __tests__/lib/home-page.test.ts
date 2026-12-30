import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'fs';
import path from 'path';
import { PLATFORM_AREAS, TRACKED_FRAMEWORKS } from '@/app/data/platform-data';

const root = path.resolve(__dirname, '../..');
const sections = readFileSync(path.join(root, 'app/components/home/HomeSections.tsx'), 'utf8');
const nav = readFileSync(path.join(root, 'app/components/SiteNav.tsx'), 'utf8');
const layout = readFileSync(path.join(root, 'app/components/ClientLayout.tsx'), 'utf8');

describe('home page below the stack', () => {
  it('has a picture for every platform area', () => {
    for (const a of PLATFORM_AREAS) {
      const file = sections.match(new RegExp(`${a.id}: "(/home/[\\w-]+\\.jpg)"`))?.[1];
      expect(file, a.id).toBeTruthy();
      expect(existsSync(path.join(root, 'public', file!))).toBe(true);
    }
  });

  it('claims as many frameworks as the platform tracks', () => {
    expect(sections).toContain('Twenty frameworks');
    expect(TRACKED_FRAMEWORKS).toHaveLength(20);
  });

  it('shares one menu with every other page, with a way to log in', () => {
    expect(layout.match(/<SiteNav \/>/g)).toHaveLength(2);
    expect(nav).toMatch(/navGroups.*from "@\/app\/data\/navigation"/);
    expect(nav).toContain('href="/login"');
  });
});
