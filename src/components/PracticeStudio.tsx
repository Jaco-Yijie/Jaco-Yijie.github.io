import { practiceTopics } from '../data/practiceTopics'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent } from '../hooks'
import { useLang, useLangHref } from '../i18n'
import { Eyebrow } from './ui'



export function PracticeStudio() {
  const c = useContent()
  const { lang } = useLang()
  const withLang = useLangHref()
  const [active, setActive] = useState<string>(practiceTopics[0].slug)
  const note = c.learning.notes.find(item => item.slug === active)
  if (!note) return null
  return (
    <section id="practice-studio" className="practice-studio" aria-labelledby="practice-heading">
      <div className="shell compact-section">
        <header className="section-heading">
          <Eyebrow>{lang === 'zh' ? '持续学习，落到实践' : 'Learning through building'}</Eyebrow>
          <h2 id="practice-heading" className="editorial-title">{lang === 'zh' ? '从会用，到理解为什么。' : 'Beyond the tool. Into the why.'}</h2>
          <p className="studio-lead">{lang === 'zh' ? '把项目里的失败、取舍和判断，写成下一次能用上的经验。' : 'Failures, trade-offs and decisions from real projects, carried into the next build.'}</p>
        </header>
        <div className="practice-layout">
          <div className="practice-topics" role="group" aria-label={c.nav.learning}>
            {practiceTopics.map(topic => <button type="button" key={topic.key} aria-pressed={active === topic.slug} onClick={() => setActive(topic.slug)}><span>{topic.key}</span><span aria-hidden="true">{active === topic.slug ? '−' : '+'}</span></button>)}
          </div>
          <article className="practice-note" aria-live="polite" aria-atomic="true">
            <p className="practice-source">{note.from || c.learning.labels.learningNote} · {note.readingTime}</p>
            <h3>{note.title}</h3><p>{note.summary}</p>
            {note.keyIdea && <blockquote>{note.keyIdea}</blockquote>}
            <Link to={`${withLang('/learning')}#${note.slug}`}>{lang === 'zh' ? '阅读完整笔记' : 'Read the full note'}</Link>
          </article>
        </div>
      </div>
    </section>
  )
}
