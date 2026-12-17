import type { SiteVideo } from '../types';

/**
 * 添加新视频：
 * 1. 把 .mp4 和封面 .jpg 放进 public/videos/
 * 2. 在下面数组里追加一条数据
 * 页面、分类筛选和播放列表会自动更新，不需要改组件。
 */
export const videos: SiteVideo[] = [
  {
    id: 1,
    slug: 'account-rental-risk',
    title: '网络账号出租转让的法律风险',
    summary:
      '出租、出借或转让网络账号看似轻松，背后可能涉及实名核验和电信网络诈骗帮助等法律风险。',
    category: '网络反诈',
    duration: '03:56',
    src: '/videos/account-rental-risk.mp4',
    poster: '/videos/account-rental-risk.jpg',
    order: 1
  },
  {
    id: 2,
    slug: 'photo-privacy-check',
    title: '晒图前先检查：别让照片泄露个人信息',
    summary:
      '快递照片、生活照片发布前，先检查并裁剪或遮挡个人信息，保护自己也保护他人。',
    category: '个人信息保护',
    duration: '00:20',
    src: '/videos/photo-privacy-check.mp4',
    poster: '/videos/photo-privacy-check.jpg',
    order: 2
  },
  {
    id: 3,
    slug: 'innovation-first-lesson',
    title: '创新创业第一课：从真问题到最小产品',
    summary:
      '科小獬陪你从发现真问题开始，做出最小产品，小步试错，快速迭代，敢想更要敢做。',
    category: '创新创业',
    duration: '00:20',
    src: '/videos/innovation-first-lesson.mp4',
    poster: '/videos/innovation-first-lesson.jpg',
    order: 3
  }
];

export function videoCategories(items: SiteVideo[] = videos): string[] {
  return Array.from(new Set(items.map((item) => item.category)));
}

export function filterVideos(items: SiteVideo[], category: string): SiteVideo[] {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  if (category === '全部') return sorted;
  return sorted.filter((item) => item.category === category);
}
