/**
 * Case Study 的「30 秒看懂」摘要：Problem / Decision / Result。
 * 数字只使用用户确认或 metrics.ts 已核实的口径；不在这里新增未经确认的数字。
 */
import type { Lang } from '../i18n'

export type CaseSummary = {
  problem: string
  decision: string
  result: { value: string; text: string }
}

export const caseSummaries: Record<Lang, Record<string, CaseSummary>> = {
  zh: {
    'seller-profit': {
      problem: '新手卖家真正的问题不是选品，而是无法快速判断商品是否赚钱。',
      decision: 'LLM 直接进行数值计算的一致率只有 40%。因此把确定性计算交给 Python，LLM 只负责解释。',
      result: { value: '40% → 100%', text: '同一 Eval Set 下的数值一致性。' },
    },
    'stock-news': {
      problem: '每天人工筛选大量财经新闻、并判断其关联板块，效率很低。',
      decision: '固定同一批候选新闻，比较规则与 Agent 的筛选结果，再分别移除规划和复核环节，检查各自的贡献。',
      result: { value: '295', text: '条离线样本，覆盖 8 个板块。Agent 精确率 95.3%，召回率 70.1%。' },
    },
    arcana: {
      problem: '让 AI 直接“抽牌”，会把确定的牌面事实与概率性的解读混在一起。',
      decision: '由确定性引擎完成并冻结抽牌结果，LLM 只在结果冻结后负责解读。',
      result: { value: '0 → 1', text: '从概念到真实可运行的 AI Web 产品。' },
    },
  },
  en: {
    'seller-profit': {
      problem: 'First-time sellers don’t struggle to pick products — they can’t quickly tell whether a product makes money.',
      decision: 'Direct LLM calculation was numerically consistent only 40% of the time. Deterministic calculation moved to Python; the LLM only explains.',
      result: { value: '40% → 100%', text: 'Numeric consistency on the same eval set.' },
    },
    'stock-news': {
      problem: 'Manually screening a daily flood of financial news and mapping it to sectors was slow.',
      decision: 'I compared rules and the agent on a fixed set, then removed planning and review separately to measure their contributions.',
      result: { value: '295', text: 'offline samples across eight sectors. Agent precision was 95.3% and recall was 70.1%.' },
    },
    arcana: {
      problem: 'Letting AI “draw” the cards mixes fixed card facts with probabilistic interpretation.',
      decision: 'A deterministic engine performs and freezes the draw; the LLM only interprets once the result is fixed.',
      result: { value: '0 → 1', text: 'From concept to a working AI web product.' },
    },
  },
}
