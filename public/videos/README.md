# 普法视频素材

添加新视频只需三步：

1. 把 `.mp4` 和封面 `.jpg` 放进本目录，建议文件名使用小写英文和连字符。
2. 打开 `lib/content/videos.ts`，复制一条现有数据，修改 `id`、`slug`、`title`、`summary`、`category`、`duration`、`src`、`poster` 和 `order`。
3. 运行 `pnpm build`。页面、分类筛选和播放列表会自动读取新视频，不需要改组件。

## 当前视频

- `account-rental-risk.mp4`：网络账号出租转让的法律风险
- `photo-privacy-check.mp4`：晒图前先检查，别让照片泄露个人信息
- `innovation-first-lesson.mp4`：创新创业第一课，从真问题到最小产品
