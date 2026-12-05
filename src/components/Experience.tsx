import { useLang } from '../i18n'
import { Eyebrow } from './ui'

export function Experience() {
  const { lang } = useLang()
  const zh = lang === 'zh'
  const items = zh ? [
    ['需求分析与原型', '体验 AI Agent 桌面产品后，我独立提出两项功能提案，并为提案完成需求分析、Figma 交互原型和技术可行性调研。'],
    ['AI 桌宠', '我独立完成了 AI 桌宠的需求分析、开发和上线，并独立负责上线后的迭代更新。我用 Electron 独立子进程将会话状态与 8 类动画联动，解决了窗口焦点冲突和界面卡顿问题，完成了双平台适配。'],
    ['会议纪要', '负责初版前端界面和交互开发。接口联调时，参与修复流式音频传输、断线续传、异常中断和前端状态不一致的问题，后续方案由带教完善。'],
    ['测试与发布', '从需求分析参与到版本发布，累计完成 40 多次 Git 提交。迭代中使用 AI 辅助编程、代码审查、单元测试和回归验证，重点检查接口异常后的状态。'],
  ] : [
    ['Requirements and prototyping', 'After exploring the desktop agent, I proposed two features and developed the requirements, Figma interaction prototypes and technical feasibility studies for both.'],
    ['AI desktop pet', 'I independently defined the requirements, built and launched the AI desktop pet, and handled all post-launch updates. I used a separate Electron process to link conversation states to eight animation types, resolved window focus conflicts and UI lag, and adapted the pet for two platforms.'],
    ['Meeting notes', 'I built the initial frontend and interactions. During integration I helped fix audio streaming, resumption after disconnects, interrupted sessions and inconsistent UI state. My mentor refined the subsequent implementation.'],
    ['Testing and release', 'I contributed more than 40 Git commits across the work from requirements to release, using AI-assisted coding, code review, unit tests and regression checks, with particular attention to UI state after interface errors.'],
  ]
  return <section id="experience" className="studio-experience" aria-labelledby="experience-heading"><div className="shell compact-section">
    <header className="section-heading"><Eyebrow>{zh ? '企业实践' : 'Industry experience'}</Eyebrow><h2 id="experience-heading" className="editorial-title">{zh ? 'Agent 桌面产品研发实习' : 'Desktop AI agent development internship'}</h2></header>
    <div className="experience-layout"><div className="experience-role"><p>{zh ? '2026.10 — 至今' : 'Oct 2026 — Present'}</p><h3>{zh ? '腾易科技' : 'Tengyi Technology'}</h3><p>{zh ? 'Agent 研发实习生' : 'Agent Development Intern'}</p><span>AI Coding · Electron · Frontend</span></div>
    <div className="internship-contributions">{items.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div>
  </div></section>
}
