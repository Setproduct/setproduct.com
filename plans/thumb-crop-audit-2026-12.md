# Аудит обрезки миниатюр

Пар проверено: **275**. Пригодных: 257. Пропущено: 18.

- HIGH: **37** — в отрезанной полосе есть плотные края: текст, границы UI, то есть настоящее содержание
- MEDIUM: 112 — края в полосе есть, но слабее; стоит посмотреть глазами
- WATCH: 3 — полоса с содержанием, но картина симметричная (содержание есть и в сохранённой части)
- OK: 105

## Как читать

- `Thumb` — размер готовой миниатюры.
- `Cut per side` — сколько процентов кадра срезает рамка мега-меню (158×125 = 1.264) с каждой стороны при финальном соотношении.
- `Band vs kept` — доля «жёстких краёв» (градиент выше 0.35) в худшей отрезанной полосе и в сохранённой части.
- `Opposite` — то же для второй полосы. Это главная колонка: если она близка к нулю, содержание стояло у одного края.
- `Asymmetry` — 1 минус отношение второй полосы к первой. 1.0 значит, что содержание только с одной стороны.
- `Score` — bandHard × (1 + asymmetry) × 100, для сортировки.

Почему порог именно такой: однородный градиент даёт 0.00 % жёстких краёв (Glisse после замены — 0.00 / 0.00), мелкий UI-текст 3–10 %, плотный блок текста 15–25 %. Обрезка считается опасной, когда полоса набирает не меньше 2 % и при этом заметно детальнее противоположной: именно так выглядит срезанный заголовок.

Вердикт считается по финальной геометрии «исходник → рамка 1.264», а не по промежуточному файлу: именно её видит читатель.

## HIGH — режется содержание

| Verdict | Kind | Slug | Thumb | Cut per side | Band vs kept | Opposite | Asymmetry | Score |
|---|---|---|---|---|---|---|---|---|
| HIGH | blog | retro-brutalist-ui-design-2026 | 800x633 | 2.8% | right 13.48% vs kept 10.02% | 0% | 1 | 26.96 |
| HIGH | blog | ais-impact-on-graphic-design | 800x633 | 2.8% | left 12.22% vs kept 5.69% | 0.73% | 0.94 | 23.72 |
| HIGH | blog | figma-resources-review-1 | 800x633 | 8.1% | left 13.72% vs kept 8.86% | 4.58% | 0.67 | 22.86 |
| HIGH | resource | accordion-guide | 800x600 | 2.8% | left 10.74% vs kept 3.93% | 0.78% | 0.93 | 20.7 |
| HIGH | blog | how-to-design-landing | 800x633 | 2.8% | right 11.67% vs kept 7.36% | 3.06% | 0.74 | 20.28 |
| HIGH | resource | free-ios-ui-kit | 800x600 | 2.8% | right 9.38% vs kept 7.62% | 0% | 1 | 18.75 |
| HIGH | blog | designer-resume-22-interviews-teardown | 800x633 | 2.8% | right 9.34% vs kept 10.53% | 0.42% | 0.96 | 18.27 |
| HIGH | blog | red-flags-in-guest-post-outreach | 800x633 | 2.8% | right 9.16% vs kept 2.3% | 0.88% | 0.9 | 17.43 |
| HIGH | resource | 12-free-mobile-templates | 800x600 | 2.8% | right 7.97% vs kept 7.67% | 0% | 1 | 15.94 |
| HIGH | resource | material-you-for-web-apps | 800x600 | 2.8% | left 8.06% vs kept 5.32% | 1.04% | 0.87 | 15.07 |
| HIGH | blog | the-art-of-logo-design | 800x633 | 2.8% | left 7.5% vs kept 6.18% | 1.98% | 0.74 | 13.02 |
| HIGH | blog | why-some-designers-dislike-ai | 800x633 | 7.5% | right 6.88% vs kept 3.84% | 1.18% | 0.83 | 12.58 |
| HIGH | resource | ramka | 800x600 | 14.4% | right 8.32% vs kept 9.63% | 4.11% | 0.51 | 12.54 |
| HIGH | blog | guest-posting-opportunities | 800x633 | 8.1% | left 6.61% vs kept 5.77% | 1.52% | 0.77 | 11.7 |
| HIGH | blog | dropdown-ui-design | 800x633 | 2.8% | right 5.63% vs kept 3.08% | 0% | 1 | 11.25 |
| HIGH | resource | hyper-charts | 800x600 | 2.8% | right 4.74% vs kept 2.92% | 0% | 1 | 9.48 |
| HIGH | blog | figma-20-newest-templates | 800x633 | 2.8% | left 6.28% vs kept 7.89% | 3.11% | 0.5 | 9.44 |
| HIGH | resource | zeus-ui-free-website-template | 800x600 | 2.8% | right 4.95% vs kept 5.35% | 1.39% | 0.72 | 8.51 |
| HIGH | blog | top-dashboard-design-examples-ideas | 800x633 | 9.4% | left 5.15% vs kept 2.74% | 1.88% | 0.64 | 8.41 |
| HIGH | resource | openvector | 800x600 | 14.4% | left 3.86% vs kept 3.97% | 0.01% | 1 | 7.72 |
| HIGH | blog | case-study-journeyapp | 800x633 | 2.8% | right 4.74% vs kept 2.8% | 2.08% | 0.56 | 7.4 |
| HIGH | blog | hiring-frontlines-to-craft-a-portfolio | 800x633 | 2.8% | right 3.53% vs kept 3.75% | 0% | 1 | 7.07 |
| HIGH | resource | search-inputs | 800x600 | 2.8% | right 3.33% vs kept 0.59% | 0% | 1 | 6.67 |
| HIGH | blog | e-commerce-dashboard-examples | 800x633 | 3.1% | left 3.21% vs kept 2.14% | 0% | 1 | 6.41 |
| HIGH | blog | how-to-use-ai-ui-inspiration-to-design-faster-without-copying-blindly | 800x633 | 7.5% | left 3.47% vs kept 1.32% | 0.6% | 0.83 | 6.34 |
| HIGH | blog | how-to-swap-btc-to-eth-with-thorswap | 800x633 | 2.8% | left 3.02% vs kept 4.29% | 0.19% | 0.94 | 5.86 |
| HIGH | blog | how-to-study-saas-dashboard-in-the-ai-era | 800x633 | 7.5% | left 3.04% vs kept 2.35% | 0.47% | 0.85 | 5.62 |
| HIGH | resource | landing-page-web-blocks | 800x600 | 2.8% | right 3.54% vs kept 2.76% | 1.48% | 0.58 | 5.6 |
| HIGH | blog | design-system-for-business | 800x633 | 2.8% | left 3.66% vs kept 3.31% | 1.77% | 0.52 | 5.54 |
| HIGH | blog | saas-dashboard-examples | 800x633 | 9.7% | left 2.9% vs kept 1.98% | 0.5% | 0.83 | 5.29 |
| HIGH | blog | complete-guide-to-blueprint-grid-design | 800x633 | 7.5% | left 2.67% vs kept 3.78% | 0.39% | 0.86 | 4.96 |
| HIGH | resource | expandable-bottom-tabs | 800x600 | 14.4% | left 3.1% vs kept 4.01% | 1.28% | 0.59 | 4.93 |
| HIGH | resource | chart-cards | 800x600 | 2.8% | right 2.6% vs kept 2.3% | 0.74% | 0.72 | 4.47 |
| HIGH | blog | my-ux-career-mistakes | 800x633 | 2.8% | left 2.28% vs kept 2.65% | 0.09% | 0.96 | 4.46 |
| HIGH | resource | eclipse-ui-kit | 800x600 | 2.8% | right 2.14% vs kept 3.32% | 0% | 1 | 4.27 |
| HIGH | blog | launching-saas-with-zero-investments | 800x633 | 2.8% | right 2.09% vs kept 2.17% | 0.46% | 0.78 | 3.72 |
| HIGH | blog | settings-ui-design | 800x633 | 2.8% | left 2.32% vs kept 2.5% | 1.12% | 0.52 | 3.53 |

## MEDIUM — стоит посмотреть глазами

