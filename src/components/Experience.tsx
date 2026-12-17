import { useLang } from '../i18n'
import { Eyebrow } from './ui'

export function Experience() {
  const { lang } = useLang()
  const zh = lang === 'zh'
  const items = zh ? [
    ['会议纪要开发', '负责会议纪要初版前端界面和交互开发。联调时参与修复音频流传输和断线续传问题，让录音意外中断后的界面状态与实际录音状态保持一致。'],
    ['AI 桌宠独立交付', '独立完成需求分析、开发、双平台上线和后续迭代。用 Electron 独立子进程将会话状态映射到 8 类动画，解决窗口焦点冲突和界面卡顿。'],
    ['产品提案与原型', '体验桌面 Agent 后，独立提出两项功能提案，分别完成需求分析、Figma 交互原型和技术可行性调研。'],
    ['测试与发布', '累计提交 40 多次代码变更，参与代码审查、单元测试和发布前回归，重点验证接口异常后界面能否恢复到正确状态。'],
  ] : [
    ['Meeting notes development', 'I built the first version of the meeting notes interface and its interactions. During integration, I helped fix audio streaming and reconnection issues and kept the UI in sync with the recorder after interruptions.'],
    ['AI desktop pet', 'I owned the desktop pet from requirements through launch on two platforms and subsequent updates. I used a separate Electron process to map conversation states to eight animation types and resolved focus conflicts and UI lag.'],
    ['Requirements and prototyping', 'After exploring the desktop agent, I proposed two features and developed the requirements, Figma interaction prototypes and technical feasibility studies for both.'],
    ['Testing and release', 'I made over 40 Git commits and contributed to code review, unit testing and release regression checks, focusing on UI recovery after API failures.'],
  ]
  const projects = zh
    ? ['共创群', '下载页重构', '会议纪要开发', 'AI 桌宠']
    : ['Co-creation group', 'Download page redesign', 'Meeting notes development', 'AI desktop pet']

  return (
    <section id="experience" className="studio-experience" aria-labelledby="experience-heading">
      <div className="shell compact-section">
        <header className="section-heading">
          <Eyebrow>{zh ? '企业实践' : 'Industry experience'}</Eyebrow>
          <h2 id="experience-heading" className="editorial-title">
            {zh ? 'Agent 桌面产品研发实习' : 'Desktop AI agent development internship'}
          </h2>
        </header>
        <div className="experience-layout">
          <div className="experience-role">
            <div className="experience-brand">
              <span role="img" aria-label={zh ? '易车' : 'Yiche'} className="yiche-logo" />
              <h3>{zh ? '腾易科技' : 'Tengyi Technology'}</h3>
            </div>
            <p>{zh ? 'Agent 研发实习生' : 'Agent Development Intern'}</p>
            <p>{zh ? '2026.10 — 至今' : 'Oct 2026 — Present'}</p>
            <h4>{zh ? '参与项目' : 'Projects'}</h4>
            <ul className="experience-projects">
              {projects.map(project => <li key={project}>{project}</li>)}
            </ul>
          </div>
          <div className="internship-contributions">
            {items.map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
