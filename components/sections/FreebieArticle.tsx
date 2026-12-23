"use client";
import { useMemo, useRef } from "react";
import Link from "next/link";
import MDXImage from "../blog/MDXImage";
import TableOfContents from "../blog/TableOfContents";
import MobileTableOfContents from "../blog/MobileTableOfContents";
import PublishCard from "../blog/PublishCard";
import ReadingProgress from "../blog/ReadingProgress";
import { useArticleToc } from "../../hooks/useArticleToc";
import type { BlogHeading } from "../../types/blog";

type Props = {
  slug: string;
};

type ArticleHeading = {
  id: string;
  text: string;
};

const BOB_HEADINGS: ArticleHeading[] = [
  { id: "what-bob-does", text: "What Bob actually does" },
  { id: "installing-bob", text: "Installing Bob or building it from source" },
  { id: "the-pipe-language", text: "The pipe language in one screen" },
  { id: "checking-solids-bob", text: "Checking solids before export" },
  { id: "export-and-render-bob", text: "Export and rendering" },
  { id: "compared-with-blender-and-sculta", text: "Compared with Blender and Sculta" },
  { id: "use-cases-bob", text: "Use cases" },
  { id: "faq-bob", text: "Frequently asked questions" },
  { id: "why-it-belongs-bob", text: "Why it belongs in your stack" },
];

const INSPICADO_HEADINGS: ArticleHeading[] = [
  { id: "what-inspicado-does", text: "What Inspicado actually does" },
  { id: "searching-inspicado", text: "Searching screens and following flows" },
  { id: "revenue-next-to-screens", text: "Why revenue numbers sit next to the screens" },
  { id: "creator-ads", text: "The creator ads library" },
  { id: "inspicado-mcp", text: "Connecting the library to your AI agent" },
  { id: "what-is-free-inspicado", text: "What is free and what needs an account" },
  { id: "use-cases-inspicado", text: "Use cases" },
  { id: "faq-inspicado", text: "Frequently asked questions" },
  { id: "why-it-belongs-inspicado", text: "Why it belongs in your bookmarks" },
];

const ISOMETRIC_HEADINGS: ArticleHeading[] = [
  { id: "what-isometric-does", text: "What the isometric drawing skill does" },
  { id: "installing-isometric", text: "Installing it with one command" },
  { id: "how-isometric-builds", text: "How it builds a drawing point by point" },
  { id: "shading-isometric", text: "Shading by role and colours from your tokens" },
  { id: "data-motion-isometric", text: "Drawings that follow data and move" },
  { id: "before-ship-isometric", text: "What to check before you ship it" },
  { id: "use-cases-isometric", text: "Use cases" },
  { id: "faq-isometric", text: "Frequently asked questions" },
  { id: "why-it-belongs-isometric", text: "Why it belongs in your stack" },
];

const ICON_DESIGN_HEADINGS: ArticleHeading[] = [
  { id: "what-icon-design-does", text: "What Icon Design actually does" },
  { id: "installing-icon-design", text: "Installing it with one command" },
  { id: "what-to-ask", text: "What to ask your agent" },
  { id: "how-it-decides", text: "How the skill decides what to draw" },
  { id: "stroke-math", text: "The stroke math behind a matching icon" },
  { id: "auditing-svgs", text: "Auditing a folder of SVGs from the terminal" },
  { id: "use-cases-icon-design", text: "Use cases" },
  { id: "faq-icon-design", text: "Frequently asked questions" },
  { id: "why-it-belongs-icon-design", text: "Why it belongs in your stack" },
];

const ICONES_HEADINGS: ArticleHeading[] = [
  { id: "what-icones-does", text: "What Icônes actually does" },
  {
    id: "searching-icones",
    text: "Searching 580,000 icons without a server round trip",
  },
  {
    id: "drawing-to-search",
    text: "Drawing an icon when you do not know its name",
  },
  { id: "copying-into-code", text: "Copying an icon straight into code" },
  {
    id: "packing-a-bag",
    text: "Packing a bag into a sprite or icon font",
  },
  { id: "licenses-to-check", text: "Licenses you still have to check" },
  { id: "use-cases-icones", text: "Use cases" },
  { id: "faq-icones", text: "Frequently asked questions" },
  { id: "why-it-belongs-icones", text: "Why it belongs in your stack" },
];

const OPENFACE_HEADINGS: ArticleHeading[] = [
  { id: "what-openface-does", text: "What OpenFace actually does" },
  {
    id: "why-a-model-link-is-not-an-archive",
    text: "Why a saved link is not a copy",
  },
  {
    id: "how-swarms-and-webseeds-work",
    text: "How swarms and WebSeeds keep a download fast",
  },
  {
    id: "running-a-seeder",
    text: "Running a seeder with one Docker command",
  },
  {
    id: "mirroring-the-catalog",
    text: "Mirroring the catalog on your own domain",
  },
  {
    id: "where-openface-gets-slow",
    text: "Where it gets slow, including old phones",
  },
  { id: "use-cases-openface", text: "Use cases" },
  { id: "faq-openface", text: "Frequently asked questions" },
  { id: "why-it-belongs-openface", text: "Why it belongs in your stack" },
];

const OPENVECTOR_HEADINGS: ArticleHeading[] = [
  { id: "what-openvector-does", text: "What Openvector actually does" },
  { id: "why-tracing-matters", text: "Why tracing still matters" },
  { id: "how-the-engine-works", text: "How the engine works" },
  { id: "export-formats", text: "Six vector formats out of one trace" },
  { id: "use-cases-openvector", text: "Use cases" },
  { id: "faq-openvector", text: "Frequently asked questions" },
  { id: "why-it-belongs-openvector", text: "Why it belongs in your stack" },
];

const EXPANDABLE_TABS_HEADINGS: ArticleHeading[] = [
  { id: "what-expandable-tabs-does", text: "What the component actually does" },
  { id: "why-the-tab-bar-grows", text: "Why the tab bar needed to grow" },
  { id: "how-the-expansion-works", text: "How the expansion works" },
  { id: "what-you-can-change", text: "What you can change" },
  { id: "where-it-stops", text: "Where it stops working" },
  { id: "use-cases-expandable-tabs", text: "Use cases" },
  { id: "faq-expandable-tabs", text: "Frequently asked questions" },
  { id: "why-it-belongs-expandable-tabs", text: "Why it belongs in your stack" },
];

const ARCHIFY_HEADINGS: ArticleHeading[] = [
  { id: "what-archify-does", text: "What Archify actually does" },
  { id: "why-diagrams-from-chat", text: "Why the diagram lives in the chat now" },
  { id: "how-it-works", text: "How it works under the hood" },
  { id: "ten-diagram-types", text: "Ten diagram types, one output file" },
  { id: "use-cases-archify", text: "Use cases" },
  { id: "faq-archify", text: "Frequently asked questions" },
  { id: "why-it-belongs-archify", text: "Why it belongs in your stack" },
];

const DRIVER_JS_HEADINGS: ArticleHeading[] = [
  { id: "what-driver-js-does", text: "What driver.js actually does" },
  { id: "why-onboarding", text: "Why onboarding is the thing you postpone" },
  { id: "how-it-works", text: "How it works under the hood" },
  { id: "size-argument", text: "The size argument that matters" },
  { id: "more-than-tours", text: "More than tours" },
  { id: "wiring-into-ai-app", text: "Wiring it into an AI-built app" },
  { id: "why-it-belongs", text: "Why it belongs in your stack" },
];

const ANIME_JS_HEADINGS: ArticleHeading[] = [
  { id: "what-anime-js-does", text: "What anime.js actually does" },
  { id: "why-motion-gets-postponed", text: "Why motion ships last and gets noticed first" },
  { id: "how-the-engine-works", text: "How the engine works" },
  { id: "what-version-5-changed", text: "What version 5 changed" },
  { id: "use-cases-anime-js", text: "Use cases" },
  { id: "faq-anime-js", text: "Frequently asked questions" },
  { id: "why-it-belongs-anime-js", text: "Why it belongs in your stack" },
];

const LIQUID_GLASS_UI_HEADINGS: ArticleHeading[] = [
  { id: "what-liquid-glass-ui-does", text: "What Liquid Glass UI actually does" },
  { id: "why-a-lens-beats-a-blur", text: "Why a lens reads as glass and a blur does not" },
  { id: "how-webgl2-draws-it", text: "How WebGL2 draws a control" },
  { id: "verbs-instead-of-names", text: "Twenty components, one verb each" },
  { id: "cost-on-old-phones", text: "Where it gets slow, including old phones" },
  { id: "install-with-shadcn", text: "Installing one component through shadcn" },
  { id: "faq-liquid-glass-ui", text: "Frequently asked questions" },
  { id: "why-it-belongs-liquid-glass-ui", text: "Why it belongs in your stack" },
];

const GLISSE_HEADINGS: ArticleHeading[] = [
  { id: "what-glisse-does", text: "What Glisse actually does" },
  { id: "why-glass-needs-a-backdrop", text: "Why glass needs something behind it" },
  { id: "how-refraction-works", text: "How the refraction is calculated" },
  { id: "what-ships-glisse", text: "What ships in the package" },
  { id: "where-it-does-not-fit", text: "Where it does not fit" },
  { id: "faq-glisse", text: "Frequently asked questions" },
  { id: "why-it-belongs-glisse", text: "Why it belongs in your stack" },
];

const RAMKA_HEADINGS: ArticleHeading[] = [
  { id: "what-ramka-does", text: "What Ramka actually does" },
  { id: "why-lightboxes-fail", text: "Why most lightboxes feel wrong" },
  { id: "how-parts-compose", text: "How the parts compose" },
  { id: "morph-transitions", text: "The morph that sells the click" },
  { id: "gestures-and-weight", text: "Gestures, and where it stops" },
  { id: "wiring-into-react-app", text: "Wiring it into your own app" },
  { id: "faq-ramka", text: "Frequently asked questions" },
  { id: "why-it-belongs-ramka", text: "Why it belongs in your stack" },
];

const LOOSELEAF_HEADINGS: ArticleHeading[] = [
  { id: "what-looseleaf-does", text: "What Looseleaf actually does" },
  { id: "why-hand-drawn-works", text: "Why hand-drawn stopped looking like a joke" },
  { id: "how-ink-engine-works", text: "How the ink engine draws a component" },
  { id: "what-ships-in-registry", text: "What ships in the registry" },
  { id: "installing-one-component", text: "Installing one component without breaking your tokens" },
  { id: "where-it-does-not-fit", text: "Where it does not fit" },
  { id: "states-and-accessibility", text: "How states and accessibility work" },
  { id: "faq-looseleaf", text: "Frequently asked questions" },
  { id: "why-it-belongs-looseleaf", text: "Why it belongs in your stack" },
];

const M3E_CANVAS_HEADINGS: ArticleHeading[] = [
  { id: "what-m3e-canvas-does", text: "What M3E Canvas actually does" },
  { id: "material-3-expressive", text: "Why Material 3 Expressive matters" },
  { id: "how-prompt-works", text: "How the prompt export works" },
  { id: "vibe-coding", text: "Fitting it into vibe coding" },
  { id: "what-you-build", text: "What you can build with it" },
  { id: "open-source", text: "Free, open source, no lock-in" },
  { id: "why-it-belongs-m3e", text: "Why it belongs in your workflow" },
];

const DESIGMA_HEADINGS: ArticleHeading[] = [
  { id: "what-desigma-does", text: "What Desigma actually does" },
  {
    id: "why-native-rust",
    text: "Why a native editor in Rust changes the feel",
  },
  { id: "figma-files", text: "How Figma files come across" },
  { id: "what-ships-desigma", text: "What ships in the box" },
  {
    id: "components-variables",
    text: "Components and variables",
  },
  { id: "motion-and-decks", text: "Prototyping and motion" },
  {
    id: "live-collaboration",
    text: "Live collaboration without a server",
  },
  { id: "where-it-does-not-fit", text: "Where it does not fit yet" },
  { id: "faq-desigma", text: "Frequently asked questions" },
  { id: "why-it-belongs-desigma", text: "Why it belongs in your stack" },
];

const PDFCN_HEADINGS: ArticleHeading[] = [
  { id: "what-pdfcn-does", text: "What pdfcn actually does" },
  { id: "why-pdf-in-react", text: "Why PDF in React is harder than it looks" },
  { id: "shadcn-stack", text: "Built on the shadcn stack" },
  { id: "how-pdfcn-works", text: "How it works under the hood" },
  { id: "wiring-into-ai-app-pdfcn", text: "Wiring it into an AI-built app" },
  { id: "open-source-pdfcn", text: "Free, open source, no lock-in" },
  { id: "why-it-belongs-pdfcn", text: "Why it belongs in your stack" },
];

const AMICRO_HEADINGS: ArticleHeading[] = [
  { id: "what-amicro-does", text: "What Amicro actually does" },
  { id: "why-micro-interactions-matter", text: "Why micro-interactions decide how a page feels" },
  { id: "what-ships-in-the-box", text: "What ships in the box" },
  { id: "how-to-add-one", text: "How to add one in five minutes" },
  { id: "motion-without-bloat", text: "Motion without the performance tax" },
  { id: "accessible-by-default", text: "Accessible by default" },
  { id: "faq-amicro", text: "Frequently asked questions" },
  { id: "why-it-belongs-amicro", text: "Why it belongs in your build" },
];

const RUNEICONS_HEADINGS: ArticleHeading[] = [
  { id: "what-runeicons-does", text: "What RuneIcons actually does" },
  { id: "why-icon-consistency", text: "Why icon consistency decides the whole interface" },
  { id: "what-is-inside", text: "What is inside the set" },
  { id: "how-to-use-icons", text: "How to get the icons into your project" },
  { id: "icons-in-figma-and-code", text: "One set across Figma and code" },
  { id: "licensing-and-customization", text: "Licensing and customization" },
  { id: "faq-runeicons", text: "Frequently asked questions" },
  { id: "why-it-belongs-runeicons", text: "Why it belongs in your stack" },
];

const SFINTERFACE_NUMBERS_HEADINGS: ArticleHeading[] = [
  { id: "what-sfinterface-numbers-does", text: "What @sfinterface/numbers does" },
  { id: "why-static-numbers-feel-dead", text: "Why a number that jumps feels broken" },
  { id: "how-the-columns-work", text: "How the columns work" },
  { id: "formatting-with-intl", text: "Formatting comes from Intl" },
  { id: "five-transitions", text: "Five transitions, one prop" },
  { id: "theming-and-inheritance", text: "Theming and inherited type" },
  { id: "accessible-by-default", text: "Accessible by default" },
  { id: "faq-sfinterface-numbers", text: "Frequently asked questions" },
  { id: "why-it-belongs-numbers", text: "Why it belongs in your stack" },
];

const FSEARCH_HEADINGS: ArticleHeading[] = [
  { id: "what-fsearch-does", text: "What fsearch actually does" },
  { id: "why-spotlight-falls-short", text: "Why Spotlight leaves gaps on a full disk" },
  { id: "how-the-index-works", text: "How the index stays fast" },
  { id: "the-query-language", text: "The query language worth learning" },
  { id: "full-disk-access", text: "The one permission it needs" },
  { id: "cli-crate-and-socket", text: "Three ways into the same index" },
  { id: "faq-fsearch", text: "Frequently asked questions" },
  { id: "why-it-belongs-fsearch", text: "Why it belongs in your toolkit" },
];

const REA_HEADINGS: ArticleHeading[] = [
  { id: "what-rea-does", text: "What REA actually does" },
  { id: "why-building-blind", text: "Why building a feature blind is expensive" },
  { id: "how-mcp-bridge-works", text: "How the MCP bridge works" },
  { id: "what-you-can-analyze", text: "What you can point it at" },
  { id: "evidence-with-limits", text: "Evidence, not raw output" },
  { id: "choosing-a-provider", text: "Choosing a deep analysis provider" },
  { id: "local-by-default", text: "Local by default" },
  { id: "faq-rea", text: "Frequently asked questions" },
  { id: "why-it-belongs-rea", text: "Why it belongs in your stack" },
];

const LIQUID_GLASS_HEADINGS: ArticleHeading[] = [
  { id: "what-liquid-glass-does", text: "What Liquid Glass actually does" },
  { id: "why-real-refraction", text: "Why live refraction beats a CSS blur" },
  { id: "how-it-renders", text: "How it renders glass on the web" },
  { id: "materials-and-motion", text: "How materials and motion work" },
  { id: "components-in-the-box", text: "What ships in the box" },
  { id: "requirements", text: "What it needs to run" },
  { id: "faq-liquid-glass", text: "Frequently asked questions" },
  { id: "why-it-belongs-liquid-glass", text: "Why it belongs in your stack" },
];

const MAILCHEAP_HEADINGS: ArticleHeading[] = [
  { id: "what-mailcheap-does", text: "What Mailcheap actually does" },
  { id: "why-subscriber-pricing-hurts", text: "Why subscriber pricing hurts as your list grows" },
  { id: "how-sending-works", text: "How sending works under the hood" },
  { id: "what-ships-in-the-box", text: "What ships in the box" },
  { id: "health-checks", text: "The health checks that keep you out of the spam folder" },
  { id: "setup", text: "Setting it up in an afternoon" },
  { id: "faq-mailcheap", text: "Frequently asked questions" },
  { id: "why-it-belongs-mailcheap", text: "Why it belongs in your stack" },
];

const COMPOSITOR_HEADINGS: ArticleHeading[] = [
  { id: "comp-what-it-does", text: "What Compositor actually does" },
  { id: "comp-photoshop-habit", text: "Why the Photoshop habit is hard to break" },
  { id: "comp-psd-and-shortcuts", text: "Photoshop files and shortcuts still work" },
  { id: "comp-agent-format", text: "A project format AI agents can write" },
  { id: "comp-what-ships", text: "What ships in the box" },
  { id: "comp-limits", text: "Limits to weigh before you install" },
  { id: "comp-faq", text: "Frequently asked questions" },
  { id: "comp-why-it-belongs", text: "Why it belongs on your Mac" },
];

const SPECTRUM_UI_HEADINGS: ArticleHeading[] = [
  { id: "what-spectrum-ui-does", text: "What Spectrum UI actually does" },
  { id: "why-copy-paste-components", text: "Why copy-paste components change the workflow" },
  { id: "what-ships-spectrum-ui", text: "What ships in the box" },
  { id: "how-the-cli-adds-a-component", text: "How the CLI adds a component" },
  { id: "motion-on-top-of-tailwind", text: "Motion on top of Tailwind" },
  { id: "faq-spectrum-ui", text: "Frequently asked questions" },
  { id: "why-it-belongs-spectrum-ui", text: "Why it belongs in your stack" },
];

const CLEANYOURTV_HEADINGS: ArticleHeading[] = [
  { id: "what-cleanyourtv-does", text: "What CleanYourTV actually does" },
  { id: "why-tv-home-screens-got-crowded", text: "Why TV home screens got so crowded" },
  { id: "how-the-cleanup-works", text: "How the cleanup works" },
  { id: "what-the-launcher-replaces", text: "What the new launcher replaces" },
  { id: "which-tvs-are-covered", text: "Which TVs are covered" },
  { id: "restoring-your-tv", text: "Restoring your TV" },
  { id: "turning-the-adb-door-shut", text: "Turning the ADB door shut afterwards" },
  { id: "faq-cleanyourtv", text: "Frequently asked questions" },
  { id: "why-it-belongs-cleanyourtv", text: "Why it belongs in your toolkit" },
];

const GR8R_TASK_MANAGEMENT_HEADINGS: ArticleHeading[] = [
  { id: "what-gr8r-does", text: "What Gr8r Studio actually does" },
  { id: "why-project-apps-feel-heavy", text: "Why project apps feel heavy before they feel useful" },
  { id: "how-gr8r-works", text: "How it works under the hood" },
  { id: "what-ships-gr8r", text: "What ships in the workspace" },
  { id: "no-framework-no-dependency", text: "No framework, no runtime dependency" },
  { id: "opening-the-live-demo", text: "Opening the live demo" },
  { id: "faq-gr8r", text: "Frequently asked questions" },
  { id: "why-it-belongs-gr8r", text: "Why it belongs in your stack" },
];

const MATITA_ICONS_HEADINGS: ArticleHeading[] = [
  { id: "what-matita-does", text: "What Matita does" },
  { id: "why-hand-drawn-differs", text: "Why hand-drawn beats a sketch filter" },
  { id: "what-ships-matita", text: "What ships in the package" },
  {
    id: "how-deterministic-drawing-works",
    text: "How deterministic drawing works",
  },
  { id: "pencil-variant", text: "The pencil variant and its paper grain" },
  {
    id: "icons-in-figma-and-code-matita",
    text: "Getting icons into Figma and code",
  },
  { id: "faq-matita", text: "Frequently asked questions" },
  { id: "why-it-belongs-matita", text: "Why it belongs in your stack" },
];

const USEANIMATIONS_HEADINGS: ArticleHeading[] = [
  { id: "what-react-useanimations-does", text: "What react-useanimations actually does" },
  { id: "why-animated-icons-break", text: "Why animated icons end up as a folder of JSON" },
  { id: "how-the-player-works", text: "How the player renders an icon" },
  { id: "six-interactions", text: "Six interactions, one prop" },
  { id: "what-ships-in-the-package", text: "What ships in the package" },
  { id: "motion-that-respects-the-user", text: "Motion that respects the user" },
  { id: "faq-react-useanimations", text: "Frequently asked questions" },
  { id: "why-it-belongs-useanimations", text: "Why it belongs in your stack" },
];

const CARD_UI_HEADINGS: ArticleHeading[] = [
  { id: "what-card-ui-does", text: "What BoardUI Cards actually does" },
  { id: "how-it-is-built", text: "How a card is built in the repository" },
  { id: "categories", text: "Seventeen kinds of app, one card family each" },
  { id: "tokens-and-dark-mode", text: "Semantic tokens and dark mode" },
  { id: "card-guide", text: "The 26-chapter guide inside the gallery" },
  { id: "agents-and-mcp", text: "Taking a card with an AI agent" },
  { id: "where-it-stops", text: "What it does not cover" },
  { id: "faq-card-ui", text: "Frequently asked questions" },
  { id: "why-it-belongs-card-ui", text: "Why it belongs in your bookmarks" },
];

const PASCAL_EDITOR_HEADINGS: ArticleHeading[] = [
  { id: "what-pascal-editor-does", text: "What Pascal Editor does" },
  { id: "four-ways-in", text: "Four ways to start a building" },
  { id: "scene-graph", text: "The scene graph behind the model" },
  { id: "agents-and-apis", text: "Agents, MCP and the Scene API" },
  { id: "views-and-exports", text: "Six views and the export list" },
  { id: "free-and-paid", text: "What is free and what costs credits" },
  { id: "running-locally", text: "Running it locally or in Docker" },
  { id: "faq-pascal-editor", text: "Frequently asked questions" },
  { id: "why-it-belongs-pascal-editor", text: "Why it belongs in your bookmarks" },
];

const ARTICLE_HEADINGS: Record<string, ArticleHeading[]> = {
  "card-ui": CARD_UI_HEADINGS,
  "pascal-editor": PASCAL_EDITOR_HEADINGS,
  bob: BOB_HEADINGS,
  "isometric-technical-drawing": ISOMETRIC_HEADINGS,
  inspicado: INSPICADO_HEADINGS,
  "icon-design-skill": ICON_DESIGN_HEADINGS,
  icones: ICONES_HEADINGS,
  openface: OPENFACE_HEADINGS,
  openvector: OPENVECTOR_HEADINGS,
  "expandable-bottom-tabs": EXPANDABLE_TABS_HEADINGS,
  archify: ARCHIFY_HEADINGS,
  desigma: DESIGMA_HEADINGS,
  looseleaf: LOOSELEAF_HEADINGS,
  "react-useanimations": USEANIMATIONS_HEADINGS,
  "matita-icons": MATITA_ICONS_HEADINGS,
  "driver-js": DRIVER_JS_HEADINGS,
  "anime-js": ANIME_JS_HEADINGS,
  ramka: RAMKA_HEADINGS,
  "m3e-canvas": M3E_CANVAS_HEADINGS,
  pdfcn: PDFCN_HEADINGS,
  amicro: AMICRO_HEADINGS,
  runeicons: RUNEICONS_HEADINGS,
  "sfinterface-numbers": SFINTERFACE_NUMBERS_HEADINGS,
  fsearch: FSEARCH_HEADINGS,
  rea: REA_HEADINGS,
  "liquid-glass": LIQUID_GLASS_HEADINGS,
  "liquid-glass-ui": LIQUID_GLASS_UI_HEADINGS,
  glisse: GLISSE_HEADINGS,
  mailcheap: MAILCHEAP_HEADINGS,
  compositor: COMPOSITOR_HEADINGS,
  "spectrum-ui": SPECTRUM_UI_HEADINGS,
  "gr8r-task-management": GR8R_TASK_MANAGEMENT_HEADINGS,
  cleanyourtv: CLEANYOURTV_HEADINGS,
};

/**
 * Long-form body content for specific freebie detail pages.
 * Rendered between the breadcrumbs and the "More free resources" showcase.
 * Reuses the blog two-column layout: sticky navigation on the left,
 * rich-text body on the right. Add a new branch per slug when a freebie
 * needs an editorial article.
 */
export default function FreebieArticle({ slug }: Props) {
  const contentSectionRef = useRef<HTMLDivElement>(null);
  const headings = useMemo<BlogHeading[]>(
    () => (ARTICLE_HEADINGS[slug] ?? []).map((h) => ({ ...h, level: 2 })),
    [slug],
  );
  const hasArticle = headings.length > 0;
  const toc = useArticleToc(headings, `freebies/${slug}`);

  if (!hasArticle) return null;

  return (
    <div className="section">
      <ReadingProgress targetRef={contentSectionRef} />
      <div className="section-padding top-64 bottom-64">
        <div className="container">
          <div className="blogpost_content-section" ref={contentSectionRef}>
            <aside className="blogpost_content-column1">
              <TableOfContents
                items={toc.items}
                activeId={toc.activeId}
                onNavigate={toc.onSidebarNavigate}
              />
              {/* The TOC rarely fills the column, so the publishing offer
                  sits in the space below it, like on blog posts. The gap
                  comes from the list's own bottom padding (16em). */}
              <PublishCard location="freebie_sidebar" />
            </aside>

            <div className="blogpost_content-column2">
              <MobileTableOfContents
                items={toc.items}
                activeId={toc.activeId}
                onNavigate={toc.onMobileNavigate}
                onOpen={toc.onMobileOpen}
              />
              <article className="rich-text-18 w-richtext">
                {slug === "liquid-glass" && (
                  <>
                <p className="blog_big-paragraph">
                  You want the interface to feel like glass, where the surface
                  bends what sits behind it and the controls stay legible on
                  top. Most web glass stops at a translucent panel and a
                  backdrop blur. Liquid Glass goes a step further and refracts
                  the content behind every surface in real time, so a button
                  over a photo bends the photo the way materials do on Apple
                  platforms.
                </p>

                <h2 id="what-liquid-glass-does">
                  What Liquid Glass actually does
                </h2>
                <p>
                  Liquid Glass is an open source library that renders glass
                  surfaces and controls for React on the web and in Electron.
                  Each surface reads the live DOM behind it, displaces that
                  content through a refraction value, and keeps text and icons
                  crisp on top. Two materials cover the range: Clear for a
                  light, transparent look, Regular for a denser frost. Both
                  support light and dark appearances, and the{" "}
                  <code>tint</code> prop colors the glass without changing the
                  label.
                </p>
                <p>
                  The set is not a folder of static images. Buttons, toolbars,
                  and tabs all respond to pointer and keyboard input. Standard
                  props and refs stay available, along with accessible names and
                  state callbacks, so the components drop into an existing app
                  without a rewrite.
                </p>

                <h2 id="why-real-refraction">
                  Why live refraction beats a CSS blur
                </h2>
                <p>
                  Glassmorphism on the web usually means{" "}
                  <code>backdrop-filter: blur()</code> over a semi-transparent
                  fill. That reads as glass until the layout moves. The blur is
                  uniform, so it ignores the shape of the light and the depth of
                  the content behind it. A card over an image looks the same
                  whether that image is bright or dark.
                </p>
                <p>
                  Liquid Glass samples the content behind a surface and bends
                  it. That displacement is what gives the material its
                  thickness. Edges pick up a soft highlight, nested surfaces
                  limit their refraction to the parent inset, and the content
                  under the glass stays live instead of turning into a flat
                  panel.
                </p>

                <h2 id="how-it-renders">How it renders glass on the web</h2>
                <p>
                  The library splits the work between the GPU and SVG filters.
                  WGSL shaders render material maps, and SVG filters apply those
                  maps to live DOM content. Maps are cached and reused as
                  surfaces move, and a geometry change prepares a new map. The
                  library never captures a screenshot, so a video or a chart
                  keeps animating underneath a glass surface, and so does a
                  canvas.
                </p>
                <p>
                  The same scene model works in React and outside it. In React
                  you wrap content in <code>GlassScene</code> and{" "}
                  <code>GlassContent</code>, then place surfaces on top. Outside
                  React, <code>createGlassScene</code> from the{" "}
                  <code>/dom</code> export builds the same structure by hand, so
                  a plain page or a small Electron shell can use it too.
                </p>

                <h2 id="materials-and-motion">
                  How materials and motion work
                </h2>
                <p>
                  Defaults live on <code>GlassScene</code>, and any surface can
                  override them. The props that shape the look are small in
                  number:
                </p>
                <ul>
                  <li>
                    <code>material</code> → <code>"clear"</code> or{" "}
                    <code>"regular"</code>
                  </li>
                  <li>
                    <code>appearance</code> → <code>"light"</code> or{" "}
                    <code>"dark"</code>
                  </li>
                  <li>
                    <code>radius</code> → corner radius in pixels, or{" "}
                    <code>"capsule"</code> and <code>"circle"</code>
                  </li>
                  <li>
                    <code>refraction</code> → displacement in pixels, default{" "}
                    <code>60</code>
                  </li>
                  <li>
                    <code>tint</code> → a six-digit hex color for the glass
                    alone
                  </li>
                </ul>
                <p>
                  The <code>motion</code> prop accepts <code>"full"</code> or{" "}
                  <code>"reduced"</code>, and <code>"none"</code> for a hard
                  stop. System reduced-motion preferences always apply. The{" "}
                  <code>fluid</code> prop animates the outline when a layout
                  dimension changes, and <code>morphFrom</code> lets a surface
                  open from the shape of another element. Override styles with{" "}
                  <code>className</code> or the <code>--lg-foreground</code>{" "}
                  variable when text and icons need to shift.
                </p>

                <h2 id="components-in-the-box">What ships in the box</h2>
                <p>
                  The package covers the controls most interfaces need, all on
                  the same material system:
                </p>
                <ul>
                  <li>
                    <code>GlassScene</code> and <code>GlassContent</code> for the
                    scene and its live background layer
                  </li>
                  <li>
                    <code>GlassSurface</code> and <code>GlassButton</code> for
                    containers and buttons
                  </li>
                  <li>
                    <code>GlassToolbar</code> with buttons and links, plus groups
                    and a spacer
                  </li>
                  <li>
                    <code>GlassTabs</code> with a moving selection indicator,
                    plus a composable root and panel set
                  </li>
                  <li>
                    <code>GlassMenu</code> with submenus, plus focus restoration
                    and positioning
                  </li>
                  <li>
                    <code>GlassSlider</code> and <code>GlassSwitch</code> for
                    input
                  </li>
                  <li>
                    <code>GlassProgressiveBlur</code> and{" "}
                    <code>GlassScrollEdges</code> for scroll context
                  </li>
                </ul>
                <p>
                  Foreground content that should refract under a higher surface
                  uses <code>GlassForeground</code> or the{" "}
                  <code>useGlassForeground</code> hook. Geometry helpers like{" "}
                  <code>GlassShape</code> and <code>GlassCorner</code> keep
                  nested corners concentric without a scene.
                </p>

                <h2 id="requirements">What it needs to run</h2>
                <p>
                  The React components require React 19 or newer. Rendering the
                  material maps needs HTTPS or localhost and an available WebGPU
                  adapter, while progressive blur works without WebGPU. The
                  project tests against Chromium and Firefox, with Safari and
                  Electron on the same list, and performance differs between
                  them. Safari can take longer to filter large content layers, so
                  test animated menus on the devices you support.
                </p>
                <p>
                  A scene holds up to <code>maxSurfaces</code>, which defaults
                  to <code>16</code>. NodeNext TypeScript consumers need{" "}
                  <code>skipLibCheck: true</code> for the upstream vgpu
                  declarations. For clean refraction in Safari, give{" "}
                  <code>GlassContent</code> an opaque background. The project is
                  MIT licensed.
                </p>

                <h2 id="faq-liquid-glass">Frequently asked questions</h2>
                <h3>Do I need WebGPU to use it?</h3>
                <p>
                  Only for the glass material maps. Progressive blur renders
                  without WebGPU, so a scene that leans on blur alone runs on
                  more machines. When a material map cannot be prepared, the
                  content stays readable and <code>onDiagnostic</code> reports
                  the error.
                </p>
                <h3>Does it work outside React?</h3>
                <p>
                  Yes. The <code>/dom</code> export exposes{" "}
                  <code>createGlassScene</code>, and the lower-level exports
                  give you geometry and rendering APIs for custom integrations.
                  React is the shortest path, not the only one.
                </p>
                <h3>Will it look the same in every browser?</h3>
                <p>
                  Close, but the engines differ. Firefox draws each surface as
                  its own filtered layer, and Safari can spend more time
                  filtering large layers than Chromium. The materials and motion
                  settings stay the same across browsers, so the look holds
                  while the performance varies.
                </p>
                <h3>Is it free for commercial work?</h3>
                <p>
                  Yes. Liquid Glass is MIT licensed, so you use it in personal
                  and commercial projects without paying anyone or asking
                  permission.
                </p>

                <h2 id="why-it-belongs-liquid-glass">
                  Why it belongs in your stack
                </h2>
                <p>
                  If you already want glass in your interface, this saves the
                  weeks you would spend writing shaders and SVG filter graphs
                  from scratch. You install one package, import one stylesheet,
                  then wrap a scene. The controls arrive accessible through Base
                  UI, the motion respects user preferences, and the material
                  reads the live page instead of a frozen copy.
                </p>
                <p>
                  It pairs with the reading on this site. The{" "}
                  <Link href="/blog/liquid-glass-design-explained-a-practical-guide">
                    practical guide to liquid glass
                  </Link>{" "}
                  covers the visual language, and the{" "}
                  <Link href="/blog/liquid-glass-vs-glassmorphism">
                    liquid glass vs glassmorphism
                  </Link>{" "}
                  comparison explains where the plain blur falls short. When you
                  want the rest of the interface to match, the other{" "}
                  <Link href="/freebies">open source code</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  the same fast, solo workflow.
                </p>
                  </>
                )}

                {slug === "matita-icons" && (
                  <>
                <p className="blog_big-paragraph">
                  A pencil icon on graph paper usually means someone took a
                  stock set and ran it through a sketch filter. Matita works the
                  other way round. Two hundred glyphs are drawn by code from a
                  short list of drafting primitives, so every line overshoots its
                  end the way a real pencil does, and a given name draws the same
                  way on every machine.
                </p>

                <h2 id="what-matita-does">What Matita does</h2>
                <p>
                  Matita is an icon library with 200 glyphs on a 24 unit grid.
                  Strokes sit at 1.6 and take their color from{" "}
                  <code>currentColor</code>, so an icon inherits the text color
                  of whatever sits around it. One npm package carries five
                  delivery formats, and the list further down shows which one
                  fits your project.
                </p>
                <p>
                  Names are plain kebab-case: <code>arrow-right</code>,{" "}
                  <code>trash-2</code>, <code>circle-check</code>. You guess the
                  name, you get the icon. That matters more than it sounds once
                  you have scrolled a gallery hunting for a shape you could
                  describe in two words.
                </p>
                <p>
                  Installation is one command, and the React entry point asks
                  for React 17 or newer as a peer:
                </p>
                <ul>
                  <li>
                    <code>npm i @matita/icons</code>
                  </li>
                  <li>
                    <code>
                      import &#123; ArrowRight &#125; from
                      "@matita/icons/react"
                    </code>
                  </li>
                  <li>
                    <code>{"<ArrowRight size={20} />"}</code>
                  </li>
                </ul>
                <p>
                  The code lives on{" "}
                  <a
                    href="https://github.com/matita-dev/icons"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>{" "}
                  under an MIT license. The browsable gallery with search sits
                  at{" "}
                  <a
                    href="https://matita.dev/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    matita.dev
                  </a>
                  , where you can filter the set and copy a glyph before you
                  install anything.
                </p>

                <h2 id="why-hand-drawn-differs">
                  Why hand-drawn beats a sketch filter
                </h2>
                <MDXImage
                  src="/freebies/matita-icons-specimen.webp"
                  alt="Calendar glyph drawn on a 24 unit grid, with callouts for crossed corners, lines running past the box and overshooting ticks"
                  width={1302}
                  height={1546}
                  float="right"
                />
                <p>
                  The specimen labels the three details that carry the whole
                  style. Box corners cross and leave short tails. A horizontal
                  rule runs past the frame on both sides. Even a short tick for a
                  calendar binding overshoots at both ends.
                </p>
                <p>
                  A sketch filter takes a clean vector and adds wobble on top.
                  The result reads as drawn, yet the original geometry stays
                  underneath, so a set assembled from three sources still carries
                  three different line systems. The filter roughs up the edges
                  and leaves the mismatch in place.
                </p>
                <p>
                  Matita starts from the stroke. Every glyph is a short program
                  over drafting primitives: a line, a polyline, a closed shape, a
                  rect, a circle, an ellipse, an arc, a curve and a dot. The
                  looseness lives in those primitives rather than in a filter
                  painted on afterwards, which is why two icons from opposite ends
                  of the set still feel drawn by one hand.
                </p>
                <p>
                  ☞ The drawing is computed from those numbers, so the same name
                  yields the same shape on every build. The matita.dev tool
                  exposes a seed with a Redraw button: change it and the glyph
                  comes back in a different hand, while the definition and the
                  name stay put.
                </p>

                <h2 id="what-ships-matita">What ships in the package</h2>
                <p>
                  The browser tool at matita.dev does the searching for you. Type
                  a concept and the grid filters as you go. Size and stroke width
                  sit on sliders above the grid. The right panel switches between
                  React, JavaScript and plain SVG and shows the import path with
                  a snippet you copy in one click.
                </p>

                <MDXImage
                  src="/freebies/matita-icons-tool-set.webp"
                  alt="Matita icon browser with a search field, size and stroke sliders, color swatches and a side panel showing the ExternalLink React snippet"
                  width={2396}
                  height={1586}
                />

                <p>
                  The same set is shipped in five shapes, for whatever your
                  project already consumes:
                </p>
                <ul>
                  <li>
                    ❶ React components from{" "}
                    <code>@matita/icons/react</code>, one module per glyph, so a
                    bundler drops what you do not import
                  </li>
                  <li>
                    ❷ Raw SVG at{" "}
                    <code>{"@matita/icons/icons/<name>.svg"}</code>, for
                    Figma, Vue, Svelte or plain HTML
                  </li>
                  <li>
                    ❸ One sprite sheet for projects that reference icons by{" "}
                    <code>{"<use>"}</code>
                  </li>
                  <li>
                    ❹ A UMD build on jsDelivr with{" "}
                    <code>data-sketch-icon</code> attributes for pages with no
                    build step
                  </li>
                  <li>
                    ❺ <code>icons.json</code>, which lists every name, plus a{" "}
                    <code>toSvg</code> helper that returns an SVG string
                  </li>
                </ul>
                <p>
                  There are helper exports too: <code>SketchIcon</code> renders
                  any glyph by name, and <code>SketchIconProvider</code> sets a
                  default size and stroke width once for the whole tree instead
                  of repeating it on every icon.
                </p>

                <h2 id="how-deterministic-drawing-works">
                  How deterministic drawing works
                </h2>
                <p>
                  Every glyph is described in one file, <code>src/defs.js</code>,
                  as a list of primitives on a 24 unit grid. A build step turns
                  that list into every format from the list above. Nobody edits a
                  finished path by hand, so the whole set can be regenerated from
                  the definitions at any time.
                </p>
                <p>
                  The contribution rules are tight on purpose. Two to five
                  primitives per glyph, everything inside the 1 to 23 range, no
                  fills, short descriptive names. The cap keeps every glyph
                  sparse, which pays off at toolbar sizes where an extra line
                  turns into noise.
                </p>
                <p>
                  ☛ Determinism is the quiet feature here. A hand-edited SVG set
                  drifts the moment three people add icons in three sessions.
                  This one is much harder to break, because the drawing is
                  computed from definitions and the test suite checks the output.
                </p>

                <h2 id="pencil-variant">
                  The pencil variant and its paper grain
                </h2>
                <p>
                  Every glyph ships twice. The standard version is a clean stroke
                  with a pencil cadence. The pencil version draws each stroke as
                  two or three loose pencil lines and adds paper grain, so it
                  looks like a sketch on a notepad rather than a vector outline.
                </p>
                <p>
                  You switch by adding one prop. <code>SketchIcon</code> accepts{" "}
                  <code>pencil</code>, and the raw files sit in{" "}
                  <code>{"@matita/icons/pencil/<name>.svg"}</code>. When you
                  reference those files yourself, import{" "}
                  <code>@matita/icons/pencil.css</code> so the grain lands
                  properly.
                </p>
                <p>
                  Grain is texture, and texture costs markup. Save the pencil
                  variant for{" "}
                  <Link href="/blog/empty-state-ui-design">empty states</Link>{" "}
                  and onboarding screens, where the icon sits above 32px and the
                  double stroke is visible. Keep the standard variant for
                  toolbars and dense tables, where a 16px icon has no room to
                  show a second line.
                </p>

                <h2 id="icons-in-figma-and-code-matita">
                  Getting icons into Figma and code
                </h2>
                <p>
                  Designers get a community file on Figma plus the raw SVGs, so a
                  glyph can be dropped onto an artboard and resized without a
                  plugin. Engineers get the matching React component or the same
                  SVG path. One name works on both sides, which removes the
                  usual review comment about a shipped icon that differs from the
                  file.
                </p>
                <p>
                  Styling stays yours. Size comes from a prop or plain width and
                  height. Color follows <code>currentColor</code>, and the
                  provider sets stroke width for the whole tree. Nothing is
                  locked to a theme, so the set follows your tokens instead of
                  asking you to match its own.
                </p>
                <p>
                  For accessibility, inline SVG needs a decision per icon. A
                  decorative glyph next to a label should carry{" "}
                  <code>aria-hidden</code>, while a lone icon button needs an
                  accessible name. The{" "}
                  <a
                    href="https://www.w3.org/WAI/tutorials/images/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    W3C images tutorial
                  </a>{" "}
                  spells out the cases, and it applies to the labels you wrap
                  around these icons too.
                </p>

                <h2 id="faq-matita">Frequently asked questions</h2>
                <h3>Can I use Matita in commercial work?</h3>
                <p>
                  Yes. The set is MIT licensed, so you can ship it in paid
                  products and modify the glyphs freely. The license asks you to
                  keep its notice in the source code, and nothing has to appear
                  in your interface.
                </p>
                <h3>Does it work without React?</h3>
                <p>
                  It does. The SVG files render anywhere, and the sprite works
                  with a plain <code>{"<use>"}</code> tag. On a static page the
                  UMD build from jsDelivr replaces{" "}
                  <code>data-sketch-icon</code> placeholders. The{" "}
                  <code>toSvg</code> helper covers server side rendering and
                  build scripts.
                </p>
                <h3>What is the difference between the two variants?</h3>
                <p>
                  The standard glyph is one clean stroke with pencil character.
                  The pencil glyph draws each stroke as two or three loose lines
                  and adds paper grain. Use the pencil variant above 32px and the
                  standard one in dense UI.
                </p>
                <h3>Can I add my own icon to the set?</h3>
                <p>
                  Yes. Add a definition in <code>src/defs.js</code>, keep it to
                  two to five primitives inside the 1 to 23 grid with no fills,
                  then run <code>npm run build</code> and <code>npm test</code>.
                  The build regenerates every output format, so your glyph gets
                  the React component and the SVG file automatically.
                </p>

                <h2 id="why-it-belongs-matita">
                  Why it belongs in your stack
                </h2>
                <p>
                  Most interfaces need an icon set long before they need a
                  design system, and the usual choice is between a huge library
                  that looks like every other product and a folder of mismatched
                  downloads. Matita sits in the middle. It has 200 glyphs drawn by
                  one engine, with a look that reads as sketched without turning
                  your toolbar into a cartoon.
                </p>
                <p>
                  For a designer, the pencil style is a fast way to make a
                  product feel human, especially on an empty state or a landing
                  block. For a builder shipping with an AI assistant, the set is
                  plain SVG and typed React with guessable names, so the model
                  can write the import from the icon name alone.
                </p>
                <p>
                  It pairs with the rest of the reading here. The{" "}
                  <Link href="/freebies/runeicons">RuneIcons set</Link> covers the
                  clean line school when you need neutral shapes, and the guide to{" "}
                  <Link href="/blog/design-system-for-business">
                    design systems for business
                  </Link>{" "}
                  covers how icons fit into a component library. If you want a
                  full open source base around them,{" "}
                  <Link href="/blog/liftkit-open-source-design-system-for-figma-react">
                    LiftKit for Figma and React
                  </Link>{" "}
                  is a good place to start.
                </p>
                <p>
                  To see where a sketched icon earns its place, browse real
                  screens in the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  . When the screens around those icons need to hold up too, the
                  other <Link href="/freebies">free resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  the same fast, solo workflow.
                </p>
                  </>
                )}

                {slug === "react-useanimations" && (
                  <>
                <p className="blog_big-paragraph">
                  A spinner answers a question before any label does: something is
                  still loading, and you can stop watching. A checkmark draws
                  itself and the save is done. Point at a trash icon on
                  useanimations.com and the lid lifts, so the click feels safe.
                  react-useanimations ships 300 icons that behave this way out of
                  the box, as plain React components.
                </p>

                <h2 id="what-react-useanimations-does">
                  What react-useanimations actually does
                </h2>
                <p>
                  It is the official React package for useAnimations, a set of
                  300 animated icons. Each icon carries the interaction it has on
                  the website, so the hover state is not something you write. You
                  import a name and render it.
                </p>
                <ul>
                  <li>
                    <code>npm i react-useanimations</code>
                  </li>
                  <li>
                    <code>
                      import UseAnimations from "react-useanimations"
                    </code>
                  </li>
                  <li>
                    <code>
                      import github from "react-useanimations/lib/github"
                    </code>
                  </li>
                  <li>
                    <code>{"<UseAnimations animation={github} size={32} />"}</code>
                  </li>
                </ul>
                <p>
                  Numbers make the case better than adjectives. There is no
                  runtime dependency at all, and the built-in player weighs about
                  8 kB gzipped. A median icon adds roughly 2 kB, since each one is
                  its own module and the bundle keeps only what you imported.
                </p>
                <p>
                  Licensing is MIT. Coverage runs from navigation arrows and
                  loaders to social marks and media controls, plus the small
                  utility glyphs that sit in toolbars.
                </p>
                <p>
                  All 300 icons are searchable at{" "}
                  <a
                    href="https://useanimations.com/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    useanimations.com
                  </a>
                  . Hover a tile and it plays, which lets you judge the motion
                  before installing anything. Source lives on{" "}
                  <a
                    href="https://github.com/useAnimations/react-useanimations"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  , where the README carries the prop list and the upgrade notes
                  from version 2.
                </p>

                <h2 id="why-animated-icons-break">
                  Why animated icons end up as a folder of JSON
                </h2>
                <p>
                  Most teams start well here. A designer exports a Lottie file for
                  the loader. An engineer installs a player of a few hundred
                  kilobytes, points it at the JSON, and the spinner moves. Then
                  the second icon arrives, and the seams appear.
                </p>
                <p>
                  Color breaks first. Baked fills inside the JSON ignore the text
                  color around them, so dark mode needs a second export. A hover
                  state needs an event listener and a replay call, plus a guard
                  against stutter when the pointer crosses fast. Keyboard focus
                  needs its own handler. Touch needs a third decision. By the
                  fifth icon the folder holds five files with five quirks, and
                  nobody wants to open it again.
                </p>
                <p>
                  I have rebuilt that plumbing on client work more than once, and
                  it always ends the same way: half the icons get wired, the rest
                  ship static.
                </p>
                <p>
                  ☞ Packaging is the useful shift. Build the whole set as one
                  system and the player becomes one file, color comes from the
                  parent text, and interaction becomes a property instead of a
                  handler you write.
                </p>

                <h2 id="how-the-player-works">
                  How the player renders an icon
                </h2>
                <p>
                  A module like{" "}
                  <code>react-useanimations/lib/menu</code> exports two things: the
                  animation data and its default interaction. Then{" "}
                  <code>UseAnimations</code> reads both, renders the animation as
                  SVG, and listens for the events that interaction needs. Nothing
                  else runs on the page.
                </p>
                <p>
                  Stroke color defaults to <code>currentColor</code>, so{" "}
                  <code>className="text-blue-600"</code> or a plain CSS color rule
                  recolors the icon, and the built-in rule has zero specificity so
                  your own styles always win. <code>fillColor</code> follows the
                  stroke unless you split them, which matters for a heart that
                  fills when liked.
                </p>
                <p>
                  Some icons cut a notch out of themselves: the slash in{" "}
                  <code>visibility</code>, the check in <code>download</code>, the
                  ring around <code>notification3</code>. That notch takes the page
                  background, white on a light page and dark when{" "}
                  <code>color-scheme</code> is dark. On a tinted background, set{" "}
                  <code>--ua-knockout</code> once on the body and the gaps match
                  the surface.
                </p>

                <h2 id="six-interactions">Six interactions, one prop</h2>
                <p>
                  Each icon arrives with a default interaction, and{" "}
                  <code>interaction</code> overrides it. Six modes cover what an
                  interface needs:
                </p>
                <ul>
                  <li>
                    ❶ <code>hover-replay</code> plays once when the pointer
                    arrives, as on <code>arrowRight</code> and <code>zap</code>
                  </li>
                  <li>
                    ❷ <code>click-replay</code> replays on every click, which fits{" "}
                    <code>download</code> and <code>send</code>
                  </li>
                  <li>
                    ❸ <code>click-toggle</code> flips between two states, the
                    pattern behind <code>menu</code> and <code>heart</code>
                  </li>
                  <li>
                    ❹ <code>loop</code> runs continuously, as on{" "}
                    <code>loading</code> and <code>activity</code>
                  </li>
                  <li>
                    ❺ <code>hover</code> plays forward on hover and backward on
                    leave, which is what the lid on <code>trash</code> does
                  </li>
                  <li>
                    ❻ <code>hover-loop</code> loops while the pointer stays and
                    finishes the cycle when it leaves
                  </li>
                </ul>
                <p>
                  A toggle icon can also be driven from outside. Pass{" "}
                  <code>active</code> and the icon follows your state, so a menu
                  that closes on Escape animates back without a second call. That
                  is the difference between an animated decoration and a real
                  control.
                </p>

                <h2 id="what-ships-in-the-package">
                  What ships in the package
                </h2>
                <p>
                  This npm package is more than a component. It carries the whole
                  set in several shapes, which matters when your project is not
                  React:
                </p>
                <ul>
                  <li>
                    → One module per icon under{" "}
                    <code>react-useanimations/lib/</code>, one file per icon name,
                    and the safe import when your dev server does not tree-shake
                  </li>
                  <li>
                    → A named export from{" "}
                    <code>react-useanimations/icons</code> for several icons in
                    one line
                  </li>
                  <li>
                    → <code>catalog.json</code>, one record per icon, holding the
                    title, the category, the search keywords, the default
                    interaction, the import line, the preview image
                  </li>
                  <li>
                    → <code>svg.json</code> with the static states, so a non-React
                    page can render the same shapes
                  </li>
                </ul>
                <p>
                  Open the catalog first, it is the part worth the time. Keywords
                  describe what an icon shows, so a search for <code>eye</code>{" "}
                  finds <code>visibility</code> and <code>bell</code> finds{" "}
                  <code>notification</code>. You stop scrolling a gallery and start
                  querying it.
                </p>
                <p>
                  There is a shadcn registry too. One command drops a ready-made
                  component that already wraps the package:
                </p>
                <ul>
                  <li>
                    <code>
                      npx shadcn@latest add
                      https://useanimations.com/r/checkmark.json
                    </code>
                  </li>
                </ul>
                <p>
                  Two names need care. <code>delete</code> and <code>package</code>{" "}
                  are reserved words in JavaScript, so import them under another
                  name, the way the README suggests with{" "}
                  <code>deleteIcon</code>.
                </p>

                <h2 id="motion-that-respects-the-user">
                  Motion that respects the user
                </h2>
                <p>
                  Motion is a preference, and the package treats it as one. When
                  the system reports <code>prefers-reduced-motion: reduce</code>,
                  looping icons hold their first frame and hover animations do not
                  play at all. A toggle and a replay jump straight to their end
                  state. Some products still need a spinning loader, so{" "}
                  <code>autoplay</code> forces it back on, and that choice stays
                  yours.
                </p>
                <p>
                  Keyboard users get the same feedback as pointer users. Hover
                  animations play on focus when the icon or its wrapper can take
                  focus, and taps on a touch screen are ignored so a finger scroll
                  does not trigger a dozen animations at once. Looping icons pause
                  once they scroll out of view, which keeps a long page calm.
                </p>
                <p>
                  For a clickable icon, wrap it in a real interactive element with
                  the <code>render</code> prop. Then the icon becomes focusable,
                  the keyboard works, and <code>aria-label</code> names the action.
                  The{" "}
                  <a
                    href="https://www.w3.org/WAI/standards-guidelines/wcag/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WCAG guidelines
                  </a>{" "}
                  cover the motion side in success criterion 2.3.3, and the pattern
                  above satisfies it without extra work.
                </p>
                <p>
                  ☛ Decorative is the right default. Most icons sit next to a
                  label and should stay invisible to a screen reader. Pass an
                  accessible name only when the icon is the whole control.
                </p>

                <h2 id="faq-react-useanimations">
                  Frequently asked questions
                </h2>
                <h3>Do I need lottie-web as well?</h3>
                <p>
                  No. This package carries its own player and has zero
                  dependencies. You install one thing, and the icons render as
                  SVG. That is why the footprint stays small next to a standalone
                  animation library plus a folder of JSON files.
                </p>
                <h3>Does it work with the Next.js App Router?</h3>
                <p>
                  Yes. React 18 and 19, StrictMode, the App Router and server
                  rendering are all listed as supported, and no{" "}
                  <code>dynamic</code> import with <code>ssr: false</code> is
                  needed. It renders on the server and hydrates without a mismatch.
                </p>
                <h3>Can I use my own animation files?</h3>
                <p>
                  Yes. Pass <code>animation</code> an object holding your{" "}
                  <code>animationData</code> and an{" "}
                  <code>interaction</code>. Your Lottie plays through the same
                  player and accepts the same props, so a custom icon behaves like
                  the built-in set.
                </p>
                <h3>Is it free for client work?</h3>
                <p>
                  Yes. License is MIT. Ship it in paid products, modify the icons,
                  and keep the changes. No account is required, and nothing has to
                  appear in your interface.
                </p>

                <h2 id="why-it-belongs-useanimations">
                  Why it belongs in your stack
                </h2>
                <p>
                  A product feels alive when small actions get an answer. Most
                  teams skip that layer because the wiring costs more than the
                  effect is worth. Here the wiring is already done, once, for 300
                  icons, and the cost is a few kilobytes per icon you import.
                </p>
                <p>
                  It pairs with the rest of this section. For a still set,{" "}
                  <Link href="/freebies/matita-icons">Matita icons</Link> draws
                  with a pencil and{" "}
                  <Link href="/freebies/runeicons">RuneIcons</Link> keeps the clean
                  line school. Motion beyond icons is where{" "}
                  <Link href="/freebies/amicro">Amicro</Link> comes in, with hover,
                  cursor and scroll effects. For the question of where an animated
                  cue helps and where a tooltip does the job better, read{" "}
                  <Link href="/blog/how-to-replace-onboarding-with-contextual-help">
                    replacing onboarding with contextual help
                  </Link>
                  .
                </p>
                <p>
                  To see which patterns are landing in shipped products right now,
                  browse the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  . When the screens around those icons need a faster start, the
                  other <Link href="/freebies">free resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for the
                  same ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "bob" && (
                  <>
                <p className="blog_big-paragraph">
                  You ask an agent for a bracket or a housing, and the tool it
                  reaches for is Blender. The install runs to hundreds of
                  megabytes, and the script to 719 tokens with the bpy helpers
                  it needs. Bob is a 3D modeling, lighting and rendering engine
                  for agents that ships as one 1.03 MB file with no runtime
                  dependencies. It turns a short script into a checked solid and
                  a rendered picture.
                </p>

                <h2 id="what-bob-does">What Bob actually does</h2>
                <p>
                  Bob is a 3D engine written in Rattle, Anthropic's verified
                  systems language, by Andrew, who publishes it under the GitHub
                  handle Bndrwe. The repository went public on 18 December 2026
                  under the MIT license. You write a <code>.pipe</code> script,
                  Bob builds
                  solid parts from it, checks that each one is a closed solid,
                  writes GLB, STL or OBJ for other tools, and renders a
                  physically based picture of the scene.
                </p>
                <p>
                  The binary is one program of 1,029,632 bytes with no runtime
                  dependencies. That number is the point of the project. An agent
                  can carry the whole modeler and path tracer in a sandbox or a
                  container image with no install step.
                </p>
                <p>Here is what the README lists as the feature set:</p>
                <ul>
                  <li>
                    → Modeling with boxes, cylinders, cones, spheres, tori,
                    revolve, extrude and tubes, plus union, cut and intersect
                    with exact local booleans and a BSP fallback. Bevel, shell,
                    solidify, subdivision surface, mirror, array and radial
                    copies cover the rest.
                  </li>
                  <li>
                    → Checks on every part, reported as watertightness,
                    non-manifold and boundary edges, shell count, genus, volume,
                    area and bounding box.
                  </li>
                  <li>
                    → Materials and light from a Principled-style BSDF with
                    metal, roughness, glass, clearcoat, sheen and emission,
                    procedural shaders such as checker, noise, marble, wood,
                    brick and voronoi, and photo textures boxed onto a mesh with
                    no UVs. Point, spot, area and sun lights, plus sky.
                  </li>
                  <li>
                    → Rendering with a path tracer that uses a BVH and a denoiser
                    on every core. HDRI and physical sky lighting, depth of
                    field, bloom, lens effects, and AgX or ACES tone mapping.
                  </li>
                  <li>
                    → Export to GLB with PBR materials, lights and camera, plus
                    STL and OBJ.
                  </li>
                  <li>
                    → Animation where the script runs once per frame with the
                    time <code>t</code> set.
                  </li>
                </ul>
                <p>
                  The <code>examples</code> folder holds 19 <code>.pipe</code>{" "}
                  scripts, among them a rounded plate, a material sphere grid, an
                  alpine valley at sunset and a night skyline with lit windows.
                </p>

                <h2 id="installing-bob">
                  Installing Bob or building it from source
                </h2>
                <p>
                  The README points to Releases for a single static file for
                  64-bit Linux. At the time of writing this page, the Releases
                  page was empty and that download link returned 404. Check the{" "}
                  <a
                    href="https://github.com/bndrwe/bob/releases"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Releases tab
                  </a>{" "}
                  before you script the install. Once the binary is there, the
                  setup is two commands:
                </p>
                <ul>
                  <li>
                    <code>
                      {
                        "curl -LO https://github.com/bndrwe/bob/releases/latest/download/bob-linux-x86_64"
                      }
                    </code>
                  </li>
                  <li>
                    <code>
                      chmod +x bob-linux-x86_64 && ./bob-linux-x86_64
                      version
                    </code>
                  </li>
                </ul>
                <p>
                  The build route works today. Bob is written in{" "}
                  <a
                    href="https://github.com/anthropics/rattle"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Rattle
                  </a>
                  , Anthropic's verified systems language, and every source
                  file is <code>.rt</code>. Clone the repository and a Rattle
                  checkout with <code>build/rattle</code> bootstrapped, then:
                </p>
                <ul>
                  <li>
                    ❶ Link the Rattle checkout into the project:{" "}
                    <code>{"ln -s /path/to/rattle third_party/rattle"}</code>
                  </li>
                  <li>
                    ❷ Build the optimized binary:{" "}
                    <code>bazel build //:bob</code>
                  </li>
                  <li>
                    ❸ For profilers,{" "}
                    <code>{"bazel build //:bob_with_symbols"}</code> keeps the
                    function names.
                  </li>
                  <li>
                    ❹ <code>{"bazel build //:bob_proved"}</code> proves the
                    kernel's contracts and the whole program safe.
                  </li>
                </ul>
                <p>
                  Only <code>cli.rt</code> does IO. Every other module is
                  confined, and where a bound depends on the input, such as a
                  face's vertex index, the code checks it at run time and
                  panics, as Rust would.
                </p>

                <h2 id="the-pipe-language">The pipe language in one screen</h2>
                <p>
                  The README sample builds a plate, rounds its vertical edges,
                  drills one hole and four bolt holes, sets a steel material,
                  places an area light and a camera, and renders a 1280 by 720
                  frame at 64 samples:
                </p>
                <ul>
                  <li>
                    → <code>box(4.0, 2.0, 0.4)</code> makes the plate. Units are
                    metres, Z is up, and angles are degrees.
                  </li>
                  <li>
                    → <code>{"bevel(vertical, 0.3, segs=6)"}</code> rounds the
                    vertical edges with six segments. Use <code>segs=1</code>{" "}
                    for a chamfer.
                  </li>
                  <li>
                    → <code>{"cut(cyl(0.5, 0.6, segs=64))"}</code> drills one
                    hole. <code>at=</code> takes a list of points, so one{" "}
                    <code>cut</code> drills the whole bolt pattern.
                  </li>
                  <li>
                    → <code>{'mat("steel", metallic=1, roughness=0.3)'}</code>{" "}
                    sets the material of the part it follows. Presets such as{" "}
                    <code>steel</code>, <code>glass</code> and{" "}
                    <code>walnut</code> work by name.
                  </li>
                  <li>
                    →{" "}
                    <code>{'light("area", at=(-3,-4,5), power=900, size=3)'}</code>{" "}
                    and{" "}
                    <code>{'camera((4.2,-5.0,3.4), (0,0,0), fov=34)'}</code> set
                    the shot, and{" "}
                    <code>{"render(size=(1280,720), spp=64)"}</code> draws it.
                  </li>
                </ul>
                <p>Two commands cover daily work:</p>
                <ul>
                  <li>
                    →{" "}
                    <code>
                      {"bob eval --json --out plate.glb --render plate.png plate.pipe"}
                    </code>{" "}
                    builds the script, reports every part as one JSON line,
                    writes GLB and renders a PNG.
                  </li>
                  <li>
                    → <code>bob spec</code> prints the whole language on one
                    screen, sized for an agent context.
                  </li>
                </ul>
                <p>
                  The skill file lives at <code>skills/bob/SKILL.md</code> and
                  teaches the loop in five steps. Write the script, run{" "}
                  <code>bob eval --json</code>, read the fields, fix and rerun,
                  then export. A run takes milliseconds, so checking after each
                  change costs nothing.
                </p>
                <p>
                  The language is compatible with Sculta-Pipe, so scripts written
                  for Sculta (formerly Forma) run unchanged in Bob.
                </p>

                <h2 id="checking-solids-bob">Checking solids before export</h2>
                <p>
                  Each part prints one JSON line with <code>watertight</code>,{" "}
                  <code>boundary_edges</code>, <code>non_manifold_edges</code>,{" "}
                  <code>components</code> and <code>volume</code>. A part you
                  plan to print or cut further needs{" "}
                  <code>watertight: true</code> and <code>components: 1</code>,
                  unless you meant more than one piece. The skill lists the
                  mistakes that break the check:
                </p>
                <ul>
                  <li>
                    → Two solids that touch only along an edge give a
                    non-manifold edge, and the part reports{" "}
                    <code>watertight: false</code>. Overlap them a little or
                    move them apart.
                  </li>
                  <li>
                    → A handle or a stem placed beside a body stays a separate
                    component. Push it into the body.
                  </li>
                  <li>
                    → A cutter must pass right through the part. Coplanar faces
                    are handled, and a cutter that ends exactly on a face runs
                    slower, so push it a little past the surface.
                  </li>
                  <li>
                    → <code>scale</code> with one number scales all three axes.
                    Give three numbers to scale one axis.
                  </li>
                </ul>
                <p>
                  Names that start with an underscore are helpers and are not
                  exported. <code>--out x.glb</code> writes the last part built,
                  and adding <code>--scene</code> writes every part.
                </p>
                <p>
                  ☛ A run takes milliseconds, so the check belongs inside the
                  loop. Fix the script until the part reports watertight, and
                  only then spend time on light and camera.
                </p>

                <h2 id="export-and-render-bob">Export and rendering</h2>
                <p>
                  A GLB carries PBR materials, the script's lights through{" "}
                  <code>KHR_lights_punctual</code>, and the camera. three.js and
                  Blender read all three, and Bob writes Y-up glTF as the format
                  requires, so <code>MeshStandardMaterial</code> lighting in
                  three.js matches Bob's own renders closely. STL goes to
                  slicers, and OBJ covers the tools that still ask for it.
                </p>
                <p>
                  The renderer is a path tracer with a BVH and a denoiser, and it
                  uses every core. A preview at <code>spp=64</code> is the
                  starting point the skill recommends, and 256 or more goes to a
                  final image, with the denoiser on by default. Tone mapping runs
                  through AgX or ACES, so bright lights stay in range.
                </p>
                <p>
                  Materials take a Principled-style BSDF, procedural shaders and
                  photo textures boxed onto any mesh in world space with no UVs.
                  The <code>examples</code> folder has scripts for HDRI and
                  physical sky lighting, depth of field and a night city with lit
                  windows. For animation, the script runs once per frame with{" "}
                  <code>t</code>, <code>frame</code>, <code>frames</code> and{" "}
                  <code>fps</code> set, so any number can move.{" "}
                  <code>{"render(frames=48, fps=24)"}</code> writes numbered PNG
                  frames, a looping GIF or a Y4M video that <code>ffmpeg</code>{" "}
                  turns into MP4. With <code>--out</code> set to GLB, STL or
                  OBJ, Bob exports frame 0.
                </p>

                <h2 id="compared-with-blender-and-sculta">
                  Compared with Blender and Sculta
                </h2>
                <p>
                  The repository ships a benchmark of 32 test parts in{" "}
                  <code>bench/tasks</code>, run on a shared 4-core machine with 5
                  runs each. Each figure is a geometric mean over 31 parts,
                  because the chess pawn is left out. Blender's script for
                  that part uses no boolean, so the job differs.
                </p>
                <div className="blog-fit-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Measure</th>
                        <th>Bob</th>
                        <th>Sculta 0.4.8</th>
                        <th>Blender 4.0.2</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Whole run</td>
                        <td>2.89 ms</td>
                        <td>5.81 ms (2.0x slower)</td>
                        <td>637 ms (220x slower)</td>
                      </tr>
                      <tr>
                        <td>Modeling step only</td>
                        <td>1.07 ms</td>
                        <td>2.51 ms (2.3x slower)</td>
                        <td>29.0 ms (27x slower)</td>
                      </tr>
                      <tr>
                        <td>Peak memory</td>
                        <td>1.98 MB</td>
                        <td>5.86 MB (3.0x more)</td>
                        <td>220 MB (111x more)</td>
                      </tr>
                      <tr>
                        <td>Cold start</td>
                        <td>0.97 ms</td>
                        <td>1.52 ms</td>
                        <td>425 ms</td>
                      </tr>
                      <tr>
                        <td>Program size</td>
                        <td>1.03 MB</td>
                        <td>4.06 MB</td>
                        <td>149 MB, plus 467 MB of libraries</td>
                      </tr>
                      <tr>
                        <td>Script size</td>
                        <td>70 tokens</td>
                        <td>70 tokens (same script)</td>
                        <td>719 tokens with bpy helpers</td>
                      </tr>
                      <tr>
                        <td>Closed solids</td>
                        <td>32 of 32</td>
                        <td>32 of 32</td>
                        <td>32 of 32</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  The whole run covers start, build and save GLB. Bob is faster
                  than Sculta on all 31 parts, by 1.45x to 2.94x, and faster than
                  Blender on every part's whole run. The method and per-part
                  tables sit in <code>bench/results</code>, and the scripts and
                  harness are in <code>bench</code>.{" "}
                  <code>python3 bench/compare.py</code> checks every part against
                  Sculta for volume, watertightness, components and genus, and
                  times both.
                </p>
                <p>
                  Run the numbers on your own machine before you quote them. They
                  come from the author's benchmark on a shared 4-core box,
                  and your CPU and disk will move the result.
                </p>

                <h2 id="use-cases-bob">Use cases</h2>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → A product shot for a landing page. Model the housing in a
                    few lines, set one area light as key, and render a 1280 by
                    720 frame at 64 samples.
                  </li>
                  <li>
                    → A hero that keeps the same light between edits. The script
                    holds the material and the light, so a rerun changes only
                    what you edited.
                  </li>
                  <li>
                    → A 3D item for a deck. Export GLB or a PNG render and place
                    it next to the layout.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A three.js scene needs a labelled part. Bob writes GLB with
                    PBR materials, lights and camera, and the skill shows the
                    three-line <code>GLTFLoader</code> call.
                  </li>
                  <li>
                    → A slicer needs a closed STL. The watertight check runs
                    before export, so a non-manifold edge shows up in the JSON
                    line and not inside your slicer.
                  </li>
                  <li>
                    → A CI job needs assets without a toolchain. One 1.03 MB
                    binary with no runtime dependencies runs in a container, and{" "}
                    <code>bob eval --json</code> gives the checks back as data.
                  </li>
                </ul>

                <h3>For an AI agent</h3>
                <ul>
                  <li>
                    → The agent loads <code>skills/bob/SKILL.md</code> and{" "}
                    <code>bob spec</code>, writes a <code>.pipe</code> script,
                    reads the JSON line, fixes the geometry and renders a
                    preview.
                  </li>
                  <li>
                    → A sandboxed agent can build a part and render a preview in
                    one process, with no Blender and no browser beside it.
                  </li>
                  <li>
                    → A reviewer can read the script as text. Every part is a
                    named expression, so a diff shows the geometry change without
                    opening a 3D editor.
                  </li>
                </ul>

                <h2 id="faq-bob">Frequently asked questions</h2>

                <h3>Is Bob free to use?</h3>
                <p>
                  Yes. The repository is MIT licensed, Copyright (c) 2026 Andrew,
                  so you can use Bob in a commercial project as long as you keep
                  the licence notice. The README also has a Buy me a coffee link
                  for support.
                </p>

                <h3>Does Bob work on macOS or Windows?</h3>
                <p>
                  The README publishes a single static file for 64-bit Linux.
                  Building from source needs Bazel and a Rattle checkout, and the
                  README does not list macOS or Windows builds. Check the
                  Releases tab for newer targets.
                </p>

                <h3>How does Bob compare with Blender?</h3>
                <p>
                  On the author's benchmark of 32 parts, Bob ran a whole
                  build 220x faster than Blender 4.0.2 and used 111x less peak
                  memory. The test measures scripted solid parts of the same
                  kind, which is a narrow slice of what Blender does.
                </p>

                <h3>What files can Bob export?</h3>
                <p>
                  GLB with PBR materials, lights and camera, plus STL and OBJ.
                  Renders come as PNG frames, a looping GIF or a Y4M video, and
                  with <code>--out</code> Bob writes the mesh of frame 0.
                </p>

                <h3>Can I run Sculta scripts in Bob?</h3>
                <p>
                  Yes. The pipe language is compatible with Sculta-Pipe, so
                  scripts written for Sculta (formerly Forma) run unchanged.
                </p>

                <h2 id="why-it-belongs-bob">Why it belongs in your stack</h2>
                <p>
                  An agent that builds a checked solid and a picture in one 1.03
                  MB binary avoids the 425 ms cold start of Blender. On a
                  scripted part, Bob returns both in milliseconds, and the MIT
                  license covers commercial use.
                </p>
                <p>
                  If you set up agents for design work, the{" "}
                  <Link href="/blog/design-skills-for-ai-agents-compared">
                    comparison of design skills for AI agents
                  </Link>{" "}
                  lists what to install next to Bob, and the{" "}
                  <Link href="/blog/design-to-code-ai-agents-guide">
                    design to code guide for AI agents
                  </Link>{" "}
                  covers the workflow around a generated asset. The{" "}
                  <Link href="/freebies/archify">Archify agent skill</Link> turns
                  a repository into one HTML diagram, and the{" "}
                  <Link href="/freebies/isometric-technical-drawing">
                    isometric drawing skill
                  </Link>{" "}
                  makes flat vector art when a 3D render is more than the page
                  needs.
                </p>
                <p>
                  For staging a 3D scene on a scroll, the{" "}
                  <Link href="/blog/how-to-3d-animate-scroll">
                    scroll animation tutorial
                  </Link>{" "}
                  walks through the AirPods-style effect, and the{" "}
                  <Link href="/blog/open-source-tools-digest-2026-10">
                    open source tools digest
                  </Link>{" "}
                  collects more utilities with the same single-purpose shape. The{" "}
                  <Link href="/templates/levitate">Levitate 3D kit for Figma</Link>{" "}
                  has 3D items for presentations and landing pages when the
                  render needs a layout around it.
                </p>
                <p>
                  To see which patterns are landing in shipped products right
                  now, browse the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  . When the screens around the render need a faster start, the
                  other <Link href="/freebies">free resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> follow the same
                  ship-it-yourself pattern.
                </p>
                  </>
                )}

                {slug === "isometric-technical-drawing" && (
                  <>
                <p className="blog_big-paragraph">
                  You need a server rack for a landing page or a graphics card
                  for a docs page. You ask the agent, and after the second edit
                  the edges of its isometric sketch stop meeting. Isometric
                  technical drawing is an agent skill that removes the cause: it
                  computes every point from world coordinates and writes the
                  result as plain SVG.
                </p>

                <h2 id="what-isometric-does">What the isometric drawing skill does</h2>
                <p>
                  <a
                    href="https://www.smintfy.com/skills/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Isometric technical drawing
                  </a>{" "}
                  is an agent skill by Mint, who posts as @smintfy. A skill is a
                  folder of instructions and scripts that a coding agent loads
                  when your request matches its description. This one draws
                  technical subjects such as servers and enclosures, plus
                  cutaways and exploded views.
                </p>
                <p>
                  The repository went public on 2 December 2026. The author
                  announced the isometric skill on 15 December, and the post
                  collected 126,000 views and 3,600 bookmarks within two days.
                  When this page went up, the repository had 85 stars.
                </p>
                <p>
                  The output is a plain SVG file with no runtime and no
                  framework. It drops into any page that renders SVG, and Figma
                  imports it as editable vectors.
                </p>

                <h2 id="installing-isometric">Installing it with one command</h2>
                <p>
                  The skill follows the open Agent Skills format, so one command
                  installs it for Claude Code, Codex and Cursor:
                </p>
                <p>
                  <code>npx skills add Smintfy/skills --skill isometric-technical-drawing</code>
                </p>
                <p>
                  Drop the <code>--skill</code> flag to install the whole
                  collection. Today the repository holds this one skill.
                </p>
                <p>
                  To see the output before you involve an agent, clone the{" "}
                  <a
                    href="https://github.com/Smintfy/skills"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Smintfy/skills repository
                  </a>{" "}
                  and run the bundled example. It needs Node and installs no
                  packages:
                </p>
                <p>
                  <code>
                    {"node skills/isometric-technical-drawing/assets/example.mjs 5 2 > example.svg"}
                  </code>
                </p>
                <p>
                  The two numbers are drive bays in use and bays reserved. The
                  script draws an open storage enclosure with eight bays that
                  fill from those numbers, plus a stacked database beside it.
                  Change 5 to 8 and every bay fills.
                </p>

                <h2 id="how-isometric-builds">How it builds a drawing point by point</h2>
                <p>
                  Ask a language model for isometric art and it types screen
                  coordinates by hand. The first draft can look right. The next
                  edit moves one part, and its edges drift away from everything
                  around it.
                </p>
                <p>
                  The skill ships with <code>isometric.js</code>, a small ES
                  module with no dependencies. Every point passes through{" "}
                  <code>iso(x, y, z)</code>, which turns a world position into a
                  screen position. The agent describes each part as a box with a
                  position and a size, and the kernel does the projection.
                </p>
                <p>The rest of the kernel covers the usual shapes of hardware:</p>
                <ul>
                  <li>
                    → <code>slab()</code> for solid boxes, square or rounded
                  </li>
                  <li>
                    → <code>cylinder()</code> for disks and databases
                  </li>
                  <li>
                    → <code>openBox()</code> for enclosures and trays with the lid
                    off
                  </li>
                  <li>
                    → <code>rising()</code> for a part that rises out of the
                    surface under it
                  </li>
                  <li>
                    → <code>fit()</code> for the scale and viewBox that hold every
                    part
                  </li>
                  <li>
                    → <code>depthSort()</code> for the paint order, back to front
                  </li>
                </ul>
                <p>
                  The SKILL.md file adds seven hard rules on top. Three of them
                  matter most when you review the result:
                </p>
                <p>
                  ❶ Every point comes from <code>iso()</code>. A coordinate typed
                  by hand drifts on the next change.
                </p>
                <p>
                  ❷ One stroke width for the whole drawing. The scale lives in
                  the projection, so no group scales its lines.
                </p>
                <p>
                  ❸ Look at the render. The agent renders a PNG at display width
                  and at the extremes of the data before it reports back.
                </p>
                <p>
                  ☞ Rule three is the one I check in any agent skill. A model
                  that skips its own picture can&apos;t tell a hidden face from a
                  visible one.
                </p>

                <h2 id="shading-isometric">Shading by role and colours from your tokens</h2>
                <p>
                  The skill brings no palette of its own. Faces take tones by
                  role: tops are lightest, left faces a step darker, right faces
                  darkest. Outlines and etched detail get two more roles, and the
                  accent gets the last one.
                </p>
                <p>
                  The roles are CSS custom properties. Map three of your tokens
                  onto them and the drawing restyles itself with no change to
                  its geometry:
                </p>
                <ul>
                  <li>
                    → <code>--iso-surface</code> takes your surface colour
                  </li>
                  <li>
                    → <code>--iso-ink</code> takes your text colour
                  </li>
                  <li>
                    → <code>--iso-accent</code> takes your brand or status colour
                  </li>
                </ul>
                <p>
                  In greyscale, the left face is the surface with 3% ink and the
                  right face carries 7%. Steps that small keep the drawing in
                  line-art territory, so it sits on a product page as an
                  illustration.
                </p>
                <p>
                  The accent goes only on parts the data controls, such as a lit
                  status light or a raised drive. I hold charts to the same rule:
                  one accent for the series the reader came to see. The{" "}
                  <Link href="/blog/chart-ui-design-guide">chart UI design guide</Link>{" "}
                  explains why that works.
                </p>

                <h2 id="data-motion-isometric">Drawings that follow data and move</h2>
                <p>
                  Before drawing, the skill writes the mapping from data to parts
                  as one sentence a viewer could check. The example in SKILL.md
                  reads: one raised drive is one drive in use. Counts fill in
                  reading order, and a second state gets a line style or a
                  position before it gets a second hue.
                </p>
                <p>
                  Motion has its own reference file, and its rules read like a
                  motion designer&apos;s notes:
                </p>
                <ul>
                  <li>
                    → One SVG stays mounted and its parts move between states. A
                    crossfade between two drawings hides that they show one
                    object.
                  </li>
                  <li>
                    → Parts travel along the object&apos;s own axes with{" "}
                    <code>shift()</code>, so a drawer slides toward the viewer and
                    a drive rises straight up.
                  </li>
                  <li>
                    → Rising parts start about 30 ms apart in reading order, and a
                    light turns on when its part seats.
                  </li>
                  <li>
                    → With no motion tokens in the project, parts use a spring
                    with no bounce that settles in 0.3 to 0.5 s.
                  </li>
                  <li>
                    → With <code>prefers-reduced-motion</code> set to reduce,
                    every part jumps to its end position and keeps its tone
                    change.
                  </li>
                </ul>
                <p>
                  Each height also keeps one meaning across views. A part
                  hovering high is waiting to be added, a part resting just above
                  the surface is added, and a flush part is installed.
                </p>

                <h2 id="before-ship-isometric">What to check before you ship it</h2>
                <p>
                  The repository has no LICENSE file. Public code without a
                  license stays under default copyright, which{" "}
                  <a
                    href="https://choosealicense.com/no-permission/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    gives you the right to view and fork it on GitHub
                  </a>{" "}
                  and little else. For a commercial product, ask the author for a
                  license first. A short issue on the repository is enough.
                </p>
                <p>Two more checks come from the skill itself:</p>
                <ul>
                  <li>
                    → The smallest repeated part stops reading as a part at about
                    4 px on its short side. If fans or vents fall below that at
                    display size, ask for fewer, larger parts.
                  </li>
                  <li>
                    → Render the SVG in a headless browser at its empty and full
                    states, plus one in between.
                  </li>
                </ul>
                <p>
                  ☛ On a dark surface, set the face tones by hand. Faces mixed
                  toward a light ink look lit from below, and the skill warns
                  about this in its own notes.
                </p>

                <h2 id="use-cases-isometric">Use cases</h2>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → A landing page for an infrastructure product needs a hero.
                    Ask for a server rack in your brand tokens and get a vector
                    you can still edit in Figma.
                  </li>
                  <li>
                    → Documentation needs an exploded view of a device. The skill
                    stacks layers along the vertical axis and sets labels in a
                    column beside them.
                  </li>
                  <li>
                    → A pitch deck needs one diagram of the hardware stack. Ask
                    for it in greyscale and put the accent on the part your story
                    is about.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A status dashboard shows how many drives are in use. Map the
                    count to raised drives and the drawing updates with the data.
                  </li>
                  <li>
                    → An onboarding step shows a device being assembled. The
                    motion rules land each layer onto the one below it, ground
                    layer first.
                  </li>
                  <li>
                    → A design system already has colour tokens. Bind them to the
                    three CSS variables and every drawing follows a brand change.
                  </li>
                </ul>

                <h3>For an AI-agent</h3>
                <ul>
                  <li>
                    → An agent writes the README for an infrastructure product and
                    needs a diagram of the stack. Ask for an exploded view and the
                    kernel computes the geometry, so the drawing stays true
                    through the next edit.
                  </li>
                  <li>
                    → An agent builds a status page from metrics. Pass the drive
                    count into the kernel and the raised bays show the state with
                    no extra chart beside the drawing.
                  </li>
                  <li>
                    → A second agent reviews the result before a pull request. The
                    output is a plain SVG, so a diff shows exactly which path
                    changed, and a headless render confirms it before merge.
                  </li>
                </ul>

                <h2 id="faq-isometric">Frequently asked questions</h2>

                <h3>Can Claude Code draw isometric illustrations in SVG?</h3>
                <p>
                  Yes, with this skill installed. Claude Code loads it when a
                  request asks for an isometric drawing or an exploded view of a
                  technical object. The agent builds the drawing with the bundled
                  kernel and checks a PNG render before it returns the SVG file.
                </p>

                <h3>Does the skill work in Cursor and Codex?</h3>
                <p>
                  Yes. It uses the open Agent Skills format, and the{" "}
                  <code>npx skills</code> installer supports Cursor and Codex
                  next to Claude Code. The kernel is a plain JavaScript module, so
                  you can also port it to another language and keep the function
                  names, as the skill suggests.
                </p>

                <h3>Can I use the drawings in a commercial product?</h3>
                <p>
                  Ask the author first. The repository has no license file, so
                  its code carries default copyright. A static SVG holds only
                  paths and colours. A page that animates the drawing runs the
                  kernel code itself, and that code is what needs a license.
                </p>

                <h3>How do I make an isometric SVG react to live data?</h3>
                <p>
                  Write the mapping as one sentence first, for example one raised
                  drive per drive in use. Then ask the agent to drive part
                  positions from that number with <code>shift()</code> and{" "}
                  <code>rising()</code>. The accent colour goes only on those
                  parts, so the change is the first thing a viewer sees.
                </p>

                <h2 id="why-it-belongs-isometric">Why it belongs in your stack</h2>
                <p>
                  For me, isometric art used to mean an afternoon in Figma per
                  object. This skill hands that job to the agent and keeps the
                  geometry honest, because no point on the canvas is a guess. It
                  is free to try and installs with one command.
                </p>
                <p>
                  If you set up agents for design work, the{" "}
                  <Link href="/blog/design-skills-for-ai-agents-compared">
                    comparison of design skills for AI agents
                  </Link>{" "}
                  lists what to install next to this one, and the{" "}
                  <Link href="/blog/design-to-code-ai-agents-guide">
                    design to code guide for AI agents
                  </Link>{" "}
                  shows the full workflow. The{" "}
                  <Link href="/freebies/icon-design-skill">Icon Design skill</Link>{" "}
                  covers the icons around your drawings.
                </p>
                <p>
                  For dashboards that put a live drawing next to real charts, the{" "}
                  <Link href="/templates/neolex-dashboard">Neolex dashboard kit</Link>{" "}
                  has 370+ templates to start from. The{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>{" "}
                  collects real product screens, and the other{" "}
                  <Link href="/freebies">free resources</Link> follow the same
                  ship-it-yourself pattern.
                </p>
                  </>
                )}

                {slug === "inspicado" && (
                  <>
                <p className="blog_big-paragraph">
                  You need a paywall for a subscription app, so you open twenty
                  tabs of screenshots. None of them shows the screen before the
                  paywall or the one after it. Inspicado is a free library of
                  real app screens that keeps every step of a flow in order and
                  puts the app&apos;s revenue estimate next to it.
                </p>

                <h2 id="what-inspicado-does">What Inspicado actually does</h2>
                <p>
                  <a
                    href="https://inspicado.com/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Inspicado
                  </a>{" "}
                  collects screenshots from shipped products and sorts them by
                  app, screen type and UI element. In December 2026 the home page
                  counted 465K screens, 118K flows and 24K creator ads. The apps
                  cover iOS, Android and the web, and a separate Sites section
                  holds marketing websites.
                </p>
                <p>
                  A flow is a sequence of screens captured in the order a user
                  sees them. The Goodnotes onboarding on the home page runs 15
                  screens. It starts at a welcome card and ends at an empty
                  notebook, and you read it like a storyboard.
                </p>

                <h2 id="searching-inspicado">Searching screens and following flows</h2>
                <p>
                  Press <code>⌘K</code> and type what you are designing: a
                  paywall, a sign up form, a settings page. The screens section
                  filters by type and by element. It also searches the words
                  saved from each screen, so a query like{" "}
                  <code>start free trial</code> finds the buttons that say it.
                </p>
                <p>
                  ❶ Find one screen close to what you need.
                </p>
                <p>
                  ❷ Open the flow it belongs to and read the steps around it.
                </p>
                <p>
                  ❸ Compare the same step in two or three apps from the same
                  category.
                </p>
                <p>
                  ☞ The second step is the one screenshot galleries skip. A
                  paywall makes sense only next to the three screens that earned
                  the right to show it.
                </p>
                <p>
                  The{" "}
                  <a
                    href="https://www.nngroup.com/articles/mobile-app-onboarding/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Nielsen Norman Group analysis of mobile onboarding
                  </a>{" "}
                  warns that lengthy promotional onboarding will likely be
                  skipped. A full flow shows how short the successful ones are.
                </p>

                <h2 id="revenue-next-to-screens">Why revenue numbers sit next to the screens</h2>
                <p>
                  Each app page shows estimated monthly revenue and downloads from
                  Appfigures. In the October 2026 snapshot, Goodnotes earned about
                  $9M a month on 860K monthly downloads. ChatGPT led the
                  productivity chart at $235M.
                </p>
                <p>
                  I use these numbers as a filter. When two apps solve the same
                  problem, I study the flow of the one that earns more first. The
                  site itself warns that the figures are estimates and that a
                  missing number does not mean zero revenue.
                </p>
                <p>
                  ☛ Revenue tells you an app is big. Which screen made it big is
                  a question for your own users, so test what you borrow.
                </p>

                <h2 id="creator-ads">The creator ads library</h2>
                <p>
                  The UGC section holds short videos from TikTok and Instagram
                  creators, each one linked to the app it promotes. Every ad is
                  broken down by hook, format and pacing, with the script and the
                  view count beside it. One Deepstash ad on the home page has 7.2M
                  views and runs 15 seconds.
                </p>
                <p>
                  This matters to a product designer more than it seems. The
                  promise in the ad is the first screen of your onboarding, and
                  the person who taps install expects to see it kept.
                </p>

                <h2 id="inspicado-mcp">Connecting the library to your AI agent</h2>
                <p>
                  Inspicado runs an MCP server, so a coding agent can search the
                  library while it works on your interface. MCP is the Model
                  Context Protocol, a standard way for an AI client to call
                  outside tools. The setup page lists Claude, ChatGPT, Codex,
                  Claude Code, Cursor and VS Code. Any other client works if it
                  supports remote Streamable HTTP with OAuth sign in.
                </p>
                <p>The server exposes tools with plain names:</p>
                <ul>
                  <li>
                    → <code>search_apps</code> finds apps by category, revenue or
                    downloads
                  </li>
                  <li>
                    → <code>get_app</code> returns estimates, screens and flows
                    for one app
                  </li>
                  <li>
                    → <code>search_screens</code> finds screens by type, element
                    or the words on them
                  </li>
                </ul>
                <p>
                  There is also an agent skill in{" "}
                  <a
                    href="https://github.com/inspicado/skills"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    the inspicado/skills repository
                  </a>
                  . It tells the agent how to research references and then build
                  with your own framework and components. The server reads a saved
                  snapshot of the library, and it keeps filtered searches for 30
                  days to improve results.
                </p>
                <p>
                  Try a prompt from the setup page: ask the agent to compare the
                  subscription screens of Goodnotes, Suno and Speak, then adapt
                  the useful parts to your design system.
                </p>

                <h2 id="what-is-free-inspicado">What is free and what needs an account</h2>
                <p>
                  The pricing page fits in one line: the public library is free.
                  Browsing it needs no sign up. The MCP
                  server and the skill need a free Inspicado account, with no API
                  key and no subscription.
                </p>
                <p>
                  Two caveats. Your AI client may limit custom MCP
                  connections on its own plans, so check that before you set it
                  up. The site also pays its bills through sponsor slots in the
                  sidebar, which you will see on every page.
                </p>

                <h2 id="use-cases-inspicado">Use cases</h2>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → A client wants a paywall. Pull the subscription screens of
                    the top earners in their category and present the patterns
                    with revenue beside them.
                  </li>
                  <li>
                    → An onboarding feels too long. Count the steps in three
                    competing flows before you argue about yours.
                  </li>
                  <li>
                    → A launch needs ad concepts. Read the hooks of creator videos
                    for apps in the same niche.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → An agent writes a settings screen from memory and it looks
                    generic. Connect the MCP and let it look at real ones first.
                  </li>
                  <li>
                    → A product manager sends a screenshot without context. Find
                    the app and open the full flow to see the states around it.
                  </li>
                </ul>

                <h3>For an AI-agent</h3>
                <p>
                  The agent does the searching, and you keep the judgement. Give
                  it the app and the goal, then ask it to list the screens it
                  used, so you can open the same sources yourself and check them.
                </p>
                <ul>
                  <li>
                    → A coding agent builds a checkout from memory. Connect the
                    MCP first and ask for the checkout flows of three apps in the
                    same category.
                  </li>
                  <li>
                    → An agent needs a reference for an empty state. Ask{" "}
                    <code>search_screens</code> for empty states in that category
                    and compare the copy and the illustration.
                  </li>
                  <li>
                    → A pipeline writes onboarding copy. Let <code>get_app</code>{" "}
                    pull the real flow, so the agent counts the steps instead of
                    guessing them.
                  </li>
                </ul>

                <h2 id="faq-inspicado">Frequently asked questions</h2>

                <h3>Is Inspicado free to use?</h3>
                <p>
                  Yes. The public library is free to browse without an account.
                  The MCP server and
                  the agent skill are free too, but they ask you to sign in with
                  a free Inspicado account. Your AI client may have its own
                  limits on custom connections.
                </p>

                <h3>Where do the revenue and download numbers come from?</h3>
                <p>
                  They are Appfigures estimates, updated in snapshots. The latest
                  one on the site is from October 2026. Treat them as a sign of
                  scale. Some apps have no estimate at all, and the site notes
                  that a blank field does not mean the app earns nothing.
                </p>

                <h3>Can I use Inspicado with Claude Code or Cursor?</h3>
                <p>
                  Yes. Both are on the list of supported MCP clients. For Cursor
                  you merge the
                  provided JSON into <code>.cursor/mcp.json</code>. The skill
                  repository on GitHub has setup examples for Codex and Claude
                  Code.
                </p>

                <h3>Are the screens current?</h3>
                <p>
                  Each screen is a capture from a past version of the app. The
                  reference page shows the capture details when they are
                  available. If a recent redesign matters to your decision, open
                  the live app and check.
                </p>

                <h2 id="why-it-belongs-inspicado">Why it belongs in your bookmarks</h2>
                <p>
                  Most inspiration sites show the best screen of an app. Inspicado
                  shows the whole path, and the revenue estimate gives you a
                  reason to pick one path over another. It costs nothing to
                  browse.
                </p>
                <p>
                  The{" "}
                  <Link href="/blog/how-to-use-ai-ui-inspiration-to-design-faster-without-copying-blindly">
                    guide to using UI inspiration without copying it
                  </Link>{" "}
                  explains how I turn references into my own layout. If the flow
                  you are studying is an onboarding, read{" "}
                  <Link href="/blog/how-to-replace-onboarding-with-contextual-help">
                    how to replace onboarding with contextual help
                  </Link>{" "}
                  before you copy fifteen screens of it. For agents, the{" "}
                  <Link href="/blog/design-skills-for-ai-agents-compared">
                    comparison of design skills for AI agents
                  </Link>{" "}
                  shows what pairs well with this MCP.
                </p>
                <p>
                  When the references are settled, I build the screens on the{" "}
                  <Link href="/templates/mobile-x">Mobile X kit for Figma</Link>,
                  which has 150+ app templates for iOS and Android. For product
                  layouts generated by AI, the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>{" "}
                  sits one tab over, and the other{" "}
                  <Link href="/freebies">free resources</Link> are a click away.
                </p>
                  </>
                )}

                {slug === "icon-design-skill" && (
                  <>
                <p className="blog_big-paragraph">
                  Your toolbar runs on Lucide, and the one icon a new feature
                  needs is missing from the set. You ask the agent for it and get
                  back a glyph that looks bolder than everything around it. Icon
                  Design is a skill for Claude Code, Codex and Cursor that reads
                  your existing icons first and draws the missing one to match.
                </p>

                <h2 id="what-icon-design-does">What Icon Design actually does</h2>
                <p>
                  <a
                    href="https://github.com/Jaksenc/icon-design"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Icon Design
                  </a>{" "}
                  is an open source agent skill published by the GitHub user
                  Jaksenc. A skill is a folder of instructions and scripts that a
                  coding agent loads when your request fits its description. This
                  one covers product icons. It matches an existing set, fixes
                  misaligned glyphs, audits SVG files and draws new families.
                </p>
                <p>
                  The repository went public on 9 December 2026 under the MIT
                  license. Three days later, when this page went up, it had 462
                  stars. It knows the conventions of Lucide, Heroicons, Radix,
                  Material Symbols, SF Symbols and Phosphor, and it also works
                  with a folder of custom SVGs.
                </p>

                <h2 id="installing-icon-design">Installing it with one command</h2>
                <p>
                  The quickest route works for Claude Code, Codex, Cursor and
                  other agents that read the open skills format:
                </p>
                <p>
                  <code>npx skills add Jaksenc/icon-design -g</code>
                </p>
                <p>
                  The <code>-g</code> flag installs it for every project. Drop it
                  to keep the skill inside the current repository only.
                </p>
                <ul>
                  <li>
                    → Cursor without a terminal: open Settings → Plugins, paste
                    the repository URL and click Install.
                  </li>
                  <li>
                    → Claude Code 2.1.275 or later: run{" "}
                    <code>/plugin install icon-design --marketplace Jaksenc/icon-design</code>{" "}
                    inside a session.
                  </li>
                  <li>
                    → Codex: add the marketplace with{" "}
                    <code>codex plugin marketplace add Jaksenc/icon-design</code>,
                    then run <code>codex plugin add icon-design@icon-design</code>.
                  </li>
                </ul>
                <p>
                  After that there is no command to remember. You describe the
                  task in plain English, and the agent loads the skill when the
                  request is about icons.
                </p>

                <h2 id="what-to-ask">What to ask your agent</h2>
                <p>
                  The README lists prompts for two situations. In a codebase that
                  already has icons:
                </p>
                <ul>
                  <li>
                    → Add a custom icon for shift handoff that matches our Lucide
                    icons.
                  </li>
                  <li>
                    → Why does the play icon in this toolbar look off-center? Fix
                    it.
                  </li>
                  <li>
                    → Audit <code>src/icons</code> for dark-mode bugs, opaque
                    white cutouts and stroke mismatches.
                  </li>
                </ul>
                <p>When you start from an empty folder:</p>
                <ul>
                  <li>
                    → Draw 16 px and 24 px icons for Home, Copy, Save and Archive.
                  </li>
                  <li>
                    → Create filled active states for these sidebar icons that
                    match the outline weight.
                  </li>
                  <li>
                    → Turn this sketch into a clean SVG that fits our icon rules.
                  </li>
                </ul>
                <p>
                  The play icon prompt is the one I would test first. A triangle
                  centred by its bounding box looks shifted to the left, because
                  most of its mass sits near the flat edge. Designers nudge it by
                  eye. An agent without guidance centres the box and calls the
                  job done.
                </p>

                <h2 id="how-it-decides">How the skill decides what to draw</h2>
                <p>
                  Before drawing anything, the skill inspects your icon package,
                  the wrapper component and the SVG files next to the target. Then
                  it picks one of three paths:
                </p>
                <p>
                  ❶ Reuse the host set when the concept already exists there.
                </p>
                <p>
                  ❷ Take the glyph from its source when it lives in a design
                  export or a repository asset.
                </p>
                <p>
                  ❸ Draw a custom match for a real gap, copying the host
                  geometry, paint and wrapper.
                </p>
                <p>
                  The last step is a visual pass. The skill renders each icon
                  beside text at the size it will be used, on a light and a dark
                  background, plus one enlarged copy to catch drawing defects.
                  Only then does it hand the result back.
                </p>
                <p>
                  ☞ The first path is the one people skip. An icon that already
                  exists in your library matches better than any custom drawing,
                  however careful.
                </p>

                <h2 id="stroke-math">The stroke math behind a matching icon</h2>
                <p>
                  Lucide draws on a 24 × 24 grid with a 2 unit stroke. At 16 px
                  that stroke renders at 1.33 px. Draw a custom icon on a 16 grid
                  with a 1.5 stroke and it comes out heavier than every
                  neighbour, which is exactly the bold glyph from the opening
                  paragraph.
                </p>
                <p>
                  The skill avoids this with one formula: effective stroke equals
                  stroke width × use size ÷ viewBox height. It reads the stroke
                  your wrapper applies, runs the numbers and matches the result.
                  The{" "}
                  <a
                    href="https://lucide.dev/contribute/icons/design-principles"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Lucide design principles
                  </a>{" "}
                  list the grid and stroke rules it starts from.
                </p>
                <p>
                  With no host set to copy, it falls back to quiet geometric
                  strokes. That means 1.25 px on 16 px masters and 1.5 px on 24 px
                  masters, angles of 0°, 45° and 90°, and transparent cutouts.
                  The showcase in the repository has 20 icons drawn from one word
                  per icon with these defaults.
                </p>
                <p>
                  I pick the icon family before I draw the first button of a
                  component library, because stroke weight sets the tone for
                  every control around it. The{" "}
                  <Link href="/blog/how-to-design-a-ui-kit-foundation">
                    UI kit foundation guide
                  </Link>{" "}
                  explains that order. If you want a finished system with the
                  icons already settled, the{" "}
                  <Link href="/templates/material-x">Material X kit for Figma</Link>{" "}
                  is where I would start.
                </p>

                <h2 id="auditing-svgs">Auditing a folder of SVGs from the terminal</h2>
                <p>
                  The skill ships with <code>icon_tool.py</code>, a Python script
                  you can run without an agent. It needs Python 3.10 or later and
                  installs no packages. The audit command scans standalone SVG
                  files and inline <code>{"<svg>"}</code> blocks in TSX, JSX,
                  Vue, Svelte and HTML files:
                </p>
                <p>
                  <code>python3 scripts/icon_tool.py audit src/icons --use-size 16</code>
                </p>
                <p>
                  Hard errors stop the run with exit code 1: broken XML, a missing{" "}
                  <code>viewBox</code>, an empty drawing, a{" "}
                  <code>{"<script>"}</code> tag or an external reference. Softer
                  findings come back as advisories:
                </p>
                <ul>
                  <li>
                    → <code>hardcoded-color</code> marks paint that ignores{" "}
                    <code>currentColor</code> and breaks theming
                  </li>
                  <li>
                    → <code>opaque-white-cutout</code> marks a hole painted white,
                    which turns into a white blob in dark mode
                  </li>
                  <li>
                    → <code>duplicate-svg-id</code> marks clip and mask IDs that
                    collide when one icon appears twice on a page
                  </li>
                  <li>
                    → <code>stroke-weight-outlier</code> marks an icon whose
                    rendered stroke differs from its neighbours by more than 15%
                  </li>
                </ul>
                <p>
                  Add <code>--strict</code> and the advisories fail the run too,
                  which makes the audit usable as a CI check. The{" "}
                  <code>gallery</code> command writes a local HTML page with the
                  candidate icon beside its neighbours, a light and dark toggle,
                  and a squint blur that shows which glyph carries too much
                  weight.
                </p>
                <p>
                  ☛ A clean audit says nothing about meaning. An icon-only button
                  still needs an accessible name, and{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WCAG lists it under non-text content
                  </a>
                  . The{" "}
                  <Link href="/blog/button-ui-design">button UI design guide</Link>{" "}
                  shows where the <code>aria-label</code> goes.
                </p>

                <h2 id="use-cases-icon-design">Use cases</h2>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → A spec calls for an icon your library lacks. Sketch it on
                    paper, photograph it and ask the agent to turn it into an SVG
                    on your grid.
                  </li>
                  <li>
                    → A sidebar needs active states. Ask for filled variants that
                    keep the outline weight, then review them in the gallery on a
                    dark background.
                  </li>
                  <li>
                    → A product mixes two icon families after years of quick
                    fixes. Run the audit with <code>--use-size</code> and the
                    outliers show up as a list.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A dark theme ships next week. Audit the icons folder for
                    hardcoded colors and white cutouts before QA finds them.
                  </li>
                  <li>
                    → A toolbar looks uneven and nobody can say why. Ask the agent
                    to compare the glyphs at use size and fix the one that drifts.
                  </li>
                  <li>
                    → A pull request adds new SVGs. Run the audit with{" "}
                    <code>--strict</code> in CI so a stray inline color fails the
                    build.
                  </li>
                </ul>

                <h2 id="faq-icon-design">Frequently asked questions</h2>

                <h3>Is Icon Design free for commercial projects?</h3>
                <p>
                  Yes. The skill is MIT licensed, so you can use it in client and
                  company work as long as the license notice stays with the skill
                  files. The MIT license covers the skill itself. When the agent
                  reuses an icon from Lucide or Heroicons, that icon keeps the
                  license of its library.
                </p>

                <h3>What is an agent skill?</h3>
                <p>
                  An agent skill is a folder with a <code>SKILL.md</code> file and
                  optional scripts and references. The coding agent reads the
                  short description at startup and loads the full instructions
                  only when a request matches. Icon Design adds icon rules, stroke
                  math references and a Python checker this way.
                </p>

                <h3>Does it work outside Claude Code?</h3>
                <p>
                  Yes. The README gives install paths for Codex, Cursor and the
                  Cursor Agent CLI, plus a plugin manifest for other clients. The
                  Python checker runs on its own from any terminal, so a designer
                  can audit a folder of SVGs with no agent installed.
                </p>

                <h3>Can it turn a screenshot or sketch into an SVG icon?</h3>
                <p>
                  Yes. Tracing a screenshot, logo or sketch into SVG is one of the
                  tasks named in the skill description. It redraws the shape on
                  your grid and stroke rules, then runs the same visual pass on
                  light and dark backgrounds before returning the file.
                </p>

                <h2 id="why-it-belongs-icon-design">Why it belongs in your stack</h2>
                <p>
                  Coding agents write UI fast, and icons are where their output
                  looks least finished. Icon Design gives the agent the rules a
                  careful designer applies by eye, plus a checker that turns those
                  rules into numbers. It is free and installs with one command.
                </p>
                <p>
                  To find an existing icon before you draw one,{" "}
                  <Link href="/freebies/icones">Icônes</Link> searches 273 open
                  source sets in the browser. For a set with more character, see
                  the pencil-style{" "}
                  <Link href="/freebies/matita-icons">Matita icons</Link>. The{" "}
                  <Link href="/blog/design-skills-for-ai-agents-compared">
                    comparison of design skills for AI agents
                  </Link>{" "}
                  covers what else to install next to this one, and the{" "}
                  <Link href="/blog/design-to-code-ai-agents-guide">
                    design to code guide for AI agents
                  </Link>{" "}
                  shows the full workflow.
                </p>
                <p>
                  For screens that put these icons to work, the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>{" "}
                  collects real product layouts, and the other{" "}
                  <Link href="/freebies">free resources</Link> follow the same
                  ship-it-yourself pattern.
                </p>
                  </>
                )}

                {slug === "icones" && (
                  <>
                <p className="blog_big-paragraph">
                  You have Lucide open in one tab and Tabler in another, and the
                  arrow you need hides under a name you did not think to type.
                  Icônes puts 273 open source icon sets behind one search box and
                  runs the search inside your browser, so the grid updates as you
                  type.
                </p>

                <h2 id="what-icones-does">What Icônes actually does</h2>
                <p>
                  <a
                    href="https://icones.js.org/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Icônes
                  </a>{" "}
                  is a free icon explorer built by Anthony Fu, the author of
                  UnoCSS. It reads icon data from Iconify, an open project that
                  packages icon sets into one JSON format, and lays all of it out
                  as a browsable grid. At the time of writing that means 273 sets
                  and about 581,500 icons, with deprecated sets hidden.
                </p>
                <p>
                  The app has lived on GitHub since July 2020 under the MIT
                  license. When this page went up the repository had 7,644 stars
                  and a commit from the day before. It is a static Vue 3 site
                  built with Vite, so you open it and search, with no account to
                  create.
                </p>

                <h2 id="searching-icones">
                  Searching 580,000 icons without a server round trip
                </h2>
                <p>
                  Search runs locally, either across every set or inside the one
                  you opened. A star on a collection adds it to your favorites,
                  and a third scope searches only those.
                </p>
                <p>
                  The query box understands fzf syntax, the filter language
                  terminal users know from file pickers. Five operators cover most
                  searches:
                </p>
                <ul>
                  <li>
                    → <code>&apos;arrow</code> matches the exact text
                  </li>
                  <li>
                    → <code>^arrow</code> matches names that start with it
                  </li>
                  <li>
                    → <code>circle$</code> matches names that end with it
                  </li>
                  <li>
                    → <code>!outline</code> drops every outlined variant
                  </li>
                  <li>
                    → <code>home | house</code> returns either word
                  </li>
                </ul>
                <p>
                  Local synonym prediction adds a second layer, so a search for
                  one word also returns icons named with a close synonym. Style
                  filters narrow the grid by variant: Line, Filled, Duotone,
                  Color, Pixel and Animated, with Shift+click to combine them.
                </p>
                <p>
                  ☞ Star the two or three sets your product already uses and
                  search only those. A UI with one icon family reads as designed.
                  A UI that mixes Lucide strokes with Material fills reads as
                  assembled.
                </p>

                <h2 id="drawing-to-search">
                  Drawing an icon when you do not know its name
                </h2>
                <p>
                  Half the time I know the shape and have no idea what the author
                  called it. Is it a chevron or a caret? Icônes answers that with
                  a canvas. Sketch the glyph with a mouse or a finger, and it
                  returns icons that match the strokes. The matching runs in the
                  browser through sketch-svg-match, a small library by the same
                  author.
                </p>
                <p>
                  Every icon also has a similar icons panel that finds neighbours
                  by shape and by meaning, within one set or across all of them.
                  Drawings are shareable too: the sketch is encoded into the URL
                  through <code>?draw=</code>, so a teammate gets the scribble and
                  the results in one link.
                </p>
                <p>
                  This is the feature I would keep if I could keep only one. Name
                  search fails exactly when you need it most, on the first day
                  with an unfamiliar set.
                </p>

                <h2 id="copying-into-code">Copying an icon straight into code</h2>
                <p>
                  Click an icon and a detail panel opens with a highlighted code
                  preview. You can copy or download it as SVG, SVG Symbol, PNG or
                  a Data URL, as an UnoCSS class or an Unplugin Icons import, and
                  as a component for Vue, React, Svelte, Solid, Qwik, Astro or
                  React Native. The preview color is editable, and you can copy
                  the icon with that color baked into the markup.
                </p>
                <p>
                  Name templates decide how the copied name is written. For{" "}
                  <code>mdi:home-outline</code>, the template{" "}
                  <code>{"{name|pascal}Icon"}</code> produces{" "}
                  <code>HomeOutlineIcon</code>, and{" "}
                  <code>{"i-{collection}-{name}"}</code> produces{" "}
                  <code>i-mdi-home-outline</code> for UnoCSS. Set it once in the
                  settings and every copy matches the naming in your codebase.
                </p>
                <p>
                  For a one-off asset you can skip the app and ask the Iconify API
                  directly.{" "}
                  <code>
                    https://api.iconify.design/mdi/home.svg?color=%237c4dff&amp;height=24
                  </code>{" "}
                  returns a purple house at 24 px.
                </p>
                <p>
                  ☛ Copying the icon is the easy half. An icon-only button still
                  needs an accessible name, and{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WCAG lists it under non-text content
                  </a>
                  . The{" "}
                  <Link href="/blog/button-ui-design">button UI design guide</Link>{" "}
                  covers where the <code>aria-label</code> goes and when a visible
                  label works better than a tooltip.
                </p>

                <h2 id="packing-a-bag">Packing a bag into a sprite or icon font</h2>
                <p>
                  Shift+click drops icons into the bag, a shopping list that stays
                  with you while you browse other sets. When the list is done,
                  export it as an icon font, an SVG sprite, or a zip of SVG files
                  or components. The packer behind that export grew into its own
                  library, svg-packer.
                </p>
                <p>
                  A bag also travels as a link. The URL{" "}
                  <code>/bag#mdi:home,carbon:add</code> opens the same selection
                  for anyone, which turns the icon list from a design review into
                  one message for the developer.
                </p>
                <p>
                  I pick the icon family before I draw the first button of a
                  component library. Stroke width and corner radius on icons set
                  the tone for everything around them, and changing the family
                  later means redrawing half the kit. The{" "}
                  <Link href="/blog/how-to-design-a-ui-kit-foundation">
                    UI kit foundation guide
                  </Link>{" "}
                  walks through that order. If you would rather start from a
                  finished system, the{" "}
                  <Link href="/templates/material-x">Material X kit for Figma</Link>{" "}
                  is where I would begin.
                </p>

                <h2 id="licenses-to-check">Licenses you still have to check</h2>
                <p>
                  Icônes is MIT licensed. The icons inside it keep the license of
                  their set, and the license is listed on every collection. In
                  the current index 153 sets use MIT, 57 use CC BY 4.0 and 32 use
                  Apache 2.0. The rest split between OFL, CC0, ISC and a few
                  others.
                </p>
                <p>
                  CC BY 4.0 requires attribution. An icon from one of those 57
                  sets needs a credit line somewhere in your product or its docs.
                  The settings page has a license filter at{" "}
                  <code>/settings?tab=licenses</code>. Hide every set your legal
                  team has not approved, and the search stops offering them.
                </p>
                <p>
                  Offline use has a limit as well. The app installs as a PWA and
                  caches your favorite collections automatically, while sets you
                  never starred still load from the network. Deprecated sets stay
                  hidden by default, and a new set shows up here only after
                  Iconify packages it.
                </p>

                <h2 id="use-cases-icones">Use cases</h2>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → An empty state needs an illustration-sized icon and the
                    obvious names return nothing. Sketch the shape, pick from the
                    matches, download the SVG and drop it into Figma.
                  </li>
                  <li>
                    → A design review ends with a dozen icon replacements. Put
                    them in a bag and send the link along with the review notes.
                  </li>
                  <li>
                    → A product has drifted into mixed icon families after two
                    years of quick fixes. Search one concept across all sets with
                    the Line filter on, then pick the family that covers most of
                    your screens.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A React app needs twenty icons and no extra runtime package.
                    Export the bag as an SVG sprite and reference each symbol with{" "}
                    <code>{"<use>"}</code>.
                  </li>
                  <li>
                    → A Tailwind or UnoCSS project already uses icon classes. Set
                    the name template to the class format and paste names straight
                    into the markup.
                  </li>
                  <li>
                    → An AI agent picks icons while it writes UI code. Point it at{" "}
                    <code>/llms.txt</code> and <code>/collections.json</code>, or
                    let it call the WebMCP tools the page registers in the browser.
                  </li>
                </ul>

                <h2 id="faq-icones">Frequently asked questions</h2>

                <h3>Is Icônes free for commercial projects?</h3>
                <p>
                  The app is MIT licensed and free to use. Commercial rights come
                  from each icon set. MIT, Apache 2.0 and ISC sets allow
                  commercial use as long as you keep their license notice. CC0
                  asks for nothing, and CC BY 4.0 asks for a visible credit. Check
                  the label on the collection before you ship.
                </p>

                <h3>What is the difference between Icônes and Iconify?</h3>
                <p>
                  Iconify is the data layer. It packages icon sets into one JSON
                  format and serves them through an API and framework components.
                  Icônes is the browsing interface built on that data. You search
                  and pick in Icônes, and formats such as Unplugin Icons and
                  UnoCSS classes read from Iconify packages at build time.
                </p>

                <h3>How do I use Icônes icons in React?</h3>
                <p>
                  Open an icon, choose React in the copy menu and paste the
                  component into your project. It is a self-contained SVG
                  component with no package to install. For dozens of icons,
                  export a bag as a zip of components or set up Unplugin Icons,
                  which compiles icons on demand from Iconify data.
                </p>

                <h3>Does Icônes work offline?</h3>
                <p>
                  Partly. Install it as a PWA from the browser, and favorite
                  collections are cached automatically. The settings page can
                  download other collections ahead of time too. Sets you never
                  cached need a connection.
                </p>

                <h2 id="why-it-belongs-icones">Why it belongs in your stack</h2>
                <p>
                  Icon hunting is small work that repeats on every screen. Icônes
                  turns it into one search box over 273 sets with an exit to any
                  format you need. It is free and runs in a browser tab with no
                  account.
                </p>
                <p>
                  If you want a set with more character, the pencil-style{" "}
                  <Link href="/freebies/matita-icons">Matita icons</Link> and the{" "}
                  <Link href="/freebies/runeicons">RuneIcons set</Link> live in
                  this same section. The animated glyphs in{" "}
                  <Link href="/freebies/react-useanimations">
                    react-useanimations
                  </Link>{" "}
                  cover the moments where an icon should move. The{" "}
                  <Link href="/blog/open-source-tools-digest-2026-10">
                    digest of open source design tools
                  </Link>{" "}
                  tracks what else is worth installing this month.
                </p>
                <p>
                  For layouts that put these icons to work, the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>{" "}
                  collects real product screens, and the other{" "}
                  <Link href="/freebies">free resources</Link> follow the same
                  ship-it-yourself pattern.
                </p>
                  </>
                )}

                {slug === "openface" && (
                  <>
                <p className="blog_big-paragraph">
                  The download link in your README is a promise from somebody
                  else's server. A repository gets renamed or gated, a file is
                  deleted, and a checkpoint can be replaced under the same name
                  without a notification. OpenFace keeps a copy of the file and a
                  proof of what the file was, so a model you depend on survives
                  the day the original page changes.
                </p>

                <h2 id="what-openface-does">What OpenFace actually does</h2>
                <p>
                  <a
                    href="https://openface.co/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    OpenFace
                  </a>{" "}
                  is an archive for open source AI models and datasets.
                  Volunteer nodes hash a public repository, verify every file
                  against the upstream SHA-256 digests, sign the result with an
                  Ed25519 witness key, and publish a torrent for it. The site
                  itself stores manifests and <code>.torrent</code> metadata,
                  which run in the kilobyte range. The weights live on the disks of
                  whoever is seeding.
                </p>
                <p>
                  At the time of writing the catalog held 198 repositories, 171
                  models and 27 datasets, with 25.4 TB of files across them and
                  261 active seeders. The project is MIT licensed, the client is
                  open source on GitHub, and the whole catalog is downloadable as
                  one JSONL file, so nothing here depends on a single company
                  staying interested.
                </p>
                <p>
                  The front page reads as a registry, with no pitch above the
                  fold. Each row lists a repository with four facts: licence,
                  size, rescue tier, live seeder count. Filters cover the format
                  (GGUF, safetensors, parquet), the size band, the tier and the
                  health, where <em>endangered</em> means fewer than three copies
                  exist.
                </p>

                <h2 id="why-a-model-link-is-not-an-archive">
                  Why a saved link is not a copy
                </h2>
                <p>
                  Version control solves this for source code and never solved it
                  for weights. Git stores a pointer to a file hosted elsewhere, so
                  a clone today can produce a different set of bytes than a clone
                  in 2023. Gated repositories add a second failure: the file exists
                  and stays unreachable because a licence form did not get signed.
                </p>
                <p>
                  An archive needs two things a link cannot offer: the bytes and a
                  way to prove they are unchanged. OpenFace verifies every 16 KiB
                  block against a SHA-256 Merkle tree before the data reaches
                  disk, and a signed witness manifest records who checked it and
                  when. That turns "I downloaded the model once" into a claim you
                  can re-check years later.
                </p>
                <p>
                  ☞ The proof is the part worth borrowing even if you never run a
                  node. Publishing a digest next to a download is cheap, and it is
                  the difference between a file you host and a file people can
                  depend on.
                </p>

                <h2 id="how-swarms-and-webseeds-work">
                  How swarms and WebSeeds keep a download fast
                </h2>
                <p>
                  A cold torrent is slow, and that is why most archives never get
                  used. OpenFace pairs BitTorrent v2 swarms with HTTP WebSeeds
                  from the upstream hosts, so a first download runs at your link
                  speed while peers join. Once enough peers hold a popular
                  release, the load spreads across all of them and no single
                  server carries it.
                </p>
                <ul>
                  <li>
                    → BEP-52 piece alignment lets a client pull{" "}
                    <code>config.json</code> or a single shard without fetching
                    the rest of a 40 GB repository.
                  </li>
                  <li>
                    → WebSeed fallback keeps day-one downloads fast, before any
                    volunteer has a copy.
                  </li>
                  <li>
                    → DHT and an optional public UDP tracker remove the need for a
                    central index to stay online.
                  </li>
                </ul>
                <p>
                  There is also a drop-in <code>HF_ENDPOINT</code> mode. Point
                  your tools at the archive and existing code that calls the
                  Hugging Face client library keeps working, with the mirror
                  behind it. For a team that pins model revisions in production,
                  that is the difference between a one-line change and a
                  migration.
                </p>

                <h2 id="running-a-seeder">
                  Running a seeder with one Docker command
                </h2>
                <p>
                  A node is a single container with a disk budget, and it picks
                  its own work. You give it a number, and it keeps the most
                  endangered archives that fit inside it.
                </p>
                <ul>
                  <li>
                    <code>
                      docker run -d --name openface-seeder --restart
                      unless-stopped -v openface-data:/data -p 6881:6881/tcp -p
                      6881:6881/udp -e STORAGE_BUDGET=250GB
                      ghcr.io/openface-ai/openface-seeder:latest
                    </code>
                  </li>
                </ul>
                <p>
                  Two ports need to be open, one for TCP and one for UDP, or the
                  node seeds to nobody. For a smaller commitment, 50 GB covers a
                  few quantised models. The catalog currently counts 163
                  repositories with fewer than three copies, so a modest disk
                  moves a real number.
                </p>
                <p>
                  If you would rather let an agent do the setup, the site
                  publishes <code>/agent-setup.txt</code>, a prompt you paste into
                  Cursor, Codex or any terminal agent. The agent inspects free
                  space, Docker availability and an existing Hugging Face cache,
                  suggests a budget, then installs and verifies seeding.
                </p>

                <h2 id="mirroring-the-catalog">
                  Mirroring the catalog on your own domain
                </h2>
                <p>
                  Because the manifests are small, the entire index fits on a
                  cheap VPS. A mirror container syncs the catalog and the verified
                  torrent files, then serves them under your own domain, a
                  university host, or a Tor address. The mirror is read only, and
                  it keeps working if the main site goes away.
                </p>
                <p>
                  This is the part that makes the word archive honest. A single
                  operator can still be pressured or run out of money. Forty
                  independent mirrors holding the same signed manifests cannot
                  all be, which is why the project ships a mirror command before
                  it ships a roadmap.
                </p>

                <h2 id="where-openface-gets-slow">
                  Where it gets slow, including old phones
                </h2>
                <p>
                  The interface is a dark terminal: monospace data columns, a
                  sticky top bar, tier badges, live counters. It looks right for
                  a developer registry, and it costs frames on weak hardware. What
                  follows comes from the public stylesheet and the shipped
                  bundle. I did not run a device lab, so take the direction as
                  reliable and treat exact milliseconds as unmeasured.
                </p>
                <p>
                  The expensive element is the top bar. It stays pinned with{" "}
                  <code>position: sticky</code> and carries{" "}
                  <code>backdrop-filter: blur(14px)</code>. Every scroll frame
                  has to re-sample and blur whatever passes underneath, which is
                  one of the heaviest things a mobile compositor can be asked to
                  do on a loop. On a phone from 2019 to 2021 this usually shows up
                  as a stutter at the start of each scroll and a warm back. A{" "}
                  <code>@supports</code> guard that drops the blur to a solid
                  background costs nothing and fixes it.
                </p>
                <p>
                  Three more items add up on a slow device. The stylesheet is 41
                  KB before compression and the script is 77 KB, about 20 KB
                  gzipped, and the catalog is drawn on the client after a fetch,
                  so the first screen shows an empty list and then fills. Two
                  Google font families with seven weights are requested from
                  another origin, which delays the first paint of text. Rows are
                  drawn 25 at a time, which keeps layout cheap, so the list
                  itself is not the problem.
                </p>
                <p>
                  Typography is the quieter issue. Data cells use JetBrains Mono
                  with letter spacing between 0.06 and 0.08 em at small sizes. On
                  a 5-inch 720p screen that reads as grey texture, and a reader
                  cannot tell a 1 from an l. The style is doing its job on a
                  laptop and working against the reader on a bus.
                </p>
                <p>
                  Reduced motion is not handled at all. The stylesheet has no{" "}
                  <code>prefers-reduced-motion</code> block, so hover and width
                  transitions keep running for people who asked the system to
                  stop them. That is an accessibility gap before it is a
                  performance one, and{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WCAG 2.2 covers the rule
                  </a>
                  .
                </p>
                <p>
                  ☛ If you are borrowing this look for a product aimed at
                  consumers, keep the type and drop the sticky blur, self-host one
                  font family, add the reduced-motion block, and render the first
                  rows on the server. Download speed is untouched by any of this,
                  since the transfer is P2P and HTTP and does not wait for the
                  interface.
                </p>

                <h2 id="use-cases-openface">Use cases</h2>

                <h3>For a founder</h3>
                <ul>
                  <li>
                    → A product pins a fine-tuned model, and the upstream
                    repository disappears before the next release. The archived
                    torrent restores the exact revision the app was tested on.
                  </li>
                  <li>
                    → A compliance review asks where model weights come from and
                    whether they can change without notice. A signed manifest
                    answers both questions in one file.
                  </li>
                  <li>
                    → A team inside a restricted network cannot reach the original
                    host. An internal mirror of the catalog serves the same signed
                    metadata from the office.
                  </li>
                </ul>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → A registry screen needs to show trust. Tiers, seeder
                    counts and verification state have to read at a glance. The
                    catalog is a working reference for that density in a dark
                    theme, with badges next to monospace values.
                  </li>
                  <li>
                    → A dashboard mockup claims live numbers. Copy the real
                    counts and the real empty state, because the site shows both
                    while the list loads and neither is a placeholder.
                  </li>
                  <li>
                    → The contrast between sans headings and mono values is a
                    pattern worth copying into any technical product, as long as
                    the values stay above 14 px.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A CI job converts a model reference into a pinned artifact.
                    The catalog JSONL and the node client both give you the digest
                    without scraping a page.
                  </li>
                  <li>
                    → An offline demo needs a GGUF file on a laptop with no
                    internet. One pull command with seeding enabled covers the
                    download and the next install.
                  </li>
                  <li>
                    → A self-hosted app cannot phone home for weights. A local
                    mirror with <code>HF_ENDPOINT</code> keeps the library calls
                    unchanged.
                  </li>
                </ul>

                <h2 id="faq-openface">Frequently asked questions</h2>

                <h3>Do I need an account or a token?</h3>
                <p>
                  No. The catalog, the torrent files and the client are public.
                  Downloading a verified archive needs no login, and running a
                  seeder node needs no registration. A witness key is generated on
                  your machine when you index a new repository.
                </p>

                <h3>Is archiving a model legal?</h3>
                <p>
                  The tool is MIT licensed, so the software is yours to run. The
                  weights keep their own licence, which is listed per repository
                  and often differs from the code that produced it. The project
                  publishes a takedown policy, and a gated model stays gated.
                </p>

                <h3>How much disk does a node require?</h3>
                <p>
                  Whatever you set in <code>STORAGE_BUDGET</code>. 50 GB holds a
                  7B model in a 4-bit quant with room to spare, 250 GB holds a
                  useful slice of the endangered list, and the node refuses to
                  grow past the cap. A full mirror is measured in terabytes.
                </p>

                <h3>Does it replace Hugging Face?</h3>
                <p>
                  It reads from it. Repositories are submitted by URL, hashed
                  against the upstream digests, and republished as torrents. The
                  archive is a backup and a transport layer, and the maintainers
                  describe it as a complement with a takedown policy.
                </p>

                <h2 id="why-it-belongs-openface">
                  Why it belongs in your stack
                </h2>
                <p>
                  Any team that ships a model dependency has one silent risk: the
                  bytes behind it can change or vanish, and nobody finds out until
                  a build fails or a result drifts. Fixing that costs one
                  container and a disk budget you already have.
                </p>
                <p>
                  The rest of this section covers the neighbouring tools. The{" "}
                  <Link href="/blog/chinese-ai-models-vs-american-2026">
                    comparison of Chinese and American open models
                  </Link>{" "}
                  explains why weights move between hosts so often, the{" "}
                  <Link href="/blog/open-source-tools-digest-2026-10">
                    digest of open source design tools
                  </Link>{" "}
                  tracks what else is worth installing this month, and the{" "}
                  <Link href="/blog/venice-ai-tool-private-uncensored">
                    note on private inference
                  </Link>{" "}
                  covers the case where the model never leaves your machine.
                </p>
                <p>
                  For screens that carry this kind of data, the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>{" "}
                  has working examples of live counters and status rows. When the
                  page around that data starts from a template, the{" "}
                  <Link href="/templates/orion">Orion dark dashboard kit</Link>{" "}
                  already carries the tables and status rows, and the{" "}
                  <Link href="/blog/dashboard-ui-design">
                    dashboard layout guide
                  </Link>{" "}
                  covers where a counter belongs on the screen. The other{" "}
                  <Link href="/freebies">free resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> follow the same
                  ship-it-yourself pattern.
                </p>
                  </>
                )}

                {slug === "openvector" && (
                  <>
                <p className="blog_big-paragraph">
                  You have the logo as a PNG. It was exported at 2000 pixels wide
                  in 2019, it looks soft on a retina screen, and the client
                  cannot find the original file. Redrawing it by hand costs an
                  afternoon. Openvector takes the bitmap you already have and
                  returns paths you can edit, in the format your next tool
                  expects.
                </p>

                <h2 id="what-openvector-does">What Openvector actually does</h2>
                <p>
                  Openvector turns png, jpeg, bmp, gif and tiff images into
                  editable vectors. One Rust engine sits behind four different
                  surfaces: a browser editor, a native desktop app, a command
                  line tool, and a node library. The same code produces the same
                  paths whether you drag a file into the window or run it inside
                  a build script.
                </p>
                <p>
                  The web editor is the same GPUI interface as the desktop app,
                  compiled to WebAssembly. Images stay in the tab memory, the
                  trace runs locally, and exports download straight to your
                  disk. Nothing is uploaded, which matters when the artwork is a
                  client logo under an NDA. The editor needs WebGL2 and a browser
                  with shared WebAssembly memory, so a locked-down browser at a
                  bank will refuse to open it.
                </p>
                <p>
                  The project ships under the MIT licence, currently at version
                  0.1.7 with 571 stars on GitHub. macOS builds are signed and
                  notarized. Windows builds are unsigned, so SmartScreen will
                  warn on first launch. Linux packages target Ubuntu 24.04 with
                  glibc 2.39 and were tested on X11, while Wayland is listed as
                  unverified in the readme.
                </p>

                <h2 id="why-tracing-matters">Why tracing still matters</h2>
                <p>
                  Every design system eventually hits the same wall. Someone
                  drops a raster mark into a component library, and it survives
                  three redesigns because nobody has time to redraw it. Scaling a
                  bitmap to 32 pixels for a favicon and to 512 pixels for an app
                  icon from a single asset is the job vectors do without
                  complaint.
                </p>
                <p>
                  The usual objection is that automatic tracers produce garbage.
                  That was fair for a long time. A photograph traced by a naive
                  algorithm becomes thousands of tiny polygons that look worse
                  than the source and weigh more than a photo. The real fix is
                  giving the person control over how many colours survive and
                  which regions merge.
                </p>
                <p>
                  ☞ A trace is a decision about how much detail you keep. Count
                  the paths before you ship the file.
                </p>

                <h2 id="how-the-engine-works">How the engine works</h2>
                <p>
                  The editor walks the image through a fixed pipeline, and each
                  stage is something you can override.
                </p>
                <ul>
                  <li>
                    ❶ Load. The engine reads the bitmap and reports its real
                    size, so you know whether the source is worth tracing at all.
                  </li>
                  <li>
                    ❷ Quantize. Colours collapse into a palette. Automatic
                    palettes work for flat art, and manual palettes let you name
                    the exact colours your brand allows.
                  </li>
                  <li>
                    ❸ Segment. Adjacent regions can be merged or deleted by hand.
                    A photo background becomes one region you remove instead of
                    four hundred shapes you clean up later.
                  </li>
                  <li>
                    ❹ Trace. Contours become paths with adjustable smoothing.
                    Fewer anchor points mean a cleaner file and a slightly softer
                    edge.
                  </li>
                  <li>
                    ❺ Export. The result leaves as a vector format or as a fresh
                    raster at whatever size you choose.
                  </li>
                </ul>
                <p>
                  The npm package carries no dependencies at all, an empty{" "}
                  <code>dependencies</code> object in its manifest. Native
                  binaries for macOS, Windows and Linux arrive with the install,
                  so you do not need Rust on the machine that runs the trace. It
                  asks for Node 22.19 or newer. Batch conversion and saved
                  profiles make a repeat job a one-line command:
                </p>
                <ul>
                  <li>
                    <code>
                      npx openvector vectorize logo.png --output logo.svg
                    </code>
                  </li>
                  <li>
                    <code>
                      npx openvector batch first.png second.jpg --format svg
                      --output-dir vectors
                    </code>
                  </li>
                </ul>

                <h2 id="export-formats">Six vector formats out of one trace</h2>
                <p>
                  A trace is only useful if the file opens wherever the work
                  continues. Openvector writes SVG, PDF, EPS, AI, DXF and EMF,
                  plus rasterized PNG, JPEG, BMP and TIFF when a downstream slot
                  still wants pixels. DXF and EMF matter more than designers
                  expect, because sign shops and manufacturing tools ask for them
                  and usually get a JPG instead.
                </p>
                <p>
                  The SVG output is ordinary{" "}
                  <a
                    href="https://www.w3.org/TR/SVG2/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    SVG 2 markup
                  </a>
                  , which means a traced icon drops into a component library and
                  inherits <code>currentColor</code> like any hand-written icon.
                  That single property decides whether a traced asset behaves
                  like part of the system or like a foreign object.
                </p>
                <p>
                  There is a benchmark worth reading on the project page: one test
                  image comes out at 3.2 KB across 4 paths, against 13.4 KB across
                  21 paths in VTracer and 66.6 KB across 405 paths in
                  ImageTracerJS. Path count is the number that matters, since it
                  decides how painful the file will be to edit six months later.
                  The{" "}
                  <a
                    href="https://openvector.app/"
                    rel="nofollow noopener noreferrer"
                    target="_blank"
                  >
                    Openvector site
                  </a>{" "}
                  hosts the browser editor and the build notes for every platform.
                </p>

                <h2 id="use-cases-openvector">Use cases</h2>

                <h3>For a founder</h3>
                <ul>
                  <li>
                    → An investor deck needs the mark at slide size, and the only
                    source is a favicon pulled from the old site. One trace
                    returns a clean SVG for the title slide.
                  </li>
                  <li>
                    → A landing page is shipping to a print partner next month.
                    The EMF export saves a redraw fee that a studio would charge
                    for the same job.
                  </li>
                  <li>
                    → A contractor rebuilds the brand assets as a favour nobody
                    budgeted. Batch mode turns eleven PNGs into one folder of
                    vectors in a single command.
                  </li>
                </ul>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → A client sends a scanned signature and wants it as a
                    watermark. Segmentation removes the paper texture before the
                    trace, so the path follows the ink instead of the noise.
                  </li>
                  <li>
                    → An icon set arrives as flat PNG exports with no source file.
                    Tracing with a locked palette keeps every icon on the brand
                    colours, and the SVG output inherits text colour inside our
                    own <Link href="/templates/react-ui-kit">React UI kit</Link>{" "}
                    without extra work.
                  </li>
                  <li>
                    → A packaging mockup needs a vector copy of a stock illustration
                    for a print run. DXF goes to the shop, and nobody argues about
                    resolution.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A build step needs every raster mark in the repo converted
                    once. The node library exposes the engine, so the conversion
                    runs in CI and the artifacts are committed together.
                  </li>
                  <li>
                    → A dashboard prints charts at three sizes. Exporting the chart
                    as SVG instead of a 2x PNG removes the blurry print every time
                    someone exports a report.
                  </li>
                  <li>
                    → A self-hosted tool cannot send customer artwork anywhere.
                    The browser editor keeps the image in tab memory, so the
                    privacy review passes without a network exception.
                  </li>
                </ul>

                <h2 id="faq-openvector">Frequently asked questions</h2>

                <h3>Do I need to install anything to try it?</h3>
                <p>
                  No. Open the browser editor, drop a file, and export. The
                  desktop app and the command line tool are separate downloads for
                  people who trace in batches or offline.
                </p>

                <h3>Does it work on photographs?</h3>
                <p>
                  It runs on them and the result is usually a stylised version with
                  a flat palette. Tracing earns its keep on logos, icons,
                  line art, and scanned signatures. A product photo is still
                  better served by a camera and a crop.
                </p>

                <h3>What does it not do yet?</h3>
                <p>
                  Version 0.1.7 is early software. Full screen-reader support in
                  the desktop app is listed as unverified, Windows builds ship
                  unsigned, and Linux has only been tested on X11 with Ubuntu
                  24.04 libraries. Read the verification notes before you put it in
                  a production pipeline.
                </p>

                <h3>Can I use the output commercially?</h3>
                <p>
                  The MIT licence covers the tool, so yes. The artwork you feed it
                  carries its own terms, and a client logo still belongs to the
                  client.
                </p>

                <h2 id="why-it-belongs-openvector">
                  Why it belongs in your stack
                </h2>
                <p>
                  Most vector work happens once per project, which is exactly why
                  an expensive subscription is hard to justify. A local tracer
                  that also runs in CI covers the two cases that actually come up:
                  one-off rescue of a bad source file, and a repeatable conversion
                  for a repository.
                </p>
                <p>
                  Start with the worst asset in your library. The{" "}
                  <Link href="/blog/the-art-of-logo-design">
                    notes on logo design that survives redraws
                  </Link>{" "}
                  explain what separates a mark that traces cleanly from one that
                  does not, and the{" "}
                  <Link href="/blog/case-study-design-image-upload-component">
                    image upload component case study
                  </Link>{" "}
                  covers what happens to artwork after users hand it to you. Our{" "}
                  <Link href="/blog/vectorstock-figma-plugin">
                    review of the Vectorstock Figma plugin
                  </Link>{" "}
                  covers the other end of the same workflow, and the monthly{" "}
                  <Link href="/blog/open-source-tools-digest-2026-10">
                    digest of open source design tools
                  </Link>{" "}
                  tracks the rest of the list. Fresh references live in the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  , and the other{" "}
                  <Link href="/freebies">free open source resources</Link> follow
                  the same ship-it-yourself pattern.
                </p>
                  </>
                )}

                {slug === "expandable-bottom-tabs" && (
                  <>
                <p className="blog_big-paragraph">
                  Your app has four tabs and two of them are crowded. Messages
                  wants a list, settings wants a profile, and the team switcher
                  has been living behind an avatar in the top bar for a year.
                  Expandable bottom tabs answers that with a different idea. The
                  tab bar stays small until you touch it, then it opens into a
                  full card with the workspace and the account status.
                </p>

                <h2 id="what-expandable-tabs-does">
                  What the component actually does
                </h2>
                <p>
                  It is a single React Native component, written in TypeScript,
                  that replaces Expo Router tab bar. You pass it through the{" "}
                  <code>tabBar</code> prop and it renders the same tabs Expo would
                  render, with one addition. Tap the workspace name or the avatar
                  and the bar grows upward into a rounded card. Tap outside and it
                  collapses back.
                </p>
                <p>
                  The repository is a working Expo app rather than a published
                  package. You clone it, then copy the component folder into your
                  own project. That decision costs you minutes of setup and buys
                  you full control, since every constant sits in a file you can
                  edit instead of a dependency you cannot.
                </p>
                <p>
                  It ships under the MIT licence at 131 stars, built on Expo SDK
                  58 and React Native 0.88. The author credits a design from
                  another iOS developer as the starting point, which is honest
                  attribution and worth knowing when you evaluate where the
                  original idea came from.
                </p>

                <h2 id="why-the-tab-bar-grows">
                  Why the tab bar needed to grow
                </h2>
                <p>
                  The bottom bar has one job and it does that job well. It swaps
                  the root screen. Everything else, the workspace switcher and the
                  account status, has nowhere to live, so it climbs into the
                  navigation bar and crowds the title.
                </p>
                <p>
                  Apple has published its own opinion on this. The{" "}
                  <a
                    href="https://developer.apple.com/design/human-interface-guidelines/tab-bars"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    tab bar guidance in the Apple HIG
                  </a>{" "}
                  says the bar is for navigation between top-level sections, not
                  for content that belongs to one section. Once your bar carries a
                  workspace name and a presence dot, it has quietly become a
                  toolbar, and the reader has two patterns fighting for the same
                  strip of glass.
                </p>
                <p>
                  The card in this component gives those actions a second layer
                  that exists only while you touch it. Nothing is added to the
                  default state, so the bar stays legible at rest.
                </p>
                <p>
                  ☞ A control that only appears while it is being used costs
                  nothing at rest. That is the whole trick.
                </p>

                <h2 id="how-the-expansion-works">
                  How the expansion works
                </h2>
                <p>
                  Four states cycle on tap, and each one has a different rhythm.
                </p>
                <ul>
                  <li>
                    ❶ Rest. Standard tabs with Liquid Glass material, a workspace
                    pill on the left, and the avatar on the right.
                  </li>
                  <li>
                    ❷ Workspace open. The bar lifts into a card listing the
                    workspaces and the members currently online.
                  </li>
                  <li>
                    ❸ Profile open. The same card flips to account details and a
                    status button that opens a menu.
                  </li>
                  <li>
                    ❹ Pick. Tap a status, or drag across the rows and release,
                    which is the gesture people already use on the iOS control
                    centre sliders.
                  </li>
                </ul>
                <p>
                  The motion is Reanimated springs, and the numbers are exposed
                  rather than hidden. Changing the response feels like tuning a
                  spring instead of fighting a black box. Skia draws what needs
                  custom painting, and the glass itself comes from the platform
                  material through <code>expo-glass-effect</code>.
                </p>
                <p>
                  One constraint decides most of the adoption question. Liquid
                  Glass only exists on iOS 26 and newer, so on an older device
                  there is no material to render. The component targets the newest
                  system on purpose, and the readme says so before you install
                  anything.
                </p>

                <h2 id="what-you-can-change">What you can change</h2>
                <p>
                  Five files hold everything a designer usually asks about, and
                  none of them are buried inside node_modules.
                </p>
                <ul>
                  <li>
                    → <code>navigation.const.ts</code> holds the tab list and
                    their titles.
                  </li>
                  <li>
                    → <code>TAB_ICONS</code> inside{" "}
                    <code>expandable-tab-bar.const.ts</code> holds the SF Symbols
                    names, so swapping an icon is one string.
                  </li>
                  <li>
                    → <code>workspace.data.ts</code> holds the workspace and the
                    account that appear in the card.
                  </li>
                  <li>
                    → The same constants file holds the sizes and the spring
                    values for the expansion.
                  </li>
                  <li>
                    → <code>palette.const.ts</code> holds the colours, including
                    the tints that sit on top of the glass.
                  </li>
                </ul>
                <p>
                  Using SF Symbols instead of shipped PNG assets keeps the set
                  consistent with the rest of iOS, and it means a 4x icon never
                  appears in your diff. If your brand needs its own icons, they
                  have to be drawn as symbol images, which is an extra step worth
                  planning before you commit to the pattern.
                </p>

                <h2 id="where-it-stops">Where it stops working</h2>
                <p>
                  Three limits are honest enough that they belong near the top
                  rather than in a footnote. The component uses native modules, so
                  it does not run in Expo Go, and you need a development build to
                  see it at all. Liquid Glass needs iOS 26, which rules out a
                  large share of devices in active use. There is also no Android
                  version, since the material it depends on does not exist there.
                </p>
                <p>
                  Add the cost of a custom bar to that list. Once the tab bar is
                  yours, accessibility is yours too. Expo Router handles focus and
                  labels for the stock bar, and a replacement has to carry the
                  same <code>accessibilityRole</code> values and selected states,
                  or VoiceOver users lose the ability to tell which tab is active.
                </p>
                <p>
                  None of this makes the component a bad choice. It makes it a
                  choice for a specific situation, which is a healthy thing for a
                  reference implementation to be. If you need the pattern on an
                  older system, the{" "}
                  <Link href="/blog/liquid-glass-vs-glassmorphism">
                    comparison of Liquid Glass and glassmorphism
                  </Link>{" "}
                  covers what a hand-built approximation can reproduce.
                </p>

                <h2 id="use-cases-expandable-tabs">Use cases</h2>

                <h3>For a founder</h3>
                <ul>
                  <li>
                    → A team workspace app launches on the App Store next quarter.
                    The expansion card gives workspace switching a home without a
                    second settings screen to build.
                  </li>
                  <li>
                    → The presence feature is the reason people open the app. A
                    status menu inside the bar shows who is available before the
                    user commits to tapping anything.
                  </li>
                  <li>
                    → A design partner asks for a prototype that feels like iOS 26
                    without a native hire. The repo runs in a development build
                    the same afternoon.
                  </li>
                </ul>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → The pattern lands in a Figma file and the developer asks how
                    the card should open. Running the reference app answers the
                    timing question faster than three annotated frames would.
                  </li>
                  <li>
                    → A tab bar in our own{" "}
                    <Link href="/templates/full-ios">iOS UI kit</Link> gets pressure
                    tested against real spring values instead of a static
                    prototype.
                  </li>
                  <li>
                    → Handing over a project with an unusual bar, the constants
                    files act as the spec. Sizes and spring values sit next to the
                    palette, so nobody guesses what the gap should be.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A new Expo Router project needs a custom bar and the team
                    has a week. Copying a working component beats building a
                    Reanimated gesture stack from an empty file.
                  </li>
                  <li>
                    → The drag across status rows is gesture code that usually
                    takes a day to get right. Reading how this one hooks into
                    Reanimated saves that day.
                  </li>
                  <li>
                    → Upgrading to Expo SDK 58 raises questions about native
                    modules. The project already lists every dependency in working
                    order, which is a checklist you can borrow.
                  </li>
                </ul>

                <h2 id="faq-expandable-tabs">
                  Frequently asked questions
                </h2>

                <h3>Can I install it with npm?</h3>
                <p>
                  No. The repository is a template you clone and run, and the
                  component folder gets copied into your own project. That also
                  means you carry the updates yourself.
                </p>

                <h3>Does it work on Android?</h3>
                <p>
                  There is no Android build. The material it renders exists only on
                  iOS 26 and newer, so an Android version would be a different
                  component with the same idea.
                </p>

                <h3>Why it needs a development build</h3>
                <p>
                  It imports native modules, and Expo Go cannot load modules that
                  are not part of its own binary. Run a development build with{" "}
                  <code>bunx expo run:ios</code> and the tab bar appears.
                </p>

                <h3>Is the code safe to copy into production?</h3>
                <p>
                  Treat it as a reference implementation. Read the gesture and
                  accessibility code, then decide what your own product needs. The
                  MIT licence allows commercial use, and the usual rule applies:
                  you own whatever you copy.
                </p>

                <h2 id="why-it-belongs-expandable-tabs">
                  Why it belongs in your stack
                </h2>
                <p>
                  Good iOS patterns are easier to feel than to describe. Running a
                  working example on a phone in two minutes beats reading four
                  paragraphs about spring curves, and that is the real value here.
                </p>
                <p>
                  Start with the{" "}
                  <Link href="/blog/liquid-glass-design-explained-a-practical-guide">
                    practical guide to Liquid Glass
                  </Link>{" "}
                  if the material itself is still new to you, then the{" "}
                  <Link href="/blog/tabs-ui-design">
                    tab design anatomy
                  </Link>{" "}
                  for the states a bar has to carry. The{" "}
                  <Link href="/blog/depth-in-ios-design">
                    notes on depth in iOS design
                  </Link>{" "}
                  explain why a floating card reads as closer than the screen
                  behind it, and{" "}
                  <Link href="/blog/choosing-right-ios-kit">
                    how to pick an iOS kit
                  </Link>{" "}
                  covers the rest of the stack. Fresh iOS references sit in the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  , and the other{" "}
                  <Link href="/freebies">free open source resources</Link> include
                  more Expo and React Native starting points.
                </p>
                  </>
                )}

                {slug === "archify" && (
                  <>
                <p className="blog_big-paragraph">
                  You need a diagram. You open a drawing tool, drop boxes on a
                  canvas, connect them with arrows, and keep nudging alignment
                  until the picture stops looking accidental. Then someone asks
                  what happens when the cache misses, and the layout work starts
                  again. Archify takes the drawing out of the job. You describe the
                  system to your coding agent in one sentence, and it returns an
                  interactive HTML page you can click through.
                </p>

                <h2 id="what-archify-does">What Archify actually does</h2>
                <p>
                  Archify is a skill you add to an AI coding agent rather than a
                  separate app you open. It installs into Cursor, Claude Code,
                  Codex CLI, or OpenCode, then behaves like one more capability the
                  agent already has. Ask for a diagram of a request path, and the
                  agent writes the structure, Archify renders it, and you get one
                  self-contained HTML file back. There is nothing to sign up for.
                </p>
                <p>
                  The install is one line you paste into the agent:
                </p>
                <ul>
                  <li>
                    <code>
                      npx -y skills@latest add https://archify.si --skill archify
                      --agent cursor --global --copy --yes
                    </code>
                  </li>
                </ul>
                <p>
                  Swap <code>cursor</code> for <code>codex</code>,{" "}
                  <code>claude-code</code>, or <code>opencode</code> and the same
                  command covers the other targets. If you would rather not install
                  anything, <code>npx skills use tt-a1i/archify@archify</code> runs
                  it once.
                </p>
                <p>
                  The output behaves like a page a reader can explore. Nodes respond
                  to a click, a path can be highlighted end to end, and a shareable
                  link can carry the view you were looking at. The same file holds light
                  and dark themes and exports to PNG, WebP or JPG, and prints to
                  PDF when a deck needs a still image. Motion inside the viewer
                  follows the{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    reduced-motion rule in WCAG 2.2
                  </a>
                  , so a diagram does not animate at a reader who asked it to stop.
                </p>

                <h2 id="why-diagrams-from-chat">
                  Why the diagram lives in the chat now
                </h2>
                <p>
                  Diagrams rot for one reason. The canvas and the code sit in
                  different places, so the canvas never hears about the change.
                  Someone ships a queue, the picture keeps its old arrow, and a
                  month later nobody trusts the picture. Hand-drawn architecture
                  ends up as a screenshot in a doc, and the doc slowly becomes
                  decoration.
                </p>
                <p>
                  Archify puts the source next to the work. The diagram is typed
                  JSON that lives in the repository, so a change request is a short
                  chat message: add Redis, move auth to the left, highlight the
                  rollback path. The agent edits the source, the renderer rebuilds
                  the page, and the picture stays within one message of the truth
                  instead of one quarter behind it.
                </p>
                <p>
                  ☞ A diagram that takes an hour to redraw gets redrawn never.
                  Keep the source in the repo and let the agent rebuild it.
                </p>

                <h2 id="how-it-works">How it works under the hood</h2>
                <p>
                  Four steps run each time, and the fourth is the one that saves
                  you from shipping a broken picture.
                </p>
                <ul>
                  <li>
                    ❶ Generate. The agent writes a typed JSON source from your
                    description or from a repository it just read.
                  </li>
                  <li>
                    ❷ Validate. Bundled validators check the schema, the layout,
                    the routes, and the clearance between labels and arrows.
                  </li>
                  <li>
                    ❸ Preview. An optional loopback preview watches one source
                    file and reloads only revisions that passed every gate.
                  </li>
                  <li>
                    ❹ Deliver. A candidate is rendered in place and checked again.
                    Only a passing artifact replaces the last good file.
                  </li>
                </ul>
                <p>
                  Step two is where the tool differs from a prompting trick. When
                  validation fails, you do not get a stack trace or a vague retry.
                  You get a machine-readable receipt with a rule code, the exact
                  subject that failed, and the repairs the tool supports, so the
                  agent can fix the one thing that broke instead of regenerating
                  the whole page and hoping.
                </p>
                <p>
                  For a repository-backed diagram the nodes carry source
                  references: each one marks itself with a numbered marker and opens
                  the file and line range, pinned to one commit. The Evidence story
                  is honest about its limits, because Archify reads a snapshot
                  rather than live infrastructure. If you want the more aggressive
                  version of that idea, the{" "}
                  <Link href="/freebies/rea">
                    REA reverse engineering server
                  </Link>{" "}
                  takes a similar local-first stance for compiled and packaged apps.
                </p>

                <h2 id="ten-diagram-types">Ten diagram types, one output file</h2>
                <p>
                  Picking the wrong shape is the most common reason a diagram fails
                  to explain anything, so Archify ships ten checked shapes instead
                  of one generic canvas.
                </p>
                <ul>
                  <li>
                    <strong>Architecture</strong> maps components, storage and trust
                    boundaries
                  </li>
                  <li>
                    <strong>Workflow</strong> maps CI/CD, approvals and runbooks
                  </li>
                  <li>
                    <strong>Sequence</strong> shows one interaction over time
                  </li>
                  <li>
                    <strong>Data flow</strong> shows a pipeline and where sensitive
                    data crosses a boundary
                  </li>
                  <li>
                    <strong>Lifecycle</strong> shows states, retries and terminal
                    outcomes
                  </li>
                  <li>
                    <strong>ERD</strong> holds tables, columns, keys and cardinality
                  </li>
                  <li>
                    <strong>Class</strong> shows types and what implements what
                  </li>
                  <li>
                    <strong>Tree</strong> shows single-parent hierarchies such as
                    modules
                  </li>
                  <li>
                    <strong>Timeline</strong> lays out an incident review or a
                    release history
                  </li>
                  <li>
                    <strong>Waterfall</strong> shows where the time went in one
                    request
                  </li>
                </ul>
                <p>
                  The project keeps eleven checked scenarios on its own site, with
                  their JSON sources and validation receipts, and you can open any
                  of them while you decide which shape fits. The gallery of those
                  examples lives on the{" "}
                  <a
                    href="https://archify.si/"
                    rel="nofollow noopener noreferrer"
                    target="_blank"
                  >
                    Archify project site
                  </a>
                  , which also holds the installation guide and the scenario
                  chooser.
                </p>

                <h2 id="use-cases-archify">Use cases</h2>

                <h3>For a founder</h3>
                <ul>
                  <li>
                    → A seed deck needs one honest picture of how a payment moves,
                    so the sequence diagram shows call order, the retry branch, and
                    the point where a webhook can arrive twice.
                  </li>
                  <li>
                    → A contractor joins for six weeks. The same map replaces the
                    walkthrough call, and the first pull request lands on day two
                    instead of day five.
                  </li>
                  <li>
                    → A customer asks why an invoice is late. A timeline of that one
                    request answers the question faster than a paragraph of support
                    text would.
                  </li>
                </ul>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → Screens you hand over show states, not the order they arrive
                    in. A lifecycle diagram puts empty, loading, error, and retry on
                    one page so the developer stops guessing.
                  </li>
                  <li>
                    → Before you adopt an unfamiliar UI kit, an architecture diagram
                    of its component layers tells you what you are buying faster
                    than the pricing page does. Our own{" "}
                    <Link href="/templates/orion">Orion charts kit</Link> is the
                    exercise in miniature: eight widget groups, and one diagram
                    explains how they feed a dashboard.
                  </li>
                  <li>
                    → On a client call about checkout, a sequence diagram makes the
                    edge cases concrete enough to settle the argument in the room
                    rather than in a follow-up email.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → On day one in an unfamiliar repository, ask for a runtime map
                    of eight to twelve components and skip the week you would spend
                    reading entry points.
                  </li>
                  <li>
                    → A pull request touches three services. A workflow diagram of
                    the changed path makes your review comment obvious to a reviewer
                    who has never opened those files.
                  </li>
                  <li>
                    → After an incident, a waterfall view of one slow request shows
                    where the seconds went, so the postmortem stops arguing about
                    which service to blame.
                  </li>
                </ul>

                <h2 id="faq-archify">Frequently asked questions</h2>

                <h3>Do I need a repository to start?</h3>
                <p>
                  No. A text description is enough for the first diagram, which is
                  the fastest way to check whether the shape you have in mind
                  matches the system. Point it at a repository only when you want
                  the nodes to carry source references.
                </p>

                <h3>Which agents does it install into?</h3>
                <p>
                  Cursor, Claude Code, Codex CLI, and OpenCode are the documented
                  targets, with an agent switcher on the project site that prints
                  the exact install command for the one you use. Two community
                  integrations also exist and both are labelled unofficial.
                </p>

                <h3>What happens when the generated diagram is wrong?</h3>
                <p>
                  You say what is wrong. The source is typed JSON, so a change is
                  local: one node, one edge, one label. Validation runs again before
                  the file is replaced, and a rejection leaves your previous working
                  diagram untouched.
                </p>

                <h3>Is the output really one file?</h3>
                <p>
                  Yes. The result is a single self-contained HTML page with no
                  server behind it, which is why it survives being emailed,
                  committed, or dropped into a documentation folder years later.
                </p>

                <h2 id="why-it-belongs-archify">
                  Why it belongs in your stack
                </h2>
                <p>
                  You already pay for a drawing tool that you open four times a
                  year. The difference here is that the picture gets produced in the
                  same minute as the question, inside the chat where the code is
                  already open. Apache 2.0 means you can fork it, and the typed
                  source means your team can review a diagram change like any other
                  diff.
                </p>
                <p>
                  Start with the one path that people keep asking you to explain,
                  which is usually checkout, login, or deployment. Then read{" "}
                  <Link href="/blog/design-to-code-ai-agents-guide">
                    how design handoff works with AI agents
                  </Link>{" "}
                  and the{" "}
                  <Link href="/blog/design-skills-for-ai-agents-compared">
                    comparison of agent skills designers actually use
                  </Link>
                  . If you are still choosing your agent, the{" "}
                  <Link href="/blog/ai-agent-ui-design-patterns">
                    interface patterns for agent products
                  </Link>{" "}
                  cover what the chat side should look like. When the screens inside
                  those diagrams need a faster start, the other{" "}
                  <Link href="/freebies">free open source resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> follow the same
                  ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "driver-js" && (
                  <>
                <p className="blog_big-paragraph">
                  You shipped the app. The AI wrote half the code. The feature
                  works. Then the first real user opens it, stares at the screen,
                  and leaves before they find the one button that mattered.
                  Driver.js closes that gap with a single small file and a list
                  of steps.
                </p>

                <h2 id="what-driver-js-does">What driver.js actually does</h2>
                <p>
                  Driver.js highlights any element on a page, dims everything
                  else, and walks the user through your interface one step at a
                  time. You point it at a button, a menu, or a form field. It
                  draws a spotlight around that element, shows a small popover
                  with your text, and waits. The user clicks next, the spotlight
                  moves, and the next idea lands. That is the whole mechanic, and
                  it covers most of what onboarding needs.
                </p>
                <p>
                  The library ships as vanilla TypeScript with zero
                  dependencies. It weighs around 5kb gzipped. It runs in every
                  major browser, responds to the keyboard, and carries an MIT
                  license, so you use it in personal and commercial work without
                  paying anyone or asking permission. The numbers back the
                  adoption: roughly 4.3 million downloads a month and 287 million
                  jsDelivr hits a month.
                </p>

                <h2 id="why-onboarding">
                  Why onboarding is the thing you postpone
                </h2>
                <p>
                  Onboarding is the distance between &ldquo;it works&rdquo; and
                  &ldquo;people use it.&rdquo; Most solo founders skip it because
                  the usual options feel heavy. A full product-tour SaaS wants a
                  monthly fee and a script tag that loads a chunk of someone
                  else&rsquo;s framework. A hand-built tour eats a weekend you do
                  not have. So the tour never ships, and new users keep churning
                  on day one.
                </p>
                <p>
                  Driver.js removes that excuse. You add one file. You write a
                  list of steps. You point each step at a CSS selector. The first
                  session now ends with a user who understands the product
                  instead of one who guessed and gave up.
                </p>

                <h2 id="how-it-works">How it works under the hood</h2>
                <p>
                  A tour in driver.js is an array of steps. Each step names an
                  element on the page and the text you want beside it:
                </p>
                <ul>
                  <li>
                    <code>element</code> → the CSS selector you want to highlight
                  </li>
                  <li>
                    <code>popover</code> → the title and description shown next
                    to it
                  </li>
                  <li>
                    <code>side</code> and <code>align</code> → where the popover
                    sits relative to the element
                  </li>
                </ul>
                <p>
                  You pass that array to a <code>driver()</code> call and run{" "}
                  <code>drive()</code>. The library handles the overlay, the
                  focus trap, the keyboard arrows, and the next and previous
                  buttons. You write copy and selectors. It handles the rest.
                </p>
                <p>
                  The part that makes it flexible is the hooks. Driver.js gives
                  you callbacks for the moment an element is about to be
                  highlighted, the moment it gets highlighted, and the moment it
                  is deselected. You use those hooks to change the page as the
                  tour moves. Open a dropdown right before you point at an item
                  inside it. Load chart data before you highlight the chart.
                  Scroll a hidden panel into view. The tour and your app stay in
                  step instead of fighting each other.
                </p>

                <h2 id="size-argument">The size argument that matters</h2>
                <p>
                  Five kilobytes sounds like a detail. It is not. Every script
                  you add to onboarding loads before the user has done anything
                  useful. A 12kb-plus tour library competes with your own app for
                  that first second. Driver.js is roughly half the weight of the
                  common alternatives, and it pulls in nothing else. No React
                  requirement, no framework lock-in.
                </p>
                <p>
                  It drops into a Next.js app, a plain HTML page, or whatever the
                  model generated for you, and it behaves the same way in each.
                  That consistency is worth more than it looks: you write the
                  tour once and trust it across browsers rather than chasing edge
                  cases one device at a time.
                </p>

                <h2 id="more-than-tours">More than tours</h2>
                <p>
                  Calling it a tour library undersells it. A tour is one use
                  case. The same spotlight mechanic covers a lot of ground:
                </p>
                <ul>
                  <li>
                    ❶ Point at a single new feature and explain it in one popover
                  </li>
                  <li>
                    ❷ Open contextual help with the rest of the page dimmed
                  </li>
                  <li>
                    ❸ Shift focus to one form field so the user finishes signup
                  </li>
                  <li>
                    ❹ Build a &ldquo;turn off the lights&rdquo; widget that
                    frames any section
                  </li>
                  <li>❺ Drive a simple modal without writing modal code</li>
                </ul>
                <p>
                  You learn one API and reuse it for half a dozen jobs you would
                  otherwise solve with separate libraries and separate bugs.
                </p>

                <h2 id="wiring-into-ai-app">Wiring it into an AI-built app</h2>
                <p>
                  If you built your product by prompting an AI, this fits your
                  workflow. You do not need to master a framework. You need three
                  things: the file, a list of selectors, and your copy.
                </p>
                <p>
                  Ask your assistant to install driver.js, then describe the path
                  in plain language. &ldquo;Highlight the new-project button
                  first, then the share menu, then the export icon.&rdquo; Paste
                  the selectors it returns. Write the popover text yourself,
                  because that text is your product voice and the model does not
                  know it yet. Trigger the tour the first time someone logs in,
                  store a flag in local storage so it runs once, and you have
                  onboarding that plenty of funded startups still skip.
                </p>

                <h2 id="why-it-belongs">Why it belongs in your stack</h2>
                <p>
                  You care about activation. You want the first session to end
                  with a user who gets the product. Driver.js gives you that for
                  the price of one small file and an afternoon of writing steps.
                  It is free, it is light, it is written in TypeScript, and it
                  works the same in every browser.
                </p>
                <p>
                  For a solo founder shipping fast with AI, that combination is
                  rare. Grab the code, point it at your three most important
                  buttons, and watch how many more users make it past the first
                  screen. When you want the interface those tours point at to
                  look sharp, the rest of our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  the same fast, solo-founder workflow.
                </p>
                  </>
                )}

                {slug === "liquid-glass-ui" && (
                  <>
                <p className="blog_big-paragraph">
                  Glass in a browser usually means a translucent div and{" "}
                  <code>backdrop-filter: blur(20px)</code>. It holds up in a
                  screenshot and falls apart the moment something moves behind
                  it, because a blur has no shape. Liquid Glass UI draws each
                  control as a lens in WebGL2 instead. The edge bends the image,
                  a highlight travels along the rim, and a press lands with
                  spring physics. Twenty components, one file each, MIT.
                </p>

                <h2 id="what-liquid-glass-ui-does">
                  What Liquid Glass UI actually does
                </h2>
                <p>
                  It is a set of React components for projects on Tailwind CSS
                  v4. You do not install it as a versioned package and fight it
                  later. You run one shadcn command, the source lands in{" "}
                  <code>components/liquid-glass/</code>, and from that moment the
                  files are yours to edit. A control that needs different copy,
                  a different spring, or a different radius is a text edit
                  instead of a fork.
                </p>
                <p>
                  The requirements are short. React 19, Tailwind CSS v4, and an{" "}
                  <code>@/</code> path alias. Behaviour for the menus, dialogs,
                  popovers and the date reel comes from UI SDK, so those
                  components pull <code>@ui-sdk/core</code> and{" "}
                  <code>@ui-sdk/react</code>, currently at{" "}
                  <code>0.1.0-beta.13</code>. The rest carry no dependencies at
                  all.
                </p>
                <p>
                  The project is TypeScript under the MIT licence. The repository
                  opened on 29 October 2026, passed 2,862 stars and 152 forks in
                  six weeks, and took its last commit on 8 December 2026. Five
                  issues sit open. The docs run in English and Turkish, and the
                  site publishes an <code>llms.txt</code> plus an agent skill, so
                  a coding assistant can read the component list before it writes
                  an import.
                </p>

                <h2 id="why-a-lens-beats-a-blur">
                  Why a lens reads as glass and a blur does not
                </h2>
                <p>
                  <code>backdrop-filter</code> averages the pixels behind an
                  element. Every part of the surface gets the same treatment, so
                  the result has an even texture and no edge. Your eye reads that
                  as frosted plastic, which is why so many glassmorphism
                  interfaces look like tinted cardboard.
                </p>
                <p>
                  A lens behaves differently. What sits near the rim is pulled
                  inward, the pull weakens toward the middle, and the curve
                  carries a thin line of light where the surface meets the
                  background. That combination is what the eye interprets as
                  thickness. Real glass also splits colour slightly along the
                  bend, and the fringe at the edge of an iOS 26 control is the
                  same effect at a smaller scale.
                </p>
                <p>
                  ☞ A blur hides what is behind a control. A lens shows it
                  displaced. The displacement is the entire illusion, and it only
                  works when there is something worth displacing.
                </p>
                <p>
                  That last point is the practical constraint. Put these controls
                  over a plain white page and they read as thin outlines, because
                  there is nothing behind them to bend. Put a button over a photo,
                  a gradient, a video or a chart, and it becomes glass. The demo
                  site leans on full-bleed imagery for exactly this reason, and
                  the same rule decides whether the material works in your
                  product.
                </p>

                <h2 id="how-webgl2-draws-it">
                  How WebGL2 draws a control
                </h2>
                <p>
                  Each control renders its glass face into a WebGL2 canvas, and
                  your label, icon and children sit above it in the DOM. Shaders
                  handle the displacement near the rim and the specular highlight
                  along it. The state changes, meaning the swell under a pointer,
                  the melt of an arrow into a button, the travel of a tab
                  selection, run on UI SDK springs rather than CSS transitions.
                </p>
                <p>
                  Nothing is screenshotted. The surface samples what is behind it
                  on every frame, so a video keeps playing under the glass and a
                  canvas keeps animating. That is the difference between a control
                  that feels attached to the page and a still image pretending to
                  be a window.
                </p>
                <p>
                  The trade is that the work happens per frame and per canvas. A
                  CSS blur is composited by the browser in one pass. Twenty
                  WebGL2 surfaces are twenty GPU jobs that run again whenever
                  anything under them moves. On a desktop with a discrete card
                  nobody notices. On a four-year-old phone, the same screen is a
                  different story, and the next section deals with it.
                </p>

                <h2 id="verbs-instead-of-names">
                  Twenty components, one verb each
                </h2>
                <p>
                  Naming is the part most component sets get wrong. This one gives
                  every piece a verb that describes the motion, so picking the
                  right one takes a second instead of a scroll through a gallery.
                </p>
                <ul>
                  <li>
                    → <strong>Press</strong>, <code>GlassButton</code>. A clear or
                    tinted button that swells under the pointer. <code>asChild</code>{" "}
                    puts it on your own <code>Link</code>.
                  </li>
                  <li>
                    → <strong>Merge</strong>, <code>GlassActionButton</code>. Its
                    arrow is a separate droplet that melts into the body and stays
                    merged through Deploying and Deployed.
                  </li>
                  <li>
                    → <strong>Travel</strong>, <code>GlassTabs</code>. A
                    segmented control whose selection moves as a lens. Ships{" "}
                    <code>GlassLens</code> for your own Radix tabs.
                  </li>
                  <li>
                    → <strong>Flow</strong>, <code>GlassBadge</code>. A one-word
                    badge whose text flows through the glass.
                  </li>
                  <li>
                    → <strong>Drag</strong>, <code>GlassSlideToConfirm</code>. A
                    thumb you pull to the end for one deliberate action, and a
                    spring back if you let go early.
                  </li>
                  <li>
                    → <strong>Hold</strong>, <code>GlassCard</code>. A frosted card
                    whose rim bends what slides behind it, with a{" "}
                    <code>live</code> mode for moving backdrops.
                  </li>
                  <li>
                    → <strong>Share</strong>, <code>GlassButtonGroup</code>.
                    Related actions in one body of glass, with one tab stop and
                    arrow keys between items.
                  </li>
                  <li>
                    → <strong>Open</strong>, <code>GlassDropdownMenu</code>. A menu
                    that swells out of its button or out of a whole button group.
                  </li>
                  <li>
                    → <strong>Unfold</strong>, <code>GlassPopover</code>. A small
                    surface that unfolds where the button already sits.
                  </li>
                  <li>
                    → <strong>Grow</strong>, <code>GlassMenu</code>. A menu with
                    submenus, checkbox and radio items, groups and shortcuts.
                  </li>
                  <li>
                    → <strong>Rise</strong>, <code>GlassDialog</code>. A pane that
                    rises over the page while the page dims, plus an{" "}
                    <code>alert</code> mode for a question that must be answered.
                  </li>
                  <li>
                    → <strong>Part</strong>, <code>GlassAccordion</code>. Tiles
                    that step aside so one can open, with the answer clearing from
                    a blur.
                  </li>
                  <li>
                    → <strong>Arrive</strong>, <code>GlassToaster</code>. Toasts
                    that come up out of the page, pile behind the newest one, and
                    swipe away.
                  </li>
                  <li>
                    → <strong>Spin</strong>, <code>GlassDateReel</code>. Date and
                    time wheels that turn like a drum and keep keyboard and form
                    behaviour.
                  </li>
                  <li>
                    → <strong>Turn</strong>, <code>sweepPage</code>. A whole page
                    that turns behind a band of colour. A function, not a
                    component.
                  </li>
                  <li>
                    → <strong>Slide</strong>, <code>RangeSlider</code>. A pill that
                    opens into a wide lens and bends the track while held.
                  </li>
                  <li>
                    → <strong>Flip</strong>, <code>Switch</code>. A knob that
                    swells into clear glass as it crosses the track.
                  </li>
                  <li>
                    → <strong>Tick</strong>, <code>Checkbox</code>. A box under a
                    cap of clear glass, at rest too.
                  </li>
                  <li>
                    → <strong>Find</strong>, <code>GlassSearch</code>. A field
                    whose layers bud off its end as droplets, then grows down into
                    results.
                  </li>
                  <li>
                    → <strong>Type</strong>, <code>GlassInput</code>. A text field
                    whose clear button pinches off as a droplet, and whose error
                    message rises in under it.
                  </li>
                  <li>
                    → <strong>Stretch</strong>, <code>GlassSelect</code>. A list
                    that swells out of its button on a neck that snaps.
                  </li>
                </ul>
                <p>
                  Every component has its own docs page with a live example, the
                  exact demo source, a use-it-for and not-for note, the prop list
                  and the install command. The full set sits at the{" "}
                  <a
                    href="https://liquidglass.onemorethink.dev/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Liquid Glass UI documentation
                  </a>
                  , and reading a page there takes less time than guessing from a
                  screenshot.
                </p>

                <h2 id="cost-on-old-phones">
                  Where it gets slow, including old phones
                </h2>
                <p>
                  This is the part a demo video cannot show, so it belongs in the
                  open. Every glass surface is a live WebGL2 canvas, and canvases
                  are not free. Browsers cap how many WebGL contexts a single page
                  may hold and drop the oldest when a page goes over the limit. A
                  screen with twenty lenses can therefore lose one without any
                  error in the console. The control simply stops drawing.
                </p>
                <p>
                  Mid-range hardware is where the budget bites. A 2018 phone or a
                  current budget Android can hold one or two surfaces at a steady
                  frame rate. It struggles once several lenses sit over moving
                  content, because each one re-runs its shader whenever anything
                  underneath changes. Text rendering is unaffected, since labels
                  stay in the DOM, but the glass itself turns into the expensive
                  part of the frame.
                </p>
                <p>
                  The fallback is the bigger risk. When a device cannot give the
                  page hardware acceleration, Chromium can rasterise WebGL in
                  software through SwiftShader, and the browser on a locked-down
                  corporate machine may refuse the context outright. On a software
                  rasteriser a smooth warp becomes a slideshow, and the drop is
                  steep because each pixel is computed on the CPU. Enterprise
                  browsers often disable WebGL by policy, which leaves the page
                  with empty rectangles where the controls should be.
                </p>
                <p>
                  Heat and battery follow the same curve. A static lens costs
                  almost nothing after its first frame, so a card that does not
                  animate is cheap even on a weak chip. A lens that animates
                  continuously over a video is the worst case, and it drains a
                  phone faster than the rest of the page combined. The{" "}
                  <a
                    href="https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WebGL best practices guide on MDN
                  </a>{" "}
                  covers the context limit and the cost of switching targets,
                  which is exactly what a page full of small canvases does.
                </p>
                <p>
                  Three rules keep it workable on a real device:
                </p>
                <ul>
                  <li>
                    → Spend the glass budget on a handful of elements. A bottom
                    bar, a primary action, one hero card. Repeated rows, tables
                    and long lists stay flat material.
                  </li>
                  <li>
                    → Prefer rest over motion. A lens that only deforms on press
                    costs nothing while the page is idle. Constant animation is
                    where the battery goes.
                  </li>
                  <li>
                    → Test on the cheapest phone your audience owns, with CPU
                    throttling on and the device plugged into nothing. A desktop
                    simulator hides this class of problem completely.
                  </li>
                </ul>
                <p>
                  ☛ The project ships no per-device performance table, and no
                  capability gate of its own. You decide when to render a lens and
                  when to fall back, and a check for{" "}
                  <code>prefers-reduced-motion</code> plus a WebGL2 probe covers
                  most of the ground.
                </p>
                <p>
                  Motion raises an accessibility question alongside the
                  performance one. The{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    animation from interactions rule in WCAG 2.2
                  </a>{" "}
                  asks that motion triggered by an interaction can be turned off.
                  A lens that keeps wobbling after a tap, with no way to stop it,
                  fails that rule for the people it matters to.
                </p>

                <h2 id="install-with-shadcn">
                  Installing one component through shadcn
                </h2>
                <p>
                  The registry route is one command. It writes the component
                  source into your project and resolves the imports for you:
                </p>
                <ul>
                  <li>
                    <code>
                      npx shadcn@4.24.1 add
                      https://liquidglass.onemorethink.dev/r/liquid-glass.json
                    </code>
                  </li>
                </ul>
                <p>
                  If you would rather stay off the network, copy{" "}
                  <code>src/components/liquid-glass/</code> from the repository
                  into <code>components/liquid-glass/</code>. Either way you end
                  up with the same files, and the demo source on each docs page is
                  the source of the file you just received, verbatim.
                </p>
                <p>
                  Usage is plain React with a Tailwind class or two:
                </p>
                <ul>
                  <li>
                    <code>
                      import &#123; GlassButton &#125; from
                      "@/components/liquid-glass"
                    </code>
                  </li>
                  <li>
                    <code>{"<GlassButton>Get started</GlassButton>"}</code>
                  </li>
                  <li>
                    <code>
                      {"<GlassButton material=\"tinted\" className=\"bg-sky-500 text-white\">Save</GlassButton>"}
                    </code>
                  </li>
                </ul>
                <p>
                  Two things catch people at this step. The alias has to be{" "}
                  <code>@/</code>, because the registry writes imports against
                  it. And the UI SDK packages ship at a beta version, so pin them
                  in the lockfile before a deploy pulls a newer beta than the one
                  you tested against.
                </p>
                <p>
                  Agent workflows get a shortcut.{" "}
                  <code>npx skills add bilalgursen/liquid-glass</code> installs a
                  skill that tells a coding assistant which component to reach
                  for, how to install it, and to copy the files instead of
                  reimplementing the glass from description.
                </p>

                <h2 id="faq-liquid-glass-ui">
                  Frequently asked questions
                </h2>

                <h3>What happens on a device without WebGL2?</h3>
                <p>
                  The surface has nothing to draw with, so plan a fallback before
                  you ship. A probe for the context at mount, plus a plain
                  translucent panel behind the same children, keeps the page
                  usable where the GPU is unavailable. Budget phones and browsers
                  with WebGL disabled by policy are the two cases that show up in
                  practice.
                </p>

                <h3>Is it a package with versions I can pin?</h3>
                <p>
                  No. It is a shadcn registry, so the code arrives as files you
                  own. That means no version to pin and no upgrade path handed to
                  you either. You pull a newer component when you want one, and
                  the diff is yours to review.
                </p>

                <h3>Can I use it in commercial work?</h3>
                <p>
                  Yes. The licence is MIT, so paid products, client projects and
                  modified copies are all allowed. Keep the licence notice in the
                  source. Nothing has to appear in your interface.
                </p>

                <h3>Does it work with Next.js server components?</h3>
                <p>
                  The controls are interactive by nature, so they belong in client
                  components. Import them there, keep the page shell on the
                  server, and the build stays clean. The registry resolves the{" "}
                  <code>@/</code> alias during install, which is the only
                  configuration step beyond React 19 and Tailwind v4.
                </p>

                <h2 id="why-it-belongs-liquid-glass-ui">
                  Why it belongs in your stack
                </h2>
                <p>
                  Writing this effect yourself means a shader for the rim, a
                  displacement map, a spring model for the press, and a separate
                  answer for every control that needs the same material. That is
                  weeks of work before the first button looks right, and the
                  projects that attempt it usually ship one hero card and stop.
                </p>
                <p>
                  Here the material is already solved across twenty controls, and
                  the source sits in your repository where you can change it. For
                  a small team the saving is not the shader. It is the consistency
                  that comes from every control sharing one lens model.
                </p>
                <p>
                  It pairs with the reading on this site. The{" "}
                  <Link href="/blog/liquid-glass-design-explained-a-practical-guide">
                    practical guide to liquid glass
                  </Link>{" "}
                  covers where the language comes from, and the{" "}
                  <Link href="/blog/liquid-glass-vs-glassmorphism">
                    liquid glass and glassmorphism comparison
                  </Link>{" "}
                  explains why the plain blur falls short.{" "}
                  <Link href="/freebies/glisse">Glisse</Link> takes the same idea
                  through a React component API, so the two make a fair
                  side-by-side, and{" "}
                  <Link href="/blog/depth-in-ios-design">
                    the notes on depth in iOS design
                  </Link>{" "}
                  cover why a floating surface reads as closer than the page.
                </p>
                <p>
                  For the moment when the rest of the interface has to hold up
                  next to a lens, the{" "}
                  <Link href="/blog/glassmorphism-design-guide">
                    glassmorphism guide
                  </Link>{" "}
                  covers the lighter material, and our{" "}
                  <Link href="/freebies">open source resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> follow the same
                  ship-it-yourself pattern. Fresh screens over real photography
                  live in the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  , which is a good place to check a backdrop before you put glass
                  on it.
                </p>
                  </>
                )}

                {slug === "glisse" && (
                  <>
                <p className="blog_big-paragraph">
                  You want the interface to feel like glass, the way it does on
                  an iPhone running iOS 26. You add a translucent panel and a
                  backdrop blur, and the result reads as a grey rectangle. The
                  surface does not bend what sits behind it, the rim has no
                  light, and a card over a photo looks identical whether that
                  photo is bright or dark. Glisse closes that gap with React
                  components instead of a design brief.
                </p>

                <h2 id="what-glisse-does">What Glisse actually does</h2>
                <p>
                  Glisse is a React component library where every control is made
                  of the same material. Buttons, switches, sliders, segmented
                  controls, tab bars, toolbars, sheets, menus and sidebars all
                  render as Liquid Glass, and the material bends and frosts
                  whatever is underneath them. You install one package and import
                  a component the way you would import anything else.
                </p>
                <p>
                  The project is TypeScript, MIT licensed, and published as{" "}
                  <code>glisse</code> on npm at version 1.0.2. It has no runtime
                  dependencies of its own and asks for React 18 or newer as a
                  peer. The repository opened on 23 October 2026, passed 1,698
                  stars in six weeks, and npm records about 93,500 downloads a
                  month. The source lives at the{" "}
                  <a
                    href="https://github.com/0kzh/glisse"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Glisse repository
                  </a>
                  .
                </p>
                <p>
                  Setup is two lines, and no provider or Tailwind plugin sits
                  between them:
                </p>
                <ul>
                  <li>
                    <code>npm install glisse</code>
                  </li>
                  <li>
                    <code>
                      import &#123; Button, Switch &#125; from "glisse"
                    </code>
                  </li>
                </ul>
                <p>
                  Styles arrive with the components. Importing the package
                  inserts its stylesheet once, first in the document head, so your
                  own CSS wins any tie without a specificity fight. Under server
                  rendering you can also import <code>glisse/styles.css</code> in
                  the root layout, which gets the glass into the first paint
                  before hydration.
                </p>

                <h2 id="why-glass-needs-a-backdrop">
                  Why glass needs something behind it
                </h2>
                <p>
                  Glassmorphism on the web usually means{" "}
                  <code>backdrop-filter: blur()</code> over a semi-transparent
                  fill. That reads as glass until the page moves. The blur is
                  uniform, so it ignores the shape of the light and the depth of
                  the content behind it, and the surface never picks up an edge.
                </p>
                <p>
                  Liquid Glass does something different. It samples what sits
                  behind a surface, bends it near the rim, and paints a thin line
                  of light along the edge. That displacement is what gives the
                  material its thickness. The catch is that the effect needs
                  content worth bending. Over a flat white page it reads as a
                  faint outline, because there is nothing behind it to distort.
                </p>
                <p>
                  Glisse makes that requirement explicit. Mark the element behind
                  the glass with <code>data-glisse-backdrop</code>, and every
                  browser bends it. Leave the marker off and only Chromium bends
                  the live page, while Safari and Firefox show the frost and the
                  lit rim without the bend. On a photo, a video, a map or
                  scrolling content, the difference is the whole effect.
                </p>
                <p>
                  ☞ Put glass over something worth looking at. A hero image, a
                  gradient mesh, a chart mid-render. Glass over plain white is a
                  border with extra steps.
                </p>

                <h2 id="how-refraction-works">
                  How the refraction is calculated
                </h2>
                <p>
                  The bend is not a blur with a filter bolted on. Glisse models
                  it as light passing through a rounded bezel. A point inside the
                  glass shows what sits further in along the way in from the rim,
                  and the pull is strongest at the very edge. The band that bends
                  is three tenths of the shorter side, capped at 36 pixels, and it
                  reaches as far again into the surface as the band is wide.
                </p>
                <p>
                  Colour splits along that curve the way it does in a real lens.
                  The default dispersion is 0.6, which means red bends about 12
                  percent further than blue. That fraction is the reason the edge
                  of an iOS 26 control shows a faint colour fringe instead of a
                  clean grey falloff.
                </p>
                <p>
                  Two rendering paths do the work. When the backdrop is an image,
                  a video or a canvas, Glisse uploads it as a texture and draws
                  the whole face with a WebGL shader, so the result is identical
                  in every browser. When the backdrop is live DOM, the library
                  draws a displacement map for the surface and filters the content
                  under it, which bends only what the glass covers. Several
                  surfaces over one piece of content share a single filter.
                </p>
                <p>
                  The live DOM path has a cost worth knowing before you animate
                  it. Safari runs that filter on the CPU, at roughly 40
                  milliseconds a frame for content 1200 by 800 at 2x, so a moving
                  lens over a large element is heavy there. A still one costs
                  nothing after its first frame. Animating the glass itself, or
                  layering it over a picture, keeps the work on the GPU.
                </p>
                <p>
                  Everything visual is tunable, and nothing needs a style override
                  to change. The library exposes custom properties such as{" "}
                  <code>--lg-glass-bend</code> for how far the rim reaches,{" "}
                  <code>--lg-glass-dispersion</code> for the colour split,{" "}
                  <code>--lg-tint</code> for a colour laid over the glass, and{" "}
                  <code>--lg-fill</code> for the accent inside a control. The full
                  component reference, with a live example and the code beside
                  it, sits in the{" "}
                  <a
                    href="https://glisse.kelvinzhang.com/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Glisse documentation
                  </a>
                  .
                </p>

                <h2 id="what-ships-glisse">What ships in the package</h2>
                <p>
                  The set covers a full application shell rather than a demo
                  grid. Nineteen shipped modules, and most of them are complete
                  controls rather than primitives you finish yourself:
                </p>
                <ul>
                  <li>
                    → Form controls, with <code>Button</code>, <code>Input</code>,{" "}
                    <code>SearchField</code>, <code>Checkbox</code>,{" "}
                    <code>Switch</code>, <code>Slider</code>, <code>Stepper</code>,{" "}
                    <code>Select</code>, <code>Combobox</code> and{" "}
                    <code>RadioGroup</code>
                  </li>
                  <li>
                    → Navigation, with <code>TabBar</code>, <code>Toolbar</code>,{" "}
                    <code>Sidebar</code> and its twenty parts, plus{" "}
                    <code>SegmentedControl</code>
                  </li>
                  <li>
                    → Overlays, with <code>Sheet</code> and its snap points,{" "}
                    <code>Dialog</code>, <code>Modal</code>, <code>Menu</code> and{" "}
                    <code>ContextMenu</code>
                  </li>
                  <li>
                    → Support pieces, with <code>Progress</code>,{" "}
                    <code>Spinner</code> and <code>ScrollArea</code>
                  </li>
                  <li>
                    → The raw material, <code>Glass</code> itself, with{" "}
                    <code>regular</code> and <code>clear</code> variants and an{" "}
                    <code>interactive</code> mode that lights under the pointer
                  </li>
                </ul>
                <p>
                  Sizing is not negotiable in a useful way. Controls come in three
                  heights through <code>size</code>, at 28, 32 and 40 pixels, and
                  the docs tell you not to override them. That rule is what keeps
                  a mixed interface looking like one system instead of twelve
                  contributors agreeing on nothing.
                </p>
                <p>
                  State follows the same pattern. There is no <code>onChange</code>{" "}
                  anywhere. Controls use <code>onValueChange</code>,{" "}
                  <code>onCheckedChange</code> and <code>onOpenChange</code>, and
                  each one receives the new value rather than an event. Passing{" "}
                  <code>value</code> without the matching handler is the mistake
                  the docs warn about first.
                </p>
                <p>
                  Overlays handle their own stacking. <code>Dialog</code>,{" "}
                  <code>Sheet</code> and <code>Modal</code> open as a native{" "}
                  <code>dialog</code> element in the top layer, and the menu lists
                  portal themselves. You never give them a <code>z-index</code>,
                  which removes the class of bug where a sheet disappears behind a
                  sticky header.
                </p>
                <p>
                  There is also an agent skill, which matters if you build by
                  prompting. <code>npx skills add 0kzh/glisse</code> installs a
                  guide that teaches a coding assistant which component to reach
                  for and which mistakes to avoid, including the ones in this
                  article. The skill ships its own rules files, one of them on
                  glass and the rest on composition, styling and accessibility.
                </p>

                <h2 id="where-it-does-not-fit">Where it does not fit</h2>
                <p>
                  Three limits belong near the top rather than in a footnote. The
                  library is React only, so a Vue or Svelte project is out of
                  scope. Every control is glass, which is the whole point and also
                  the constraint, because a dense data table with forty rows of
                  glass controls is not a good interface. And the effect depends
                  on a backdrop, so an app that lives on a white canvas will look
                  like it is wearing a costume.
                </p>
                <p>
                  There is a related trap in the composition rules. Glass takes
                  its shape from <code>border-radius</code>, so a circle becomes a
                  lens and a rounded rectangle becomes a rounded pane. Faking the
                  shape with <code>clip-path</code> or a wrapper with{" "}
                  <code>overflow: hidden</code> breaks the rim, and the light along
                  the edge stops matching the corner.
                </p>
                <p>
                  Bundling is the last thing to measure. The unpacked package is
                  about 907 KB, which includes the stylesheet, the shader source
                  and every component. Your bundler keeps what you import, but a
                  strict performance budget on a marketing page deserves a check
                  before you ship a tab bar on top of it.
                </p>

                <h2 id="faq-glisse">Frequently asked questions</h2>

                <h3>Does it work with Next.js server components?</h3>
                <p>
                  Yes. The bundle is marked <code>"use client"</code>, so you can
                  import components directly in a server component tree. To get
                  the styles into the first paint before hydration, import{" "}
                  <code>glisse/styles.css</code> once in the root layout.
                </p>

                <h3>Why does the glass look flat on my page?</h3>
                <p>
                  Because nothing is behind it. Glass over a plain background has
                  no light to bend. Put it over an image, a video, a map or
                  scrolling content, and mark that element with{" "}
                  <code>data-glisse-backdrop</code> so every browser applies the
                  refraction.
                </p>

                <h3>Can I use my own brand colours?</h3>
                <p>
                  Yes, through the <code>--lg-*</code> custom properties rather
                  than by overriding component CSS. <code>--lg-tint</code> colours
                  the glass itself, <code>--lg-fill</code> sets the accent inside a
                  control, and the rest of the token set covers surfaces, edges and
                  selection.
                </p>

                <h3>Is dark mode supported?</h3>
                <p>
                  It follows the system by default. Force it with{" "}
                  <code>data-theme="light"</code> or{" "}
                  <code>data-theme="dark"</code> on any ancestor. The library
                  handles reduced transparency and increased contrast, along with
                  reduced motion, so adding your own media queries for those only
                  duplicates the work.
                </p>

                <h2 id="why-it-belongs-glisse">
                  Why it belongs in your stack
                </h2>
                <p>
                  Rebuilding this by hand means writing a displacement shader,
                  measuring a rim light off a screenshot, and then maintaining all
                  of it across three engines that each handle SVG filters
                  differently. Glisse has done that work and packaged it as
                  components that behave like React components should.
                </p>
                <p>
                  It also pairs with what we already published. If the material
                  itself is still unfamiliar, the{" "}
                  <Link href="/blog/liquid-glass-design-explained-a-practical-guide">
                    practical guide to Liquid Glass
                  </Link>{" "}
                  covers the visual language, and the{" "}
                  <Link href="/blog/liquid-glass-vs-glassmorphism">
                    comparison with glassmorphism
                  </Link>{" "}
                  explains where a plain blur falls short. The notes on{" "}
                  <Link href="/blog/depth-in-ios-design">
                    depth in iOS design
                  </Link>{" "}
                  cover why a floating card reads as closer than the screen behind
                  it. Our own{" "}
                  <Link href="/freebies/liquid-glass">Liquid Glass library</Link>{" "}
                  takes a different route with Base UI behaviour underneath, so
                  the two are worth comparing before you pick one.
                </p>
                <p>
                  For the screens that need to hold up around those controls, the
                  other <Link href="/freebies">free resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> follow the same
                  ship-it-yourself pattern.
                </p>
                  </>
                )}

                {slug === "anime-js" && (
                  <>
                <p className="blog_big-paragraph">
                  The layout is finished. Every card sits on the grid, the
                  spacing is right, and the page looks correct in a screenshot.
                  Then a visitor opens it and nothing moves, so the whole thing
                  reads like a wireframe with real text. anime.js exists for that
                  moment. It turns a static layout into motion with a few
                  readable lines of JavaScript, and more than 75,000 people have
                  starred it on GitHub.
                </p>

                <h2 id="what-anime-js-does">What anime.js actually does</h2>
                <p>
                  anime.js is an animation engine for the web, published as the
                  <code> animejs </code> package under the MIT license. You point
                  it at elements, describe the values you want them to reach,
                  and it runs the whole sequence on a single frame loop. CSS
                  properties, SVG attributes, plain HTML attributes, and ordinary
                  JavaScript objects all take the same calls, which is why one
                  library covers a loading spinner, a chart reveal, and a logo
                  draw-on without three different tools.
                </p>
                <p>
                  The numbers are current as of December 2026. Version 5.0.0
                  shipped on 1 December 2026, the package has no runtime
                  dependencies at all, and npm records about 4.9 million
                  downloads a month. The repository passed 75,000 stars, and the
                  source lives at the{" "}
                  <a
                    href="https://github.com/juliangarnier/anime"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    anime.js repository
                  </a>
                  . The author, Julian Garnier, keeps the API shape across major
                  versions and ships a migration guide for each jump.
                </p>
                <p>
                  Installation is one line, and the modern build is pure ESM:
                </p>
                <ul>
                  <li>
                    <code>npm i animejs</code>
                  </li>
                  <li>
                    <code>
                      import &#123; animate, stagger &#125; from "animejs"
                    </code>
                  </li>
                  <li>
                    <code>
                      animate(".card", &#123; y: 24, opacity: 1, delay:
                      stagger(60) &#125;)
                    </code>
                  </li>
                </ul>
                <p>
                  That third line is the whole pitch. Nine words move twenty
                  cards into place with a sixty millisecond offset between them.
                  The same call accepts <code>duration</code>, <code>loop</code>,{" "}
                  <code>alternate</code>, and any easing you name, and every
                  property is optional.
                </p>

                <h2 id="why-motion-gets-postponed">
                  Why motion ships last and gets noticed first
                </h2>
                <p>
                  Motion is the first item cut from a sprint and the first thing
                  a user feels. A dropdown that appears over 120 milliseconds
                  reads as responsive. The same dropdown appearing instantly
                  reads as cheap, even when the latency is identical. Nobody
                  files a bug about it, and everybody notices it.
                </p>
                <p>
                  The usual reason it stays cut is cost. A CSS transition handles
                  a hover state, and then the real sequence arrives: six cards
                  that arrive one after another, a number counting up, a line
                  that draws itself along a path. Each of those needs its own
                  keyframes, its own timing, and its own cleanup code. By the
                  fourth one the stylesheet has a section nobody wants to touch.
                </p>
                <p>
                  A timeline collapses that work into an object you can read.
                  You add children in order, give each a duration, and the engine
                  handles the queue. Change one number and the rest shifts with
                  it. That is the difference between animation as a feature and
                  animation as a chore.
                </p>
                <p>
                  ☞ If a motion detail only appears in the first three seconds of
                  a session, it is doing onboarding work. Treat the timing with
                  the same care as the copy.
                </p>

                <h2 id="how-the-engine-works">How the engine works</h2>
                <p>
                  Four objects cover almost everything, and each one answers a
                  different question.
                </p>
                <ul>
                  <li>
                    ❶ <code>animate()</code> moves values once. Targets can be a
                    CSS selector, a DOM node, a NodeList, or an array. Values are
                    absolute, relative, or returned by a function per target.
                  </li>
                  <li>
                    ❷ <code>createTimeline()</code> sequences several
                    animations. Position parameters decide whether a child starts
                    after the previous one, at the same time, or at an offset you
                    give in milliseconds.
                  </li>
                  <li>
                    ❸ <code>stagger()</code> distributes a delay across a group.
                    The delay can start from the first item, the centre, or a
                    grid cell, and the grid can be three dimensional when the
                    layout is.
                  </li>
                  <li>
                    ❹ <code>onScroll()</code> links a timeline to the scroll
                    position, so a page can scrub an animation instead of
                    playing it.
                  </li>
                </ul>
                <p>
                  SVG gets its own helpers, because SVG is where most web motion
                  lives and where most libraries give up. <code>svg.draw</code>{" "}
                  animates a stroke along a path the way a pen would,{" "}
                  <code>svg.morphTo</code> interpolates one path shape into
                  another, and <code>svg.motionPath</code> sends an element along
                  a curve. Text is handled by <code>splitText</code>, which breaks
                  a string into words and characters, then into lines, so a
                  headline can arrive letter by letter without extra markup.
                </p>
                <p>
                  Two more objects matter once the motion needs input.{" "}
                  <code>createAnimatable</code> returns an object whose properties
                  you set directly, which suits cursor followers and audio
                  meters. <code>createDraggable</code> adds pointer dragging with
                  velocity and snapping, plus optional bounds. Both run on the
                  same clock, so a dragged card and a fading label stay in sync.
                </p>
                <p>
                  Under all of it sits one requestAnimationFrame loop. Every
                  animation and timeline, plus every draggable, registers with the
                  same engine. A page with twenty effects still runs a single loop
                  instead of twenty competing ones.
                </p>

                <h2 id="what-version-5-changed">What version 5 changed</h2>
                <p>
                  Version 5, released at the start of December 2026, adds the
                  piece that was missing for designers. The{" "}
                  <a
                    href="https://animejs.com/editor"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Anime.js editor
                  </a>{" "}
                  reads the animation in your code, draws it as controls and a
                  timeline in the browser, and writes your adjustments back into
                  the source. You drag a keyframe, the file changes. That is a
                  different deal from a timeline you build by hand and then
                  describe to someone in a meeting.
                </p>
                <p>
                  The rest of the release is quieter and more useful day to day.
                  Springs gained <code>stretch()</code>, which makes a spring
                  settle in a given time while keeping its bounce. A{" "}
                  <code>muted</code> parameter turns value updates off while
                  keeping the timing intact, which is how you test a sequence
                  without moving anything. <code>utils.parseColor()</code> reads
                  hex, <code>rgb()</code>, <code>hsl()</code>,{" "}
                  <code>oklab()</code>, and <code>oklch()</code> strings, so
                  palette work no longer needs a converter.
                </p>
                <p>
                  The previous major release brought adapters.{" "}
                  <code>registerAdapter()</code> teaches <code>animate()</code>{" "}
                  about a target type it does not know, and an official three.js
                  adapter animates objects, materials, lights, and cameras from
                  the same API. If your product draws in WebGL, the animation
                  layer is not a separate system any more.
                </p>

                <h2 id="use-cases-anime-js">Use cases</h2>

                <h3>For a founder</h3>
                <ul>
                  <li>
                    → A landing page built from a template needs to feel
                    custom. One timeline brings the hero headline in by word,
                    lifts the product screenshot, and holds the call to action
                    for the last beat.
                  </li>
                  <li>
                    → A dashboard launches and the numbers jump from zero. A
                    counter animation over 800 milliseconds makes the first load
                    look intentional instead of broken.
                  </li>
                  <li>
                    → A pricing page has three plans and no motion designer. A
                    staggered entrance takes an afternoon and separates the page
                    from every competitor using the same layout.
                  </li>
                </ul>

                <h3>For a designer</h3>
                <ul>
                  <li>
                    → A handoff needs a motion spec. The editor turns the timing
                    into visible tracks, so the developer reads the same curve
                    you signed off on.
                  </li>
                  <li>
                    → A logo needs an animated reveal for a deck.{" "}
                    <code>svg.draw</code> traces the existing paths, so the mark
                    does not have to be redrawn for motion.
                  </li>
                  <li>
                    → A prototype in our{" "}
                    <Link href="/templates/react-ui-kit">React UI kit</Link> gets
                    a page transition that actually matches the intent, without
                    waiting on a motion library evaluation.
                  </li>
                </ul>

                <h3>For a coder</h3>
                <ul>
                  <li>
                    → A React app needs scroll linked reveals.{" "}
                    <code>onScroll()</code> plus a timeline replaces a wrapper
                    library and a hook stack.
                  </li>
                  <li>
                    → A chart library exports SVG and the client wants it
                    animated. <code>svg.morphTo</code> handles the shape change
                    between two datasets.
                  </li>
                  <li>
                    → A mobile web build stutters. One engine loop and
                    transform-only properties are a shorter fix than auditing a
                    pile of independent CSS animations.
                  </li>
                </ul>

                <h2 id="faq-anime-js">Frequently asked questions</h2>

                <h3>Does anime.js work with React and Next.js?</h3>
                <p>
                  Yes. The package is framework agnostic, so you import it inside
                  a component and pass a ref or a selector as the target. In
                  Next.js, calls that touch the DOM belong in{" "}
                  <code>useEffect</code> or in a client component, which is the
                  same rule every animation library follows.
                </p>

                <h3>How big is the bundle?</h3>
                <p>
                  The full minified bundle is about 128 KB, and you rarely ship
                  all of it. The package ships ES modules, so a bundler keeps only
                  the functions you import. A page using <code>animate</code> and{" "}
                  <code>stagger</code> carries a small fraction of that figure.
                </p>

                <h3>Can I use it in commercial work?</h3>
                <p>
                  Yes. The license is MIT, which covers paid products, client
                  work, and modification. Keep the license notice in the source
                  and nothing has to appear in your interface. The project is
                  funded by GitHub sponsors instead of a paid tier.
                </p>

                <h3>Do I still need CSS animations?</h3>
                <p>
                  For hover states and simple fades, CSS is fine and costs
                  nothing. Reach for the engine when you need a sequence, a
                  stagger across many items, a value that depends on scroll
                  position, or coordination between several elements. Mixing both
                  on one page is normal.
                </p>

                <h2 id="why-it-belongs-anime-js">
                  Why it belongs in your stack
                </h2>
                <p>
                  A product feels faster when the interface answers the click.
                  That answer is a design decision, and it needs a tool that does
                  not fight the rest of the page. anime.js covers CSS, SVG, text,
                  and canvas targets from one API, runs one loop, and adds
                  nothing to your dependency tree.
                </p>
                <p>
                  Start with one moment that matters, usually the first screen
                  or the moment a result appears. The{" "}
                  <Link href="/blog/how-to-3d-animate-scroll">
                    breakdown of scroll driven 3D animation
                  </Link>{" "}
                  shows how far a single timeline can carry a page, and the{" "}
                  <Link href="/blog/open-source-tools-digest-2026-10">
                    open source tools digest
                  </Link>{" "}
                  places it next to the rest of the stack we track. When the
                  motion is about icons rather than layout,{" "}
                  <Link href="/freebies/react-useanimations">
                    react-useanimations
                  </Link>{" "}
                  handles hover states and{" "}
                  <Link href="/freebies/amicro">Amicro</Link> collects ready-made
                  micro-interactions you can drop into a landing page.
                </p>
                <p>
                  For a designer working between Figma and code, the{" "}
                  <Link href="/code">design and code kits</Link> and the other{" "}
                  <Link href="/freebies">free resources</Link> follow the same
                  pattern of one small tool that removes a specific chore.
                </p>
                  </>
                )}

                {slug === "ramka" && (
                  <>
                <p className="blog_big-paragraph">
                  The gallery ships. Thumbnails load. A visitor taps a photo and
                  a white overlay throws the image into the middle of the screen,
                  with a close button parked in the corner. The picture opened.
                  The feel did not. That gap between opening and feeling is where
                  galleries lose people, and it is the gap Ramka was built to
                  close.
                </p>

                <h2 id="what-ramka-does">What Ramka actually does</h2>
                <p>
                  Ramka is a lightbox for React, published as{" "}
                  <code>@ramka/react</code> under the MIT license. The name is
                  Polish for &ldquo;frame&rdquo;, which is what the component
                  gives you: a frame that holds any media and gets out of the way.
                </p>
                <p>
                  The library is headless. It handles the dialog, the focus trap,
                  the gestures and the transitions, and it ships no visual style
                  at all. You compose the parts you need, name them yourself, and
                  write the CSS. The only dependencies are <code>react</code> and{" "}
                  <code>react-dom</code> at version 18 or newer, and both React
                  18.3 and React 19 are tested in CI.
                </p>
                <p>
                  Install it in one line, then import a namespace for the part you
                  are building:
                </p>
                <ul>
                  <li>
                    <code>npm i @ramka/react</code>
                  </li>
                  <li>
                    <code>{"import * as Lightbox from '@ramka/react/lightbox'"}</code>
                  </li>
                </ul>

                <h2 id="why-lightboxes-fail">Why most lightboxes feel wrong</h2>
                <p>
                  Two technical decisions cause most of the damage, and neither
                  one shows up in a screenshot.
                </p>
                <p>
                  The first is the scroll. Plenty of galleries emulate swiping by
                  translating a strip of slides with CSS transforms. It works on a
                  desktop trackpad and falls apart on a phone, because the browser
                  no longer owns the momentum. The swipe fights the finger.
                </p>
                <p>
                  The second is the opening. A lightbox that appears as a new
                  state on top of the page reads as a page change. The eye has to
                  rebuild the scene: where the photo was, where it went, what just
                  happened. Shared-element transitions fix that by keeping one
                  object on screen the whole time.
                </p>
                <p>
                  Ramka takes the honest version of both. Slides ride real CSS
                  scroll snapping, so the swipe is native because it is native.
                  The morph is a real shared-element transition rather than a
                  crossfade pretending to be one.
                </p>
                <p>
                  ☞ A lightbox is a gesture before it is a modal. Every decision
                  that treats it as a modal leaks.
                </p>

                <h2 id="how-parts-compose">How the parts compose</h2>
                <p>
                  The API follows the pattern you already know from Radix UI and
                  Base UI. Each piece has one job and you decide the order:
                  <code>Root</code>, <code>Trigger</code>, <code>Portal</code>,{" "}
                  <code>Backdrop</code>, <code>Content</code>, <code>Slides</code>,{" "}
                  <code>Slide</code>, <code>Item</code>, <code>Zoom</code>,{" "}
                  <code>Media</code>, <code>Caption</code>,{" "}
                  <code>ThumbnailGroup</code>, <code>Counter</code>,{" "}
                  <code>Previous</code>, <code>Next</code> and <code>Close</code>.
                  Nothing renders until you render it, and nothing has a color
                  until you give it one.
                </p>
                <p>
                  One detail is worth copying into your own components. Ramka
                  exports no prebuilt namespace object, because bundlers cannot
                  shake a package that hands you one. Accessing{" "}
                  <code>Lightbox.Root</code> stays statically visible to esbuild,
                  so unused parts drop out of the bundle. Destructuring the
                  namespace into local names keeps every part, which is exactly
                  the kind of quiet regression nobody notices until a bundle
                  report lands.
                </p>
                <p>
                  Since the parts carry no styling, the fastest way in is a
                  preset. A copy-paste default preset gives you a working look in
                  a few minutes, and colors and radii are tuned through documented{" "}
                  <code>--lightbox-*</code> custom properties, so your preset and
                  your tokens stay in one place.
                </p>

                <h2 id="morph-transitions">The morph that sells the click</h2>
                <p>
                  The morph is the part people notice, even if they never name it.
                  The clicked tile and the fullscreen version share an element, so
                  the browser interpolates position, size and corner radius in one
                  motion. Going back reverses it, and the photo lands exactly where
                  the visitor left it.
                </p>
                <p>
                  Anything can morph. Images, video, a 3D model and plain
                  HTML all work, which means the same component covers a product
                  gallery, a design portfolio and a screenshot viewer without a
                  second library. Browsers without the View Transitions API get a
                  clean crossfade, so the fallback is boring rather than broken.
                </p>
                <p>
                  That fallback matters more than it sounds. A transition that
                  degrades into a flash of white is worse than no transition,
                  because the visitor reads it as a bug. A crossfade reads as a
                  fade.
                </p>

                <h2 id="gestures-and-weight">
                  Gestures, and where it stops
                </h2>
                <p>
                  The gesture set is what you would expect from a native photo
                  app, and the source of a few pleasant surprises:
                </p>
                <ul>
                  <li>
                    ❶ Swipe between slides on touch, with scroll snapping doing
                    the work
                  </li>
                  <li>
                    ❷ Pinch on a touchscreen or a trackpad, double-tap to zoom,
                    and ctrl plus scroll to zoom at the cursor
                  </li>
                  <li>
                    ❸ Pan with a finger, a mouse or the arrow keys
                  </li>
                  <li>
                    ❹ Pull down, or scroll a trackpad, to dismiss
                  </li>
                  <li>
                    ❺ Tab through the controls with the focus trapped inside the
                    dialog
                  </li>
                </ul>
                <p>
                  Pull to dismiss is elastic and interruptible, and it checks the
                  zoom level and any swipe still in flight before it closes. Small
                  detail, large effect: a dismiss gesture that ignores the current
                  zoom will eat the photo the visitor was trying to inspect.
                </p>
                <p>
                  Every gesture above is documented with a live example at{" "}
                  <a
                    href="https://ramka.dev/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    ramka.dev
                  </a>
                  , where the docs run from the lightbox overview through view
                  transitions and gestures to the full API reference. Try the pull
                  gesture on a trackpad before you read the props table, because
                  the feel is the part a spec sheet cannot carry.
                </p>
                <p>
                  Weight is the other argument. There are no runtime
                  dependencies, the zoom, morph and pull engines load on demand,
                  and a full gallery ships about 19 KB gzipped up front. For a
                  component that only appears after a click, that number is the
                  difference between adding it and skipping it.
                </p>
                <p>
                  ☛ Where it stops. Ramka is pre-1.0, so pin the version. It ships
                  no user-facing copy, so{" "}
                  <code>Close</code>, <code>Previous</code>, <code>Next</code> and
                  the zoom controls arrive without an <code>aria-label</code>. Give
                  each one a label or your own visible text, or the dialog opens
                  nameless and a development warning fires. If you need a player
                  with ads, chapters and analytics hooks, keep your video platform.
                  Ramka frames media, it does not manage it.
                </p>

                <h2 id="wiring-into-react-app">
                  Wiring it into your own app
                </h2>
                <p>
                  The setup is short enough to describe as a list:
                </p>
                <ul>
                  <li>❶ Install the package and import the lightbox namespace</li>
                  <li>
                    ❷ Wrap each grid tile in a <code>Trigger</code> and pass the
                    image ref it hands back
                  </li>
                  <li>
                    ❸ Put <code>Content</code>, <code>Slides</code> and{" "}
                    <code>Zoom</code> in a portal
                  </li>
                  <li>
                    ❹ Write the CSS, or start from the preset and override the
                    variables
                  </li>
                  <li>
                    ❺ Add a label to every icon-only control before you ship
                  </li>
                </ul>
                <p>
                  Images accept <code>srcset</code> and work with{" "}
                  <code>next/image</code> out of the box, and RTL layouts are
                  handled by the component rather than by your overrides. If your
                  gallery uses a masonry grid, the trigger side is unchanged: the
                  morph starts from whatever element you point at.
                </p>
                <p>
                  Security teams get their own section in the README. The library
                  runs under a strict style policy with{" "}
                  <code>style-src 'self'</code> and{" "}
                  <code>style-src-attr 'none'</code>, with no{" "}
                  <code>unsafe-inline</code> and no nonce to configure, because its
                  styles arrive as constructed stylesheets and CSSOM writes rather
                  than markup. Every release is published from GitHub Actions with
                  npm trusted publishing, so each tarball carries a signed
                  provenance attestation, and a CycloneDX SBOM ships inside the
                  package. For a component that handles user photos, that paper
                  trail is worth more than a feature list.
                </p>
                <p>
                  The article on{" "}
                  <Link href="/blog/case-study-design-image-upload-component">
                    designing an image upload component
                  </Link>{" "}
                  covers the state model that sits on the other side of this
                  handoff, and the{" "}
                  <Link href="/blog/carousel-ui-design">
                    carousel design guide
                  </Link>{" "}
                  explains why snapping beats transform tricks for touch
                  interfaces. If your gallery sits inside a slider, the{" "}
                  <Link href="/blog/slider-ui-design">slider rules</Link> apply to
                  the same interaction budget.
                </p>

                <h2 id="faq-ramka">Frequently asked questions</h2>

                <h3>Does Ramka work in browsers without View Transitions?</h3>
                <p>
                  Yes. The morph falls back to a crossfade, and every other part,
                  including scroll snapping, zoom and pull to dismiss, keeps
                  working. Nothing in the component depends on the API being
                  present.
                </p>

                <h3>Is it a whole gallery or just the overlay?</h3>
                <p>
                  It is both, in pieces. The overlay, the slide track,
                  thumbnails, the counter and the navigation are separate parts,
                  so a single-image viewer and a hundred-photo gallery use the same
                  import with different composition.
                </p>

                <h3>Can I use it with next/image and responsive sources?</h3>
                <p>
                  Yes. The media parts take a normal image element, so{" "}
                  <code>srcset</code> and <code>next/image</code> both fit without
                  a wrapper, and the trigger passes back the ref the morph needs.
                </p>

                <h3>What does headless cost me in setup time?</h3>
                <p>
                  One styling pass. The default preset is copy-paste and close to
                  production ready, and the documented CSS variables cover the
                  rest. Expect an afternoon for a custom look, not a sprint.
                </p>

                <h2 id="why-it-belongs-ramka">
                  Why it belongs in your stack
                </h2>
                <p>
                  You already have a gallery. What you probably do not have is a
                  viewer that feels native on a phone, keeps the photo in place
                  through the transition, and ships less code than the average
                  modal wrapper. Ramka is that piece, and it is small enough to
                  try without a meeting.
                </p>
                <p>
                  Start from the GitHub repository, read the license, and point it
                  at your three most viewed images. If the morph lands, keep going.
                  When you want the grid around it to match, our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for the
                  same fast, small-team workflow.
                </p>
                  </>
                )}

                {slug === "mailcheap" && (
                  <>
                <p className="blog_big-paragraph">
                  You write an issue. You hit send. Somewhere between the draft
                  and the reader, a newsletter platform bills you for every
                  subscriber on your list, whether or not that subscriber opens
                  anything. Mailcheap moves the whole newsletter onto your own
                  Amazon SES account, so you pay for the emails you send and keep
                  the list in your own database.
                </p>

                <h2 id="what-mailcheap-does">What Mailcheap actually does</h2>
                <p>
                  Mailcheap is a self-hosted newsletter app you deploy once. It
                  holds an editor, a contact list, signup forms, unsubscribe
                  handling and a public archive. You write a campaign, send it to
                  your contacts through SES, and publish the same issue as a web
                  page. One admin runs the whole thing. No teams, no seat
                  upgrades, no plans that scale with your subscriber count.
                </p>
                <p>
                  It is a one-time open source release by Marc Lou, MIT licensed.
                  The README is direct about the trade: issues are closed and
                  setup questions go unanswered. You fork it and deploy it, then
                  make it yours. That fits a builder who prefers to own the stack
                  and read the code instead of filing a ticket.
                </p>

                <h2 id="why-subscriber-pricing-hurts">
                  Why subscriber pricing hurts as your list grows
                </h2>
                <p>
                  Managed platforms price on how many subscribers you keep. A
                  10,000-name list costs the same on the first of the month
                  whether you sent one issue or four. Your bill grows with your
                  audience, and your audience is the whole point of the work.
                </p>
                <p>
                  Amazon SES prices on what you send. The README runs the numbers
                  plainly: 10,000 readers and four issues a month is 40,000
                  emails, which lands near $4 at about $0.10 per 1,000 emails.
                  The rest of the stack has free tiers for a newsletter that size,
                  MongoDB Atlas for storage and Upstash QStash for scheduling.
                  The saving is not because the software is worse, it is because
                  the pricing follows usage instead of headcount.
                </p>
                <p>
                  ☞ The saving comes from the billing model. You pay for the
                  emails you send, so a quiet month costs less than a busy one.
                </p>

                <h2 id="how-sending-works">How sending works under the hood</h2>
                <p>
                  A send picks the audience first. Active contacts go out,
                  suppressions stay in, and the most engaged readers are ordered
                  to the front so a fresh domain warms up on people who actually
                  open. The app turns that list into one message per reader and
                  queues a QStash job for each batch of 50.
                </p>
                <p>
                  Each job hands the batch to the SES v2 API at the rate you set,
                  between 1 and 14 emails a second, and 10 by default. If bounces
                  pass 2% or complaints pass 0.08%, the job pauses the campaign on
                  its own before the next batch goes out. SES publishes its events
                  to an SNS topic, which posts them to the app. The app checks the
                  SNS signature, updates the message and the campaign stats, plus
                  the contact, then adds bounced and complaining addresses to a
                  suppression list shared by every newsletter on the install.
                </p>

                <h2 id="what-ships-in-the-box">What ships in the box</h2>
                <p>
                  The package covers the jobs a newsletter actually needs:
                </p>
                <ul>
                  <li>
                    ❶ An editor with a live email preview and slash commands, plus
                    image uploads, with Markdown and raw HTML when you want them
                  </li>
                  <li>
                    ❷ Checks before every send: subject, preview text, unsubscribe
                    link, size under Gmail&rsquo;s 100 KB clip, postal address and
                    a verified domain
                  </li>
                  <li>
                    ❸ Test emails and scheduling, plus sending in steps that start
                    with your most engaged readers
                  </li>
                  <li>
                    ❹ Several newsletters in one install, each with its own from
                    address, reply-to and postal address
                  </li>
                  <li>
                    ❺ A signup form on each archive, plus a signup API with API
                    keys
                  </li>
                  <li>
                    ❻ Confirmed opt-in per newsletter, a welcome email, and rate
                    limits on signups and the API
                  </li>
                  <li>
                    ❼ A public archive per newsletter with issue pages and a
                    sitemap, plus an author page and share images
                  </li>
                  <li>
                    ❽ A contacts view with search and status filters, plus CSV
                    import from any platform
                  </li>
                  <li>
                    ❾ A domains page that shows each SES identity&rsquo;s DKIM and
                    MAIL FROM status with the DNS records to add
                  </li>
                </ul>
                <p>
                  One Next.js app wired to MongoDB and SES runs all of it. The
                  dashboard has a single login, and the contact list never leaves
                  your database.
                </p>

                <h2 id="health-checks">
                  The health checks that keep you out of the spam folder
                </h2>
                <p>
                  Deliverability is where most self-hosted senders get burned, so
                  Mailcheap builds the guardrails in. SES publishes deliveries and
                  complaints to an SNS topic; Mailcheap verifies the SNS signature
                  before it trusts any of it.
                </p>
                <p>The guardrails worth knowing about:</p>
                <p>
                  → Suppression is shared across every newsletter, so one bad
                  address cannot be emailed twice
                </p>
                <p>
                  → A send pauses itself once complaints pass 0.08% or bounces
                  pass 2%
                </p>
                <p>
                  → Every email carries one-click unsubscribe headers per RFC 8058
                  with signed links, which Gmail and Yahoo expect from bulk
                  senders
                </p>
                <p>
                  → List cleanup is off by default and can ask readers who ignored
                  several issues whether they still want the list, then stop
                </p>
                <p>
                  Open and click tracking runs on your own domain. Clicks within
                  30 seconds of the send, or from known link scanners, do not
                  count.
                </p>

                <h2 id="setup">Setting it up in an afternoon</h2>
                <p>
                  Setup takes about an hour, and most of that hour is waiting for
                  DNS and for AWS to approve production access. Four moving parts:
                </p>
                <ul>
                  <li>❶ A MongoDB cluster holding your contacts and campaigns</li>
                  <li>
                    ❷ An SES sending domain with DKIM and a custom MAIL FROM
                    domain
                  </li>
                  <li>❸ A QStash token for background sending</li>
                  <li>❹ A host, on Vercel or any Node.js server</li>
                </ul>
                <p>
                  From there it is four values in Vercel, a verified domain in SES
                  and a QStash token. The README walks through the DNS records
                  line by line. Sending stays off until you flip{" "}
                  <code>SENDING_ENABLED</code> to <code>true</code>, so nothing
                  can leak out during setup. If you would rather not manage any of
                  it, the{" "}
                  <Link href="/blog/solo-founder-tech-stack-2026">
                    solo founder tech stack
                  </Link>{" "}
                  is a good place to see which pieces a small team runs on
                  purpose.
                </p>

                <h2 id="faq-mailcheap">Frequently asked questions</h2>
                <h3>Do I need to code to run it?</h3>
                <p>
                  No. You need to paste four values into Vercel and copy some DNS
                  records, and the README labels each one. If you can follow a
                  hosting tutorial, you can ship this. Reading code only helps
                  when you want to change how it works.
                </p>
                <h3>What does it actually cost to run?</h3>
                <p>
                  SES charges about $0.10 per 1,000 emails. MongoDB and QStash
                  have free tiers that cover a list of a few thousand readers,
                  and Vercel&rsquo;s free tier does too. The costs grow with how
                  much you send, not with how
                  many people are on your list.
                </p>
                <h3>Is my subscriber list safe?</h3>
                <p>
                  The list lives in your own MongoDB database, not on a
                  newsletter platform you do not control. Sessions and email links
                  are signed with a secret you generate, and the app ships its own
                  security document. Export the whole list to CSV whenever you
                  want.
                </p>
                <h3>Can I use Mailcheap for commercial newsletters?</h3>
                <p>
                  Yes. It is MIT licensed, so you use it for personal and
                  commercial work without paying anyone or asking permission. You
                  supply your own SES account and domain.
                </p>

                <h2 id="why-it-belongs-mailcheap">
                  Why it belongs in your stack
                </h2>
                <p>
                  When your list is the asset, owning the list matters. Mailcheap
                  gives you a newsletter that keeps contacts in your database,
                  sends on a price that tracks usage, and publishes an archive you
                  control. You trade a managed platform for a little setup and a
                  clear bill.
                </p>
                <p>
                  ☛ Everything runs as a single Next.js app. There is no per-seat
                  bill to watch, and the contact list exports to CSV on any day
                  you decide to leave.
                </p>
                <p>
                  It pairs with the reading on this site. The guide on{" "}
                  <Link href="/blog/how-to-enhance-email-security">
                    enhancing email security
                  </Link>{" "}
                  covers the authentication side, and{" "}
                  <Link href="/blog/visual-elements-in-email-marketing">
                    visual elements in email marketing
                  </Link>{" "}
                  covers the design side of the issues you will send. When you
                  have a list and no signups yet, the note on{" "}
                  <Link href="/blog/getting-your-first-startup-users">
                    getting your first startup users
                  </Link>{" "}
                  rounds out the funnel. When you want the rest of the interface
                  to match the app you send from, the other{" "}
                  <Link href="/freebies">open source code</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for the
                  same fast, solo workflow.
                </p>
                  </>
                )}

                {slug === "pdfcn" && (
                  <>
                <p className="blog_big-paragraph">
                  You shipped the SaaS. The dashboard works. Then a user clicks
                  an invoice, the browser opens a new tab, and your app loses
                  them. pdfcn closes that gap. It renders the PDF inside your
                  React app, styled like the rest of your interface, with zoom,
                  search, and page navigation already wired.
                </p>

                <h2 id="what-pdfcn-does">What pdfcn actually does</h2>
                <p>
                  pdfcn is a PDF viewer component for React. You give it a file
                  URL, and it renders the document on the page: pages scale to
                  the container, a toolbar carries zoom in and out, a search
                  field jumps to matches, and arrow keys move between pages.
                  The whole thing runs in your app instead of the browser&rsquo;s
                  default PDF tab, so the user never leaves the flow you
                  designed.
                </p>
                <p>
                  The component ships as open source under an MIT license and
                  lives on{" "}
                  <a
                    href="https://github.com/shadcn-labs/pdfcn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  . You read the code, fork it, or file an issue. The demo at{" "}
                  <a
                    href="https://www.pdfcn.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    pdfcn.dev
                  </a>{" "}
                  shows the viewer running live, so you can test the interaction
                  before you install anything.
                </p>

                <h2 id="why-pdf-in-react">
                  Why PDF in React is harder than it looks
                </h2>
                <p>
                  Every React app eventually meets a PDF. An invoice, a contract,
                  a report, a terms-of-service the lawyer insists you show
                  inline. The default answer is an iframe pointed at the file,
                  and that answer breaks the experience. The browser takes over
                  rendering, your dark mode stops applying, your design tokens
                  mean nothing, and the user gets a UI that looks bolted on
                  because it is.
                </p>
                <p>
                  The serious alternative used to be pulling in Mozilla&rsquo;s
                  PDF.js and building the viewer yourself. That path costs days.
                  You wire the canvas rendering, then the toolbar, then search,
                  then keyboard support, then mobile pinch zoom. Most solo
                  founders skip the whole thing and let the new-tab version
                  ship, and every invoice view quietly leaks session time.
                </p>

                <h2 id="shadcn-stack">Built on the shadcn stack</h2>
                <p>
                  pdfcn is assembled from shadcn/ui components, so it inherits
                  the look of the stack you probably already use. The buttons,
                  the input, the tooltip, and the dropdown are the same
                  primitives as the rest of your app. Tailwind classes control
                  the styling, which means the viewer picks up your theme
                  instead of fighting it.
                </p>
                <p>
                  That choice matters more than it sounds. A PDF viewer built on
                  its own design system forces you to override a stranger&rsquo;s
                  CSS. A viewer built on shadcn slots into the tokens you
                  already set. Dark mode works because your dark mode works. The
                  focus ring matches because the focus ring is the same
                  component. You style the viewer the way you style everything
                  else, not as a special case.
                </p>

                <h2 id="how-pdfcn-works">How it works under the hood</h2>
                <p>
                  The rendering layer is PDF.js, the same engine Firefox uses.
                  pdfcn wraps it in React components so you touch props instead
                  of canvas APIs:
                </p>
                <ul>
                  <li>❶ A document component that loads and parses the file</li>
                  <li>❷ Page components that render each sheet to canvas</li>
                  <li>❸ A toolbar with zoom, page count, and search built in</li>
                  <li>
                    ❹ Keyboard navigation, so arrows and escape behave as users
                    expect
                  </li>
                </ul>
                <p>
                  You install the package, import the viewer, and pass a source.
                  The library handles the parsing workers, the render loop, and
                  the resize observer that keeps pages sharp when the container
                  changes size. You write one line of JSX. It handles the rest.
                </p>

                <h2 id="wiring-into-ai-app-pdfcn">
                  Wiring it into an AI-built app
                </h2>
                <p>
                  If your product came out of an AI assistant, pdfcn fits the
                  workflow. The component is plain React with TypeScript types,
                  so the model reads the API surface cleanly and generates
                  working integration code on the first pass.
                </p>
                <p>
                  Ask your assistant to add pdfcn, point it at the invoice route
                  or the contract modal, and describe the chrome you want around
                  the viewer. The model writes the wrapper. You review the
                  spacing. The PDF stops being the screen that breaks your
                  design system, and you did not spend a weekend on canvas
                  rendering to get there.
                </p>

                <h2 id="open-source-pdfcn">Free, open source, no lock-in</h2>
                <p>
                  pdfcn is free and MIT-licensed. The code is on GitHub, the
                  issues are public, and the rendering happens in your own app.
                  There is no vendor account, no API key, no usage quota, and no
                  hosted viewer that could change its pricing next quarter.
                </p>
                <p>
                  That independence matters for documents. An invoice viewer
                  that phones home to a third party is a privacy problem waiting
                  for a lawyer to notice. A viewer that renders locally, from
                  code you can read, is one less question in the security
                  review.
                </p>

                <h2 id="why-it-belongs-pdfcn">Why it belongs in your stack</h2>
                <p>
                  You care about session time. Every new tab is a chance the
                  user does not come back. pdfcn keeps the document inside your
                  app, styled like your app, for the price of one install and a
                  few lines of JSX.
                </p>
                <p>
                  For a solo founder shipping with AI, that is a rare trade: a
                  real PDF viewer without the weekend of PDF.js plumbing. Grab
                  the code, point it at your invoice route, and keep the user in
                  the flow. When you want the screens around that viewer to
                  look sharp, our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> cover the same
                  fast, ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "m3e-canvas" && (
                  <>
                <p className="blog_big-paragraph">
                  You prompt an AI to build an Android screen. It hands you back
                  generic Material components that look nothing like the app in
                  your head. M3E Canvas fixes the gap. You lay out the interface
                  visually, then hand the model a prompt that already knows what
                  you want.
                </p>

                <h2 id="what-m3e-canvas-does">What M3E Canvas actually does</h2>
                <p>
                  M3E Canvas is a web tool for assembling Material 3 Expressive
                  interfaces. You drag real components onto a canvas: buttons,
                  FABs, navigation bars, cards, list items. You arrange them the
                  way you want the screen to look. The tool reads that layout and
                  writes a structured prompt you can paste straight into an AI
                  coding assistant.
                </p>
                <p>
                  It runs in the browser. Nothing to install, no account, no
                  build step. Open the{" "}
                  <a
                    href="https://lnkiai.github.io/m3e-canvas/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    live M3E Canvas tool
                  </a>
                  , assemble a screen, copy the prompt. The code lives on{" "}
                  <a
                    href="https://github.com/lnkiai/m3e-canvas"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>{" "}
                  under an open source license, so you can read it, fork it, or
                  file an issue.
                </p>

                <h2 id="material-3-expressive">
                  Why Material 3 Expressive matters
                </h2>
                <p>
                  Material 3 Expressive is Google&rsquo;s latest evolution of
                  Material Design. It leans into bigger shapes, bolder color, and
                  motion that reacts to touch. The{" "}
                  <a
                    href="https://m3.material.io"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Material 3 guidelines
                  </a>{" "}
                  cover the rules, and they run long. Reading them is one thing.
                  Getting an AI to honor them in generated code is another.
                </p>
                <p>
                  Here is the problem M3E Canvas solves. When you ask a model for
                  a Material screen in plain words, it averages out. You get the
                  safe defaults: a stock app bar, a flat button, spacing that
                  ignores the spec. The expressive part, the reason M3 looks
                  current, goes missing. By building the layout in the tool first,
                  you pin down the exact components and states, and the prompt
                  carries that intent instead of leaving it to chance.
                </p>

                <h2 id="how-prompt-works">How the prompt export works</h2>
                <p>
                  The canvas keeps a live model of your screen. Every component
                  you place has a type, a role, and a position. When you hit
                  export, the tool serializes all of that into text a language
                  model reads well:
                </p>
                <ul>
                  <li>
                    ❶ The components on screen and their Material 3 names
                  </li>
                  <li>
                    ❷ How they stack, so the AI knows the layout order
                  </li>
                  <li>
                    ❸ Enough structure for the model to write real Compose code
                  </li>
                </ul>
                <p>
                  You copy that block and paste it into your assistant. The prompt
                  does the describing for you, so you skip the part where you try
                  to explain a visual layout in a paragraph of English and hope
                  the model guesses right.
                </p>

                <h2 id="vibe-coding">Fitting it into vibe coding</h2>
                <p>
                  Vibe coding is building software by prompting instead of typing
                  every line. It works until the interface gets specific. Layout
                  is the exact thing plain language handles badly. &ldquo;Put the
                  favorite button next to share, then a list of three items with
                  icons&rdquo; turns into a guessing game the moment the screen
                  has more than two elements.
                </p>
                <p>
                  M3E Canvas gives that workflow a visual front end. You do the
                  layout by eye, where eyes are good, and let the tool translate
                  it into words, where words are precise. The AI still writes the
                  code. You just stop fighting it over where things go.
                </p>

                <h2 id="what-you-build">What you can build with it</h2>
                <p>
                  The tool targets Android app screens, and the component set
                  reflects that:
                </p>
                <ul>
                  <li>❶ Home screens with a navigation bar and FAB</li>
                  <li>❷ List and detail views built from Material cards</li>
                  <li>❸ Settings pages with switches and list items</li>
                  <li>❹ Onboarding flows that string several screens together</li>
                </ul>
                <p>
                  If you are prototyping an Android app and want it to look like
                  it belongs on a 2026 phone rather than a 2019 one, this is a
                  fast way to get there without memorizing the spec.
                </p>

                <h2 id="open-source">Free, open source, no lock-in</h2>
                <p>
                  M3E Canvas is free and open source. The prompt it produces is
                  plain text you own. There is no paid tier gating the export, no
                  runtime you have to keep installed, and no vendor sitting
                  between you and your code. If the project ever stalls, the
                  source is on GitHub and you can carry it forward yourself.
                </p>
                <p>
                  That independence is the point. A tool that hands you portable
                  output and then gets out of the way earns a spot in your
                  workflow. One that traps your work behind a login does not.
                </p>

                <h2 id="why-it-belongs-m3e">Why it belongs in your workflow</h2>
                <p>
                  You want Android screens that look current, and you want them
                  fast. M3E Canvas gives you a visual way to lay out Material 3
                  Expressive components and a prompt that carries your intent into
                  the AI. Build the screen, copy the prompt, let the model write
                  the code.
                </p>
                <p>
                  For a solo builder shipping with AI, that saves the slow part:
                  explaining a layout in words. When you want reference designs
                  for the screens you assemble, our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> cover the same
                  mobile-first, ship-fast workflow.
                </p>
                  </>
                )}

                {slug === "amicro" && (
                  <>
                <p className="blog_big-paragraph">
                  A page can be correct and still feel dead. The layout works,
                  the copy is fine, the buttons are where they should be. It
                  still reads as a template because nothing responds when you
                  touch it. Amicro is a set of ready-made micro-interactions
                  that fixes that feeling in an afternoon.
                </p>

                <h2 id="what-amicro-does">What Amicro actually does</h2>
                <p>
                  Amicro is an open source collection of micro-interactions for
                  the web. Each one is a small, self-contained piece of motion:
                  a button that glows under the cursor, a card that lifts on
                  hover, a heading that slides into place when you scroll to it,
                  a cursor that stays glued to a magnetic element. You pick the
                  effect you want, copy the snippet, and drop it into the page
                  you already have.
                </p>
                <p>
                  There is no framework to adopt and no build step to add. The
                  effects run on CSS and a little vanilla JavaScript, so they
                  work inside a Next.js app, a plain HTML file, a Webflow
                  export, or whatever your AI assistant generated last week.
                  The code lives on{" "}
                  <a
                    href="https://github.com/Subhan-code/Amicro--Micro-transitions-"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>{" "}
                  and every effect has a live preview at{" "}
                  <a
                    href="https://amicro.vercel.app/mono-charts"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    amicro.vercel.app
                  </a>
                  , so you can test the motion before you commit to it.
                </p>

                <h2 id="why-micro-interactions-matter">
                  Why micro-interactions decide how a page feels
                </h2>
                <p>
                  Micro-interactions are the small responses a page gives back
                  when someone acts on it. A button darkens as the cursor
                  reaches it. A form field glows when it takes focus. A section
                  fades up as it enters the viewport. None of them change what
                  the product does. All of them change whether it feels alive or
                  inert.
                </p>
                <p>
                  The difference shows up in how much people trust the page.
                  Motion signals that the interface heard the click, that the
                  state changed, that the thing under the cursor is the thing
                  you meant to press. A page with none of that feels broken in a
                  way users cannot name. They do not file a bug. They just leave.
                </p>
                <p>
                  Most designers know this. The reason micro-interactions still
                  get skipped is cost. Writing them by hand means touching
                  requestAnimationFrame, transition timing, and reduced-motion
                  fallbacks for every small effect. Amicro removes that cost by
                  handing you the effects already written.
                </p>

                <h2 id="what-ships-in-the-box">What ships in the box</h2>
                <p>
                  The collection covers the effects landing pages reach for
                  most:
                </p>
                <ul>
                  <li>
                    ❶ Hover states that glow, lift, or tilt a card as the cursor
                    passes over it
                  </li>
                  <li>
                    ❷ Magnetic buttons that pull toward the pointer and snap
                    back when it leaves
                  </li>
                  <li>
                    ❸ Scroll reveals that fade and slide content into view as it
                    enters the viewport
                  </li>
                  <li>
                    ❹ Text effects that animate a headline on load or on hover
                  </li>
                  <li>
                    ❺ Cursor effects that add a soft trail or a blending dot on
                    desktop
                  </li>
                </ul>
                <p>
                  Each effect is isolated. You take the one you need and leave
                  the rest. Nothing pulls in a shared runtime, and removing an
                  effect is as easy as deleting the snippet you pasted.
                </p>

                <h2 id="how-to-add-one">How to add one in five minutes</h2>
                <p>
                  The workflow is short enough to do between two other tasks:
                </p>
                <ul>
                  <li>
                    ❶ Open the live demo and find the effect that fits the
                    section you have in mind
                  </li>
                  <li>❷ Copy the HTML, the CSS, and the small script for that effect</li>
                  <li>
                    ❸ Paste them into your component and point the class names at
                    your own elements
                  </li>
                  <li>
                    ❹ Adjust the timing values until the motion matches the pace
                    of the rest of the page
                  </li>
                </ul>
                <p>
                  If you build with an AI assistant, the snippet is also the
                  prompt. Paste the effect into the chat, describe which element
                  it should wrap, and let the model do the wiring. The effect is
                  plain <code>CSS</code> and <code>JS</code>, so the assistant
                  reads it cleanly and generates working code on the first pass.
                </p>

                <h2 id="motion-without-bloat">Motion without the performance tax</h2>
                <p>
                  The usual objection to adding motion is weight. Animation
                  libraries can drag in hundreds of kilobytes and a render loop
                  that runs on every frame. Amicro avoids that by staying close
                  to the platform.
                </p>
                <p>
                  The effects lean on CSS transitions and transforms, which the
                  browser can hand to the GPU. The JavaScript is limited to the
                  few cases where a pointer position or a scroll threshold has to
                  be read. When a section is off screen, nothing runs. On a
                  mid-range phone the page keeps its scroll speed, and the motion
                  still reads as smooth.
                </p>

                <h2 id="accessible-by-default">Accessible by default</h2>
                <p>
                  Motion is not welcome for everyone. Some people get dizzy from
                  parallax and large movement, and their operating system already
                  tells your page to tone it down. A good micro-interaction
                  respects that signal.
                </p>
                <p>
                  Amicro checks the <code>prefers-reduced-motion</code> setting
                  before it animates. When a visitor has that preference on, the
                  effects fall back to a static state instead of playing. The
                  page still looks finished. It just stops moving. That check is
                  built into the snippets, so you do not have to remember it for
                  each one you paste.
                </p>

                <h2 id="faq-amicro">Frequently asked questions</h2>
                <h3>Do I need React to use Amicro?</h3>
                <p>
                  No. The effects are plain CSS and vanilla JavaScript. React,
                  Vue, and Next.js projects can use them, and so can a static
                  HTML page. You paste the snippet wherever the element lives.
                </p>
                <h3>Will the effects slow my page down?</h3>
                <p>
                  They use CSS transitions and transforms, so the browser can
                  offload the work to the GPU. Most effects only run while the
                  element is on screen and interacting. The heavier cursor
                  effects are desktop-only by design.
                </p>
                <h3>Can I mix several effects on one page?</h3>
                <p>
                  Yes. Each effect is independent and scoped to the element you
                  apply it to. Add as many as the page can carry without
                  competing. A good rule is one motion idea per section.
                </p>
                <h3>Is it really free?</h3>
                <p>
                  Yes. The code is open source on GitHub. You read it, fork it,
                  and ship it in personal or commercial work without a license
                  fee.
                </p>

                <h2 id="why-it-belongs-amicro">Why it belongs in your build</h2>
                <p>
                  You want the page to feel designed, not generated. Amicro gets
                  you there by giving the interface a set of small, believable
                  responses that cost almost nothing to add. Grab the effect that
                  fits, paste it, tune the timing, and watch the page stop
                  feeling flat.
                </p>
                <p>
                  For a solo builder shipping fast with AI, that is the useful
                  part: real motion without writing animation code from scratch.
                  When you want the static design underneath that motion to hold
                  up, our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  the same ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "runeicons" && (
                  <>
                <p className="blog_big-paragraph">
                  Icons are the smallest elements on the screen and the fastest
                  way to make a product look unfinished. Pull a set from three
                  different sources and the mismatch shows before anyone reads a
                  word. RuneIcons gives you one open source set to draw from, so
                  the whole interface keeps the same line weight and the same
                  rhythm.
                </p>

                <h2 id="what-runeicons-does">What RuneIcons actually does</h2>
                <p>
                  RuneIcons is an open source icon library built for modern
                  interfaces. It ships a large collection of clean SVG icons you
                  can browse, search, and copy straight into your project. Every
                  icon is drawn to a shared grid with a consistent stroke and
                  corner radius, so picking any two of them side by side still
                  looks like one family.
                </p>
                <p>
                  The set lives at{" "}
                  <a
                    href="https://www.runeicons.com/icons"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    runeicons.com
                  </a>
                  , where you can filter the collection and preview each icon at
                  the size you plan to use. The source is on{" "}
                  <a
                    href="https://github.com/Nexvyn/runeicons"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  , so you can read how the icons are built, open an issue, or
                  fork the set and grow it for your own product.
                </p>

                <h2 id="why-icon-consistency">
                  Why icon consistency decides the whole interface
                </h2>
                <p>
                  Icons carry more visual weight than people expect. They sit
                  next to your labels, inside your buttons, and along your
                  navigation, and they repeat on almost every screen. When those
                  icons come from different sets, the eye catches the small
                  differences: a stroke that is slightly heavier, a corner that
                  is sharper, a shape that leans the other way. The screen reads
                  as assembled rather than designed.
                </p>
                <p>
                  Fixing that by hand is slow. You open each icon, adjust the
                  grid, redraw the paths that do not match, then repeat for every
                  size you support. Most teams skip the cleanup and live with the
                  mismatch. A single consistent set removes that chore at the
                  source, because the icons already agree with each other.
                </p>

                <h2 id="what-is-inside">What is inside the set</h2>
                <p>
                  The collection covers the categories a product interface
                  actually needs:
                </p>
                <ul>
                  <li>❶ Navigation and directional arrows</li>
                  <li>❷ Interface actions like edit, copy, delete, and share</li>
                  <li>❸ Media controls for play, pause, and volume</li>
                  <li>❹ Communication icons for mail, chat, and notifications</li>
                  <li>❺ File, folder, and document symbols</li>
                  <li>❻ Commerce and finance marks for carts, cards, and pricing</li>
                </ul>
                <p>
                  Each icon comes as an SVG, which means you can scale it to any
                  size without losing sharpness, recolor it with a single CSS
                  property, and drop it into any stack that renders markup.
                </p>

                <h2 id="how-to-use-icons">
                  How to get the icons into your project
                </h2>
                <p>
                  The path from the site to your code is short:
                </p>
                <ul>
                  <li>
                    ❶ Open the gallery and search for the concept you need, such
                    as &ldquo;settings&rdquo; or &ldquo;upload&rdquo;
                  </li>
                  <li>❷ Copy the SVG or grab the file from the repository</li>
                  <li>
                    ❸ Paste it into your component and set the color and size
                    with your own classes
                  </li>
                </ul>
                <p>
                  The icons are plain <code>SVG</code>, so they work as inline
                  markup, as the source of an image tag, or as a sprite
                  you reference by id. If you build with an AI assistant, paste
                  the SVG into the chat and describe where it belongs. The model
                  reads the path data cleanly and places it without extra setup.
                </p>

                <h2 id="icons-in-figma-and-code">
                  One set across Figma and code
                </h2>
                <p>
                  The gap between design and build shows up worst in icons. A
                  designer places one set in Figma, an engineer pulls a different
                  set from a package, and the shipped screen quietly differs from
                  the file. Nobody notices until the review.
                </p>
                <p>
                  Because RuneIcons ships raw SVG, the same file can sit in your
                  design file and your codebase. The designer drags the icon onto
                  the artboard. The engineer pastes the same path into the
                  component. What you approved is what ships, which removes a
                  whole class of review comments.
                </p>

                <h2 id="licensing-and-customization">
                  Licensing and customization
                </h2>
                <p>
                  The set is open source and free to use. You can ship it in
                  personal and commercial work, modify the icons to fit your
                  brand, and keep the changes you make. There is no account to
                  create and no attribution requirement forced onto your UI.
                </p>
                <p>
                  Customization stays simple because the icons are plain vector
                  files. Change the stroke width, soften a corner, or adjust the
                  color to match your tokens. Nothing is locked behind a
                  proprietary editor, and the source stays readable if you want
                  to understand how an icon was drawn.
                </p>

                <h2 id="faq-runeicons">Frequently asked questions</h2>
                <h3>Can I use RuneIcons in commercial projects?</h3>
                <p>
                  Yes. The set is open source, so you can use it in client work
                  and paid products. The license file in the repository spells out
                  the exact terms.
                </p>
                <h3>Do the icons work outside Figma?</h3>
                <p>
                  They do. Every icon is an SVG file, so it renders in any
                  browser, in React and Vue components, and in static HTML. Figma
                  is just one place you can use them.
                </p>
                <h3>Can I change the color and size?</h3>
                <p>
                  Yes. Set the size with width and height, and the color with the
                  fill or stroke property. Inline SVGs also inherit the text color
                  of their parent, which keeps them in step with your theme.
                </p>
                <h3>Is the collection still growing?</h3>
                <p>
                  It is open source, so the set grows as contributors add icons.
                  You can follow the repository to see new additions, or open an
                  issue to request a specific symbol.
                </p>

                <h2 id="why-it-belongs-runeicons">Why it belongs in your stack</h2>
                <p>
                  You want the interface to look deliberate, and icons are where
                  that impression is won or lost. RuneIcons hands you a single
                  consistent set in a format that fits both the design file and
                  the codebase, with no license fee and no account.
                </p>
                <p>
                  For a solo builder shipping fast with AI, that saves the slow
                  part: hunting for icons and fixing the mismatches after the
                  fact. Grab the set, keep one source of truth, and let the small
                  elements finally match. When you want the screens around those
                  icons to look sharp, our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for the
                  same ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "sfinterface-numbers" && (
                  <>
                <p className="blog_big-paragraph">
                  Your dashboard polls an API every ten seconds. Revenue ticks
                  from 1,204 to 1,251. Or rather, it blinks. The old figure
                  vanishes, the new one appears, and the change slides past your
                  eye. @sfinterface/numbers turns that swap into motion, so the
                  column you were watching rolls to its next value while you
                  watch it happen.
                </p>

                <h2 id="what-sfinterface-numbers-does">
                  What @sfinterface/numbers does
                </h2>
                <p>
                  @sfinterface/numbers is a React component that renders numbers
                  the way a mechanical counter does. Each digit sits in its own
                  column, and each column is a strip of digits behind a window.
                  When the value changes, only the columns whose digit actually
                  moved turn. Add one to 1,204 and a single wheel goes round. Add
                  forty-seven and three do, each by a different distance, on the
                  same clock.
                </p>
                <p>
                  The install is two imports and a value:
                </p>
                <ul>
                  <li>
                    <code>npm i @sfinterface/numbers</code>
                  </li>
                  <li>
                    <code>
                      import &#123; Numbers &#125; from
                      "@sfinterface/numbers"
                    </code>
                  </li>
                  <li>
                    <code>import "@sfinterface/numbers/styles.css"</code>
                  </li>
                  <li>
                    <code>{"<Numbers value={count} />"}</code>
                  </li>
                </ul>
                <p>
                  It comes from The San Francisco Interface and ships on its own,
                  apart from the rest of that library. The source lives on{" "}
                  <a
                    href="https://github.com/wherescz/sfinterface-numbers"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  , and the full prop reference with a playground sits at{" "}
                  <a
                    href="https://numbers.sfinterface.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    numbers.sfinterface.com
                  </a>
                  . Both are open, so you can read the code, test the motion, or
                  file an issue before you commit to anything.
                </p>

                <h2 id="why-static-numbers-feel-dead">
                  Why a number that jumps feels broken
                </h2>
                <p>
                  Counters are everywhere in a product: revenue, users, stock,
                  cart totals, likes, progress. They update on almost every screen
                  that shows live data. Most of them update by replacing the old
                  figure with the new one in a single frame, and that hard cut
                  hides the one thing the reader wants to know. Did it go up or
                  down, and by how much?
                </p>
                <p>
                  Motion answers that question without a label. A wheel that
                  turns forward reads as an increase. A wheel that turns back
                  reads as a loss. The direction of the movement carries the
                  meaning, which is why a rolling figure feels alive and a blinking
                  one feels like a glitch.
                </p>
                <p>
                  The usual fix is an animated counter written by hand. You
                  lerp a number from the old value to the new one and re-render
                  sixty times a second. It works until the figure has a currency
                  symbol, a thousands separator, or a locale that puts the decimal
                  comma in a different place. Then you are writing number
                  formatting on top of animation, and both are now your problem.
                  If you have fought that before, the notes in our{" "}
                  <Link href="/blog/dashboard-ui-design">
                    dashboard UI design guide
                  </Link>{" "}
                  cover where live figures tend to break layouts.
                </p>

                <h2 id="how-the-columns-work">How the columns work</h2>
                <p>
                  The geometry is worth understanding because it explains why the
                  component stays light. A column is a strip of thirty digits
                  behind a window one cell tall. That is each digit 0 to 9,
                  repeated three times, so the strip can roll in either direction
                  without hitting an end. Turning a column means moving the strip
                  three cells. The window does not move. It is where it always was.
                </p>
                <p>
                  The window is slightly taller than the glyph, and the extra
                  space at each end is the bleed. The veil lives in that overhang,
                  and two props shape it. <code>fade</code> sets how far into the
                  overhang a digit dissolves. <code>softness</code> sets the shape
                  of that dissolve, from a crisp edge that lets go quickly to an
                  even ramp with no knee in it. While a column turns, the fade
                  deepens, so the passing digits go ghostly and settle back when
                  the roll stops.
                </p>
                <p>
                  The turning direction follows the number. Counting up out of 9
                  goes forward to 0, the way an odometer does, rather than
                  rewinding through eight digits. Set <code>trend</code> to{" "}
                  <code>up</code> or <code>down</code> when you want to force the
                  reading, and leave it on <code>auto</code> when you want the
                  component to decide from the values.
                </p>

                <h2 id="formatting-with-intl">
                  Formatting comes from Intl
                </h2>
                <p>
                  The component does not format numbers itself. It hands the value
                  to{" "}
                  <a
                    href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Intl.NumberFormat
                  </a>
                  , the browser API that already knows about currencies,
                  percentages, compact notation, numbering systems, and every
                  locale. You pass the standard options and the platform does the
                  work:
                </p>
                <ul>
                  <li>
                    Currency:{" "}
                    <code>
                      {'<Numbers value={1125.64} format={{ style: "currency", currency: "USD" }} />'}
                    </code>
                  </li>
                  <li>
                    Percent:{" "}
                    <code>
                      {'<Numbers value={0.0241} format={{ style: "percent", maximumFractionDigits: 2 }} />'}
                    </code>
                  </li>
                  <li>
                    Compact:{" "}
                    <code>
                      {'<Numbers value={48200} format={{ notation: "compact" }} locale="en-GB" />'}
                    </code>
                  </li>
                </ul>
                <p>
                  That choice removes a whole class of bugs. The separators, the
                  symbol placement, and the rounding rules come from the platform
                  instead of from a formatter you have to maintain. Change the{" "}
                  <code>locale</code> prop and the readout follows the reader
                  rather than the developer.
                </p>

                <h2 id="five-transitions">Five transitions, one prop</h2>
                <p>
                  The motion is a single prop with five values, so you can match
                  the feel of the number to the product:
                </p>
                <ul>
                  <li>
                    ❶ <code>roll</code> turns the strip through every digit on
                    the way, the classic counter
                  </li>
                  <li>
                    ❷ <code>tick</code> slides the old digit out and the new one
                    in, quieter and more medical
                  </li>
                  <li>
                    ❸ <code>blur</code> dissolves the digit in place, defocused,
                    good for live data that should feel soft
                  </li>
                  <li>
                    ❹ <code>flip</code> turns the digit over like a split-flap
                    board, which reads as arrivals and departures
                  </li>
                  <li>
                    ❺ <code>scale</code> shrinks the old digit away and grows the
                    new one, the lightest of the five
                  </li>
                </ul>
                <p>
                  <code>duration</code> controls the clock in milliseconds and
                  defaults to 520. <code>blur</code> is a boolean you can switch
                  off when the smear feels like too much. <code>prefix</code> and{" "}
                  <code>suffix</code> take any node, so a currency symbol, a
                  percent sign, or an icon sits beside the digits. Because the box
                  is one inline box, the affix travels with the number as it gains
                  a column or loses one instead of staying put while the digits
                  shift underneath it.
                </p>

                <h2 id="theming-and-inheritance">
                  Theming and inherited type
                </h2>
                <p>
                  The stylesheet describes motion and geometry and nothing else.
                  It does not set a font, a size, a weight, a colour, or letter
                  spacing. All of that is inherited from wherever you drop the
                  component, so a readout inside a heading is the heading&rsquo;s
                  type, and the same component in a table cell takes the
                  table&rsquo;s type. You do not restyle a widget to make it fit.
                </p>
                <p>
                  When you do want to change the motion, every value is a CSS
                  custom property. Set one on <code>:root</code>, on a wrapper, or
                  inline. The tokens include{" "}
                  <code>--sfi-numbers-roll</code> for how long a column takes to
                  turn, <code>--sfi-numbers-exit</code> for how long a leaving
                  column takes to go, <code>--sfi-numbers-cell</code> for the
                  pitch the digits stack at, and{" "}
                  <code>--sfi-numbers-ease</code> for the curve a column turns on.
                  The stylesheet ships in one <code>@layer arc</code>, below your
                  own rules, so a class of yours wins over the component without{" "}
                  <code>!important</code>.
                </p>

                <h2 id="accessible-by-default">Accessible by default</h2>
                <p>
                  A rolling digit is a visual trick, and visual tricks need a
                  fallback. The digits in @sfinterface/numbers are marked{" "}
                  <code>aria-hidden</code>, and one formatted string sits behind
                  them. A screen reader announces one thousand two hundred and
                  four, the number as a person would say it, instead of reading
                  twelve glyphs one at a time. The animation is decoration. The
                  value is the content.
                </p>
                <p>
                  Motion follows{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    the accessibility guidance on animation from interaction
                  </a>
                  . When the operating system reports{" "}
                  <code>prefers-reduced-motion: reduce</code>, the columns do not
                  turn, blur, or fade. The number changes and nothing moves, which
                  is the behavior a reader who asked for less motion expects.
                </p>
                <p>
                  Server rendering is handled too. The component renders the
                  formatted value into the markup on the server, so the first
                  paint shows the real figure. There is no empty box, no
                  placeholder width to reserve, and no hydration guard to write.
                  The package requires React 18 or 19, carries no dependencies,
                  and ships its own types.
                </p>

                <h2 id="faq-sfinterface-numbers">
                  Frequently asked questions
                </h2>
                <h3>How do I animate a number in React without a chart library?</h3>
                <p>
                  You install the package, import the stylesheet, and pass your
                  value as a prop. The component handles the columns, the timing,
                  and the formatting. You do not write a timer, a requestAnimationFrame
                  loop, or a formatter. If you only need one figure to count up,
                  this is less code than a custom hook.
                </p>
                <h3>Does it support currency, percentages, and compact notation?</h3>
                <p>
                  Yes. Formatting runs through Intl.NumberFormat, so you pass the
                  standard options for style, currency, and notation, plus a locale.
                  That covers currency symbols, percent signs, compact values like
                  48K, and the separators each locale uses.
                </p>
                <h3>Will it work in a Next.js app with server rendering?</h3>
                <p>
                  It will. The component is SSR ready and renders the formatted
                  value into the markup, so the number shows on first paint. It
                  supports React 18 and 19, and it has no runtime dependencies to
                  fight over.
                </p>
                <h3>What happens for users who prefer reduced motion?</h3>
                <p>
                  The component reads the reduced-motion preference and stops the
                  animation. The value still updates, it just arrives without the
                  roll, blur, or fade. The digits also stay hidden from screen
                  readers, which read the number as a single formatted string.
                </p>
                <h3>How large is the package and is it free?</h3>
                <p>
                  It weighs about 13 kB and pulls in nothing else. It is MIT
                  licensed, so you can use it in personal and commercial work.
                  Version 0.3.4 is current, and the changelog notes that the props
                  and motion are still being settled, so pin an exact version if
                  you need the behavior to hold still.
                </p>

                <h2 id="why-it-belongs-numbers">
                  Why it belongs in your stack
                </h2>
                <p>
                  You care about the moment a figure changes, because that is the
                  moment the reader looks. A number that rolls tells them the
                  direction and the size of the change in one gesture. A number
                  that blinks makes them check the previous screen to be sure.
                  That difference repeats on every live screen you ship.
                </p>
                <p>
                  For a solo builder shipping fast, the trade is clean: one small
                  component, no dependencies, formatting from the platform, and
                  motion that already respects the accessibility settings. Grab
                  the package, point it at your revenue or user count, and let the
                  figure move the way the data did. When you want the dashboard
                  around that figure to look deliberate, our{" "}
                  <Link href="/templates/orion">Orion charts UI kit</Link> and the
                  rest of the <Link href="/code">design and code kits</Link> are
                  built for the same workflow. If you are still wiring the screen
                  the number lives on, the guide on{" "}
                  <Link href="/blog/how-to-study-saas-dashboard-in-the-ai-era">
                    studying a SaaS dashboard in the AI era
                  </Link>{" "}
                  is a useful starting point.
                </p>
                  </>
                )}

                {slug === "fsearch" && (
                  <>
                <p className="blog_big-paragraph">
                  Spotlight finds the app. It rarely finds the file you half
                  remember from six months ago, and it does not search inside
                  anything unless the indexer already decided you cared. fsearch
                  is a small Rust tool that indexes the whole disk once and then
                  answers name and content queries in about a millisecond.
                </p>

                <h2 id="what-fsearch-does">What fsearch actually does</h2>
                <p>
                  fsearch indexes every file and folder on your Mac, then answers
                  queries against that index. It matches names with fuzziness, so
                  a typo does not kill the search, and it searches inside text
                  files through a trigram index. You drive it from the terminal
                  as a CLI, and the same engine ships as a Rust crate you can link
                  into your own project.
                </p>
                <p>
                  The author built it for one machine and reported the numbers
                  honestly. On an M4 Max with 7.7 million files on disk, a
                  whole-disk name search lands at p50 1.3 ms, content search at
                  p50 9 ms, and a new or renamed file shows up in about 0.1 s. The
                  first crawl takes around 20 s, once. The daemon holds between 30
                  and 135 MB of memory. Those are the author&rsquo;s figures from
                  the README, measured on one disk, so treat them as a strong
                  signal and not a promise for every Mac.
                </p>

                <h2 id="why-spotlight-falls-short">
                  Why Spotlight leaves gaps on a full disk
                </h2>
                <p>
                  Spotlight is built for launching apps and surfacing a few
                  document types. It respects the folders Apple marks private, and
                  it leaves plenty of developer directories out of reach. The
                  result is a search that works until you need it most, when the
                  file is inside a node_modules tree or a build folder you named
                  badly last spring.
                </p>
                <p>
                  fsearch takes the opposite stance. With Full Disk Access it
                  indexes everything it can reach. The README is upfront about the
                  trade: it skips some file types and the build and vendor
                  folders, which is why its competitor scans roughly 9% more file
                  contents. You trade a little coverage for speed and a small
                  memory footprint.
                </p>
                <ul>
                  <li>
                    ❶ Name search across the whole disk, past the apps and
                    documents other indexers watch
                  </li>
                  <li>
                    ❷ Fuzzy matching that still finds the file when you misspell
                    it
                  </li>
                  <li>
                    ❸ Content search inside text files, kept fresh from disk
                  </li>
                </ul>

                <h2 id="how-the-index-works">How the index stays fast</h2>
                <p>
                  The first pass crawls the disk with a bulk directory read, then
                  fsearch keeps up with changes through the filesystem event
                  stream. A restart replays only what changed instead of crawling
                  again, so the 20 s cost is paid once and not on every boot.
                </p>
                <p>
                  Names live in a single memory-mapped file laid out folder by
                  folder, so a folder filter is a range read, and each distinct
                  name is scored once. Content search runs on a trigram index of
                  your text files, and the matches themselves are read fresh from
                  disk. That last detail matters: an index that caches file
                  bodies goes stale the moment you save, and fsearch sidesteps it
                  by storing positions and reading the bytes live.
                </p>
                <div className="blog-fit-table">
                  <table>
                    <thead>
                      <tr>
                        <th>What is measured</th>
                        <th>Result (author&rsquo;s M4 Max, 7.7M files)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Find a file by name, whole disk</td>
                        <td>p50 1.3 ms</td>
                      </tr>
                      <tr>
                        <td>Search inside files</td>
                        <td>p50 9 ms</td>
                      </tr>
                      <tr>
                        <td>A new or deleted file appears</td>
                        <td>about 0.1 s</td>
                      </tr>
                      <tr>
                        <td>First crawl of the disk</td>
                        <td>about 20 s, once</td>
                      </tr>
                      <tr>
                        <td>Daemon memory</td>
                        <td>30 to 135 MB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2 id="the-query-language">The query language worth learning</h2>
                <p>
                  You type a few words and add filters when you need them. The
                  syntax is small enough to hold in your head:
                </p>
                <ul>
                  <li>
                    <code>{'fsearch "readme in:~/Developer"'}</code> searches
                    inside one folder
                  </li>
                  <li>
                    <code>{'fsearch "type:image size:>5mb mtime:<7d"'}</code>{" "}
                    narrows by kind, size, and age
                  </li>
                  <li>
                    <code>{'fsearch "ext:rs regex:fn\\s+\\w+_dir"'}</code> runs a
                    regular expression inside file contents
                  </li>
                  <li>
                    <code>{'fsearch "sym:apply_dir"'}</code> jumps to where a
                    symbol is defined
                  </li>
                </ul>
                <p>
                  Words are fuzzy by default, and a word of five letters or more
                  forgives a single typo, so <code>mian.rs</code> still finds{" "}
                  <code>main.rs</code>. You can force exact matching or pin the
                  start and end of a name with <code>'</code>, <code>^</code>, and{" "}
                  <code>$</code>, and exclude with <code>!</code>. The filter set
                  covers extension, type, kind, folder, size, modification time,
                  path, and the content search modes. Content search is smart-case,
                  which is the behavior you want and rarely have to think about.
                </p>

                <h2 id="full-disk-access">The one permission it needs</h2>
                <p>
                  fsearch can only be as good as the access you grant it. Started
                  from a terminal that already has Full Disk Access, it indexes
                  everything. Set up as a login item, you give the binary its own
                  grant in System Settings, under Privacy and Security, and you
                  grant it again after each rebuild, because the signature changes.
                </p>
                <p>
                  When access is missing, fsearch skips the protected folders
                  instead of hanging on a permission prompt mid-search. That
                  restraint matters: a search tool that stalls on a dialog is
                  worse than one that quietly returns what it can see.
                </p>

                <h2 id="cli-crate-and-socket">
                  Three ways into the same index
                </h2>
                <p>
                  There are three ways in. The CLI is the daily driver. The crate
                  lets you embed the engine in a Rust program with a couple of
                  calls. The socket lets any process talk to the running index over
                  JSON lines, so a script, an editor plugin, or a small app can
                  query the same data the CLI uses.
                </p>
                <p>
                  Linking the crate is short:
                </p>
                <ul>
                  <li>
                    <code>Engine::start</code> opens the index for your home
                    directory
                  </li>
                  <li>
                    <code>Query::parse</code> turns a query string into a
                    structured query
                  </li>
                  <li>
                    <code>engine.search</code> returns the hits
                  </li>
                </ul>
                <p>
                  One index serves every caller. The first process to start owns
                  it, and the rest follow along, so an app and the CLI never fight
                  over two copies of the same data. If you also live in a terminal
                  all day, the notes on{" "}
                  <Link href="/blog/command-palette-ui-design-guide">
                    designing a command palette
                  </Link>{" "}
                  cover the keyboard-first habits that pair well with a fast query
                  engine.
                </p>

                <h2 id="faq-fsearch">Frequently asked questions</h2>
                <h3>Is fsearch a replacement for Spotlight?</h3>
                <p>
                  It covers the file-search job better than Spotlight in most
                  cases, because it indexes the whole disk and searches inside
                  files. App launching and document previews stay with the system.
                  Many people keep Spotlight for launching and use fsearch for
                  finding.
                </p>
                <h3>Does it work only on macOS?</h3>
                <p>
                  Yes. fsearch is built for macOS and leans on Apple filesystem
                  APIs for the crawl and the change stream. The README compares it
                  against a competitor on a Linux kernel folder, but the tool
                  itself targets the Mac.
                </p>
                <h3>Will it index my node_modules and build folders?</h3>
                <p>
                  It deliberately skips some file types and the build and vendor
                  folders to keep memory small and searches fast. The README states
                  this openly as the reason a competitor covers about 9% more file
                  contents.
                </p>
                <h3>How much memory does the daemon use?</h3>
                <p>
                  Between 30 and 135 MB, depending on how much the index holds,
                  according to the README. That is the footprint for watching a
                  whole disk, which is small next to the alternative of a heavy
                  background indexer.
                </p>
                <h3>Can I embed it in my own program?</h3>
                <p>
                  Yes. The same engine ships as a Rust crate, and there is a JSON
                  lines socket for callers that are not Rust. An app and the CLI
                  share a single index, so you can build on top of the running
                  search without starting a second crawler.
                </p>

                <h2 id="why-it-belongs-fsearch">
                  Why it belongs in your toolkit
                </h2>
                <p>
                  The cost of a slow search is attention. Every time you cannot
                  find a file, you leave the task to open a terminal or a Finder
                  window and hunt through folders. A query that returns in about a
                  millisecond removes that detour, and the detour is where the
                  afternoon goes.
                </p>
                <p>
                  fsearch is a small MIT-licensed Rust tool, and it is honest
                  about what it skips. You get one install and a query language
                  that scales from a single word to a filtered content search.
                  Grab the repository, run the install once, and give it Full Disk
                  Access. When you want the files it surfaces to sit in a tidy
                  project, the rest of our{" "}
                  <Link href="/freebies">open source code</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for the
                  same fast, solo workflow.
                </p>
                  </>
                )}

                {slug === "rea" && (
                  <>
                <p className="blog_big-paragraph">
                  You see a feature in an app and want the same behavior in your
                  own product. You cannot read the source. Asking an AI agent to
                  reimplement it from a screenshot gives you a guess, and a guess
                  ships bugs. REA gives your agent the missing half: local tools
                  to take the app apart, follow the code path, and hand back the
                  evidence behind each conclusion.
                </p>

                <h2 id="what-rea-does">What REA actually does</h2>
                <p>
                  REA is an open-source MCP server for reverse engineering. It
                  connects an AI agent to a set of inspection tools, so the agent
                  can look inside a target without its source code, explain how a
                  feature works, and then write a version for your project. MCP is
                  the protocol agents already use to call outside tools, so
                  installation is one command and no new interface to learn.
                </p>
                <p>
                  Setup registers the server with your agent and installs matching
                  workflow instructions. Supported clients include Claude Code and
                  Cursor. Other agents that speak MCP can register the server by
                  hand. Everything runs on your machine,
                  and the project carries an MIT license, so you use it in
                  personal and commercial work without paying anyone.
                </p>

                <h2 id="why-building-blind">
                  Why building a feature blind is expensive
                </h2>
                <p>
                  Copying behavior from a screenshot looks fast until the edge
                  cases arrive. The state machine behind a toggle, the order two
                  requests fire in, the fallback when a field is empty: none of
                  that is visible in a picture, and each missing detail becomes a
                  bug report later. You end up guessing at the one part of the
                  feature that made it worth copying.
                </p>
                <p>
                  Reading the actual code path removes the guessing. You learn how
                  the original handles the case you have not thought of, and you
                  build the same behavior on purpose instead of by accident. That
                  is the difference between a feature that works in the demo and a
                  feature that survives first contact with real users.
                </p>

                <h2 id="how-mcp-bridge-works">
                  How the MCP bridge works
                </h2>
                <p>
                  You point your agent at a local target and ask a question in
                  plain language. The agent calls REA through MCP, REA inspects the
                  files or the running process, and the findings come back with the
                  evidence attached. The agent uses those findings to answer you,
                  to ask follow-up questions, or to write and test an
                  implementation. The terminal uses the same workflows, so you can
                  run a single inspect command yourself when you want the raw view.
                </p>
                <p>
                  Static inspection reads the files without running the
                  application. Runtime capture runs or interacts with the target
                  under your own user permissions, and each runtime guide describes
                  what that touches. You choose the mode, which matters when the
                  target is something you cannot safely launch on a whim.
                </p>

                <h2 id="what-you-can-analyze">
                  What you can point it at
                </h2>
                <p>
                  The tool covers more than one kind of target. The same interface
                  handles all of these:
                </p>
                <ul>
                  <li>
                    ❶ Native binaries: pseudocode and assembly through a deep
                    analysis engine
                  </li>
                  <li>
                    ❷ JavaScript and Electron apps: recovered modules, imports, and
                    the boundaries between renderer and main process
                  </li>
                  <li>❸ .NET assemblies, inspected without running them</li>
                  <li>
                    ❹ Android APKs: manifest declarations and decompiled methods
                  </li>
                  <li>❺ Firmware images and extraction handoffs</li>
                  <li>
                    ❻ Packages and resources: file inventories and Apple bundle
                    anatomy
                  </li>
                  <li>
                    ❼ Process behavior: terminal output, interactions, exit codes,
                    and run comparisons
                  </li>
                </ul>
                <p>
                  A designer rebuilding an app usually starts with the JavaScript
                  and Electron path, because it needs no native analysis engine and
                  returns the module map that explains how the interface is wired.
                  Native analysis is there for the deeper question underneath it.
                </p>

                <h2 id="evidence-with-limits">
                  Evidence, not raw output
                </h2>
                <p>
                  A decompiler that dumps thousands of lines leaves you where you
                  started, just with more text. REA frames each result with the
                  evidence behind it and the limitations of the method, so you can
                  judge how much to trust a conclusion before you build on it. That
                  framing is what makes the output usable by an agent: the agent can
                  cite what it saw and flag what it inferred.
                </p>
                <p>
                  The project is honest about the trade. Static analysis and native
                  formats depend on the provider and the host operating system, and
                  some features land after the current npm release. The{" "}
                  <a
                    href="https://rea.tools/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    REA website
                  </a>{" "}
                  carries illustrated guides and worked case studies, including a
                  sound-pan reconstruction and an Electron clipboard trace, so you
                  can read an investigation end to end before you run your own.
                </p>

                <h2 id="choosing-a-provider">
                  Choosing a deep analysis provider
                </h2>
                <p>
                  Deep native analysis leans on an engine you already own. REA
                  works with Hopper, Ghidra, or IDA, and setup can install Hopper
                  with your approval while Ghidra and IDA use existing
                  installations. Static JavaScript and .NET inspection need none of
                  them, which is the fast lane if you are only chasing interface
                  behavior.
                </p>
                <p>
                  Host support varies by provider, and the documentation is
                  specific about which combinations are tested. Start with the
                  JavaScript path, add a native provider only when a question
                  reaches below the app layer, and let the guides tell you which
                  engine fits the target in front of you.
                </p>

                <h2 id="local-by-default">Local by default</h2>
                <p>
                  REA analyzes targets on your machine. Your agent receives the
                  tool results, and then your model provider applies its own data
                  policy, which is worth checking before you point the tool at
                  anything sensitive. The analysis itself does not upload the app to
                  a third-party service, and runtime capture stays within the
                  permissions your user account already has.
                </p>
                <p>
                  For a solo builder this keeps the workflow private and the
                  setup small. One command registers the server, the agent keeps
                  its normal interface, and the reverse engineering happens next
                  to the codebase you are about to change.
                </p>

                <h2 id="faq-rea">Frequently asked questions</h2>
                <h3>Do I need to know reverse engineering to use it?</h3>
                <p>
                  No. You describe the feature you want to understand, and the
                  agent drives the tools. You read the evidence and the plain
                  language summary. Deeper native work rewards some familiarity
                  with assembly, but the JavaScript and Electron path stays close
                  to ordinary front-end code.
                </p>
                <h3>Do I need a native analysis engine installed?</h3>
                <p>
                  Only for native binaries. Static JavaScript and .NET inspection
                  run without a native engine, so a web or Electron target needs
                  nothing extra. Setup can install Hopper with your approval, and
                  Ghidra and IDA use the copies you already have.
                </p>
                <h3>Which agents can call REA?</h3>
                <p>
                  Any agent that supports local MCP servers. Setup configures
                  Claude Code and Cursor, and other clients can register the server
                  manually. If your agent speaks MCP, it can use REA.
                </p>
                <h3>Is it free and can I use it commercially?</h3>
                <p>
                  Yes on both. The project is MIT licensed, the source lives on{" "}
                  <a
                    href="https://github.com/morluto/rea"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  , and the code is open for commercial work. You are responsible
                  for having the authorization to analyze whatever you point it at.
                </p>
                <h3>Does it upload my app anywhere?</h3>
                <p>
                  REA analyzes targets locally and returns results to your agent.
                  The analysis does not ship your app to a third party. Your model
                  provider still sees the tool results, so check its data policy
                  before you inspect anything sensitive.
                </p>

                <h2 id="why-it-belongs-rea">
                  Why it belongs in your stack
                </h2>
                <p>
                  If you build by prompting an agent, the bottleneck is no longer
                  writing code. It is knowing what to build. REA closes that gap:
                  one setup command, your existing agent, and a local investigation
                  that ends with evidence instead of a confident guess.
                </p>
                <p>
                  It is free and open source, and it is honest about the limits of
                  each method. Point it at the feature you keep circling, read how
                  the original works, and ship the version your own product needs.
                  When
                  you want the interface you are rebuilding to hold up against the
                  original, the rest of our{" "}
                  <Link href="/freebies">open source code</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for the
                  same fast, solo workflow.
                </p>
                  </>
                )}

                {slug === "compositor" && (
                  <>
                <p className="blog_big-paragraph">
                  Photoshop costs more than a side project deserves, and GIMP
                  never quite feels like home once your hands learned Photoshop
                  first. Robbie Tilton built Compositor to close that gap for
                  himself, then opened the source. It is a full image editor for
                  macOS, built around the compositing and retouching work a
                  designer actually does, and the license costs nothing.
                </p>

                <h2 id="comp-what-it-does">What Compositor actually does</h2>
                <p>
                  Compositor is a native macOS app, not a web wrapper and not an
                  Electron shell. It needs macOS 26 or later on an Apple silicon
                  Mac, and it ships as a signed, notarized build that updates
                  itself. Inside is the editor you would expect from a
                  Photoshop replacement: layers and folders, masks, adjustment
                  layers, layer effects, a full selection toolset, retouching
                  brushes, a Camera Raw panel, and a filter stack.
                </p>
                <p>
                  The README is blunt about why it exists. The author used
                  Photoshop for compositing and post-processing, wanted to keep
                  that workflow, and did not want to keep paying for it.
                  Compositor answers that specific complaint. Keep the muscle
                  memory, drop the subscription, and let anyone who wants more
                  open the Xcode project and change it.
                </p>

                <h2 id="comp-photoshop-habit">
                  Why the Photoshop habit is hard to break
                </h2>
                <p>
                  Free editors rarely fail on features. They fail on feel. The
                  blend mode list sits in a different order, the shortcuts live
                  somewhere else, and every small difference pulls you out of
                  flow. That friction is why so many designers keep the paid app
                  and complain about it instead of switching.
                </p>
                <p>
                  Compositor leans into the habit instead of fighting it. Blend
                  modes follow Photoshop&rsquo;s order, so a folder&rsquo;s
                  opacity dims everything inside it the way you remember.
                  Keyboard shortcuts match Photoshop across the board, and the
                  Keyboard Shortcuts panel in the Edit menu remaps any of them.
                  Even the small things carry over. You can drag a
                  number&rsquo;s label to scrub its value, exactly as in
                  Photoshop.
                </p>
                <p>
                  ☞ The switch is cheap because the interface follows the
                  conventions your hands already know.
                </p>

                <h2 id="comp-psd-and-shortcuts">
                  Photoshop files and shortcuts still work
                </h2>
                <p>
                  Compositor opens Photoshop PSD and PSB files at 8-bit RGB.
                  Layers and folders stay editable, along with masks and blend
                  modes. Fill shapes hold up too, along with simple horizontal
                  text. Other vectors and vertical text come in as pixels. The
                  app shows a conversion report before anything applies, so you
                  see what will flatten before you commit to it.
                </p>
                <p>
                  CMYK is not supported, which rules Compositor out for print
                  production. For screen work and image composites, the import
                  path covers the files you get handed.
                </p>

                <h2 id="comp-agent-format">A project format AI agents can write</h2>
                <p>
                  This is the part that matters most to anyone building with AI
                  right now. A Compositor project, a <code>.comp</code>, is not a
                  binary blob. It is a folder with a <code>manifest.json</code>{" "}
                  and an <code>images</code> directory of PNG layer files plus
                  optional mask PNGs. Anything that can write a file can build or
                  edit that project, with no plugin layer standing between the
                  agent and your layers.
                </p>
                <p>
                  Point an agent at the open project and it writes layers while
                  you watch. Compositor reloads the canvas as the files change,
                  usually within half a second. What comes back is a set of
                  ordinary layers you can blend and mask, then paint on, not a
                  frozen render. The README names Claude Code and Codex as the
                  tools to try first, which tells you who it was built for.
                </p>
                <p>
                  That design turns an image editor into a target for an AI
                  workflow. You generate a moody scene, a product composite, or a
                  batch of variations without opening a dialog, then finish the
                  details by hand. The interface that surrounds those images is
                  its own job, and these{" "}
                  <Link href="/blog/ai-agent-ui-design-patterns">
                    AI agent UI design patterns
                  </Link>{" "}
                  cover that side.
                </p>

                <h2 id="comp-what-ships">What ships in the box</h2>
                <p>The feature list is long, so here is the short version:</p>
                <ul>
                  <li>
                    ❶ Layers and folders with the full set of Photoshop blend
                    modes, masks included on both
                  </li>
                  <li>
                    ❷ Adjustment layers for curves and levels, along with
                    exposure and color balance, all editable at any time
                  </li>
                  <li>
                    ❸ GPU-rendered layer effects for strokes and drop shadows,
                    color overlays and glows, all editable later
                  </li>
                  <li>
                    ❹ Non-destructive transform for moving, scaling, rotating or
                    flipping a layer, with snapping to edges and centers
                  </li>
                  <li>
                    ❺ Selections from marquee, lasso, a Magic Wand that samples
                    color, and an Object tool that traces what you click
                  </li>
                  <li>
                    ❻ Select Subject, plus Content-Aware Fill that can extend an
                    image past its own edges
                  </li>
                  <li>
                    ❼ Retouching brushes (Brush, Spot Healing, Clone Stamp) and
                    shape tools (Gradient, Rectangle, Ellipse, Type), with text
                    that stays editable
                  </li>
                  <li>
                    ❽ A Camera Raw panel and a filter stack with live previews
                    limited to the current selection
                  </li>
                  <li>
                    ❾ Multiple projects in tabs, Search Commands on ⌘F, and a
                    fullscreen mode that leaves the canvas alone on black
                  </li>
                </ul>
                <p>
                  Import covers raster formats (JPEG, PNG, HEIC, TIFF, WebP),
                  vector input (SVG), camera RAW and Photoshop files. Export
                  gives you PNG or JPEG, or a one-page PDF at print size.
                  Install takes one Homebrew command, and updates arrive on
                  their own.
                </p>

                <h2 id="comp-limits">Limits to weigh before you install</h2>
                <p>
                  Compositor is one person&rsquo;s project, and the constraints
                  are worth knowing before you move a real workflow onto it. It
                  runs only on macOS 26 and newer, on Apple silicon. Intel Macs
                  and Windows are out, and there is no CMYK path for print.
                </p>
                <p>
                  The app is English only, and the author is not accepting
                  translation pull requests right now. He explains why in the
                  README. One person maintaining it, every new string needing
                  translation forever, and languages he cannot review. It is an
                  honest answer, and it also tells you the scale of the project.
                </p>
                <p>
                  Photoshop and GIMP still have deeper ecosystems. Plugins and
                  brushes, along with tutorials for those apps, run into the
                  millions.
                  Compositor gives you the core editor and the source code, and
                  it expects you to bring your own learning curve.
                </p>

                <h2 id="comp-faq">Frequently asked questions</h2>
                <h3>Is Compositor really free?</h3>
                <p>
                  Yes. It is MIT licensed, so you can read and fork it, then
                  ship it in personal and commercial work without paying a
                  license fee. The source lives on GitHub, and the author takes
                  new features as pull requests rather than as a subscription.
                </p>
                <h3>Can I open Photoshop files in it?</h3>
                <p>
                  Yes, for 8-bit RGB documents. Layers and folders stay
                  editable. So do masks and blend modes, along with fill shapes
                  and simple horizontal text. Vertical text and complex vectors
                  rasterize on import, and CMYK files do not open. A report
                  shows the conversion before it applies.
                </p>
                <h3>Does it run on Intel Macs or Windows?</h3>
                <p>
                  No on both. Compositor targets macOS 26 and later on Apple
                  silicon. That limit buys a native build with direct access to
                  the GPU for layer effects and live previews. If you are on
                  Intel or Windows, this one is not for you yet.
                </p>
                <h3>What is a comp file?</h3>
                <p>
                  A <code>.comp</code> is a project folder, not a single file. It
                  holds a <code>manifest.json</code> describing the document and
                  its layers, and an <code>images</code> folder with one PNG per
                  layer plus optional mask PNGs. Open one in Compositor and the
                  canvas updates live as those files change, which is what makes
                  the format work for scripts and AI agents.
                </p>

                <h2 id="comp-why-it-belongs">Why it belongs on your Mac</h2>
                <p>
                  You want a compositing tool that respects your budget and your
                  habits. Compositor gives you Photoshop-shaped layers and
                  effects, plus the masks and the shortcuts, for free, in a
                  native macOS build that keeps working while it saves. If the
                  monthly bill on creative software has been on your mind, this
                  is the same instinct behind{" "}
                  <Link href="/blog/figma-stop-taking-my-money">
                    dropping paid design tools
                  </Link>
                  .
                </p>
                <p>
                  The agent-readable project format is the piece that makes it
                  more than a cheaper clone. It turns the editor into something
                  an AI workflow can drive directly, which is rare in a category
                  that still treats project files as black boxes. Grab the build
                  from GitHub, point an agent at a <code>.comp</code>, and watch
                  the layers arrive. When you want the interface around those
                  images to match, our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  the same fast, solo workflow.
                </p>
                  </>
                )}

                {slug === "spectrum-ui" && (
                  <>
                <p className="blog_big-paragraph">
                  You find a component you want on the page: a button with a
                  soft glow, a card that lifts on hover, a loader that looks
                  alive while the data arrives. You copy the JSX, paste it into
                  your project, then discover it depends on a package you do not
                  use and a styling system you will never adopt. Spectrum UI
                  takes the opposite path. The component arrives as plain files
                  in your own repo, and you own every line.
                </p>

                <h2 id="what-spectrum-ui-does">
                  What Spectrum UI actually does
                </h2>
                <p>
                  Spectrum UI is an open source component library for React and
                  Next.js, styled with Tailwind CSS. It collects animated
                  interface pieces: buttons, cards, text effects, loaders, and
                  background elements. Instead of installing a runtime package,
                  you add each component with a CLI command, and the source
                  lands in your components folder as a file you can read and
                  edit.
                </p>
                <p>
                  The set is built by Arihant Jain, and the code lives on{" "}
                  <a
                    href="https://github.com/arihantcodes/spectrum-ui"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  . You can browse the full catalog at{" "}
                  <a
                    href="https://ui.spectrumhq.in/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    ui.spectrumhq.in
                  </a>
                  , where each component has a live preview, its props, and the
                  install command. The license is MIT, so the files you pull are
                  yours to change in personal and commercial work.
                </p>

                <h2 id="why-copy-paste-components">
                  Why copy-paste components change the workflow
                </h2>
                <p>
                  A library that ships as a dependency asks you to trust its
                  future. When the maintainer renames a prop or drops a version,
                  your build breaks and you wait for a fix you did not schedule.
                  A component that ships as source carries no such contract. You
                  add the file, then treat it as your own code.
                </p>
                <p>
                  That difference matters most when you build with an AI
                  assistant. A source file is the format the model reads best.
                  It sees the props and the styles, then writes an integration
                  that matches your project instead of guessing at an API hidden
                  inside a package. You paste the component, describe where it
                  belongs, and the assistant wires it in without a dependency to
                  fight.
                </p>

                <h2 id="what-ships-spectrum-ui">What ships in the box</h2>
                <p>The catalog is grouped by what each piece does on the page:</p>
                <ul>
                  <li>❶ Buttons with animated glow and hover states</li>
                  <li>❷ Cards that lift or tilt when the cursor reaches them</li>
                  <li>❸ Text effects that animate on load or on scroll</li>
                  <li>❹ Loaders and spinners for waiting states</li>
                  <li>
                    ❺ Background elements such as gradients and animated
                    surfaces
                  </li>
                </ul>
                <p>
                  Every component is built on Tailwind utilities, so it picks up
                  the theme you already set. Colour and spacing come from your
                  tokens rather than from a stylesheet you have to override. The
                  pieces are independent, which means you keep the ones you add
                  and ignore the rest of the catalog.
                </p>

                <h2 id="how-the-cli-adds-a-component">
                  How the CLI adds a component
                </h2>
                <p>The path from the catalog to your codebase is short:</p>
                <ul>
                  <li>
                    ❶ Open the catalog and find the component that fits the
                    section you have in mind
                  </li>
                  <li>❷ Copy the install command from the component page</li>
                  <li>
                    ❸ Run it, and the file appears inside your components folder
                  </li>
                  <li>
                    ❹ Import it and render it, then adjust the props to match
                    your layout
                  </li>
                </ul>
                <p>
                  Several animated pieces lean on a small motion library, and
                  the CLI installs it alongside the file, so you do not hunt for
                  the dependency by hand. If you build with an AI assistant, the
                  same flow runs in chat. Paste the component into the
                  conversation, describe the element it should wrap, and let the
                  model handle the import.
                </p>

                <h2 id="motion-on-top-of-tailwind">
                  Motion on top of Tailwind
                </h2>
                <p>
                  Tailwind on its own stops at transitions and keyframes.
                  Complex motion, the kind that reacts to a cursor or springs
                  into place, needs a motion library underneath. Spectrum UI
                  pairs the two, so the utility classes handle the static look
                  and the motion library carries the movement.
                </p>
                <p>
                  Motion is not welcome for everyone. Some people feel dizzy
                  from large movement, and their system already tells your page
                  to tone it down. The components respect{" "}
                  <code>prefers-reduced-motion</code>, so a visitor who asked
                  for less movement gets the static version of each piece. If
                  you want to apply the same rule to your own components, the{" "}
                  <a
                    href="https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    MDN reference on prefers-reduced-motion
                  </a>{" "}
                  explains the media query.
                </p>

                <h2 id="faq-spectrum-ui">Frequently asked questions</h2>
                <h3>Is Spectrum UI free to use?</h3>
                <p>
                  Yes. It is MIT licensed, so you can use the components in
                  personal and commercial work without paying a fee. The source
                  lives on GitHub, and once a component is in your repo, the
                  license travels with the file you own.
                </p>
                <h3>Do I need Tailwind to use it?</h3>
                <p>
                  Yes. The components are written with Tailwind classes, so a
                  project already on Tailwind is the shortest path. If you are
                  not on Tailwind yet, the files are still readable, and you can
                  port the classes to your own styling system once the component
                  is in your hands.
                </p>
                <h3>Does it work with Next.js?</h3>
                <p>
                  It does. The components are plain React files with TypeScript
                  types, so they drop into a Next.js app the same way any local
                  component does. Animated pieces carry a small motion library,
                  which the CLI installs for you.
                </p>
                <h3>Can I change a component after I add it?</h3>
                <p>
                  That is the point of the copy-paste model. The file sits in
                  your project, so you edit the styles and the timing directly.
                  Nothing updates behind your back, and nothing breaks when the
                  maintainer ships a new version.
                </p>

                <h2 id="why-it-belongs-spectrum-ui">
                  Why it belongs in your stack
                </h2>
                <p>
                  You want the interface to move without adopting a design
                  system you did not choose. Spectrum UI gives you animated
                  pieces as source, one command each, and the freedom to reshape
                  them once they land. The parts you keep are the parts you
                  changed yourself.
                </p>
                <p>
                  For a solo builder shipping fast with AI, the trade is clean:
                  real motion, no runtime package, and code the assistant can
                  read. Grab the component that fits the section you are
                  building, run the command, and let the page stop feeling
                  static. When you want the screens around that motion to hold
                  up, our{" "}
                  <Link href="/freebies">free Figma files</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  the same ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "gr8r-task-management" && (
                  <>
                <p className="blog_big-paragraph">
                  You open a project tool and the first thing it asks for is a
                  decision. Pick a plan, then pick a template. Gr8r Studio skips
                  that part. It is a workspace where the dashboard, the inbox
                  and the task list already exist, built from plain JavaScript
                  and CSS, and it runs with no UI framework underneath.
                </p>

                <h2 id="what-gr8r-does">What Gr8r Studio actually does</h2>
                <p>
                  Gr8r Studio is a project management workspace. It ships with a
                  home dashboard, an inbox, a my tasks screen, a projects area,
                  member and team management, an activity feed and a settings
                  page. Each project opens in one of six views: board, list,
                  table, calendar, timeline or files. You pick the view that
                  matches the question you are asking, and the same task data
                  appears in all of them.
                </p>
                <p>
                  The live demo runs the whole thing on seeded data. Nothing is
                  stubbed behind a paywall, so you can open a board, drag a
                  card, read the task drawer and switch the same project to a
                  timeline before you install anything. If your work leans on
                  tables, the layout notes in our{" "}
                  <Link href="/blog/data-table-ui-design">
                    data table UI design guide
                  </Link>{" "}
                  cover where dense rows usually break.
                </p>

                <h2 id="why-project-apps-feel-heavy">
                  Why project apps feel heavy before they feel useful
                </h2>
                <p>
                  Most project tools load a framework, a component library and a
                  state layer before the first task renders. That weight buys
                  consistency across a large team, and it costs startup time on
                  every open. For a solo builder or a small crew, the trade
                  rarely pays off.
                </p>
                <p>
                  Gr8r Studio takes the other route. There is no framework to
                  boot and no runtime dependency to download, so the browser
                  receives HTML and CSS and draws them. The interface behaves
                  the same on a fast laptop and on a mid-range phone, because
                  there is less machinery waiting to run.
                </p>
                <p>
                  The trade is real, and worth naming. You give up the ready
                  component library that a framework would hand you, and you
                  write the markup yourself. In exchange you can read every
                  file, change any view without fighting a build system, and
                  keep the whole page small.
                </p>

                <h2 id="how-gr8r-works">How it works under the hood</h2>
                <p>
                  The code is organized in layers, and dependencies only point
                  downward. The rule is stated in the README and it shapes
                  everything else:
                </p>
                <ul>
                  <li>
                    <code>core/</code> and <code>data/</code> depend on nothing
                    else in the app
                  </li>
                  <li>
                    <code>ui/</code>, <code>shell/</code>,{" "}
                    <code>components/</code>, <code>pages/</code>,{" "}
                    <code>views/</code>, <code>overlays/</code> and{" "}
                    <code>features/</code> render HTML from state
                  </li>
                  <li>
                    <code>actions/</code> change state and re-render, and each
                    action module registers itself on a shared action table when
                    it loads
                  </li>
                </ul>
                <p>
                  Rendering works one way. Each page or view is a function that
                  returns an HTML string built from the store, which the code
                  calls <code>S</code>. A single <code>render()</code> call
                  rebuilds the shell and restores focus and scroll positions, so
                  swapping a view does not throw the reader back to the top of
                  the page. That detail is the difference between a tool people
                  keep open and one they close after a minute.
                </p>
                <p>
                  Interactions work through attributes rather than listeners
                  scattered across every component. An element declares{" "}
                  <code>data-a="actionName"</code>, and one events module
                  delegates the click to the matching action. Inputs carry{" "}
                  <code>data-in</code>, and blur handlers carry{" "}
                  <code>data-blur</code>. Layout follows the same discipline.
                  Every page edge uses <code>var(--gutter)</code>, so the
                  breadcrumb, the header and the list start on one line instead
                  of drifting a few pixels apart.
                </p>

                <h2 id="what-ships-gr8r">What ships in the workspace</h2>
                <p>
                  The screens cover what a small team opens on a normal day:
                </p>
                <ul>
                  <li>❶ A home dashboard with the state of current work</li>
                  <li>❷ An inbox for what arrived since the last visit</li>
                  <li>❸ A my tasks screen, filtered to the person looking</li>
                  <li>❹ A projects area, each project carrying its own views</li>
                  <li>❺ Members, teams and an activity feed</li>
                  <li>❻ A settings page for the workspace itself</li>
                </ul>
                <p>
                  Every project renders through six views, all reading the same
                  task data:
                </p>
                <ul>
                  <li>
                    ❶ <code>board</code> for moving work across columns
                  </li>
                  <li>
                    ❷ <code>list</code> for a compact scan of the whole
                    project
                  </li>
                  <li>
                    ❸ <code>table</code> when you need columns you can compare
                    side by side
                  </li>
                  <li>
                    ❹ <code>calendar</code> for dates, and{" "}
                    <code>timeline</code> for sequence and duration
                  </li>
                  <li>
                    ❺ <code>files</code> for what people attached along the way
                  </li>
                </ul>
                <p>
                  Overlays come in the package too. There is a task drawer,
                  modals, popovers, a context menu and a command palette. The
                  palette is the piece worth testing first, and if you want to
                  compare it with other implementations, the breakdown in our{" "}
                  <Link href="/blog/command-palette-ui-design-guide">
                    command palette UI design guide
                  </Link>{" "}
                  covers the keyboard patterns they share.
                </p>
                <p>
                  The sample workspace lives in <code>src/data/seed.js</code>.
                  Replace that file and every screen reads your own data,
                  because the render layer draws from the same store. For a
                  dashboard built on the same principle, our{" "}
                  <Link href="/blog/dashboard-ui-design">
                    dashboard UI design guide
                  </Link>{" "}
                  covers the layout choices that keep a dense screen readable.
                </p>

                <h2 id="no-framework-no-dependency">
                  No framework, no runtime dependency
                </h2>
                <p>
                  The install path is the one every Vite project uses. Clone the
                  repository, run <code>npm install</code>, then run{" "}
                  <code>npm run dev</code>. The dev server starts on{" "}
                  <code>localhost:5173</code> with hot reload, so a change to a
                  stylesheet or a page module appears without a manual refresh.
                </p>
                <p>
                  Node 18 or newer is the floor, and the <code>.nvmrc</code>{" "}
                  file pins version 22 for anyone using nvm. For a production
                  build, <code>npm run build</code> writes the output to{" "}
                  <code>dist/</code>, and <code>npm run preview</code> serves
                  that build locally so you can check it before it goes
                  anywhere.
                </p>
                <p>
                  Quality checks live in the same file.{" "}
                  <code>npm run lint</code> runs ESLint, and{" "}
                  <code>npm run format</code> runs Prettier. Continuous
                  integration repeats both on every push and pull request,
                  alongside a production build, so an unformatted file fails
                  before it reaches a deploy. If you are assembling a stack
                  where every piece earns its place, the breakdown in our{" "}
                  <Link href="/blog/solo-founder-tech-stack-2026">
                    solo founder tech stack
                  </Link>{" "}
                  follows the same reasoning.
                </p>

                <h2 id="opening-the-live-demo">Opening the live demo</h2>
                <p>
                  The fastest way to judge a workspace is to use it. The demo
                  runs at{" "}
                  <a
                    href="https://gr8r-taskmanagement.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    gr8r-taskmanagement.vercel.app
                  </a>
                  , and it is the same build the repository produces. Open a
                  project, switch it between a board and a table, pull up a task
                  drawer, then drive the command palette from the keyboard.
                </p>
                <p>
                  Keyboard access is worth testing on purpose. The{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WCAG guidance on keyboard access
                  </a>{" "}
                  treats it as a baseline requirement, which is why a palette
                  and shortcuts matter more than they look in a demo. The source
                  sits on{" "}
                  <a
                    href="https://github.com/gr8rstudio/gr8r-studio/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  , so you can read a file, trace a view and see how a screen
                  becomes HTML.
                </p>
                <p>
                  Deploy is covered as well. The repository includes a{" "}
                  <code>vercel.json</code> that builds with Vite and serves the
                  finished <code>dist/</code> folder, so pushing the project to
                  Vercel produces a working site without extra configuration. A
                  calendar view is the next thing to study once you have your
                  own data in, and the patterns in our{" "}
                  <Link href="/blog/calendar-ui-design">
                    calendar UI design guide
                  </Link>{" "}
                  translate directly to that screen.
                </p>

                <h2 id="faq-gr8r">Frequently asked questions</h2>
                <h3>How do I run Gr8r Studio locally?</h3>
                <p>
                  Clone the repository, run <code>npm install</code>, then run{" "}
                  <code>npm run dev</code>. The dev server opens on{" "}
                  <code>localhost:5173</code> with hot reload enabled. No global
                  CLI and no build step is needed before the first run.
                </p>
                <h3>Do I need React or another framework?</h3>
                <p>
                  No. The app is written in plain JavaScript ES modules with no
                  UI framework and no runtime dependency. Vite handles the
                  bundling. If you know JavaScript and CSS, you can read every
                  file in the project.
                </p>
                <h3>Which Node version does it require?</h3>
                <p>
                  Node 18 or newer. The <code>.nvmrc</code> file pins 22, so
                  running <code>nvm use</code> inside the project folder picks
                  the intended version automatically.
                </p>
                <h3>Where do I replace the demo data?</h3>
                <p>
                  The sample workspace comes from <code>src/data/seed.js</code>.
                  Swap that file for your own data and the dashboard, the inbox
                  and every project view read from it, because the render layer
                  draws from the same store.
                </p>
                <h3>Which project views come with it?</h3>
                <p>
                  Six. Board, list, table, calendar, timeline and files. Each
                  one renders the same project tasks, so switching a view never
                  loses work or resets your place.
                </p>
                <h3>Can I use it in a commercial project?</h3>
                <p>
                  The source is public on GitHub. The README does not name a
                  license, so check the repository for the current terms before
                  you ship it inside a paid product.
                </p>

                <h2 id="why-it-belongs-gr8r">Why it belongs in your stack</h2>
                <p>
                  A workspace you can read end to end is rare. Gr8r Studio hands
                  you the screens a small team opens every day, six ways to look
                  at a project, and a codebase with nothing standing between you
                  and the browser. You clone it, you run it, you replace the
                  seed data, and it becomes yours to shape.
                </p>
                <p>
                  For a solo builder, the useful part is the starting line.
                  Instead of wiring a board, a calendar and a member list before
                  reaching the actual idea, you begin with a workspace that
                  already holds them. When you want the marketing site around
                  that product to look deliberate, our{" "}
                  <Link href="/freebies">open source code</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  the same ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "cleanyourtv" && (
                  <>
                <p className="blog_big-paragraph">
                  A new smart TV arrives with a home screen that sells something.
                  A sponsored row sits above your apps, a recommendation shelf
                  opens uninvited, and a service you never touched waits in the
                  middle of the first row. CleanYourTV takes that home screen
                  apart over Wi-Fi and puts a quiet one back.
                </p>

                <h2 id="what-cleanyourtv-does">What CleanYourTV actually does</h2>
                <p>
                  CleanYourTV is an open source toolkit that connects to an
                  Android TV or Google TV set over the local network and turns
                  off the parts of the system that serve ads and preload
                  content. The project states the outcome in one sentence, your
                  TV minus the ads. The scripts, the launcher and the per-model
                  debloat lists sit in a single GitHub repository under the MIT
                  license.
                </p>
                <p>
                  You run it from a computer on the same Wi-Fi. On the TV you
                  enable developer options by pressing the build number seven
                  times, then switch on USB debugging and, where the menu offers
                  it, network debugging. The scripts handle the rest, and the
                  project puts a full session at around fifteen minutes.
                </p>
                <p>
                  Two limits are worth stating early, because they shape every
                  other answer on this page. CleanYourTV never roots a TV and
                  never flashes firmware. It does not uninstall a package
                  either. Apps are disabled inside the user profile with{" "}
                  <code>pm disable-user</code>, so everything stays on the
                  device and any single package can be turned back on from the
                  TV's own settings.
                </p>

                <h2 id="why-tv-home-screens-got-crowded">
                  Why TV home screens got so crowded
                </h2>
                <p>
                  A stock launcher is written by the manufacturer, and the
                  project is blunt about what that produces. Sponsored rows,
                  Discover prompts and analytics that phone home survive every
                  firmware update and come back after each one. The amount
                  differs by brand, which is why the repository keeps a separate
                  debloat list per model instead of one universal file.
                </p>
                <p>
                  The apps themselves are usually fine. Netflix and Prime Video
                  behave as they always did. The problem sits in the layer above
                  them, in the launcher, the telemetry service and the content
                  feeds that pull rows nobody asked for. Those live in the
                  system image, so a launcher from the app store cannot remove
                  them from underneath.
                </p>
                <p>
                  That is the part CleanYourTV addresses. Disabling a package at
                  the system level removes the surface while the app stays
                  installed, so the set keeps working and the promotional rails
                  stop loading.
                </p>

                <h2 id="how-the-cleanup-works">How the cleanup works</h2>
                <p>
                  The procedure runs in three stages, and the order matters more
                  than the individual commands.
                </p>
                <div className="blog-fit-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>What it does</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Back up</td>
                        <td>
                          Reads the installed package list and the settings it is
                          about to change, so there is a state to return to.
                        </td>
                      </tr>
                      <tr>
                        <td>Disable</td>
                        <td>
                          Runs <code>pm disable-user</code> across telemetry,
                          ad services, content rows and preloaded apps.
                        </td>
                      </tr>
                      <tr>
                        <td>Install</td>
                        <td>
                          Builds the native launcher, installs it, and points the
                          Home button at it.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  The disable list is a plain text file with one package name
                  per line, and the repository stores it per model under{" "}
                  <code>examples/</code>, one folder for each television. TCL
                  sets fill the largest share of that folder tree. Sony and
                  Xiaomi follow, then Philips and Hisense, with smaller groups
                  for Fire TV, Panasonic, Skyworth, NVIDIA Shield and a run of
                  projectors.
                </p>
                <p>
                  A typical list targets the ad services, the telemetry
                  endpoints, the content rows behind the stock launcher and the
                  preloaded apps that nobody opens. The project wraps that in
                  several safety checks. The setup wizard is left alone while
                  your saved Wi-Fi belongs to it. The HDMI and AV input packages
                  stay in place. Home is never handed to the vendor fallback
                  component. Environment variables can override each of those
                  decisions when you know what you are doing.
                </p>

                <h2 id="what-the-launcher-replaces">
                  What the new launcher replaces
                </h2>
                <p>
                  The launcher is the other half of the project, and it is
                  deliberately small. About 429 KB of plain Java, built for sets
                  with 1 GB of memory, needing Android 8.0 or newer. It asks for
                  no network permission and runs no background service, so it
                  cannot phone home even if someone wanted it to.
                </p>
                <p>
                  The home screen it draws takes its cues from Apple TV. A
                  pitch-black background with a dock of four apps in a rounded
                  band. A top shelf that names whichever app has focus and tints
                  the room with the colours of its artwork. The full grid slides
                  up when you press down. One floating glass highlight springs
                  from tile to tile, so focus stays a single moving object and
                  never a rectangle that blinks in five places at once.
                </p>
                <p>
                  Three frosted buttons sit in the top right. Inputs hold the
                  HDMI ports under the names you gave them in the TV settings,
                  plus AV and Live TV. The next one shows Wi-Fi or Ethernet with
                  the network name. The last one opens settings. If this layer is
                  where your own product lives, our{" "}
                  <Link href="/blog/settings-ui-design">
                    settings UI design guide
                  </Link>{" "}
                  covers the states these panels usually miss.
                </p>
                <p>
                  Small details carry the rest. A greeting, a thin clock and the
                  date set in Outfit. A clock screensaver that drifts across the
                  panel to spare the panel from burn-in. An optional system line
                  that reports CPU load, free memory and free storage, off
                  unless you enable it, and refreshing only while Home is on
                  screen.
                </p>
                <p>
                  Themes live in a <code>config.json</code> pushed over Wi-Fi,
                  and that file changes the background, the wallpaper, the dock
                  and the number of tiles per row. Five themes ship in the{" "}
                  <code>themes/</code> folder, and{" "}
                  <code>tools/theme.sh</code> pushes any of them to the set
                  without a rebuild. The same file holds the language setting,
                  which reaches twenty four languages with a mirrored
                  right-to-left layout for Hebrew. Third-party apps can add a
                  tile of their own through module cards, with your approval.
                </p>

                <h2 id="which-tvs-are-covered">Which TVs are covered</h2>
                <p>
                  Android TV and Google TV get the full treatment, debloat plus
                  launcher. Fire TV gets the debloat half only, because Fire OS
                  will not hand over its Home screen. One older Fire TV Box on
                  Fire OS 5 refuses every package command, and the README says
                  so plainly.
                </p>
                <p>
                  Samsung Tizen and LG webOS are different operating systems
                  with different tooling. The repository points to a community
                  webOS port listed in <code>SHOWCASE.md</code> and to a Tizen
                  note under <code>docs/devices/</code>. A few China-market TCL
                  sets refuse to install any launcher at all, and their lists
                  say so in the header.
                </p>
                <p>
                  The tested set is unusually well documented. One hundred and
                  seventy four TV models across fifty three brands, each with
                  its own folder of package lists, and the project has been
                  written up by TechCrunch, TechRadar, XDA and dozens of
                  smaller outlets.
                </p>

                <h2 id="restoring-your-tv">Restoring your TV</h2>
                <p>
                  Before the disable script changes anything, it writes a record
                  to <code>~/.cleanyourtv/</code>. That record holds the state
                  of every package it touched, which component owned the Home
                  button, and the three animation scales it altered. A second run
                  of the same list keeps the first record and does not overwrite
                  it with the cleaned-up state.
                </p>
                <p>
                  Restoring replays that record. Point{" "}
                  <code>tools/restore.sh</code> at a TV host and the list you
                  applied, and Home returns to the component that owned it
                  before. Packages you disabled yourself stay disabled, because
                  the record only knows about its own changes. The new launcher
                  stays installed until you remove it.
                </p>
                <p>
                  A computer is not required to undo the work. The TV settings
                  screen lists every app, and a disabled package can be enabled
                  again from there.
                </p>
                <p>
                  Firmware updates undo the work, which the project treats as a
                  maintenance task rather than a bug. The update installs over
                  the cleaned system, listed packages return, and Home drifts
                  back to the stock launcher. One command compares the live TV
                  against the stored list, prints what drifted, and exits with a
                  failure code, so a weekly cron entry is enough to notice. The
                  same script with a fix flag reapplies the list and reads the
                  TV back to confirm.
                </p>

                <h2 id="turning-the-adb-door-shut">
                  Turning the ADB door shut afterwards
                </h2>
                <p>
                  The connection that makes all of this possible is also the one
                  to close when you finish. Network ADB speaks plaintext on port
                  5555, and on firmware built with <code>ro.adb.secure=0</code>{" "}
                  any device on the same network can open a shell on your
                  television.
                </p>
                <p>
                  The project documents the exit. Turn off USB debugging and
                  network debugging, revoke the authorisations, reboot, then
                  confirm with <code>tools/adb-closed.py</code> pointed at the
                  TV's address. Only a refused connection counts as closed. No
                  route to host means check again, because macOS privacy can
                  fake that answer while the port stays open.
                </p>
                <p>
                  macOS owners hit one specific wall. Local Network privacy
                  blocks <code>adb connect</code> and reports no route to host,
                  which reads like a broken TV while the real cause is a blocked
                  permission. The bundled helper script avoids the binary for
                  exactly this reason.
                </p>

                <h2 id="faq-cleanyourtv">Frequently asked questions</h2>
                <h3>Can this brick the TV?</h3>
                <p>
                  Nothing is flashed, rooted or deleted. Packages are disabled
                  in the user profile, and the recoverable path stays open
                  through the TV's own settings. The real risk is disabling
                  something the set depends on, which is why the project
                  recommends small batches and hands you a restore script before
                  you start.
                </p>
                <h3>Will my streaming apps stop working?</h3>
                <p>
                  They keep working and they keep updating through the Play
                  Store, which the lists leave alone. The launcher finds
                  installed apps by intent, an interface that has been stable
                  for a decade.
                </p>
                <h3>Does it block ads inside apps?</h3>
                <p>
                  Partly. On Android 9 and newer you can point Private DNS at
                  AdGuard DNS, which filters system-wide and survives reboots.
                  That does not touch YouTube ads, and the trade-off is that the
                  resolver sees every lookup from the TV.
                </p>
                <h3>Where do I download the APK?</h3>
                <p>
                  There is no prebuilt binary. The repository ships a one-line
                  script that compiles the launcher and installs it, which keeps
                  the build tied to the source you can read.
                </p>
                <h3>What license does it use?</h3>
                <p>
                  MIT. The Outfit typeface ships separately under the SIL Open
                  Font License.
                </p>

                <h2 id="why-it-belongs-cleanyourtv">
                  Why it belongs in your toolkit
                </h2>
                <p>
                  A television is the one screen in the house that nobody
                  redesigns. You buy it, you live with its home screen until you
                  replace the set, and the usual answers are a streaming stick
                  or a new panel. CleanYourTV treats the interface as something
                  you can still change, using tools that ship with the platform
                  and a door the manufacturer left open for developers.
                </p>
                <p>
                  The wider lesson travels further than the TV. Disabling
                  services at the system level and drawing your own surface on
                  top is the same move a design system makes, and the same
                  argument our{" "}
                  <Link href="/blog/design-system-for-business">
                    design system guide for business
                  </Link>{" "}
                  makes in a different register. If you want the interface
                  layer for the product around it, our{" "}
                  <Link href="/freebies">free UI resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for
                  people who would rather own the markup.
                </p>
                <p>
                  Start with the README, run the prompt inside a coding
                  assistant with shell access, and do one TV at a time. The{" "}
                  <a
                    href="https://cleanyour.tv/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    CleanYourTV site
                  </a>{" "}
                  collects the press coverage and the community projects built
                  on top of the toolkit.
                </p>
                  </>
                )}

                {slug === "desigma" && (
                  <>
                <p className="blog_big-paragraph">
                  Figma holds your files, and it also holds the renewal date for
                  them. Desigma answers a narrower question. Can a design tool
                  live on your own machine, open the files your team already has,
                  and keep working when the network drops? The project is a
                  native desktop editor written in Rust, dual-licensed under MIT
                  or Apache-2.0, and still labelled early alpha by the people who
                  build it.
                </p>

                <h2 id="what-desigma-does">What Desigma actually does</h2>
                <MDXImage
                  src="/freebies/desigma-editor.webp"
                  alt="The Desigma editor on a mobile banking file, with four phone screens on the canvas, the Home frame selected and the inspector showing its auto layout"
                  width={1600}
                  height={1000}
                  caption="Four screens from one file, with the inspector reading auto layout off the selected frame."
                  float="right"
                />
                <p>
                  Desigma is a design app for macOS, Windows and Linux, written
                  in Rust with no Electron and no embedded web view. Frames, auto
                  layout, components with variants, prototyping, variables with
                  modes, motion, whiteboards, decks and vector editing all live in
                  one desktop window.
                </p>
                <p>
                  It reads more than its own format. From Figma you open REST
                  JSON or a <code>.fig</code> file saved locally. From Pencil you
                  open <code>.pen</code> files. Everything you draw is stored as{" "}
                  <code>.desigma</code>, and an import never writes back to the
                  source file.
                </p>
                <p>
                  The code sits on{" "}
                  <a
                    href="https://github.com/deepfounder-ai/desigma"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  , where the README is the most complete document about the
                  editor. Builds come from the{" "}
                  <a
                    href="https://github.com/deepfounder-ai/desigma/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    releases page
                  </a>
                  : a <code>.dmg</code> for macOS, a <code>-setup.exe</code> or a
                  portable zip for Windows, and a <code>.tar.gz</code> with an
                  installer script for Linux.
                </p>

                <h2 id="why-native-rust">
                  Why a native editor in Rust changes the feel
                </h2>
                <p>
                  Most design tools released in the last decade are web pages
                  wearing a desktop shell. Electron loads a browser, and every
                  frame of your canvas travels the same rendering path as a news
                  site.
                </p>
                <p>
                  Desigma renders on the CPU with tiny-skia, keeps a spatial index
                  over the document, and caches 256 px tiles in parallel. Panning
                  and dragging on a page with 5,000 layers stays under a frame,
                  which is the number the authors report. A wgpu renderer exists
                  with a CPU fallback, so a machine without a usable GPU still
                  draws the file.
                </p>
                <p>
                  That choice shows up in small moments. Opening a file, changing
                  pages, dragging a frame across a zoomed-out canvas. The window
                  answers immediately because there is no browser between your
                  pointer and the document.
                </p>

                <h2 id="figma-files">How Figma files come across</h2>
                <p>
                  A <code>.fig</code> file is a zip wrapper around a kiwi-encoded
                  document, compressed with deflate or zstd. Desigma unpacks it,
                  decodes the schema, and maps node changes, embedded images,
                  shared styles, instance overrides, layout grids and prototype
                  links into its own document model.
                </p>
                <p>
                  The same model takes the body of <code>GET /v1/files/:key</code>
                  , the REST response you can save straight out of Figma. With the
                  optional <code>net</code> feature, Desigma fetches that response
                  with a personal access token, and the token only travels as a
                  request header. It is never logged or stored.
                </p>
                <p>
                  One caveat comes straight from the README. The <code>.fig</code>{" "}
                  format is undocumented, so the decoder follows community reverse
                  engineering and is tested against synthetic files. Real-world
                  files will hit gaps, and reports are welcome. Import is also one
                  way. Save writes <code>.desigma</code>, so the Figma file you
                  started from stays exactly as it was.
                </p>

                <h2 id="what-ships-desigma">What ships in the box</h2>
                <p>
                  The feature list is long for an alpha, and the parts that matter
                  to a working designer are all there:
                </p>
                <ul>
                  <li>
                    ❶ Drawing tools for frame, section, rectangle, ellipse,
                    polygon, star, image, pen, pencil and text, with snapping,
                    smart guides and distance labels
                  </li>
                  <li>
                    ❷ Auto layout with direction, wrap, gap, padding, alignment
                    and hug, fill or fixed sizing, plus drag to reorder
                  </li>
                  <li>
                    ❸ Vector networks with point editing, bend, paint bucket,
                    marquee and lasso selection, shape builder, outline stroke,
                    flatten and simplify
                  </li>
                  <li>
                    ❹ Shared styles for color, text and effects, plus libraries
                    that publish components and variables to other files
                  </li>
                  <li>
                    ❺ Export to PNG, JPG, SVG and PDF, copy as PNG, SVG or CSS,
                    and Dev mode code for CSS, Tailwind, SwiftUI, Jetpack Compose
                    or React
                  </li>
                </ul>
                <p>
                  Type gets the same treatment. Inter ships inside the binary as a
                  variable font, any other open-licensed family a file uses is
                  fetched from Fontsource and cached, and proprietary fonts map to
                  metric-compatible open alternatives. A Figma file built on a
                  licensed family keeps its proportions on a machine that does not
                  have it.
                </p>

                <h2 id="components-variables">
                  Components and variables
                </h2>
                <MDXImage
                  src="/freebies/desigma-components.webp"
                  alt="A button instance selected on a welcome screen, with the inspector showing the component set, Type and Size variant pickers, a label property and a show icon toggle"
                  width={1600}
                  height={1000}
                  caption="An instance with its variant pickers, a text property and the overrides on this copy."
                  float="right"
                />
                <p>
                  <code>Ctrl</code> + <code>Alt</code> + <code>K</code> turns any
                  layer into a component. Instances drop from the Assets panel,
                  and editing the main component updates every copy in a single
                  undo step while each instance keeps its own overrides. Boolean,
                  text, variant and instance-swap properties are editable, and
                  Combine as variants, Go to main component, Reset all changes and
                  Detach are all undoable.
                </p>
                <p>
                  Variables come in four types: color, number, string and boolean.
                  Each lives in a collection with modes. Bind a color to a fill, a
                  number to a radius or a gap, switch a frame to the Dark mode, and
                  everything bound to it follows. Library variables and color
                  styles appear in the same pickers, and using one copies it into
                  the file in the same undo step.
                </p>

                <h2 id="motion-and-decks">Prototyping and motion</h2>
                <MDXImage
                  src="/freebies/desigma-variables.webp"
                  alt="The variables view on a Theme collection, with Light and Dark mode columns and color variables grouped as surface, text, border, brand and status"
                  width={1600}
                  height={1000}
                  caption="One collection, two modes, and aliases that point at the primitive colors."
                  float="right"
                />
                <p>
                  The prototype tab works the way you would guess. Drag from a
                  hotspot to a frame, then set triggers, actions, overlays and
                  transitions with curves or springs. Present plays the flow back
                  with Smart Animate, which pairs layers by name, and variables
                  drive conditional logic through Set variable, Set variable mode
                  and If, Else if and Else branches.
                </p>
                <p>
                  Motion is in beta and free like the rest of the app. A toolbar
                  button turns the page into a timeline with keyframe tracks on
                  position, scale, rotation, size, opacity, radius, fill, shadow
                  and blur, easing made of curves or springs, and 41 presets that
                  become clips you retime. The export writes GIF, WebM encoded in
                  pure Rust, or a PNG sequence. Keyframe tracks from Figma Motion
                  files import as editable Desigma motion.
                </p>
                <p>
                  Decks reuse the same canvas. <code>File</code> then{" "}
                  <code>New deck</code> gives you 16:9 frames, slide thumbnails,
                  speaker notes and a full-screen Present mode. Slide and deck PDF
                  export is high-resolution raster for now, so the text in it is
                  not selectable.
                </p>

                <h2 id="live-collaboration">
                  Live collaboration without a server
                </h2>
                <MDXImage
                  src="/freebies/desigma-motion.webp"
                  alt="Motion mode with an animated onboarding card on the canvas, a timeline of keyframe bars below and the animation section of the inspector on the right"
                  width={1600}
                  height={1088}
                  caption="The timeline under the canvas, with the Motion inspector on the right."
                  float="right"
                />
                <p>
                  Sharing here needs no account and no hosted workspace. Click
                  Share, copy a <code>desigma://join/</code> link, and send it.
                  Your copy hosts the session while the file stays open, and edits
                  travel peer to peer over iroh QUIC with NAT traversal. When a
                  direct connection fails, traffic falls back to a public relay and
                  stays end-to-end encrypted.
                </p>
                <p>
                  Edits merge per property, so two people changing the color and
                  the position of the same layer both keep their change. Your undo
                  only undoes your own edits. Cursors and selections appear in
                  each person's color, and clicking an avatar follows that view.
                </p>
                <p>
                  The host keeps control. There is an optional password, approval
                  of each joiner, edit or view-only access, and a stop sharing
                  button. The session ends when the host closes the file, and
                  guests can save a copy before that.
                </p>

                <h2 id="where-it-does-not-fit">Where it does not fit yet</h2>
                <p>
                  The README is unusually direct about this, and the page should
                  be too. Desigma is early alpha. Much of the everyday Figma
                  surface exists, and the authors still say it is not ready to
                  replace professional daily work.
                </p>
                <ul>
                  <li>
                    → PDF export produces raster pages, so text and vector shapes
                    inside the file are not selectable
                  </li>
                  <li>
                    → Plugins run in a narrow bridge that allows SVG insertion and
                    local storage, with nothing else exposed
                  </li>
                  <li>
                    → Collaboration is beta, and fonts are not sent over a session
                    yet, so a guest without the family sees a substitute
                  </li>
                  <li>
                    → Release builds are not code-signed, so the first launch
                    shows a warning on macOS and Windows
                  </li>
                  <li>
                    → Some <code>.fig</code> features have not been exercised by
                    real files, and the team asks for reports with the OS and a
                    sample file
                  </li>
                </ul>
                <p>
                  The project is independent as well. Figma and Pencil are
                  trademarks of their owners, named here to describe file
                  compatibility, and neither company sponsors or endorses Desigma.
                </p>

                <h2 id="faq-desigma">Frequently asked questions</h2>
                <h3>Does Desigma open my existing Figma files?</h3>
                <p>
                  Two paths. Open a local <code>.fig</code> copy from{" "}
                  <code>File</code> then <code>Save local copy</code>, or open the
                  JSON body of a file request from the Figma REST API. Components,
                  instance overrides, styles and prototype links come across, and
                  Save writes a <code>.desigma</code> file, so the original stays
                  untouched.
                </p>
                <h3>Is it really free?</h3>
                <p>
                  Yes. The code is dual-licensed under MIT or Apache-2.0, so you
                  pick the terms that suit the project and use it in commercial
                  work. Those licenses cover the code, and the name and logo stay
                  with the project, which means a fork ships under its own
                  branding.
                </p>
                <h3>Do I need an account or an internet connection?</h3>
                <p>
                  Not for the editor. Download a build and work offline, with files
                  autosaving into a local projects library. Collaboration skips
                  accounts too, since it shares a link instead of inviting people
                  to a workspace. The network is used for Fontsource when a file
                  needs an open font that is not cached yet.
                </p>
                <h3>Does it run on Windows and Linux?</h3>
                <p>
                  Yes. Each platform gets a native build from the releases page.
                  macOS ships one <code>.dmg</code> that covers Apple Silicon and
                  Intel, Windows gets a <code>-setup.exe</code> or a portable zip,
                  and Linux gets a <code>.tar.gz</code> with an installer script.
                </p>

                <h2 id="why-it-belongs-desigma">
                  Why it belongs in your stack
                </h2>
                <p>
                  If you design for a living and want a second editor that opens
                  your files without a subscription, Desigma earns an afternoon of
                  testing. It reads <code>.fig</code>, keeps components and
                  variables intact, runs offline, and hands you CSS, SwiftUI,
                  Compose or React from Dev mode.
                </p>
                <p>
                  The MCP server adds a second angle. It exposes 16 tools for
                  importing a file, inspecting layers and tokens, generating code,
                  editing with undo and saving a new document, so an agent can work
                  on the same design you have open. That is the handoff described
                  in the{" "}
                  <Link href="/blog/design-to-code-ai-agents-guide">
                    guide to design-to-code with AI agents
                  </Link>
                  , running on a tool you host yourself.
                </p>

                <MDXImage
                  src="/freebies/desigma-dev-mode.webp"
                  alt="SwiftUI code generated in Dev mode for a selected balance card, next to the box model and annotation panels"
                  width={1600}
                  height={1000}
                  caption="Generated SwiftUI, with the same card measured in the box model."
                  float="right"
                />
                <p>
                  The reading on this site pairs with it.{" "}
                  <Link href="/blog/liftkit-open-source-design-system-for-figma-react">
                    LiftKit for Figma and React
                  </Link>{" "}
                  covers another open source design system, and the{" "}
                  <Link href="/blog/open-source-tools-digest-2026-10">
                    open source tools digest
                  </Link>{" "}
                  collects the rest of the stack around it. When the debate turns
                  to layout, the{" "}
                  <Link href="/blog/figma-auto-layout-debate">
                    auto layout debate
                  </Link>{" "}
                  explains the model Desigma implements, and{" "}
                  <Link href="/blog/dark-side-of-figmas-updates">
                    the cost of Figma updates
                  </Link>{" "}
                  covers the reason people look for a local tool in the first
                  place.
                </p>
                <p>
                  To see which interface patterns are landing in shipped products
                  right now, browse the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  . When you need screens to bring into the editor, the{" "}
                  <Link href="/templates/mobile-x">mobile UI kits</Link> and the
                  rest of the <Link href="/freebies">free resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> are built for the
                  same ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "looseleaf" && (
                  <>
                <p className="blog_big-paragraph">
                  shadcn/ui is precise. Every component sits on the same grid,
                  every radius matches, and a dashboard built from it looks like
                  the other forty dashboards shipped that week. Looseleaf keeps
                  the parts, the props and the data-slot names, then draws the
                  surface as paper with ink lines on top. You install one
                  component and your JSX does not change.
                </p>

                <h2 id="what-looseleaf-does">What Looseleaf actually does</h2>
                <p>
                  Looseleaf is a React component library and a shadcn registry.
                  The count is 123 components, which covers every shadcn part,
                  including button, sidebar and chart, plus paper objects,
                  marks, stickers, a sketchpad and a chat kit. On top of that
                  sit 61
                  blocks: logins, signups, sidebars, dashboards, settings pages,
                  pricing sections, chat, notes and landing blocks.
                </p>
                <p>
                  The art ships with the code. There are 160 icons, 48 doodles,
                  88 stickers, badges, stamps, and a mascot called Stubby drawn
                  in 15 poses. Kevin Sans, the hand-lettered typeface, covers
                  three roles: interface text, titles and stamps. All of it is
                  generated by TypeScript, so nothing arrives as a folder of
                  exported PNG files.
                </p>
                <p>
                  Because the parts and the props are the ones you already use,
                  the swap does not touch your markup. Radix keeps the
                  behaviour. Data attributes such as data-slot keep your
                  existing selectors working.
                </p>

                <h2 id="why-hand-drawn-works">
                  Why hand-drawn stopped looking like a joke
                </h2>
                <p>
                  Sketch interfaces used to be a costume. A doodle border around
                  a form that still jumped on focus, still had a 16px tap
                  target, still ignored the keyboard. The drawing promised
                  warmth and the behaviour delivered nothing.
                </p>
                <p>
                  A drawn surface works when the drawing is the system rather
                  than a skin on top of it. That is the difference between
                  Looseleaf and a hand-drawn theme. The pen is a token, the
                  stroke width is a token, the density is a token, and the
                  components share one engine, so a button from one corner of
                  the library and a chart from another look drawn by the same
                  hand.
                </p>
                <p>
                  Treat the style as positioning rather than decoration. A
                  notebook interface tells people the product is a place to
                  think. That helps a journaling app, a course builder, a
                  research tool or a small CRM. It fights a bank dashboard or a
                  trading terminal with twelve columns of numbers. The look is a
                  sentence you say about the product, and it only works where
                  you want to say it.
                </p>

                <h2 id="how-ink-engine-works">
                  How the ink engine draws a component
                </h2>
                <p>
                  Everything you see drawn is one SVG element with a data-ink
                  attribute, sitting behind the real DOM label. The label does
                  the work: it holds the text, the focus ring and the click
                  target. The SVG supplies the line.
                </p>
                <p>
                  The drawing itself is a pure TypeScript function in{" "}
                  <code>src/lib/ink/recipes/</code>, one recipe per component.
                  Each recipe takes a seed and returns an SVG path string, and
                  the color comes from CSS variables rather than from the
                  function. The same seed produces the same line on the server
                  and in the browser, which is why the markup hydrates without a
                  mismatch. Randomness is real, yet reproducible.
                </p>
                <p>
                  States are a CSS layer. Hover, press and focus reveal drawing
                  that was generated ahead of time, so a pointer moving across a
                  button does not call React at all. Every pen width, fill and
                  density lives in a token with an <code>--ll-</code> prefix,
                  aliased onto the semantic variables shadcn already defines.
                </p>
                <p>
                  ☞ The consequence for a design system is practical. You
                  retheme the drawn surfaces by editing tokens, the same way you
                  retheme the flat ones. You are not editing SVG files by hand.
                </p>

                <h2 id="what-ships-in-registry">
                  What ships in the registry
                </h2>
                <p>
                  The registry splits into pieces, so you can install the
                  minimum:
                </p>
                <ul>
                  <li>
                    ❶ The ink engine, holding seeded randomness, pens, shapes,
                    fills, the grain and paper textures, the provider and the
                    drawable layer
                  </li>
                  <li>
                    ❷ The art kit, with the drawing DSL, the hand-lettering
                    glyph font, rubber stamps and badges
                  </li>
                  <li>
                    ❸ The paper theme, with tokens, keyframes and utilities
                    merged into your global CSS
                  </li>
                  <li>
                    ❹ The sketchpad, a real drawing surface where the pointer,
                    a finger, pen pressure or the keyboard put strokes on paper,
                    with undo, redo and SVG export
                  </li>
                </ul>
                <p>
                  The blocks are worth a look even if you never use them. A
                  login block arrives as a taped sheet on a desk, with the form
                  checked by react-hook-form and zod, so the demo copy is also
                  the production copy.
                </p>

                <h2 id="installing-one-component">
                  Installing one component without breaking your tokens
                </h2>
                <p>
                  Add the registry to components.json once, under the key{" "}
                  <code>@looseleaf</code>, pointing at{" "}
                  <code>{"https://kevintngo.github.io/looseleaf/r/{name}.json"}</code>
                  . Then pull the pieces you want:
                </p>
                <ul>
                  <li>
                    <code>npx shadcn@latest add @looseleaf/button</code>
                  </li>
                  <li>
                    <code>npx shadcn@latest add @looseleaf/login-01</code>
                  </li>
                </ul>
                <p>
                  The files land in your repo as source, inside{" "}
                  <code>components/ui</code> and <code>lib/ink</code>. There is
                  no new entry in{" "}
                  <code>dependencies</code>, because there is no package to
                  depend on. You own the code from the first minute, and you can
                  edit a stroke without forking anything.
                </p>
                <p>
                  ☛ One command needs care.{" "}
                  <code>npx shadcn@latest add @looseleaf/looseleaf</code>{" "}
                  installs everything, and its own description says it
                  overwrites your global CSS tokens. On a fresh project that is
                  a feature. On a product with an established theme, install
                  single components instead and keep your palette.
                </p>

                <h2 id="where-it-does-not-fit">Where it does not fit</h2>
                <p>
                  Three limits are worth knowing before you plan a build around
                  it.
                </p>
                <p>
                  There is no npm package. The repository is marked private at
                  version 0.1.0, so the only route in is the shadcn registry,
                  which assumes a project with components.json and the shadcn
                  CLI. A plain create-react-app folder needs that setup first.
                </p>
                <p>
                  The stack is current. React 19 and Tailwind v4 are what the
                  components are built and tested against. The theme relies on{" "}
                  <code>@theme</code> mappings, which belong to Tailwind v4, so
                  a v3 project needs the migration before the first install.
                </p>
                <p>
                  The visual language is loud. Drawn outlines compete for
                  attention in a dense table, and a medical record or a finance
                  dashboard loses reading speed when every cell is a small
                  sketch. Use it where the drawing carries meaning, and keep the
                  neutral set for the places where it does not.
                </p>

                <h2 id="states-and-accessibility">
                  How states and accessibility work
                </h2>
                <p>
                  The library states its guarantees plainly. Keyboard
                  navigation, a visible focus indicator, AA text contrast, 24px
                  targets, reduced motion support, forced colors support, RTL
                  layouts and three interface densities. Each one is a claim you
                  can check in the demo with a keyboard and a high-contrast mode
                  turned on.
                </p>
                <p>
                  The 24px target floor follows the{" "}
                  <a
                    href="https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WCAG target size criterion
                  </a>
                  , which asks for at least 24 by 24 CSS pixels on pointer
                  targets. Forced colors matters on Windows high contrast, where
                  any interface that hardcodes colors turns into an unreadable
                  block. A drawn surface fails that test faster than a flat one,
                  so the support is not a detail.
                </p>
                <p>
                  Semantics stay with Radix. The drawing sits behind the real
                  label, so the accessible name comes from the element a screen
                  reader already understands. That is the reason a swapped
                  button keeps working in a form without extra attributes.
                </p>

                <h2 id="faq-looseleaf">Frequently asked questions</h2>
                <h3>Can I drop it into an existing shadcn project?</h3>
                <p>
                  Yes. Radix owns the behaviour in both libraries, so a
                  replaced component keeps its imports and its props. Install
                  single components and leave the full{" "}
                  <code>@looseleaf/looseleaf</code> entry alone if you have a
                  theme of your own, because that entry rewrites global CSS
                  tokens.
                </p>
                <h3>Does it work with Tailwind v3?</h3>
                <p>
                  Not out of the box. The components are built for Tailwind v4
                  and the theme uses <code>@theme</code> mappings with CSS
                  variables. Plan the upgrade first, then install, otherwise the
                  tokens have nothing to attach to.
                </p>
                <h3>Is it free for client work?</h3>
                <p>
                  Yes. MIT covers the code, the art and Kevin Sans. IBM Plex
                  Mono, used inside the code blocks, ships under the SIL Open
                  Font License 1.1. Nothing asks for an account or a license
                  key.
                </p>
                <h3>How do I install only a few components?</h3>
                <p>
                  Add the registry entry to components.json, then name the piece
                  you want, for example{" "}
                  <code>@looseleaf/button</code> or{" "}
                  <code>@looseleaf/login-01</code>. Each install writes its own
                  files and pulls only the dependencies that piece needs.
                </p>

                <h2 id="why-it-belongs-looseleaf">
                  Why it belongs in your stack
                </h2>
                <p>
                  You want the shadcn workflow without the shadcn look. A
                  registry solves that in a way a theme cannot, because the
                  result is source you edit inside your own repo. An override
                  file drifts away from upstream on every release, while this
                  one moves only when you move it.
                </p>
                <p>
                  It pairs with the reading here. The guide to{" "}
                  <Link href="/blog/liftkit-open-source-design-system-for-figma-react">
                    LiftKit for Figma and React
                  </Link>{" "}
                  covers the other end of the open source spectrum, where the
                  design file and the components stay in sync. The piece on{" "}
                  <Link href="/blog/design-to-code-ai-agents-guide">
                    design to code with AI agents
                  </Link>{" "}
                  explains why a registry beats a package when a model writes
                  the integration. If you are deciding whether a drawn look
                  suits the product at all, read{" "}
                  <Link href="/blog/retro-brutalist-ui-design-2026">
                    the state of retro and brutalist UI in 2026
                  </Link>
                  , which covers the taste question with examples.
                </p>
                <p>
                  To judge the motion and the states before installing, open the{" "}
                  <a
                    href="https://kevintngo.github.io/looseleaf/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Looseleaf demo
                  </a>{" "}
                  and run it with a keyboard. The source sits on{" "}
                  <a
                    href="https://github.com/kevintngo/looseleaf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  , where the README carries the install steps and the recipe
                  folder that generates the drawing.
                </p>
                <p>
                  When the screens you build need reference patterns, the other{" "}
                  <Link href="/freebies">open source code</Link> and{" "}
                  <Link href="/code">design and code kits</Link> cover the same
                  ship-it-yourself workflow.
                </p>
                  </>
                )}

                {slug === "card-ui" && (
                  <>
                <p className="blog_big-paragraph">
                  You need a card for a pricing block or a KPI tile, and the
                  fastest way is to copy one that already ships in a real
                  product. <a
                    href="https://card-ui.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    BoardUI Cards
                  </a>{" "}
                  is an open gallery of 870 card designs across 17 kinds of
                  app. Each one is a React component on semantic tokens, so
                  one file renders in light and dark mode.
                </p>

                <h2 id="what-card-ui-does">
                  What BoardUI Cards actually does
                </h2>
                <p>
                  BoardUI Cards is an open sample from Setproduct, the
                  publication behind this site. The gallery collects card
                  designs for shopping, dashboards, finance, health, travel
                  and twelve more app kinds. Every entry opens a family page
                  with the cards, the source path and the tokens they use.
                </p>
                <p>
                  The numbers are on the page. 870 cards ship across 73
                  family pages, and a Coming next tab lists 268 more, among
                  them a set of 132 for AI and agents. The repository holds
                  the source, the license is MIT, and the gallery links
                  straight to{" "}
                  <a
                    href="https://github.com/setproduct/boardui-cards"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  .
                </p>

                <h2 id="how-it-is-built">
                  How a card is built in the repository
                </h2>
                <p>
                  Each entry in the gallery is a real component under{" "}
                  <code>components/application/</code>, styled with BoardUI
                  semantic tokens, so a light state and a dark state come from
                  one source file. You can read the markup before you copy
                  anything.
                </p>
                <p>
                  The repository keeps a map. <code>CARDS.md</code> lists, for
                  every category, the family file with the cards, the shared
                  kit, the CSS and the images. That map is what makes a single
                  card portable: you copy the card function, its kit file from{" "}
                  <code>styles/</code>, <code>fx-kit.tsx</code>,{" "}
                  <code>fx.css</code> and the images the card uses from{" "}
                  <code>public/</code>.
                </p>
                <p>
                  The foundation is one command:{" "}
                  <code>npx boardui@latest add theme typography cx</code>. After
                  that the copied card reads the same tokens as the rest of
                  your app.
                </p>

                <h2 id="categories">
                  Seventeen kinds of app, one card family each
                </h2>
                <p>
                  Every category has its own count, and the counts are easy to
                  verify on card-ui.com:
                </p>
                <div className="blog-fit-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Cards</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Dashboard</td>
                        <td>109</td>
                      </tr>
                      <tr>
                        <td>Finance</td>
                        <td>114</td>
                      </tr>
                      <tr>
                        <td>Social</td>
                        <td>77</td>
                      </tr>
                      <tr>
                        <td>Health and fitness</td>
                        <td>62</td>
                      </tr>
                      <tr>
                        <td>Lifestyle</td>
                        <td>59</td>
                      </tr>
                      <tr>
                        <td>Food and drink</td>
                        <td>54</td>
                      </tr>
                      <tr>
                        <td>Shopping</td>
                        <td>48</td>
                      </tr>
                      <tr>
                        <td>Travel and transport</td>
                        <td>48</td>
                      </tr>
                      <tr>
                        <td>Productivity</td>
                        <td>45</td>
                      </tr>
                      <tr>
                        <td>News</td>
                        <td>40</td>
                      </tr>
                      <tr>
                        <td>Photo and video</td>
                        <td>39</td>
                      </tr>
                      <tr>
                        <td>Music and audio</td>
                        <td>37</td>
                      </tr>
                      <tr>
                        <td>Entertainment</td>
                        <td>35</td>
                      </tr>
                      <tr>
                        <td>Education</td>
                        <td>31</td>
                      </tr>
                      <tr>
                        <td>CRM</td>
                        <td>27</td>
                      </tr>
                      <tr>
                        <td>Utilities</td>
                        <td>24</td>
                      </tr>
                      <tr>
                        <td>Maps and navigation</td>
                        <td>21</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  The dashboard set is the deepest one, because a dashboard
                  card carries a number, a chart, a direction and a period at
                  the same time. The set covers 18 chart grammars plus live
                  operations, teams, growth and the edge states people skip:
                  empty, loading, failed, offline and locked.
                </p>

                <h2 id="tokens-and-dark-mode">
                  Semantic tokens and dark mode
                </h2>
                <p>
                  Most card libraries ship a light component and ask you to
                  add dark styles yourself. Here the colors come from semantic
                  tokens such as <code>--background-primary-default</code> and{" "}
                  <code>--foreground-icon-primary</code>, so dark mode is a
                  token swap. A card with no <code>dark:</code> class still
                  flips.
                </p>
                <p>
                  That detail decides how much work a copied card costs. A
                  component with forty hardcoded hex values needs a pass in
                  both themes. A component on tokens already matches the
                  surface around it on the first paste. The repository runs{" "}
                  <code>npm run verify</code>, which checks contrast, tab
                  stops, focus ring, hit targets and reduced motion. The
                  contrast and focus checks follow the{" "}
                  <a
                    href="https://www.w3.org/WAI/standards-guidelines/wcag/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WCAG guidelines
                  </a>
                  , and reduced motion is a separate check in the same run.
                </p>

                <h2 id="card-guide">
                  The 26-chapter guide inside the gallery
                </h2>
                <p>
                  <code>/cards</code> is a guide to card UI in 26 chapters,
                  each with a live stage. The chapters follow the same
                  eight-zone anatomy we covered in{" "}
                  <Link href="/blog/card-ui-design">
                    card UI design with eight-zone anatomy
                  </Link>
                  . Chapter 05 walks through the column count in a card grid,
                  chapter 13 shows eight card states and the CSS behind them,
                  and chapter 24 lists eight card anti-patterns.
                </p>
                <p>
                  The motion in the dashboard set names its Disney principle
                  on every card: anticipation, follow-through, squash and
                  stretch. That is unusual for a gallery. It turns a demo into
                  something you can discuss with a reviewer.
                </p>
                <p>
                  ☛ The guide and the gallery share one source of truth. The
                  article on this site came first, and the 26 chapters on
                  card-ui.com expand it with a live stage for every claim.
                </p>

                <h2 id="agents-and-mcp">Taking a card with an AI agent</h2>
                <p>
                  The repository ships rules for agents: <code>AGENTS.md</code>
                  , <code>.cursor/rules</code> and <code>CARDS.md</code>. The
                  BoardUI MCP server installs any missing base component:{" "}
                  <code>claude mcp add boardui -- npx -y boardui@latest mcp</code>
                  .
                </p>
                <p>
                  A prompt that works: read CARDS.md in
                  github.com/Setproduct/boardui-cards, port the card with the
                  title you want from its category page into your project,
                  and keep the BoardUI semantic tokens.
                </p>
                <p>
                  This fits the workflow from our guide to{" "}
                  <Link href="/blog/design-skills-for-ai-agents-compared">
                    design skills for AI agents
                  </Link>
                  , where a card component is the smallest unit an agent can
                  port without breaking a layout.
                </p>

                <h2 id="where-it-stops">What it does not cover</h2>
                <p>
                  Cards are the whole scope here, and the gallery does not
                  pretend otherwise. Tables, forms, navigation and full page
                  layouts stay out. The components cover surfaces that hold
                  one block of content.
                </p>
                <p>
                  To run it locally, clone the repository, run{" "}
                  <code>npm install</code> and <code>npm run dev</code>. Node
                  20.9 or newer is required, and <code>.nvmrc</code> pins 22.
                  No API key or database is needed.
                </p>

                <h2 id="faq-card-ui">Frequently asked questions</h2>
                <h3>Is BoardUI Cards free to use?</h3>
                <p>
                  Yes. The repository is MIT licensed, so you can copy a card
                  into a commercial project and modify it. No account is
                  needed to browse the gallery or read the source.
                </p>
                <h3>Do I need the BoardUI theme to use a card?</h3>
                <p>
                  The card reads BoardUI semantic tokens, so the foundation
                  command{" "}
                  <code>npx boardui@latest add theme typography cx</code> is
                  the shortest path. You can also map those token names onto
                  your own variables, since the values live in the theme file,
                  not inside the card.
                </p>
                <h3>Does dark mode work out of the box?</h3>
                <p>
                  Yes. Colors come from semantic tokens, so a card switches
                  with the theme and needs no <code>dark:</code> override.
                  That is the reason the gallery shows one source file per card
                  in both themes.
                </p>
                <h3>Can I use these cards outside React?</h3>
                <p>
                  The components are React and TypeScript. For another stack
                  you can read the markup and the token names and rebuild the
                  card from the CSS, since the state and focus styles are in
                  plain CSS. Chapter 21 of the guide also covers building a
                  card component in Figma.
                </p>

                <h2 id="why-it-belongs-card-ui">
                  Why it belongs in your bookmarks
                </h2>
                <p>
                  Most card galleries stop at a picture. This one gives you
                  the component, the token list and the CSS, and the count is
                  high enough that a dashboard, a storefront and a feed each
                  have more than one option. When the card needs to sit inside
                  a larger layout, the guide to{" "}
                  <Link href="/blog/how-to-design-a-ui-kit-foundation">
                    designing a UI kit foundation
                  </Link>{" "}
                  covers the token layer underneath.
                </p>
                <p>
                  It pairs with the rest of the reading here. The{" "}
                  <Link href="/blog/liftkit-open-source-design-system-for-figma-react">
                    LiftKit design system for Figma and React
                  </Link>{" "}
                  is the open source route when the design file and the code
                  stay in sync, and the other{" "}
                  <Link href="/freebies">free resources</Link> and{" "}
                  <Link href="/code">design and code kits</Link> follow the
                  same copy-and-own pattern.
                </p>
                <p>
                  When the cards are ready, the{" "}
                  <Link href="/templates/material-desktop">
                    Material Desktop kit
                  </Link>{" "}
                  covers the screens around them with 550+ components and 48
                  desktop templates in light and dark themes. To see which
                  card patterns are landing in shipped products right now,
                  browse the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  .
                </p>
                  </>
                )}

                {slug === "pascal-editor" && (
                  <>
                <p className="blog_big-paragraph">
                  You need a 3D model of a building for a page, a presentation
                  or a project brief. Most tools start from a blank scene and
                  a mesh. <a
                    href="https://www.pascal.app/editor"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Pascal Editor
                  </a>{" "}
                  starts from whatever you already have: a floor plan on
                  paper, a LiDAR scan from a phone, a grid, or one sentence
                  given to an agent. The result is a building you can keep
                  editing by hand.
                </p>

                <h2 id="what-pascal-editor-does">
                  What Pascal Editor does
                </h2>
                <p>
                  Pascal Editor is a free and open source 3D building editor
                  that runs in the browser. It is built for the
                  architecture and construction world, and the model it
                  produces stays a building: walls, openings and levels keep
                  their dimensions and stay editable the whole way.
                </p>
                <p>
                  The project is MIT licensed and lives on{" "}
                  <a
                    href="https://github.com/pascalorg/editor"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    GitHub
                  </a>{" "}
                  as pascalorg/editor, published on npm as{" "}
                  <code>@pascal-app</code> packages. The landing page quotes
                  25k stars, the GitHub API reports about 26.7k, and the
                  project says 80,000+ people are building with it. The
                  viewer, the editor, the scene engine and the MCP server are
                  all in the MIT part.
                </p>

                <h2 id="four-ways-in">Four ways to start a building</h2>
                <p>
                  The page names four entry points, and each ends in the same
                  editable model:
                </p>
                <ul>
                  <li>
                    ❶ <strong>Plan image</strong> → drop in a floor-plan
                    picture, set it to its real scale and trace walls over it,
                    then check the heights the paper never showed.
                  </li>
                  <li>
                    ❷ <strong>Pascal Capture</strong> → walk a room with the
                    iPhone Pro app and import the LiDAR scan at true scale.
                  </li>
                  <li>
                    ❸ <strong>Draw from scratch</strong> → click walls out on
                    a 0.25 m grid. Doors and windows snap into them, and rooms
                    close themselves.
                  </li>
                  <li>
                    ❹ <strong>Describe it</strong> → tell the Architect what
                    you need, add a photo, a plan or a link, then review what
                    it draws. This route spends credits.
                  </li>
                </ul>
                <p>
                  That last route is the interesting one. The Architect builds
                  the same editable parts a person would, so the output is not
                  a finished picture you cannot touch.
                </p>

                <h2 id="scene-graph">The scene graph behind the model</h2>
                <p>
                  The editor keeps a semantic scene graph. A
                  wall is a wall with a height and a thickness, joined to its
                  neighbours at the corners, and it hosts the openings in it.
                  The node list on the page is short: site, building, level,
                  wall, door, window, slab, ceiling, roof, stair, zone and
                  item.
                </p>
                <p>
                  A model an agent builds is one a person can open, correct
                  and keep working on. A model a person draws is one an agent
                  can read and change.
                </p>
                <p>
                  ☞ The page puts that as one sentence, and it is the honest
                  summary of why the graph matters more than the renderer.
                </p>

                <h2 id="agents-and-apis">
                  Agents, MCP and the Scene API
                </h2>
                <p>
                  An agent gets three ways in, and they edit the same projects
                  you open, under your own identity. Edits land in your file,
                  so you can review, undo or continue by hand.
                </p>
                <ul>
                  <li>
                    → <strong>Hosted MCP server</strong> over Streamable HTTP
                    at <code>https://editor.pascal.app/api/mcp</code>. Claude
                    and Cursor sign in through the browser, other clients use
                    an API key from Settings.
                  </li>
                  <li>
                    → <strong>Scene API</strong> over REST, described by an
                    OpenAPI 3.1 document, with live edits streamed as
                    server-sent events.
                  </li>
                  <li>
                    → <strong>Pascal API</strong> that serves the Architect in
                    the OpenAI Responses and Chat Completions formats, with a
                    cap on the credits a turn can spend.
                  </li>
                </ul>
                <p>
                  Setup for the hosted server is one line:{" "}
                  <code>
                    claude mcp add --transport http pascal https://editor.pascal.app/api/mcp
                  </code>
                  . The agent can create walls, rooms, openings and items,
                  inspect the scene graph, validate the model before it saves,
                  and upload or read project files.
                </p>
                <p>
                  The pages also publish machine-readable versions for
                  crawlers and agents: <code>/llms.txt</code>,{" "}
                  <code>/agents.md</code> and <code>/index.md</code>, and
                  errors come back as JSON with a code. This fits the workflow
                  from our comparison of{" "}
                  <Link href="/blog/design-skills-for-ai-agents-compared">
                    design skills for AI agents
                  </Link>{" "}
                  and the guide to{" "}
                  <Link href="/blog/design-to-code-ai-agents-guide">
                    design to code with AI agents
                  </Link>
                  .
                </p>

                <h2 id="views-and-exports">
                  Six views and the export list
                </h2>
                <p>
                  One model answers six questions: 3D orbits the whole
                  building, Plan cuts at 1.2 m with rooms zoned and prints as
                  a PDF floor plan, Exploded pulls the levels apart, X-ray
                  turns walls to glass, Section makes a live cut, and Walk
                  puts you at eye height behind the doors.
                </p>
                <p>
                  Publishing offers a view-only link anyone can walk in 3D
                  without an account, or one iframe you can put on any site.
                  Export formats run GLB, USDZ, STL, OBJ and IFC4, plus a PDF
                  plan and 3D-print-ready parts. Import covers IFC,
                  floor-plan images and Pascal Capture scans.
                </p>
                <p>
                  IFC4 on both sides is what makes this usable outside the
                  editor. The file goes to a BIM pipeline, and the STL goes to
                  a slicer. The same trick we saw with{" "}
                  <Link href="/freebies/bob">Bob</Link>, where one script
                  serves a renderer and a printer at once.
                </p>

                <h2 id="free-and-paid">
                  What is free and what costs credits
                </h2>
                <p>
                  Building, editing and sharing are free. Personal accounts
                  get up to 150 credits a day for the Architect. Paid plans
                  replace the daily refill with a monthly pool: Starter is
                  $10 a month for 2,000 credits, Pro drops to $100 for 25,000,
                  and Max is $200 for 100,000. A $10 pack adds 500 credits
                  that never expire, and the page notes the pack does not
                  give access to Pro models.
                </p>
                <p>
                  The important line is the first one. A person who traces a
                  plan and edits walls by hand never needs a credit. The
                  Architect and the hosted agents are the paid path, and the
                  cap per turn means a run stops at the number you set.
                </p>

                <h2 id="running-locally">
                  Running it locally or in Docker
                </h2>
                <p>
                  The editor starts on your machine with one command:{" "}
                  <code>npx @pascal-app/cli editor</code>. It brings its own
                  project store and MCP connector, and the same editor
                  self-hosts with Docker. Local projects stay on your machine
                  unless you share them, which matters when the outline of a
                  building is not something you want on a public server.
                </p>
                <p>
                  ☛ For a designer, the fastest test is a traced floor plan on
                  a project you already know, then one export to GLB. If the
                  plan and the 3D view agree, the model is sound.
                </p>

                <h2 id="faq-pascal-editor">Frequently asked questions</h2>
                <h3>Does Pascal Editor cost anything?</h3>
                <p>
                  Building, editing and sharing cost nothing, and personal
                  accounts get up to 150 credits a day for the Architect.
                  Paid plans from $10 a month add a monthly credit pool and
                  Pro models. The source is MIT licensed on GitHub.
                </p>
                <h3>Can an AI agent edit my project?</h3>
                <p>
                  Yes. Connect it to the hosted MCP server at{" "}
                  <code>https://editor.pascal.app/api/mcp</code> or to the
                  REST Scene API with your own Pascal identity. Its edits land
                  in the same project you open, so you can review, undo and
                  keep going by hand.
                </p>
                <h3>Which formats can I export?</h3>
                <p>
                  GLB, USDZ, STL, OBJ and IFC4, plus 3D-print-ready parts or a
                  PDF floor plan. A published project also bakes a web-ready
                  copy for fast viewing and embedding. Import covers IFC,
                  floor-plan images and capture scans.
                </p>
                <h3>Can I self-host it?</h3>
                <p>
                  Yes. <code>npx @pascal-app/cli editor</code> starts the
                  editor locally with its own project store, and the same
                  editor self-hosts with Docker. The viewer, editor, scene
                  engine and MCP server are all published under MIT.
                </p>

                <h2 id="why-it-belongs-pascal-editor">
                  Why it belongs in your bookmarks
                </h2>
                <p>
                  Most 3D tools ask you to learn a modeling language before
                  you see a building. This one hands you a grid, a plan tracer
                  and a text prompt, then keeps the result editable in a
                  browser tab. For anyone staging a model on a page, the{" "}
                  <Link href="/blog/how-to-3d-animate-scroll">
                    3D scroll animation tutorial
                  </Link>{" "}
                  shows how to use that asset once it is exported.
                </p>
                <p>
                  It pairs with the rest of the reading here. The{" "}
                  <Link href="/freebies/card-ui">BoardUI Cards</Link> gallery
                  covers the interface blocks around such a model, and the{" "}
                  <Link href="/templates/levitate">Levitate 3D kit for Figma</Link>{" "}
                  has 3D items for presentations when the file needs a layout
                  around it. The other <Link href="/freebies">free resources</Link>{" "}
                  and <Link href="/code">design and code kits</Link> follow
                  the same ship-it-yourself pattern.
                </p>
                <p>
                  To see which patterns are landing in shipped products right
                  now, browse the{" "}
                  <a
                    href="https://app.setproduct.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI inspiration gallery
                  </a>
                  .
                </p>
                  </>
                )}
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