| Verdict | Kind | Slug | Thumb | Cut per side | Band vs kept | Opposite | Asymmetry | Score |
|---|---|---|---|---|---|---|---|---|
| MEDIUM | blog | most-stressful-design-phrases | 800x633 | 4% | top 21.76% vs kept 15.15% | 15.31% | 0.3 | 28.21 |
| MEDIUM | blog | submit-a-guest-post | 800x633 | 14.4% | right 25.3% vs kept 19.19% | 25.07% | 0.01 | 25.53 |
| MEDIUM | blog | how-to-enhance-email-security | 800x633 | 14.4% | left 18.5% vs kept 11.27% | 14.08% | 0.24 | 22.92 |
| MEDIUM | blog | best-saas-web-design-agencies-for-b2b-tech-brands | 800x633 | 14.4% | left 13.09% vs kept 17.56% | 8.94% | 0.32 | 17.25 |
| MEDIUM | blog | best-fonts-pairing | 800x633 | 2.8% | left 13.7% vs kept 15.19% | 11.46% | 0.16 | 15.95 |
| MEDIUM | blog | liftkit-open-source-design-system-for-figma-react | 800x633 | 14.1% | left 11.98% vs kept 7.08% | 8.16% | 0.32 | 15.8 |
| MEDIUM | blog | 8-designers-developers-success | 800x633 | 18.4% | left 12.86% vs kept 6.92% | 10.02% | 0.22 | 15.7 |
| MEDIUM | blog | user-profile-templates | 800x633 | 15.6% | right 10.56% vs kept 8.88% | 5.7% | 0.46 | 15.43 |
| MEDIUM | blog | figma-plugins-productivity-boost | 800x633 | 2.8% | left 11.81% vs kept 9.5% | 10.21% | 0.14 | 13.4 |
| MEDIUM | blog | open-source-tools-digest-2026-10 | 800x633 | 14.4% | left 9.96% vs kept 12.44% | 8.12% | 0.19 | 11.81 |
| MEDIUM | blog | latest-18-resources-boost-efficiency | 800x633 | 14.4% | right 9.43% vs kept 8.4% | 7.97% | 0.15 | 10.89 |
| MEDIUM | blog | figma-plugins-review-2020 | 800x633 | 18.4% | left 7.32% vs kept 4.64% | 4.04% | 0.45 | 10.6 |
| MEDIUM | blog | why-apps-ux-is-getting-worse | 800x633 | 14.4% | right 7.49% vs kept 8.27% | 4.52% | 0.4 | 10.46 |
| MEDIUM | blog | top-20-recent-design-resources | 800x633 | 5.6% | right 9.16% vs kept 9.59% | 7.93% | 0.13 | 10.4 |
| MEDIUM | blog | figma-10-tech-companies | 800x633 | 2.8% | right 7.35% vs kept 1.71% | 4.7% | 0.36 | 10 |
| MEDIUM | blog | figma-auto-layout-debate | 800x633 | 14.4% | left 7.51% vs kept 17.39% | 5.16% | 0.31 | 9.87 |
| MEDIUM | blog | what-gets-designers-to-300k | 800x633 | 15.6% | right 6.65% vs kept 9.23% | 3.51% | 0.47 | 9.79 |
| MEDIUM | blog | material-nextjs-ui-kit | 800x633 | 12.2% | left 6.54% vs kept 3.44% | 3.63% | 0.44 | 9.46 |
| MEDIUM | blog | figma-summer-top-15 | 800x633 | 2.8% | right 7.71% vs kept 5.65% | 6.02% | 0.22 | 9.4 |
| MEDIUM | blog | vectorstock-figma-plugin | 800x633 | 14.4% | left 6% vs kept 10.05% | 2.89% | 0.52 | 9.12 |
| MEDIUM | resource | compositor | 800x600 | 14.4% | right 7.33% vs kept 4.88% | 6.11% | 0.17 | 8.55 |
| MEDIUM | resource | charts-widgets-dark-light | 800x600 | 2.8% | right 6.72% vs kept 7.79% | 4.91% | 0.27 | 8.53 |
| MEDIUM | resource | dark-charts-ui-kit | 800x600 | 2.8% | right 4.27% vs kept 8.42% | 0.05% | 0.99 | 8.5 |
| MEDIUM | blog | top-design-resources-jan-2021 | 800x633 | 2.8% | right 5.78% vs kept 8.36% | 3.15% | 0.46 | 8.41 |
| MEDIUM | blog | empty-state-ui-design | 800x633 | 2.8% | right 5.35% vs kept 8.99% | 2.7% | 0.5 | 8 |
| MEDIUM | blog | button-ui-design | 800x633 | 2.8% | right 7.76% vs kept 5.46% | 7.62% | 0.02 | 7.9 |
| MEDIUM | blog | ai-agent-ui-design-patterns | 800x633 | 14.4% | right 6.91% vs kept 8.21% | 5.94% | 0.14 | 7.87 |
| MEDIUM | blog | seo-tools-compared | 800x633 | 6.9% | right 5.52% vs kept 5.55% | 3.28% | 0.41 | 7.77 |
| MEDIUM | resource | calendars-date-picker-templates | 800x600 | 2.8% | right 5.83% vs kept 6.82% | 4.03% | 0.31 | 7.64 |
| MEDIUM | blog | guest-article-for-web-development | 800x633 | 14.4% | right 7.25% vs kept 10.23% | 6.96% | 0.04 | 7.54 |
| MEDIUM | blog | start-a-saas-business-with-no-money | 800x633 | 7.5% | right 6.84% vs kept 10.91% | 6.16% | 0.1 | 7.52 |
| MEDIUM | blog | bitcoin-adoption-today-speculative-reality | 800x633 | 14.4% | right 5.83% vs kept 7.54% | 4.19% | 0.28 | 7.48 |
| MEDIUM | blog | top-design-releases-2020 | 800x633 | 14.4% | left 5.76% vs kept 6.36% | 4.57% | 0.21 | 6.96 |
| MEDIUM | blog | ai-infographics-for-marketing-teams | 800x633 | 14.7% | right 6.25% vs kept 7.95% | 5.6% | 0.1 | 6.91 |
| MEDIUM | resource | matita-icons | 800x600 | 14.4% | left 5.97% vs kept 7.86% | 5.14% | 0.14 | 6.79 |
| MEDIUM | blog | real-ux-work-in-tech-companies | 800x633 | 6.9% | right 5.09% vs kept 3% | 3.53% | 0.31 | 6.65 |
| MEDIUM | blog | top-design-tools | 800x633 | 2.8% | right 6.56% vs kept 7.22% | 6.53% | 0.01 | 6.6 |
| MEDIUM | blog | solo-founder-tech-stack-2026 | 800x633 | 14.7% | right 5.08% vs kept 7.2% | 3.66% | 0.28 | 6.49 |
| MEDIUM | blog | chinese-ai-models-vs-american-2026 | 800x633 | 14.4% | left 4.55% vs kept 3.83% | 2.89% | 0.37 | 6.22 |
| MEDIUM | blog | unpaid-design-work | 800x633 | 14.4% | right 3.42% vs kept 6.17% | 0.62% | 0.82 | 6.22 |
| MEDIUM | blog | streamlining-website-development | 800x633 | 7.8% | right 3.7% vs kept 7.85% | 1.33% | 0.64 | 6.07 |
| MEDIUM | blog | link-building-for-startups | 800x633 | 14.4% | right 4.03% vs kept 6.54% | 2.31% | 0.43 | 5.76 |
| MEDIUM | blog | design-resources-feb-2021 | 800x633 | 14.4% | left 4.19% vs kept 8.69% | 2.67% | 0.36 | 5.71 |
| MEDIUM | blog | how-to-get-your-first-users-from-reddit | 800x633 | 14.4% | left 3.91% vs kept 8.25% | 2.11% | 0.46 | 5.71 |
| MEDIUM | blog | where-to-launch-startup-2026 | 800x633 | 14.4% | right 5.07% vs kept 6.99% | 4.53% | 0.11 | 5.62 |
| MEDIUM | blog | bento-grid-layout-design-guide | 800x633 | 14.4% | right 3.89% vs kept 1.44% | 2.36% | 0.39 | 5.42 |
| MEDIUM | blog | what-is-looksmax-ai | 800x633 | 14.4% | right 4.28% vs kept 6.41% | 3.14% | 0.27 | 5.41 |
| MEDIUM | blog | black-friday-2023 | 800x633 | 2.8% | right 4.79% vs kept 3.28% | 4.21% | 0.12 | 5.37 |
| MEDIUM | blog | top-real-estate-app-development-companies-compared | 800x633 | 7.5% | left 3.9% vs kept 3.56% | 2.62% | 0.33 | 5.17 |
| MEDIUM | resource | desigma | 800x600 | 14.4% | left 4.48% vs kept 5.67% | 3.95% | 0.12 | 5.01 |
| MEDIUM | blog | how-to-get-better-at-ui-design-by-studying-ai-generated-examples | 800x633 | 5% | right 4.55% vs kept 3.6% | 4.11% | 0.1 | 4.99 |
| MEDIUM | blog | hidden-minutes-slowing-your-business-down | 800x633 | 14.7% | right 3.51% vs kept 5.72% | 2.06% | 0.41 | 4.96 |
| MEDIUM | blog | types-of-dashboards-main-categories | 800x633 | 11.9% | left 3.71% vs kept 1.58% | 2.5% | 0.33 | 4.92 |
| MEDIUM | resource | cleanyourtv | 800x600 | 14.4% | left 3.43% vs kept 4.21% | 2% | 0.42 | 4.86 |
| MEDIUM | blog | effective-dashboard-design-principles | 800x633 | 11.9% | right 4.16% vs kept 1.51% | 3.56% | 0.14 | 4.76 |
| MEDIUM | blog | useful-design-resources-fall-2020 | 800x633 | 6.6% | left 3.03% vs kept 5.93% | 1.32% | 0.56 | 4.74 |
| MEDIUM | resource | orion-dataviz-templates | 800x600 | 2.8% | right 3.49% vs kept 3.98% | 2.27% | 0.35 | 4.71 |
| MEDIUM | blog | checkbox-react-component | 800x633 | 14.4% | left 4.41% vs kept 3.15% | 4.23% | 0.04 | 4.59 |
| MEDIUM | blog | how-to-get-graphic-design-clients | 800x633 | 14.4% | right 4.17% vs kept 8.33% | 3.83% | 0.08 | 4.5 |
| MEDIUM | blog | startup-niches-always-money-printing | 800x633 | 7.5% | left 3.51% vs kept 3.55% | 2.71% | 0.23 | 4.3 |
| MEDIUM | blog | three-js-art-direction-anti-slop | 800x633 | 14.4% | left 3.19% vs kept 3.84% | 2.2% | 0.31 | 4.18 |
| MEDIUM | blog | top-ux-ui-design-agencies-for-saas-product-redesign-in-2026 | 800x633 | 2.8% | right 3.53% vs kept 7.39% | 2.93% | 0.17 | 4.14 |
| MEDIUM | blog | venice-ai-tool-private-uncensored | 800x633 | 7.8% | right 3.1% vs kept 6.4% | 2.3% | 0.26 | 3.91 |
| MEDIUM | blog | tables-design-system | 800x633 | 14.4% | left 3.79% vs kept 3.84% | 3.76% | 0.01 | 3.83 |
| MEDIUM | blog | why-designers-are-loosing-motivation | 800x633 | 9.7% | right 3.08% vs kept 3.14% | 2.45% | 0.21 | 3.72 |
| MEDIUM | blog | getting-your-first-startup-users | 800x633 | 14.4% | right 2.42% vs kept 4.69% | 1.22% | 0.49 | 3.61 |
| MEDIUM | blog | steps-ui-design | 800x633 | 11.9% | right 3.15% vs kept 3.24% | 2.71% | 0.14 | 3.58 |
| MEDIUM | blog | using-quickbooks-to-calculate-saas-growth | 800x633 | 2.8% | right 1.72% vs kept 3.31% | 0% | 1 | 3.44 |
| MEDIUM | blog | why-every-ai-startup-looks-the-same | 800x633 | 14.7% | right 2.38% vs kept 4.44% | 1.4% | 0.41 | 3.35 |
| MEDIUM | blog | button-group-guide | 800x633 | 2.8% | right 1.67% vs kept 1.22% | 0% | 1 | 3.33 |
| MEDIUM | blog | choosing-right-ios-kit | 800x633 | 12.7% | top 3.12% vs kept 3.34% | 3.07% | 0.02 | 3.17 |
| MEDIUM | resource | radar-chart | 800x600 | 2.8% | right 1.56% vs kept 1.91% | 0% | 1 | 3.13 |
| MEDIUM | blog | calendar-ui-design | 800x633 | 12.2% | left 2.96% vs kept 4.19% | 2.85% | 0.04 | 3.08 |
| MEDIUM | blog | do-not-design-your-resume-in-figma | 800x633 | 14.4% | left 1.67% vs kept 1.43% | 0.34% | 0.8 | 3 |
| MEDIUM | blog | getgradients-review | 800x633 | 13.8% | left 2.72% vs kept 1.48% | 2.52% | 0.07 | 2.92 |
| MEDIUM | blog | agent-desktop-use-cases | 800x633 | 14.4% | left 2.57% vs kept 3.53% | 2.23% | 0.13 | 2.91 |
| MEDIUM | blog | tabs-ui-design | 800x633 | 9.1% | left 2.27% vs kept 1.22% | 1.65% | 0.27 | 2.89 |
| MEDIUM | resource | nav-templates | 800x600 | 2.8% | right 2.5% vs kept 5.09% | 2.13% | 0.15 | 2.87 |
| MEDIUM | blog | top-7-ai-web-design-agencies-for-high-performance-websites | 800x633 | 14.4% | right 1.51% vs kept 4% | 0.3% | 0.8 | 2.72 |
| MEDIUM | blog | figma-tutorial-instances-management | 800x633 | 14.4% | right 2.29% vs kept 2.09% | 1.91% | 0.17 | 2.68 |
| MEDIUM | blog | figma-tables-data-grid-design | 800x633 | 2.8% | right 1.72% vs kept 2.11% | 0.84% | 0.51 | 2.6 |
| MEDIUM | blog | design-to-code-ai-agents-guide | 800x633 | 14.4% | right 2.28% vs kept 3.7% | 2% | 0.12 | 2.56 |
| MEDIUM | blog | design-skills-for-ai-agents-compared | 800x633 | 14.4% | left 1.36% vs kept 1.79% | 0.19% | 0.86 | 2.54 |
| MEDIUM | resource | figma-grid-layouts | 800x600 | 2.8% | left 2.04% vs kept 1.26% | 1.56% | 0.23 | 2.51 |
| MEDIUM | blog | freelance-paperwork-without-printer | 800x633 | 2.8% | right 1.26% vs kept 2.54% | 0% | 1 | 2.51 |
| MEDIUM | blog | best-analytics-dashboard-examples | 800x633 | 5% | left 1.37% vs kept 2.92% | 0.41% | 0.7 | 2.33 |
| MEDIUM | resource | figma-ios-ui-kit | 800x600 | 2.8% | left 1.85% vs kept 4.49% | 1.41% | 0.24 | 2.3 |
| MEDIUM | resource | gr8r-task-management | 800x600 | 10.6% | left 1.88% vs kept 2.21% | 1.48% | 0.21 | 2.28 |
| MEDIUM | blog | ai-editable-landing-template-case-study | 800x633 | 14.4% | left 1.73% vs kept 2.45% | 1.18% | 0.31 | 2.27 |
| MEDIUM | blog | ai-chat-interface-ui-design | 800x633 | 14.7% | left 1.3% vs kept 2.2% | 0.34% | 0.73 | 2.25 |
| MEDIUM | blog | choosing-right-design-team | 800x633 | 8.1% | left 1.72% vs kept 3.94% | 1.2% | 0.3 | 2.23 |
| MEDIUM | blog | form-controls-reference-2026 | 800x633 | 2.8% | right 1.12% vs kept 1.35% | 0% | 1 | 2.23 |
| MEDIUM | blog | toggle-switch-ui-design | 800x633 | 14.4% | left 2.03% vs kept 2.65% | 1.9% | 0.07 | 2.16 |
| MEDIUM | blog | pay-for-claude-pro-with-usdt | 800x633 | 14.4% | left 1.81% vs kept 3.35% | 1.47% | 0.19 | 2.15 |
| MEDIUM | blog | genius-ux-design-inventions | 800x633 | 14.4% | right 1.63% vs kept 2.77% | 1.16% | 0.29 | 2.1 |
| MEDIUM | blog | how-to-market-your-saas-with-zero-budget | 800x633 | 7.5% | right 1.67% vs kept 3.53% | 1.24% | 0.26 | 2.09 |
| MEDIUM | blog | agent-ui-vocabulary-design-system | 800x633 | 14.4% | right 1.81% vs kept 4.39% | 1.55% | 0.15 | 2.08 |
| MEDIUM | resource | archify | 800x600 | 14.4% | left 1.57% vs kept 0.94% | 1.17% | 0.25 | 1.97 |
| MEDIUM | blog | design-tricks-for-static-prototypes | 800x633 | 2.8% | left 1.06% vs kept 2.82% | 0.26% | 0.76 | 1.87 |
| MEDIUM | resource | material-x-starter | 800x600 | 2.8% | right 1.3% vs kept 3.2% | 0.74% | 0.43 | 1.86 |
| MEDIUM | blog | hemingway-bridge-for-designers-founders-developers | 800x633 | 14.4% | left 1.12% vs kept 2.77% | 0.41% | 0.63 | 1.84 |
| MEDIUM | blog | tooltip-ui-design | 800x633 | 14.4% | left 0.92% vs kept 3.02% | 0% | 1 | 1.84 |
| MEDIUM | resource | looseleaf | 800x600 | 14.4% | left 1.17% vs kept 2.56% | 0.58% | 0.51 | 1.76 |
| MEDIUM | resource | anime-js | 800x600 | 14.4% | left 1.18% vs kept 1.85% | 0.69% | 0.42 | 1.68 |
| MEDIUM | blog | jaredfromsubway-mev-bot-hack-2026 | 800x633 | 7.5% | left 1.22% vs kept 2.73% | 0.83% | 0.32 | 1.61 |
| MEDIUM | blog | optimizing-digital-marketing | 800x633 | 14.4% | right 1.41% vs kept 3.4% | 1.39% | 0.02 | 1.44 |
| MEDIUM | resource | liquid-glass | 800x600 | 14.4% | right 0.97% vs kept 1.35% | 0.59% | 0.39 | 1.34 |
| MEDIUM | resource | avatar-ui | 800x600 | 2.8% | right 1.3% vs kept 2.32% | 1.3% | 0 | 1.31 |
| MEDIUM | blog | data-table-ui-design | 800x633 | 14.4% | left 1.01% vs kept 0.64% | 0.81% | 0.2 | 1.22 |
| MEDIUM | blog | free-iphone-mockup-generator-review | 800x633 | 2.8% | left 1.02% vs kept 1.56% | 0.88% | 0.14 | 1.16 |
| MEDIUM | blog | dashboard-ui-design | 800x633 | 14.7% | left 1.01% vs kept 1.78% | 0.89% | 0.12 | 1.13 |
| MEDIUM | blog | case-study-design-image-upload-component | 800x633 | 14.4% | right 0.99% vs kept 2.96% | 0.94% | 0.05 | 1.04 |

