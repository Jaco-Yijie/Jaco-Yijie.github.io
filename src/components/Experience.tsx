import { useLang } from '../i18n'
import { Eyebrow } from './ui'

export function Experience() {
  const { lang } = useLang()
  const zh = lang === 'zh'
  const items = zh ? [
    ['会议纪要与录音恢复', '负责会议纪要初版界面与交互。联调时发现，停止录音时如果最后一段音频不足 500 毫秒，整场会议都可能转写失败。我参与修复了发送逻辑，只在传输时给尾帧补静音，保留原始录音和真实时长，并在断线重连后同步录音状态。'],
    ['AI 桌宠独立交付', '从需求分析到 Windows 和 macOS 上线，独立开发云朵桌宠，用 8 类动画呈现 Agent 会话状态。为让用户在全屏应用里也能唤起助手，我把桌宠拆到独立的 Electron 进程，通过 IPC 唤回主窗口，保留主应用的 Dock 图标。'],
    ['共创群入口与下载页', '打通管理后台、服务端和桌面端的二维码配置流程，运营人员可以在后台更换入群码，无需客户端发版。独立用 React 重构下载页，识别 Windows 和 macOS，并在浏览器支持时区分 Apple 芯片与 Intel 机型，帮助用户选对安装包。'],
    ['从产品提案到 Agent 工具', '针对切换应用打断工作、待办容易遗漏两个场景，提出全局快捷提问窗口和待办提醒方案，制作 Figma 原型并评估技术可行性。独立开发待办插件原型，接入 Agent 工具调用，让用户在对话中创建提醒。'],
    ['测试与发布', '累计提交 40 多次代码变更，参与代码审查、单元测试和发布前回归。重点检查录音中退出、网络中断和接口异常时，界面能否正确反映任务状态。'],
  ] : [
    ['Meeting notes and recording recovery', 'I built the first meeting notes interface. During integration, we found that a final audio chunk shorter than 500 ms could cause the entire transcript to fail. I helped pad that chunk with silence only in transit, preserving the original recording and duration, and synced the UI with the recorder after reconnects.'],
    ['AI desktop pet', 'I independently built and shipped a cloud-shaped companion for Windows and macOS. Eight animations show what the agent is doing. To keep it accessible over full-screen Mac apps without losing the main Dock icon, I ran it in a separate Electron process and used IPC to bring the main window into focus.'],
    ['Community access and downloads', 'I connected the admin console, server and desktop app so staff could replace the group QR code without a client release. I also rebuilt the download page in React. It detects Windows and macOS and distinguishes Apple silicon from Intel Macs where the browser allows it.'],
    ['From prototypes to agent tools', 'I designed a global shortcut for quick questions and a reminder panel, built Figma prototypes and assessed feasibility. I then built a reminder plugin prototype and connected it to agent tool calls so users could create reminders in chat.'],
    ['Testing and release', 'I made over 40 commits and contributed to code reviews, unit tests and pre-release regression tests. I checked how the interface handled quitting during a recording, dropped connections and API failures.'],
  ]
  const projects = zh
    ? ['会议纪要', 'AI 桌宠', '共创群', '下载页重构', '待办插件原型']
    : ['Meeting notes', 'AI desktop pet', 'Community access', 'Download page', 'Reminder prototype']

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
