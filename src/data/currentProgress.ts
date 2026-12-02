import type { Lang } from '../i18n'

type Progress = { title: string; status: string; points: string[]; source: string }
export const currentProgress: Record<Lang, Record<string, Progress>> = {
  zh: {
    arcana: {
      title: '从体验原型，走向可验证的产品', status: '本地验收完成 · 公网 Beta 待验收',
      points: ['注册登录、PostgreSQL 云端历史、账号隔离和删除已通过本地验收；游客仍可直接体验。', '补充流式解读、取消、超时与断流处理，并验证备份恢复和持久化。', '独立 Staging 的部署准备已完成；尚未完成部署及公网 Beta 验收，真实模型性能改善未验证。'],
      source: 'Arcana docs/phase1-report.md, phase2-report.md, phase3-1-report.md; progress review chat 查看项目当前进度',
    },
    'stock-news': {
      title: '从新闻筛选，走向 Agent 与反馈闭环', status: '仓库已实现 · 效果持续评测',
      points: ['在规则管线之外引入 Agent 决策，对同一批新闻候选进行基线对照，保留决策 Trace 与兜底边界。', '差异进入 Bad Case 审核；区分误收、漏收和合理差异，避免将模型差异直接当作错误。', '接入 Telegram「该留／不该留」反馈，支持反馈导出、离线评测与 Supabase 持久化。'],
      source: 'https://github.com/Jaco-Yijie/stock_news/blob/main/README.md',
    },
  },
  en: {
    arcana: {
      title: 'From an experience prototype to a verifiable product', status: 'Locally verified · Public beta pending',
      points: ['Authentication, PostgreSQL history, account isolation and deletion passed local acceptance. Guest access remains available.', 'Added streaming, cancellation, timeout and interrupted-stream handling; verified backup restoration and persistence.', 'Independent staging preparation is complete. Deployment and public beta acceptance remain pending; real-model performance gains are unverified.'],
      source: 'Arcana docs/phase1-report.md, phase2-report.md, phase3-1-report.md; progress review chat 查看项目当前进度',
    },
    'stock-news': {
      title: 'From filtering to an agent and feedback loop', status: 'Implemented in source · Evaluation ongoing',
      points: ['An agent decision path complements rules, with shared candidate snapshots for baseline comparison, decision traces and fallback boundaries.', 'Differences enter a reviewed bad-case set: false positives, misses and reasonable differences are treated separately.', 'Telegram keep / reject feedback supports export, offline evaluation and Supabase persistence.'],
      source: 'https://github.com/Jaco-Yijie/stock_news/blob/main/README.md',
    },
  },
}