## WATCH — полоса детальная

| Verdict | Kind | Slug | Thumb | Cut per side | Band vs kept | Opposite | Asymmetry | Score |
|---|---|---|---|---|---|---|---|---|
| WATCH | blog | carousel-ui-design | 800x633 | 14.4% | right 4.63% vs kept 17.38% | 0.54% | 0.88 | 8.71 |
| WATCH | blog | benefits-of-guest-blogging | 800x633 | 14.4% | left 2.96% vs kept 12.53% | 2.69% | 0.09 | 3.22 |
| WATCH | blog | state-of-crypto-2025 | 800x633 | 14.4% | right 2.09% vs kept 8.99% | 1.98% | 0.05 | 2.2 |

## Пропущено

| Причина | Kind | Slug | Детали |
|---|---|---|---|
| not a centre crop | resource | glisse | correlation -0.023, 1.777 → 1.333 |
| not a centre crop | resource | react-useanimations | correlation 0.111, 1.779 → 1.333 |
| not a centre crop | resource | mailcheap | correlation -0.013, 1.6 → 1.333 |
| not a centre crop | resource | rea | correlation 0.708, 2 → 1.333 |
| not a centre crop | resource | fsearch | correlation 0.271, 1.778 → 1.333 |
| not a centre crop | resource | sfinterface-numbers | correlation 0.374, 1.783 → 1.333 |
| not a centre crop | resource | runeicons | correlation 0.347, 1.736 → 1.333 |
| not a centre crop | resource | m3e-canvas | correlation 0.019, 1.741 → 1.333 |
| not a centre crop | resource | driver-js | correlation 0.438, 1.522 → 1.333 |
| not a centre crop | resource | invoice | correlation 0.001, 0.706 → 1.333 |
| not a centre crop | resource | fonts-playground | correlation 0.314, 1.154 → 1.333 |
| not a centre crop | resource | rome-ui-kit-lite | correlation 0.742, 1.434 → 1.333 |
| not a centre crop | resource | orion-dark-templates | correlation 0.23, 1.778 → 1.333 |
| not a centre crop | resource | mobile-tables-several-themes | correlation 0.385, 2.678 → 1.333 |
| not a centre crop | resource | ios-datepickers | correlation -0.057, 0.778 → 1.333 |
| not a centre crop | resource | panda-dashboard-template | correlation 0.148, 1.531 → 1.333 |
| not a centre crop | blog | material-3-expressive-guide | correlation 0.163, 1.778 → 1.264 |
| not a centre crop | blog | monetizing-the-design-one-year | correlation 0.894, 1.615 → 1.264 |

