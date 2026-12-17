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
      title: '日报更短了，漏掉了什么？', status: '离线对照与消融实验 · 8 个板块',
      points: ['我固定了 8 个板块的 295 条候选新闻。规则基线全部保留，精确率为 69.2%，召回率为 100%。Agent 保留了 150 条，其中 143 条符合标注，精确率为 95.3%，召回率为 70.1%。', 'Agent 的 F1 为 0.808，略低于规则的 0.818。只保留 ReAct 执行器时，F1 为 0.810。完整流程提高了精确率，但没有提高综合得分。', '复查 61 条漏选时，我发现其中 11 条涉及重复报道。标注要求逐条保留，Agent 则合并了同一事件。下一步应统一去重标准，再做人工复核。当前标注由 AI 辅助完成，尚未人工复核。'],
      source: 'https://github.com/Jaco-Yijie/stock_news/blob/main/eval_report.md',
    },
  },
  en: {
    arcana: {
      title: 'From an experience prototype to a verifiable product', status: 'Locally verified · Public beta pending',
      points: ['Authentication, PostgreSQL history, account isolation and deletion passed local acceptance. Guest access remains available.', 'Added streaming, cancellation, timeout and interrupted-stream handling; verified backup restoration and persistence.', 'Independent staging preparation is complete. Deployment and public beta acceptance remain pending; real-model performance gains are unverified.'],
      source: 'Arcana docs/phase1-report.md, phase2-report.md, phase3-1-report.md; progress review chat 查看项目当前进度',
    },
    'stock-news': {
      title: 'What did the shorter briefing leave out?', status: 'Offline comparison and ablation · Eight sectors',
      points: ['I froze 295 candidates across eight sectors. Rules kept all of them, with 69.2% precision and 100% recall. The agent kept 150, of which 143 matched the labels, giving 95.3% precision and 70.1% recall.', 'F1 was 0.808 for the full agent, 0.818 for rules and 0.810 for ReAct alone. Adding planning and review improved precision over ReAct alone without improving F1.', 'Eleven of the 61 misses involved duplicate coverage. The labels kept each report while the agent grouped stories by event. The AI-assisted labels still need human review under a consistent duplication policy.'],
      source: 'https://github.com/Jaco-Yijie/stock_news/blob/main/eval_report.md',
    },
  },
}
