import { useLang } from '../i18n'
import { Eyebrow } from './ui'

export function Experience() {
  const { lang } = useLang()
  const zh = lang === 'zh'
  const items = zh ? [
    ['产品探索', '体验 Agent 桌面产品，参与需求分析、交互方案与功能可行性讨论。'],
    ['桌宠功能研发', '参与桌宠前端、交互、测试与多轮问题修复，在带教指导下推进功能迭代和交付。'],
    ['会议纪要与接口协作', '负责初版前端界面和交互功能开发，参与接口对接与 Bug 修复；后续方案由带教完善。'],
    ['工程复盘', '从接口处理和测试覆盖的不足出发，持续学习规范驱动开发、代码审查、根因分析与回归验证。'],
  ] : [
    ['Product exploration', 'Explored an agent desktop product and contributed to requirements, interaction proposals and feasibility discussions.'],
    ['Desktop pet development', 'Worked on the pet’s frontend, interactions, testing and iterative fixes, with mentor guidance through delivery.'],
    ['Meeting notes and integration', 'Built the initial frontend and interactions; contributed to API integration and bug fixes. My mentor refined the subsequent implementation.'],
    ['Engineering reflection', 'Used gaps in integration and test coverage to guide ongoing study of specifications, code review, root cause analysis and regression testing.'],
  ]
  return <section id="experience" className="studio-experience" aria-labelledby="experience-heading"><div className="shell compact-section">
    <header className="section-heading"><Eyebrow>{zh ? '企业实践' : 'Industry experience'}</Eyebrow><h2 id="experience-heading" className="editorial-title">{zh ? '在真实产品里，学习对交付负责。' : 'Learning to own delivery in a real product.'}</h2></header>
    <div className="experience-layout"><div className="experience-role"><p>{zh ? '2026.10 — 至今' : 'Oct 2026 — Present'}</p><h3>{zh ? '腾易科技' : 'Tengyi Technology'}</h3><p>{zh ? 'Agent 研发实习生' : 'Agent Development Intern'}</p><span>AI Coding · Electron · Frontend</span></div>
    <div className="experience-stories">{items.map(([title, body], index) => <details key={title} open={index === 0}><summary>{title}</summary><p>{body}</p></details>)}</div></div>
  </div></section>
}
