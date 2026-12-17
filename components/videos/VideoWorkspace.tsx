'use client';

import { useMemo, useState } from 'react';
import { CircleAlert, CirclePlay, Clock, Film, RotateCcw, Video } from 'lucide-react';
import type { SiteVideo } from '@/lib/types';
import { filterVideos, videoCategories } from '@/lib/content/videos';
import { Badge } from '@/components/ui/Badge';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { cn } from '@/lib/utils';

type PlaybackStatus = 'loading' | 'ready' | 'error';

export function VideoWorkspace({ videos }: { videos: SiteVideo[] }) {
  const categories = useMemo(() => ['全部', ...videoCategories(videos)], [videos]);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [selectedId, setSelectedId] = useState<number | null>(videos[0]?.id ?? null);
  const [status, setStatus] = useState<PlaybackStatus>('loading');
  const [reloadKey, setReloadKey] = useState(0);

  const filtered = useMemo(
    () => filterVideos(videos, activeCategory),
    [videos, activeCategory]
  );
  const selected = useMemo(
    () => filtered.find((video) => video.id === selectedId) ?? filtered[0] ?? null,
    [filtered, selectedId]
  );

  const handleCategory = (category: string) => {
    setActiveCategory(category);
    const next = filterVideos(videos, category);
    if (next.length > 0 && !next.some((video) => video.id === selectedId)) {
      setSelectedId(next[0].id);
    }
  };

  if (videos.length === 0) {
    return (
      <EmptyState
        icon={Video}
        title="视频内容准备中"
        description="更多科小獬普法视频正在整理，稍后再来看看。"
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section aria-label="视频播放器">
        {selected ? (
          <>
            <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-[#0d1b3d] shadow-soft">
              <video
                key={`${selected.id}-${reloadKey}`}
                src={selected.src}
                poster={selected.poster}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full"
                aria-label={`${selected.title} 普法视频`}
                onLoadStart={() => setStatus('loading')}
                onLoadedMetadata={() => setStatus('ready')}
                onCanPlay={() => setStatus('ready')}
                onPlaying={() => setStatus('ready')}
                onWaiting={() => setStatus('loading')}
                onError={() => setStatus('error')}
              />
              {status === 'loading' ? (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-surface/95 px-3 py-2 text-sm font-medium text-foreground shadow-soft">
                    <Spinner className="h-4 w-4" />
                    正在准备视频
                  </span>
                </div>
              ) : null}
              {status === 'error' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0d1b3d]/90 px-6 text-center text-white">
                  <CircleAlert className="h-8 w-8" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold">视频加载失败</p>
                    <p className="mt-1 text-xs text-white/70">
                      请检查网络后重试，或先选择其他视频。
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('loading');
                      setReloadKey((value) => value + 1);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-[#0d1b3d] transition-colors hover:bg-white/90 active:translate-y-[1px]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    重新加载
                  </button>
                </div>
              ) : null}
            </div>

            <div className="mt-4 rounded-lg border border-border bg-surface p-5 shadow-soft">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="blue">{selected.category}</Badge>
                <Badge tone="neutral" className="gap-1">
                  <Clock className="h-3 w-3" aria-hidden />
                  {selected.duration}
                </Badge>
              </div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                {selected.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {selected.summary}
              </p>
            </div>
          </>
        ) : (
          <EmptyState
            icon={Video}
            title="该分类暂时没有视频"
            description="可以切换到其他分类，或等待后续更新。"
            action={
              <button
                type="button"
                onClick={() => handleCategory('全部')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground-soft transition-colors hover:border-brand-blue/50 hover:text-foreground active:translate-y-[1px]"
              >
                查看全部视频
              </button>
            }
          />
        )}
      </section>

      <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="视频播放列表">
        <div className="rounded-lg border border-border bg-surface p-4 shadow-soft">
          <div className="mb-3 flex items-center gap-2">
            <Film className="h-4 w-4 text-brand-blue" aria-hidden />
            <h2 className="text-sm font-semibold text-foreground">视频列表</h2>
            <span className="ml-auto text-xs text-muted">{filtered.length} 个视频</span>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {categories.map((category) => (
              <Chip
                key={category}
                active={activeCategory === category}
                onClick={() => handleCategory(category)}
                aria-pressed={activeCategory === category}
                className="px-2.5 py-1 text-xs"
              >
                {category}
              </Chip>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-lg bg-surface-2 px-3 py-6 text-center text-xs text-muted">
              该分类下暂无视频
            </p>
          ) : (
            <ul className="space-y-2">
              {filtered.map((video) => {
                const active = selected?.id === video.id;
                return (
                  <li key={video.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(video.id)}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'group flex w-full items-center gap-3 rounded-lg border p-2 text-left transition-colors',
                        active
                          ? 'border-brand-blue/60 bg-brand-blueSoft/60'
                          : 'border-transparent hover:border-border hover:bg-surface-2'
                      )}
                    >
                      <span className="relative block aspect-video w-24 shrink-0 overflow-hidden rounded-md bg-[#0d1b3d]">
                        <img
                          src={video.poster}
                          alt=""
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-[#0d1b3d]/20">
                          <CirclePlay className="h-5 w-5 text-white" aria-hidden />
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            'line-clamp-2 text-sm font-medium leading-snug',
                            active ? 'text-brand-blueStrong' : 'text-foreground'
                          )}
                        >
                          {video.title}
                        </span>
                        <span className="mt-1 flex items-center gap-1 text-xs text-muted">
                          <Clock className="h-3 w-3" aria-hidden />
                          {video.duration}
                          <span className="mx-1 text-border-strong">/</span>
                          {video.category}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
