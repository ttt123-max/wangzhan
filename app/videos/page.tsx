import type { Metadata } from 'next';
import { videos } from '@/lib/content';
import { VideoWorkspace } from '@/components/videos/VideoWorkspace';

export const metadata: Metadata = {
  title: '普法视频 · 法治先锋 · 科小獬',
  description: '用短视频看懂网信法律：个人信息保护、网络反诈与创新创业普法微课。'
};

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue">普法视频</p>
        <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground">
          用短视频看懂身边的网信法律
        </h1>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
          科小獬把个人信息保护、网络反诈和创新创业中的法律风险，讲成几分钟就能看完的短视频。内容持续更新。
        </p>
      </div>
      <VideoWorkspace videos={videos} />
    </div>
  );
}
