# Portfolio refresh — 2026-12-02

## Scope

Restructure the homepage around selected work, industry experience, learning, a creative experiment and contact. Keep existing project routes, language/theme preferences, demos and résumé assets. No new dependencies or outgoing requests were added.

The UI uses project preview switching, work filters with announced result counts, native decision/experience disclosures, and a learning topic switcher. New motion is limited to CSS hover transitions and respects reduced-motion preferences. The mobile project grid no longer requires horizontal browsing.

## Design references

- https://github.com/shadcn-ui/ui — information hierarchy and accessible controls.
- https://github.com/magicuidesign/magicui — preview presentation and subtle interaction.
- https://github.com/DavidHDev/react-bits — interaction inspiration.

These are design references only. No library code or components were copied, and no packages were installed from them.

## Content evidence and boundaries

- Internship: reviewed chats 确认Agent实习岗位, 读取近期工作内容 and 开始记录第五周. The user's correction credits meeting-note initial frontend development; the week-five account explicitly credits mentor support and subsequent reimplementation. The page therefore describes participation and initial frontend ownership, without claiming independent production delivery or unverified outcome metrics.
- Learning: user-described initial SDD/TDD understanding in 学习重点分析; debugging coursework in 调试与根因分析; integration gaps from the week-five internship account. New notes explicitly state learning/practice status.
- Stock News: current public main README, including shared-candidate baseline comparison, reviewed bad cases, Telegram feedback and Supabase persistence. No model effectiveness or deployment claim is inferred from source implementation.
- Arcana: local docs/phase1-report.md, phase2-report.md and phase3-1-report.md, corroborated by 查看项目当前进度. Local acceptance and staging preparation are distinguished from pending public Beta acceptance and unverified real-model performance gains.
- Case studies retain historical material below an explicit current-progress block. Résumé PDFs and résumé URLs are unchanged.

## Verification

- `npm test`: 11 passing, including new bilingual learning destination/content coverage.
- `npm run build`: TypeScript plus Vite plus seven route shells and fallback passed.
- `git diff --check`: passed.
- Browser: reviewed desktop and narrow layouts, Chinese/English, light/dark, project filtering, preview switching, learning selection, keyboard experience disclosure, both updated case-study routes, no viewport overflow in observed layouts, no reported console errors.
- Browser viewport overrides did not reliably match the requested CSS width; precise 320/390px device coverage is not claimed. Reduced-motion rules were inspected, but OS reduced-motion emulation and video playback were not independently verified in this session.
- Prior project tests/effectiveness were not rerun; current progress summarizes the cited source records.

## Preview

`npm ci` then `npm run dev -- --host 127.0.0.1 --port 4175 --strictPort`.
