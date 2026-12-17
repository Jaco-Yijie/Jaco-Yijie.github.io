import { useLang } from '../i18n'
import { Eyebrow } from './ui'

export function Experience() {
  const { lang } = useLang()
  const zh = lang === 'zh'
  const items = zh ? [
    ['AI 桌宠独立交付', '独立负责 AI 桌宠从需求分析、开发到双平台上线的全过程，并持续迭代。通过 Electron 独立子进程将会话状态映射到 8 类动画，解决窗口焦点冲突和界面卡顿。'],
    ['会议纪要与异常恢复', '负责会议纪要初版前端与交互开发。接口联调时，参与修复音频流传输和断线续传问题，处理录音异常中断后界面与实际状态不一致的情况。'],
    ['产品提案与原型', '基于桌面 Agent 的使用体验，独立提出两项功能提案，分别完成需求分析、Figma 交互原型和技术可行性调研。'],
    ['测试与发布', '累计提交 40 多次代码变更，参与代码审查、单元测试和发布前回归，重点验证接口异常后界面能否恢复到正确状态。'],
  ] : [
    ['AI desktop pet', 'I owned the desktop pet from requirements through launch on two platforms and subsequent updates. I used a separate Electron process to map conversation states to eight animation types and resolved focus conflicts and UI lag.'],
    ['Meeting notes and recovery', 'I built the initial frontend and interactions. During integration, I helped fix audio streaming and reconnection issues and brought the interface back in sync with recording state after interruptions.'],
    ['Requirements and prototyping', 'After exploring the desktop agent, I proposed two features and developed the requirements, Figma interaction prototypes and technical feasibility studies for both.'],
    ['Testing and release', 'I made over 40 Git commits and contributed to code review, unit testing and release regression checks, focusing on UI recovery after API failures.'],
  ]
  return <section id="experience" className="studio-experience" aria-labelledby="experience-heading"><div className="shell compact-section">
    <header className="section-heading"><Eyebrow>{zh ? '企业实践' : 'Industry experience'}</Eyebrow><h2 id="experience-heading" className="editorial-title">{zh ? 'Agent 桌面产品研发实习' : 'Desktop AI agent development internship'}</h2></header>
    <div className="experience-layout"><div className="experience-role"><p>{zh ? '2026.10 — 至今' : 'Oct 2026 — Present'}</p><h3>{zh ? '腾易科技' : 'Tengyi Technology'}</h3><p>{zh ? 'Agent 研发实习生' : 'Agent Development Intern'}</p><span>AI Coding · Electron · Frontend</span></div>
    <div className="internship-contributions">{items.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div>
  </div></section>
}
