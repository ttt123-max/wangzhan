import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { videos, videoCategories, filterVideos } from '../lib/content/videos';

const publicPath = (url: string) =>
  path.join(process.cwd(), 'public', url.replace(/^\//, ''));

describe('videos', () => {
  it('has at least three videos with required metadata', () => {
    expect(videos.length).toBeGreaterThanOrEqual(3);
    expect(new Set(videos.map((v) => v.id)).size).toBe(videos.length);
    expect(new Set(videos.map((v) => v.slug)).size).toBe(videos.length);
    expect(new Set(videos.map((v) => v.order)).size).toBe(videos.length);
    expect(
      videos.every(
        (v) =>
          Boolean(v.title && v.summary && v.category) &&
          /^\d{2}:\d{2}$/.test(v.duration) &&
          v.src.startsWith('/videos/') &&
          v.poster.startsWith('/videos/')
      )
    ).toBe(true);
  });

  it('has an existing video file and poster for every entry', () => {
    for (const video of videos) {
      expect(fs.existsSync(publicPath(video.src))).toBe(true);
      expect(fs.existsSync(publicPath(video.poster))).toBe(true);
    }
  });

  it('filters by category and keeps the configured order', () => {
    const all = filterVideos(videos, '全部');
    expect(all.map((v) => v.order)).toEqual([...all.map((v) => v.order)].sort((a, b) => a - b));

    const privacy = filterVideos(videos, '个人信息保护');
    expect(privacy.length).toBeGreaterThan(0);
    expect(privacy.every((v) => v.category === '个人信息保护')).toBe(true);
  });

  it('derives unique categories from the video data', () => {
    const categories = videoCategories();
    expect(new Set(categories).size).toBe(categories.length);
    expect(categories).toContain('个人信息保护');
    expect(categories).toContain('网络反诈');
  });
});