## Полный список

| Verdict | Kind | Slug | Thumb | Cut per side | Band vs kept | Opposite | Asymmetry | Score |
|---|---|---|---|---|---|---|---|---|
| HIGH | blog | retro-brutalist-ui-design-2026 | 800x633 | 2.8% | right 13.48% vs kept 10.02% | 0% | 1 | 26.96 |
| HIGH | blog | ais-impact-on-graphic-design | 800x633 | 2.8% | left 12.22% vs kept 5.69% | 0.73% | 0.94 | 23.72 |
| HIGH | blog | figma-resources-review-1 | 800x633 | 8.1% | left 13.72% vs kept 8.86% | 4.58% | 0.67 | 22.86 |
| HIGH | resource | accordion-guide | 800x600 | 2.8% | left 10.74% vs kept 3.93% | 0.78% | 0.93 | 20.7 |
| HIGH | blog | how-to-design-landing | 800x633 | 2.8% | right 11.67% vs kept 7.36% | 3.06% | 0.74 | 20.28 |
| HIGH | resource | free-ios-ui-kit | 800x600 | 2.8% | right 9.38% vs kept 7.62% | 0% | 1 | 18.75 |
| HIGH | blog | designer-resume-22-interviews-teardown | 800x633 | 2.8% | right 9.34% vs kept 10.53% | 0.42% | 0.96 | 18.27 |
| HIGH | blog | red-flags-in-guest-post-outreach | 800x633 | 2.8% | right 9.16% vs kept 2.3% | 0.88% | 0.9 | 17.43 |
| HIGH | resource | 12-free-mobile-templates | 800x600 | 2.8% | right 7.97% vs kept 7.67% | 0% | 1 | 15.94 |
| HIGH | resource | material-you-for-web-apps | 800x600 | 2.8% | left 8.06% vs kept 5.32% | 1.04% | 0.87 | 15.07 |
| HIGH | blog | the-art-of-logo-design | 800x633 | 2.8% | left 7.5% vs kept 6.18% | 1.98% | 0.74 | 13.02 |
| HIGH | blog | why-some-designers-dislike-ai | 800x633 | 7.5% | right 6.88% vs kept 3.84% | 1.18% | 0.83 | 12.58 |
| HIGH | resource | ramka | 800x600 | 14.4% | right 8.32% vs kept 9.63% | 4.11% | 0.51 | 12.54 |
| HIGH | blog | guest-posting-opportunities | 800x633 | 8.1% | left 6.61% vs kept 5.77% | 1.52% | 0.77 | 11.7 |
| HIGH | blog | dropdown-ui-design | 800x633 | 2.8% | right 5.63% vs kept 3.08% | 0% | 1 | 11.25 |
| HIGH | resource | hyper-charts | 800x600 | 2.8% | right 4.74% vs kept 2.92% | 0% | 1 | 9.48 |
| HIGH | blog | figma-20-newest-templates | 800x633 | 2.8% | left 6.28% vs kept 7.89% | 3.11% | 0.5 | 9.44 |
| HIGH | resource | zeus-ui-free-website-template | 800x600 | 2.8% | right 4.95% vs kept 5.35% | 1.39% | 0.72 | 8.51 |
| HIGH | blog | top-dashboard-design-examples-ideas | 800x633 | 9.4% | left 5.15% vs kept 2.74% | 1.88% | 0.64 | 8.41 |
| HIGH | resource | openvector | 800x600 | 14.4% | left 3.86% vs kept 3.97% | 0.01% | 1 | 7.72 |
| HIGH | blog | case-study-journeyapp | 800x633 | 2.8% | right 4.74% vs kept 2.8% | 2.08% | 0.56 | 7.4 |
| HIGH | blog | hiring-frontlines-to-craft-a-portfolio | 800x633 | 2.8% | right 3.53% vs kept 3.75% | 0% | 1 | 7.07 |
| HIGH | resource | search-inputs | 800x600 | 2.8% | right 3.33% vs kept 0.59% | 0% | 1 | 6.67 |
| HIGH | blog | e-commerce-dashboard-examples | 800x633 | 3.1% | left 3.21% vs kept 2.14% | 0% | 1 | 6.41 |
| HIGH | blog | how-to-use-ai-ui-inspiration-to-design-faster-without-copying-blindly | 800x633 | 7.5% | left 3.47% vs kept 1.32% | 0.6% | 0.83 | 6.34 |
| HIGH | blog | how-to-swap-btc-to-eth-with-thorswap | 800x633 | 2.8% | left 3.02% vs kept 4.29% | 0.19% | 0.94 | 5.86 |
| HIGH | blog | how-to-study-saas-dashboard-in-the-ai-era | 800x633 | 7.5% | left 3.04% vs kept 2.35% | 0.47% | 0.85 | 5.62 |
| HIGH | resource | landing-page-web-blocks | 800x600 | 2.8% | right 3.54% vs kept 2.76% | 1.48% | 0.58 | 5.6 |
| HIGH | blog | design-system-for-business | 800x633 | 2.8% | left 3.66% vs kept 3.31% | 1.77% | 0.52 | 5.54 |
| HIGH | blog | saas-dashboard-examples | 800x633 | 9.7% | left 2.9% vs kept 1.98% | 0.5% | 0.83 | 5.29 |
| HIGH | blog | complete-guide-to-blueprint-grid-design | 800x633 | 7.5% | left 2.67% vs kept 3.78% | 0.39% | 0.86 | 4.96 |
| HIGH | resource | expandable-bottom-tabs | 800x600 | 14.4% | left 3.1% vs kept 4.01% | 1.28% | 0.59 | 4.93 |
| HIGH | resource | chart-cards | 800x600 | 2.8% | right 2.6% vs kept 2.3% | 0.74% | 0.72 | 4.47 |
| HIGH | blog | my-ux-career-mistakes | 800x633 | 2.8% | left 2.28% vs kept 2.65% | 0.09% | 0.96 | 4.46 |
| HIGH | resource | eclipse-ui-kit | 800x600 | 2.8% | right 2.14% vs kept 3.32% | 0% | 1 | 4.27 |
| HIGH | blog | launching-saas-with-zero-investments | 800x633 | 2.8% | right 2.09% vs kept 2.17% | 0.46% | 0.78 | 3.72 |
| HIGH | blog | settings-ui-design | 800x633 | 2.8% | left 2.32% vs kept 2.5% | 1.12% | 0.52 | 3.53 |
| MEDIUM | blog | most-stressful-design-phrases | 800x633 | 4% | top 21.76% vs kept 15.15% | 15.31% | 0.3 | 28.21 |
| MEDIUM | blog | submit-a-guest-post | 800x633 | 14.4% | right 25.3% vs kept 19.19% | 25.07% | 0.01 | 25.53 |
| MEDIUM | blog | how-to-enhance-email-security | 800x633 | 14.4% | left 18.5% vs kept 11.27% | 14.08% | 0.24 | 22.92 |
| MEDIUM | blog | best-saas-web-design-agencies-for-b2b-tech-brands | 800x633 | 14.4% | left 13.09% vs kept 17.56% | 8.94% | 0.32 | 17.25 |
| MEDIUM | blog | best-fonts-pairing | 800x633 | 2.8% | left 13.7% vs kept 15.19% | 11.46% | 0.16 | 15.95 |
| MEDIUM | blog | liftkit-open-source-design-system-for-figma-react | 800x633 | 14.1% | left 11.98% vs kept 7.08% | 8.16% | 0.32 | 15.8 |
| MEDIUM | blog | 8-designers-developers-success | 800x633 | 18.4% | left 12.86% vs kept 6.92% | 10.02% | 0.22 | 15.7 |
| MEDIUM | blog | user-profile-templates | 800x633 | 15.6% | right 10.56% vs kept 8.88% | 5.7% | 0.46 | 15.43 |
| MEDIUM | blog | figma-plugins-productivity-boost | 800x633 | 2.8% | left 11.81% vs kept 9.5% | 10.21% | 0.14 | 13.4 |
| MEDIUM | blog | open-source-tools-digest-2026-10 | 800x633 | 14.4% | left 9.96% vs kept 12.44% | 8.12% | 0.19 | 11.81 |
| MEDIUM | blog | latest-18-resources-boost-efficiency | 800x633 | 14.4% | right 9.43% vs kept 8.4% | 7.97% | 0.15 | 10.89 |
| MEDIUM | blog | figma-plugins-review-2020 | 800x633 | 18.4% | left 7.32% vs kept 4.64% | 4.04% | 0.45 | 10.6 |
| MEDIUM | blog | why-apps-ux-is-getting-worse | 800x633 | 14.4% | right 7.49% vs kept 8.27% | 4.52% | 0.4 | 10.46 |
| MEDIUM | blog | top-20-recent-design-resources | 800x633 | 5.6% | right 9.16% vs kept 9.59% | 7.93% | 0.13 | 10.4 |
| MEDIUM | blog | figma-10-tech-companies | 800x633 | 2.8% | right 7.35% vs kept 1.71% | 4.7% | 0.36 | 10 |
| MEDIUM | blog | figma-auto-layout-debate | 800x633 | 14.4% | left 7.51% vs kept 17.39% | 5.16% | 0.31 | 9.87 |
| MEDIUM | blog | what-gets-designers-to-300k | 800x633 | 15.6% | right 6.65% vs kept 9.23% | 3.51% | 0.47 | 9.79 |
| MEDIUM | blog | material-nextjs-ui-kit | 800x633 | 12.2% | left 6.54% vs kept 3.44% | 3.63% | 0.44 | 9.46 |
| MEDIUM | blog | figma-summer-top-15 | 800x633 | 2.8% | right 7.71% vs kept 5.65% | 6.02% | 0.22 | 9.4 |
| MEDIUM | blog | vectorstock-figma-plugin | 800x633 | 14.4% | left 6% vs kept 10.05% | 2.89% | 0.52 | 9.12 |
| MEDIUM | resource | compositor | 800x600 | 14.4% | right 7.33% vs kept 4.88% | 6.11% | 0.17 | 8.55 |
| MEDIUM | resource | charts-widgets-dark-light | 800x600 | 2.8% | right 6.72% vs kept 7.79% | 4.91% | 0.27 | 8.53 |
| MEDIUM | resource | dark-charts-ui-kit | 800x600 | 2.8% | right 4.27% vs kept 8.42% | 0.05% | 0.99 | 8.5 |
| MEDIUM | blog | top-design-resources-jan-2021 | 800x633 | 2.8% | right 5.78% vs kept 8.36% | 3.15% | 0.46 | 8.41 |
| MEDIUM | blog | empty-state-ui-design | 800x633 | 2.8% | right 5.35% vs kept 8.99% | 2.7% | 0.5 | 8 |
| MEDIUM | blog | button-ui-design | 800x633 | 2.8% | right 7.76% vs kept 5.46% | 7.62% | 0.02 | 7.9 |
| MEDIUM | blog | ai-agent-ui-design-patterns | 800x633 | 14.4% | right 6.91% vs kept 8.21% | 5.94% | 0.14 | 7.87 |
| MEDIUM | blog | seo-tools-compared | 800x633 | 6.9% | right 5.52% vs kept 5.55% | 3.28% | 0.41 | 7.77 |
| MEDIUM | resource | calendars-date-picker-templates | 800x600 | 2.8% | right 5.83% vs kept 6.82% | 4.03% | 0.31 | 7.64 |
| MEDIUM | blog | guest-article-for-web-development | 800x633 | 14.4% | right 7.25% vs kept 10.23% | 6.96% | 0.04 | 7.54 |
| MEDIUM | blog | start-a-saas-business-with-no-money | 800x633 | 7.5% | right 6.84% vs kept 10.91% | 6.16% | 0.1 | 7.52 |
| MEDIUM | blog | bitcoin-adoption-today-speculative-reality | 800x633 | 14.4% | right 5.83% vs kept 7.54% | 4.19% | 0.28 | 7.48 |
| MEDIUM | blog | top-design-releases-2020 | 800x633 | 14.4% | left 5.76% vs kept 6.36% | 4.57% | 0.21 | 6.96 |
| MEDIUM | blog | ai-infographics-for-marketing-teams | 800x633 | 14.7% | right 6.25% vs kept 7.95% | 5.6% | 0.1 | 6.91 |
| MEDIUM | resource | matita-icons | 800x600 | 14.4% | left 5.97% vs kept 7.86% | 5.14% | 0.14 | 6.79 |
| MEDIUM | blog | real-ux-work-in-tech-companies | 800x633 | 6.9% | right 5.09% vs kept 3% | 3.53% | 0.31 | 6.65 |
| MEDIUM | blog | top-design-tools | 800x633 | 2.8% | right 6.56% vs kept 7.22% | 6.53% | 0.01 | 6.6 |
| MEDIUM | blog | solo-founder-tech-stack-2026 | 800x633 | 14.7% | right 5.08% vs kept 7.2% | 3.66% | 0.28 | 6.49 |
| MEDIUM | blog | chinese-ai-models-vs-american-2026 | 800x633 | 14.4% | left 4.55% vs kept 3.83% | 2.89% | 0.37 | 6.22 |
| MEDIUM | blog | unpaid-design-work | 800x633 | 14.4% | right 3.42% vs kept 6.17% | 0.62% | 0.82 | 6.22 |
| MEDIUM | blog | streamlining-website-development | 800x633 | 7.8% | right 3.7% vs kept 7.85% | 1.33% | 0.64 | 6.07 |
| MEDIUM | blog | link-building-for-startups | 800x633 | 14.4% | right 4.03% vs kept 6.54% | 2.31% | 0.43 | 5.76 |
| MEDIUM | blog | design-resources-feb-2021 | 800x633 | 14.4% | left 4.19% vs kept 8.69% | 2.67% | 0.36 | 5.71 |
| MEDIUM | blog | how-to-get-your-first-users-from-reddit | 800x633 | 14.4% | left 3.91% vs kept 8.25% | 2.11% | 0.46 | 5.71 |
| MEDIUM | blog | where-to-launch-startup-2026 | 800x633 | 14.4% | right 5.07% vs kept 6.99% | 4.53% | 0.11 | 5.62 |
| MEDIUM | blog | bento-grid-layout-design-guide | 800x633 | 14.4% | right 3.89% vs kept 1.44% | 2.36% | 0.39 | 5.42 |
| MEDIUM | blog | what-is-looksmax-ai | 800x633 | 14.4% | right 4.28% vs kept 6.41% | 3.14% | 0.27 | 5.41 |
| MEDIUM | blog | black-friday-2023 | 800x633 | 2.8% | right 4.79% vs kept 3.28% | 4.21% | 0.12 | 5.37 |
| MEDIUM | blog | top-real-estate-app-development-companies-compared | 800x633 | 7.5% | left 3.9% vs kept 3.56% | 2.62% | 0.33 | 5.17 |
| MEDIUM | resource | desigma | 800x600 | 14.4% | left 4.48% vs kept 5.67% | 3.95% | 0.12 | 5.01 |
| MEDIUM | blog | how-to-get-better-at-ui-design-by-studying-ai-generated-examples | 800x633 | 5% | right 4.55% vs kept 3.6% | 4.11% | 0.1 | 4.99 |
| MEDIUM | blog | hidden-minutes-slowing-your-business-down | 800x633 | 14.7% | right 3.51% vs kept 5.72% | 2.06% | 0.41 | 4.96 |
| MEDIUM | blog | types-of-dashboards-main-categories | 800x633 | 11.9% | left 3.71% vs kept 1.58% | 2.5% | 0.33 | 4.92 |
| MEDIUM | resource | cleanyourtv | 800x600 | 14.4% | left 3.43% vs kept 4.21% | 2% | 0.42 | 4.86 |
| MEDIUM | blog | effective-dashboard-design-principles | 800x633 | 11.9% | right 4.16% vs kept 1.51% | 3.56% | 0.14 | 4.76 |
| MEDIUM | blog | useful-design-resources-fall-2020 | 800x633 | 6.6% | left 3.03% vs kept 5.93% | 1.32% | 0.56 | 4.74 |
| MEDIUM | resource | orion-dataviz-templates | 800x600 | 2.8% | right 3.49% vs kept 3.98% | 2.27% | 0.35 | 4.71 |
| MEDIUM | blog | checkbox-react-component | 800x633 | 14.4% | left 4.41% vs kept 3.15% | 4.23% | 0.04 | 4.59 |
| MEDIUM | blog | how-to-get-graphic-design-clients | 800x633 | 14.4% | right 4.17% vs kept 8.33% | 3.83% | 0.08 | 4.5 |
| MEDIUM | blog | startup-niches-always-money-printing | 800x633 | 7.5% | left 3.51% vs kept 3.55% | 2.71% | 0.23 | 4.3 |
| MEDIUM | blog | three-js-art-direction-anti-slop | 800x633 | 14.4% | left 3.19% vs kept 3.84% | 2.2% | 0.31 | 4.18 |
| MEDIUM | blog | top-ux-ui-design-agencies-for-saas-product-redesign-in-2026 | 800x633 | 2.8% | right 3.53% vs kept 7.39% | 2.93% | 0.17 | 4.14 |
| MEDIUM | blog | venice-ai-tool-private-uncensored | 800x633 | 7.8% | right 3.1% vs kept 6.4% | 2.3% | 0.26 | 3.91 |
| MEDIUM | blog | tables-design-system | 800x633 | 14.4% | left 3.79% vs kept 3.84% | 3.76% | 0.01 | 3.83 |
| MEDIUM | blog | why-designers-are-loosing-motivation | 800x633 | 9.7% | right 3.08% vs kept 3.14% | 2.45% | 0.21 | 3.72 |
| MEDIUM | blog | getting-your-first-startup-users | 800x633 | 14.4% | right 2.42% vs kept 4.69% | 1.22% | 0.49 | 3.61 |
| MEDIUM | blog | steps-ui-design | 800x633 | 11.9% | right 3.15% vs kept 3.24% | 2.71% | 0.14 | 3.58 |
| MEDIUM | blog | using-quickbooks-to-calculate-saas-growth | 800x633 | 2.8% | right 1.72% vs kept 3.31% | 0% | 1 | 3.44 |
| MEDIUM | blog | why-every-ai-startup-looks-the-same | 800x633 | 14.7% | right 2.38% vs kept 4.44% | 1.4% | 0.41 | 3.35 |
| MEDIUM | blog | button-group-guide | 800x633 | 2.8% | right 1.67% vs kept 1.22% | 0% | 1 | 3.33 |
| MEDIUM | blog | choosing-right-ios-kit | 800x633 | 12.7% | top 3.12% vs kept 3.34% | 3.07% | 0.02 | 3.17 |
| MEDIUM | resource | radar-chart | 800x600 | 2.8% | right 1.56% vs kept 1.91% | 0% | 1 | 3.13 |
| MEDIUM | blog | calendar-ui-design | 800x633 | 12.2% | left 2.96% vs kept 4.19% | 2.85% | 0.04 | 3.08 |
| MEDIUM | blog | do-not-design-your-resume-in-figma | 800x633 | 14.4% | left 1.67% vs kept 1.43% | 0.34% | 0.8 | 3 |
| MEDIUM | blog | getgradients-review | 800x633 | 13.8% | left 2.72% vs kept 1.48% | 2.52% | 0.07 | 2.92 |
| MEDIUM | blog | agent-desktop-use-cases | 800x633 | 14.4% | left 2.57% vs kept 3.53% | 2.23% | 0.13 | 2.91 |
| MEDIUM | blog | tabs-ui-design | 800x633 | 9.1% | left 2.27% vs kept 1.22% | 1.65% | 0.27 | 2.89 |
| MEDIUM | resource | nav-templates | 800x600 | 2.8% | right 2.5% vs kept 5.09% | 2.13% | 0.15 | 2.87 |
| MEDIUM | blog | top-7-ai-web-design-agencies-for-high-performance-websites | 800x633 | 14.4% | right 1.51% vs kept 4% | 0.3% | 0.8 | 2.72 |
| MEDIUM | blog | figma-tutorial-instances-management | 800x633 | 14.4% | right 2.29% vs kept 2.09% | 1.91% | 0.17 | 2.68 |
| MEDIUM | blog | figma-tables-data-grid-design | 800x633 | 2.8% | right 1.72% vs kept 2.11% | 0.84% | 0.51 | 2.6 |
| MEDIUM | blog | design-to-code-ai-agents-guide | 800x633 | 14.4% | right 2.28% vs kept 3.7% | 2% | 0.12 | 2.56 |
| MEDIUM | blog | design-skills-for-ai-agents-compared | 800x633 | 14.4% | left 1.36% vs kept 1.79% | 0.19% | 0.86 | 2.54 |
| MEDIUM | resource | figma-grid-layouts | 800x600 | 2.8% | left 2.04% vs kept 1.26% | 1.56% | 0.23 | 2.51 |
| MEDIUM | blog | freelance-paperwork-without-printer | 800x633 | 2.8% | right 1.26% vs kept 2.54% | 0% | 1 | 2.51 |
| MEDIUM | blog | best-analytics-dashboard-examples | 800x633 | 5% | left 1.37% vs kept 2.92% | 0.41% | 0.7 | 2.33 |
| MEDIUM | resource | figma-ios-ui-kit | 800x600 | 2.8% | left 1.85% vs kept 4.49% | 1.41% | 0.24 | 2.3 |
| MEDIUM | resource | gr8r-task-management | 800x600 | 10.6% | left 1.88% vs kept 2.21% | 1.48% | 0.21 | 2.28 |
| MEDIUM | blog | ai-editable-landing-template-case-study | 800x633 | 14.4% | left 1.73% vs kept 2.45% | 1.18% | 0.31 | 2.27 |
| MEDIUM | blog | ai-chat-interface-ui-design | 800x633 | 14.7% | left 1.3% vs kept 2.2% | 0.34% | 0.73 | 2.25 |
| MEDIUM | blog | choosing-right-design-team | 800x633 | 8.1% | left 1.72% vs kept 3.94% | 1.2% | 0.3 | 2.23 |
| MEDIUM | blog | form-controls-reference-2026 | 800x633 | 2.8% | right 1.12% vs kept 1.35% | 0% | 1 | 2.23 |
| MEDIUM | blog | toggle-switch-ui-design | 800x633 | 14.4% | left 2.03% vs kept 2.65% | 1.9% | 0.07 | 2.16 |
| MEDIUM | blog | pay-for-claude-pro-with-usdt | 800x633 | 14.4% | left 1.81% vs kept 3.35% | 1.47% | 0.19 | 2.15 |
| MEDIUM | blog | genius-ux-design-inventions | 800x633 | 14.4% | right 1.63% vs kept 2.77% | 1.16% | 0.29 | 2.1 |
| MEDIUM | blog | how-to-market-your-saas-with-zero-budget | 800x633 | 7.5% | right 1.67% vs kept 3.53% | 1.24% | 0.26 | 2.09 |
| MEDIUM | blog | agent-ui-vocabulary-design-system | 800x633 | 14.4% | right 1.81% vs kept 4.39% | 1.55% | 0.15 | 2.08 |
| MEDIUM | resource | archify | 800x600 | 14.4% | left 1.57% vs kept 0.94% | 1.17% | 0.25 | 1.97 |
| MEDIUM | blog | design-tricks-for-static-prototypes | 800x633 | 2.8% | left 1.06% vs kept 2.82% | 0.26% | 0.76 | 1.87 |
| MEDIUM | resource | material-x-starter | 800x600 | 2.8% | right 1.3% vs kept 3.2% | 0.74% | 0.43 | 1.86 |
| MEDIUM | blog | hemingway-bridge-for-designers-founders-developers | 800x633 | 14.4% | left 1.12% vs kept 2.77% | 0.41% | 0.63 | 1.84 |
| MEDIUM | blog | tooltip-ui-design | 800x633 | 14.4% | left 0.92% vs kept 3.02% | 0% | 1 | 1.84 |
| MEDIUM | resource | looseleaf | 800x600 | 14.4% | left 1.17% vs kept 2.56% | 0.58% | 0.51 | 1.76 |
| MEDIUM | resource | anime-js | 800x600 | 14.4% | left 1.18% vs kept 1.85% | 0.69% | 0.42 | 1.68 |
| MEDIUM | blog | jaredfromsubway-mev-bot-hack-2026 | 800x633 | 7.5% | left 1.22% vs kept 2.73% | 0.83% | 0.32 | 1.61 |
| MEDIUM | blog | optimizing-digital-marketing | 800x633 | 14.4% | right 1.41% vs kept 3.4% | 1.39% | 0.02 | 1.44 |
| MEDIUM | resource | liquid-glass | 800x600 | 14.4% | right 0.97% vs kept 1.35% | 0.59% | 0.39 | 1.34 |
| MEDIUM | resource | avatar-ui | 800x600 | 2.8% | right 1.3% vs kept 2.32% | 1.3% | 0 | 1.31 |
| MEDIUM | blog | data-table-ui-design | 800x633 | 14.4% | left 1.01% vs kept 0.64% | 0.81% | 0.2 | 1.22 |
| MEDIUM | blog | free-iphone-mockup-generator-review | 800x633 | 2.8% | left 1.02% vs kept 1.56% | 0.88% | 0.14 | 1.16 |
| MEDIUM | blog | dashboard-ui-design | 800x633 | 14.7% | left 1.01% vs kept 1.78% | 0.89% | 0.12 | 1.13 |
| MEDIUM | blog | case-study-design-image-upload-component | 800x633 | 14.4% | right 0.99% vs kept 2.96% | 0.94% | 0.05 | 1.04 |
| WATCH | blog | carousel-ui-design | 800x633 | 14.4% | right 4.63% vs kept 17.38% | 0.54% | 0.88 | 8.71 |
| WATCH | blog | benefits-of-guest-blogging | 800x633 | 14.4% | left 2.96% vs kept 12.53% | 2.69% | 0.09 | 3.22 |
| WATCH | blog | state-of-crypto-2025 | 800x633 | 14.4% | right 2.09% vs kept 8.99% | 1.98% | 0.05 | 2.2 |
| OK | resource | appka-ios-ui-kit | 800x600 | 2.8% | right 1.93% vs kept 6.73% | 0% | 1 | 3.85 |
| OK | resource | mobile-x-ui-kit | 800x600 | 2.8% | right 1.77% vs kept 6.15% | 0.09% | 0.95 | 3.45 |
| OK | blog | date-picker-ui-design | 800x633 | 2.8% | right 1.81% vs kept 13.69% | 0.93% | 0.49 | 2.7 |
| OK | blog | ai-cant-replace-the-real-ux-thinking | 800x633 | 7.5% | right 1.07% vs kept 6.14% | 0.17% | 0.84 | 1.96 |
| OK | blog | the-ux-decisions-that-make-or-break-small-business-websites | 800x633 | 12.8% | left 1.48% vs kept 5.78% | 1.23% | 0.17 | 1.73 |
| OK | blog | radio-button-ui-design | 800x633 | 14.4% | left 1.18% vs kept 4.64% | 0.69% | 0.42 | 1.68 |
| OK | resource | schedule-events-template | 800x600 | 2.8% | right 0.78% vs kept 0.96% | 0% | 1 | 1.56 |
| OK | blog | landing-page-design-tips-for-startups | 800x633 | 7.5% | left 0.81% vs kept 4.72% | 0.08% | 0.9 | 1.55 |
| OK | resource | pdfcn | 800x600 | 13.4% | right 1.23% vs kept 4.66% | 1.01% | 0.18 | 1.45 |
| OK | blog | pagination-ui-design | 800x633 | 14.4% | left 0.72% vs kept 2.18% | 0.01% | 0.98 | 1.44 |
| OK | blog | search-ui-design | 800x633 | 14.4% | right 0.74% vs kept 0.7% | 0.06% | 0.92 | 1.41 |
| OK | blog | guest-posts-vs-niche-edits | 800x633 | 14.4% | right 0.75% vs kept 3.39% | 0.18% | 0.76 | 1.32 |
| OK | blog | how-to-run-speech-to-text-entirely-on-your-mac | 800x633 | 14.7% | right 1.21% vs kept 7.01% | 1.12% | 0.08 | 1.31 |
| OK | blog | how-to-get-cited-in-google-ai-overviews | 800x633 | 14.4% | right 0.64% vs kept 4.74% | 0% | 1 | 1.28 |
| OK | blog | innovative-ideas-for-video-creation | 800x633 | 8.1% | left 0.63% vs kept 1.46% | 0% | 1 | 1.26 |
| OK | blog | graphic-design-subscription-services | 800x633 | 14.4% | right 0.71% vs kept 0.61% | 0.25% | 0.64 | 1.17 |
| OK | blog | navigating-the-job-market-storm | 800x633 | 2.8% | right 0.73% vs kept 1.59% | 0.32% | 0.56 | 1.13 |
| OK | blog | know-before-designing-your-website | 800x633 | 2.8% | left 0.51% vs kept 2.58% | 0% | 1 | 1.02 |
| OK | blog | design-student-freelancing-guide | 800x633 | 3.4% | right 0.58% vs kept 0.57% | 0.23% | 0.6 | 0.92 |
| OK | blog | breadcrumbs-ui-design | 800x633 | 2.8% | right 0.57% vs kept 1.01% | 0.28% | 0.52 | 0.87 |
| OK | blog | difficult-design-clients | 800x633 | 8.1% | right 0.51% vs kept 1.65% | 0.14% | 0.72 | 0.87 |
| OK | resource | shopping-layout-for-web-app | 800x600 | 9.7% | right 0.68% vs kept 3.2% | 0.51% | 0.26 | 0.85 |
| OK | blog | how-to-design-dialogs | 800x633 | 2.8% | right 0.42% vs kept 3.44% | 0% | 1 | 0.84 |
| OK | blog | depth-in-ios-design | 800x633 | 3.8% | left 0.5% vs kept 1.77% | 0.31% | 0.38 | 0.68 |
| OK | blog | neumorphism-design-guide | 800x633 | 14.7% | left 0.51% vs kept 0.24% | 0.36% | 0.3 | 0.67 |
| OK | blog | 8-best-saas-ui-ux-design-agencies-retention | 800x633 | 14.4% | right 0.37% vs kept 0.69% | 0.1% | 0.74 | 0.65 |
| OK | blog | campaign-marketing-dashboards-guide | 800x633 | 7.5% | right 0.5% vs kept 1.6% | 0.47% | 0.08 | 0.54 |
| OK | blog | marketing-dashboard-ui-design-guide | 800x633 | 7.5% | left 0.27% vs kept 1.63% | 0% | 1 | 0.54 |
| OK | resource | segment-ui-kit | 800x600 | 2.8% | right 0.47% vs kept 0.93% | 0.42% | 0.11 | 0.52 |
| OK | blog | sidebar-navigation-ui-design | 800x633 | 14.4% | left 0.25% vs kept 1.6% | 0% | 1 | 0.51 |
| OK | blog | strikethrough-text-deserves-more-love-in-ui | 800x633 | 7.5% | right 0.37% vs kept 8.8% | 0.23% | 0.37 | 0.5 |
| OK | resource | appbar-ui | 800x600 | 2.8% | right 0.42% vs kept 2.29% | 0.37% | 0.11 | 0.46 |
| OK | blog | mastering-javascript | 800x633 | 14.4% | left 0.23% vs kept 11.3% | 0% | 1 | 0.46 |
| OK | blog | side-income-for-designers-and-developers | 800x633 | 2.8% | left 0.23% vs kept 3.44% | 0% | 1 | 0.46 |
| OK | blog | top-7-ui-ux-design-agencies-for-startups | 800x633 | 14.4% | right 0.23% vs kept 0.95% | 0.01% | 0.95 | 0.45 |
| OK | blog | white-label-seo-reseller-platforms | 800x633 | 14.4% | right 0.31% vs kept 2.03% | 0.19% | 0.38 | 0.43 |
| OK | blog | liquid-glass-vs-glassmorphism | 800x633 | 2.8% | left 0.23% vs kept 1.11% | 0.05% | 0.8 | 0.42 |
| OK | blog | pricing-ui-design | 800x633 | 2.8% | right 0.21% vs kept 4.46% | 0% | 1 | 0.42 |
| OK | blog | translate-website-using-ai-dont-forget-pdfs | 800x633 | 2.8% | left 0.19% vs kept 0.62% | 0% | 1 | 0.37 |
| OK | blog | remote-productivity | 800x633 | 14.4% | left 0.17% vs kept 0.89% | 0.08% | 0.5 | 0.25 |
| OK | blog | chart-ui-design-guide | 800x633 | 2.8% | right 0.14% vs kept 5.11% | 0.09% | 0.33 | 0.19 |
| OK | resource | messenger-app-desktop-template | 800x600 | 2.8% | left 0.14% vs kept 1.35% | 0.1% | 0.25 | 0.17 |
| OK | blog | how-to-replace-onboarding-with-contextual-help | 800x633 | 7.5% | right 0.08% vs kept 1.37% | 0% | 1 | 0.16 |
| OK | blog | slider-ui-design | 800x633 | 8.1% | left 0.07% vs kept 0.12% | 0% | 1 | 0.14 |
| OK | blog | white-label-seo-reseller-programs | 800x633 | 14.7% | right 0.07% vs kept 1.69% | 0% | 1 | 0.14 |
| OK | blog | how-to-cancel-adobe-subscription-without-fees | 800x633 | 7.5% | left 0.06% vs kept 2.23% | 0% | 1 | 0.12 |
| OK | blog | figma-responsive-mobile-components | 800x633 | 21.9% | left 0.06% vs kept 0.14% | 0.01% | 0.83 | 0.11 |
| OK | blog | how-to-design-a-ui-kit-foundation | 800x633 | 7.5% | right 0.04% vs kept 4.06% | 0% | 1 | 0.08 |
| OK | resource | spectrum-ui | 800x600 | 14.4% | left 0% vs kept 2% | 0% | 0 | 0 |
| OK | resource | amicro | 800x600 | 6.3% | left 0% vs kept 0.94% | 0% | 0 | 0 |
| OK | resource | website-template | 800x600 | 2.8% | left 0% vs kept 4.44% | 0% | 0 | 0 |
| OK | resource | android-ui-kit | 800x600 | 2.8% | left 0% vs kept 3.09% | 0% | 0 | 0 |
| OK | resource | xela-ui-kit-starter | 800x600 | 2.8% | left 0% vs kept 3.75% | 0% | 0 | 0 |
| OK | resource | figma-email-templates | 800x600 | 2.8% | left 0% vs kept 6.38% | 0% | 0 | 0 |
| OK | resource | responsive-imagery-cards | 800x600 | 3.4% | left 0% vs kept 3.69% | 0% | 0 | 0 |
| OK | resource | figma-react-ui-kit | 800x600 | 2.8% | left 0% vs kept 1.97% | 0% | 0 | 0 |
| OK | resource | design-system-starter | 800x600 | 1.5% | top 0% vs kept 1.74% | 0% | 0 | 0 |
| OK | resource | navigation-layout-4-samples | 800x600 | 2.8% | left 0% vs kept 1.27% | 0% | 0 | 0 |
| OK | resource | material-ui-styled | 800x600 | 2.8% | left 0% vs kept 2% | 0% | 0 | 0 |
| OK | blog | accordion-ui-design | 800x633 | 2.8% | left 0% vs kept 0.61% | 0% | 0 | 0 |
| OK | blog | adobe-stealing-designs | 800x633 | 2.5% | left 0% vs kept 0.42% | 0% | 0 | 0 |
| OK | blog | appbar-ui-design | 800x633 | 2.8% | left 0% vs kept 1.37% | 0% | 0 | 0 |
| OK | blog | avatar-ui-design | 800x633 | 2.8% | left 0% vs kept 2.59% | 0% | 0 | 0 |
| OK | blog | badge-ui-design | 800x633 | 2.8% | left 0% vs kept 1.21% | 0% | 0 | 0 |
| OK | blog | best-braze-alternatives-customer-engagement | 800x633 | 14.4% | left 0% vs kept 1.68% | 0% | 0 | 0 |
| OK | blog | best-no-kyc-crypto-card-2026-compared | 800x633 | 2.8% | left 0% vs kept 2.88% | 0% | 0 | 0 |
| OK | blog | card-ui-design | 800x633 | 14.4% | left 0% vs kept 14.1% | 0% | 0 | 0 |
| OK | blog | case-study-gtrendz | 800x633 | 2.8% | left 0% vs kept 2.4% | 0% | 0 | 0 |
| OK | blog | checkbox-ui-design | 800x633 | 2.8% | left 0% vs kept 4.75% | 0% | 0 | 0 |
| OK | blog | chip-ui-design | 800x633 | 2.8% | left 0% vs kept 3.99% | 0% | 0 | 0 |
| OK | blog | claymorphism-design-guide | 800x633 | 14.4% | left 0% vs kept 0.01% | 0% | 0 | 0 |
| OK | blog | command-palette-ui-design-guide | 800x633 | 14.4% | left 0% vs kept 2.55% | 0% | 0 | 0 |
| OK | blog | computer-vision-consultancy-what-the-right-engagement-model-looks-like | 800x633 | 14.4% | left 0% vs kept 2.96% | 0% | 0 | 0 |
| OK | blog | dark-side-of-figmas-updates | 800x633 | 8.1% | left 0% vs kept 0.87% | 0% | 0 | 0 |
| OK | blog | design-career-stagnation | 800x633 | 10.6% | top 0% vs kept 0.49% | 0% | 0 | 0 |
| OK | blog | figma-stop-taking-my-money | 800x633 | 14.4% | left 0% vs kept 6.64% | 0% | 0 | 0 |
| OK | blog | filter-ui-design | 800x633 | 2.8% | left 0% vs kept 1.29% | 0% | 0 | 0 |
| OK | blog | freelance-hourly-rate | 800x633 | 9.7% | left 0% vs kept 0.84% | 0% | 0 | 0 |
| OK | blog | glassmorphism-design-guide | 800x633 | 14.4% | left 0% vs kept 0.23% | 0% | 0 | 0 |
| OK | blog | google-news-guest-posts | 800x633 | 14.4% | left 0% vs kept 7.2% | 0% | 0 | 0 |
| OK | blog | guest-post-not-ranking | 800x633 | 2.8% | left 0% vs kept 3.53% | 0% | 0 | 0 |
| OK | blog | how-much-does-guest-post-cost-2026 | 800x633 | 2.8% | left 0% vs kept 1.22% | 0% | 0 | 0 |
| OK | blog | how-to-3d-animate-scroll | 800x633 | 2.8% | left 0% vs kept 2.05% | 0% | 0 | 0 |
| OK | blog | how-to-sell-design-system | 800x633 | 2.8% | left 0% vs kept 3.54% | 0% | 0 | 0 |
| OK | blog | input-ui-design | 800x633 | 2.8% | left 0% vs kept 1.94% | 0% | 0 | 0 |
| OK | blog | ios-lock-screen-feature | 800x633 | 2.8% | left 0% vs kept 0.44% | 0% | 0 | 0 |
| OK | blog | jupiter-solana-swap-lend-and-referral-guide | 800x633 | 2.8% | left 0% vs kept 2.39% | 0% | 0 | 0 |
| OK | blog | liquid-glass-design-explained-a-practical-guide | 800x633 | 2.8% | left 0% vs kept 0.21% | 0% | 0 | 0 |
| OK | blog | material-design-redesigned | 800x633 | 2.8% | left 0% vs kept 1.24% | 0% | 0 | 0 |
| OK | blog | nocra-ui-kit-the-ai-design-system-with-templates | 800x633 | 8.1% | left 0% vs kept 2.17% | 0% | 0 | 0 |
| OK | blog | notifications-ui-design | 800x633 | 7.5% | left 0% vs kept 5.01% | 0% | 0 | 0 |
| OK | blog | overcome-middle-age-burnout | 800x633 | 7.5% | left 0% vs kept 0.41% | 0% | 0 | 0 |
| OK | blog | quality-control-and-assurance-difference | 800x633 | 2.8% | left 0% vs kept 2.63% | 0% | 0 | 0 |
| OK | blog | saas-subscription-waste | 800x633 | 2.8% | left 0% vs kept 4.99% | 0% | 0 | 0 |
| OK | blog | seo-check-tool-prompt-rewrite | 800x633 | 14.4% | left 0% vs kept 1.92% | 0% | 0 | 0 |
| OK | blog | seo-strategies-to-make-your-graphic-design-business-stand-out | 800x633 | 14.4% | left 0% vs kept 0.06% | 0% | 0 | 0 |
| OK | blog | solcard-review-usdt-crypto-card-that-actually-helps-pay-for-online-subscriptions | 800x633 | 8.1% | left 0% vs kept 2.06% | 0% | 0 | 0 |
| OK | blog | stepper-ui-design | 800x633 | 2.8% | left 0% vs kept 1.2% | 0% | 0 | 0 |
| OK | blog | the-ui-designer-who-built-a-50k-month-template-store | 800x633 | 14.4% | left 0% vs kept 0.33% | 0% | 0 | 0 |
| OK | blog | top-tips-for-new-businesses-looking-to-strengthen-their-online-presence | 800x633 | 7.5% | left 0% vs kept 2.77% | 0% | 0 | 0 |
| OK | blog | visual-elements-in-email-marketing | 800x633 | 14.4% | left 0% vs kept 1.12% | 0% | 0 | 0 |
| OK | blog | white-label-seo-tools | 800x633 | 14.4% | left 0% vs kept 3.29% | 0% | 0 | 0 |
| OK | blog | why-founders-overestimate-financial-security | 800x633 | 14.4% | left 0% vs kept 0.15% | 0% | 0 | 0 |
| OK | blog | why-landing-page-optimization-is-essential | 800x633 | 7.5% | left 0% vs kept 3.78% | 0% | 0 | 0 |
| OK | blog | your-startups-user-persona-is-probably-wrong | 800x633 | 8.1% | left 0% vs kept 6.82% | 0% | 0 | 0 |
