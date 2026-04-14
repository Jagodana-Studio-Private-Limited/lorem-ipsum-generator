export const siteConfig = {
  // ====== CUSTOMIZE THESE FOR EACH TOOL ======
  name: "Lorem Ipsum Generator",
  slug: "lorem-ipsum-generator",
  title: "Lorem Ipsum Generator — Placeholder Text for Developers & Designers",
  description: "Generate lorem ipsum placeholder text instantly. Choose paragraphs, sentences, words, or lists. Copy as plain text, HTML, or Markdown — no login required.",
  shortDescription: "Generate lorem ipsum placeholder text in seconds.",
  url: "https://lorem-ipsum-generator.tools.jagodana.com",
  ogImage: "https://lorem-ipsum-generator.tools.jagodana.com/opengraph-image",

  // Header
  headerIcon: "FileText", // lucide-react icon name
  // Brand gradient colors for Tailwind are in globals.css (--brand / --brand-accent)
  // Use text-brand, from-brand, to-brand-accent etc. in components
  brandAccentColor: "#38bdf8", // hex accent for OG image gradient (must match --brand-accent in globals.css)

  // SEO
  keywords: [
    "lorem ipsum generator",
    "placeholder text generator",
    "dummy text generator",
    "random text generator",
    "lorem ipsum online",
  ],
  applicationCategory: "DeveloperApplication",

  // Theme
  themeColor: "#0ea5e9", // used in manifest and meta tags

  // Branding
  creator: "Jagodana",
  creatorUrl: "https://jagodana.com",
  twitterHandle: "@jagodana",

  // Social Profiles (for Organization schema sameAs)
  socialProfiles: [
    "https://twitter.com/jagodana",
  ],

  // Links
  links: {
    github: "https://github.com/Jagodana-Studio-Private-Limited/lorem-ipsum-generator",
    website: "https://jagodana.com",
  },

  // Footer
  footer: {
    about: "Lorem Ipsum Generator is a free tool by Jagodana that lets you generate placeholder text instantly — choose paragraphs, sentences, words, or lists, and export as plain text, HTML, or Markdown.",
    featuresTitle: "Features",
    features: [
      "Multiple Output Formats",
      "Three Export Types",
      "Custom Quantity",
      'Start with "Lorem ipsum…"',
      "One-Click Copy",
    ],
  },

  // Hero Section
  hero: {
    badge: "Free Placeholder Text Generator",
    titleLine1: "Generate Lorem Ipsum",
    titleGradient: "Placeholder Text Instantly",
    subtitle: "Create paragraphs, sentences, words, or lists of placeholder text in seconds. Export as plain text, HTML, or Markdown. No login required.",
  },

  // Feature Cards (shown on homepage)
  featureCards: [
    {
      icon: "📄",
      title: "Multiple Output Formats",
      description: "Generate by paragraphs, sentences, words, or list items — choose exactly what you need.",
    },
    {
      icon: "📋",
      title: "Three Export Types",
      description: "Copy as plain text, valid HTML <p> tags, or Markdown — ready to paste anywhere.",
    },
    {
      icon: "⚡",
      title: "One-Click Copy",
      description: "Instantly copy generated text to clipboard with a single click. No fuss, no friction.",
    },
  ],

  // Features (5 items for site.ts features array)
  features: [
    {
      title: "Multiple Output Formats",
      description: "Generate by paragraphs, sentences, words, or list items",
    },
    {
      title: "Three Export Types",
      description: "Copy as plain text, valid HTML <p> tags, or Markdown",
    },
    {
      title: "Custom Quantity",
      description: "Choose exactly how many paragraphs, sentences, or words you need",
    },
    {
      title: 'Start with "Lorem ipsum…"',
      description: "Toggle the classic opening phrase on or off",
    },
    {
      title: "One-Click Copy",
      description: "Copy generated text to clipboard instantly",
    },
  ],

  // Tags
  tags: ["lorem ipsum", "placeholder text", "dummy text", "lorem ipsum generator", "developer tools", "design tools"],

  // Category
  category: "Developer Tools",

  // Related Tools (cross-linking to sibling Jagodana tools for internal SEO)
  relatedTools: [
    {
      name: "Favicon Generator",
      url: "https://favicon-generator.jagodana.com",
      icon: "🎨",
      description: "Generate all favicon sizes + manifest from any image.",
    },
    {
      name: "Sitemap Checker",
      url: "https://sitemap-checker.jagodana.com",
      icon: "🔍",
      description: "Discover and validate sitemaps on any website.",
    },
    {
      name: "Regex Playground",
      url: "https://regex-playground.jagodana.com",
      icon: "🧪",
      description: "Build, test & debug regular expressions in real-time.",
    },
    {
      name: "Screenshot Beautifier",
      url: "https://screenshot-beautifier.jagodana.com",
      icon: "📸",
      description: "Transform screenshots into beautiful images.",
    },
    {
      name: "Color Palette Explorer",
      url: "https://color-palette-explorer.jagodana.com",
      icon: "🎭",
      description: "Extract color palettes from any image.",
    },
    {
      name: "Logo Maker",
      url: "https://logo-maker.jagodana.com",
      icon: "✏️",
      description: "Create a professional logo in 60 seconds.",
    },
  ],

  // HowTo Steps (drives HowTo JSON-LD schema for rich results)
  howToSteps: [
    {
      name: "Choose Output Type",
      text: "Select whether you want to generate paragraphs, sentences, individual words, or a list of items.",
      url: "",
    },
    {
      name: "Set the Count",
      text: "Enter the number of paragraphs, sentences, or words you need using the count input (1–50 for paragraphs/sentences/lists, 1–500 for words).",
      url: "",
    },
    {
      name: "Pick Export Format",
      text: "Choose your export format: Plain Text for general use, HTML for web development, or Markdown for documentation and static sites.",
      url: "",
    },
    {
      name: "Toggle Classic Opening",
      text: 'Optionally enable the "Start with Lorem ipsum…" toggle to begin your text with the classic Lorem ipsum dolor sit amet phrase.',
      url: "",
    },
    {
      name: "Generate and Copy",
      text: 'Click "Generate" to create fresh placeholder text, then click "Copy to Clipboard" to copy it instantly.',
      url: "",
    },
  ],
  howToTotalTime: "PT1M", // ISO 8601 duration

  // FAQ (drives both the FAQ UI section and FAQPage JSON-LD schema)
  faq: [
    {
      question: "What is lorem ipsum?",
      answer: "Lorem ipsum is placeholder text commonly used in the design and publishing industries. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. It is used to fill space where real content will eventually go, allowing designers to focus on layout without being distracted by readable text.",
    },
    {
      question: "Is the generated text random or fixed?",
      answer: "The text is randomly generated each time you click Generate, using an authentic word bank of over 150 words derived from classical Lorem ipsum passages. Each paragraph, sentence, or word sequence will be unique.",
    },
    {
      question: "What export formats are supported?",
      answer: "The tool supports three export formats: Plain Text (for general use, with bullet points for lists), HTML (with proper <p> or <ul>/<li> tags for web development), and Markdown (with paragraph breaks or dash-prefixed list items for documentation).",
    },
    {
      question: "What is the maximum amount of text I can generate?",
      answer: "You can generate up to 50 paragraphs, 50 sentences, 50 list items, or 500 words in a single generation. For most design and development purposes this is more than sufficient.",
    },
    {
      question: "Does this tool send my data to a server?",
      answer: "No. All text generation happens entirely in your browser using JavaScript. No data is sent to any server, and no login or account is required. Your generated text stays completely private.",
    },
  ],

  // ====== PAGES (for sitemap + per-page SEO) ======
  pages: {
    "/": {
      title: "Lorem Ipsum Generator — Placeholder Text for Developers & Designers",
      description: "Generate lorem ipsum placeholder text instantly. Choose paragraphs, sentences, words, or lists. Copy as plain text, HTML, or Markdown — no login required.",
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
