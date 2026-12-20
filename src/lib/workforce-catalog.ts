export interface SkillDefinition {
  id: string;
  name: string;
  department: string;
  departmentSlug: string;
  hubUrl: string;
  description: string;
}

export const WORKFORCE_CATALOG: SkillDefinition[] = [
  // 01 Developers
  { id: "superpowers", name: "Superpowers", department: "Developers", departmentSlug: "dev", hubUrl: "https://nuralyf-dev-hub.vercel.app/", description: "Planning, architecture, and TDD workflow" },
  { id: "context7", name: "Context7", department: "Developers", departmentSlug: "dev", hubUrl: "https://nuralyf-dev-hub.vercel.app/", description: "Live version-exact documentation lookup" },
  { id: "mcp-builder", name: "MCP Builder", department: "Developers", departmentSlug: "dev", hubUrl: "https://nuralyf-dev-hub.vercel.app/", description: "Wire AI tools and MCP servers" },
  { id: "skill-creator", name: "Skill Creator", department: "Developers", departmentSlug: "dev", hubUrl: "https://nuralyf-dev-hub.vercel.app/", description: "Scaffold new custom AI skills" },
  { id: "webapp-testing", name: "Webapp Testing", department: "Developers", departmentSlug: "dev", hubUrl: "https://nuralyf-dev-hub.vercel.app/", description: "Automated browser QA and testing" },
  { id: "dev-mem", name: "Dev-Mem", department: "Developers", departmentSlug: "dev", hubUrl: "https://nuralyf-dev-hub.vercel.app/", description: "Cross-session project memory and context" },

  // 02 Design
  { id: "frontend-design", name: "frontend-design", department: "Design", departmentSlug: "design", hubUrl: "https://nuralyf-design-hub-1vq7.vercel.app/", description: "Bold React and Tailwind UI design" },
  { id: "web-artifacts", name: "web-artifacts", department: "Design", departmentSlug: "design", hubUrl: "https://nuralyf-design-hub-1vq7.vercel.app/", description: "Interactive shadcn HTML artifacts" },
  { id: "canvas-design", name: "canvas-design", department: "Design", departmentSlug: "design", hubUrl: "https://nuralyf-design-hub-1vq7.vercel.app/", description: "Visual art and poster layout direction" },
  { id: "algorithmic-art", name: "algorithmic-art", department: "Design", departmentSlug: "design", hubUrl: "https://nuralyf-design-hub-1vq7.vercel.app/", description: "Generative p5.js visuals" },
  { id: "ui-ux-pro-max", name: "ui-ux-pro-max", department: "Design", departmentSlug: "design", hubUrl: "https://nuralyf-design-hub-1vq7.vercel.app/", description: "Design system tokens and UX critique" },
  { id: "slack-gif", name: "slack-gif", department: "Design", departmentSlug: "design", hubUrl: "https://nuralyf-design-hub-1vq7.vercel.app/", description: "Animated GIF concepts for team chat" },

  // 03 Marketing
  { id: "seo-audit", name: "seo-audit", department: "Marketing", departmentSlug: "marketing", hubUrl: "https://nuralyf-marketing-hub.vercel.app/", description: "On-page SEO diagnosis and fixes" },
  { id: "programmatic-seo", name: "programmatic-seo", department: "Marketing", departmentSlug: "marketing", hubUrl: "https://nuralyf-marketing-hub.vercel.app/", description: "Scaled landing page templates from data" },
  { id: "ai-seo", name: "ai-seo", department: "Marketing", departmentSlug: "marketing", hubUrl: "https://nuralyf-marketing-hub.vercel.app/", description: "Optimize content for AI answer engines" },
  { id: "cro", name: "cro", department: "Marketing", departmentSlug: "marketing", hubUrl: "https://nuralyf-marketing-hub.vercel.app/", description: "Conversion rate optimization for pages and forms" },
  { id: "ad-creative", name: "ad-creative", department: "Marketing", departmentSlug: "marketing", hubUrl: "https://nuralyf-marketing-hub.vercel.app/", description: "High-converting ad copy variations" },
  { id: "mktg-psychology", name: "mktg-psychology", department: "Marketing", departmentSlug: "marketing", hubUrl: "https://nuralyf-marketing-hub.vercel.app/", description: "Behavioral triggers and persuasion frameworks" },

  // 04 Social & Content
  { id: "social", name: "social", department: "Social & Content", departmentSlug: "social", hubUrl: "https://nuralyf-social-content-hub.vercel.app/", description: "Multi-platform social media posts" },
  { id: "copywriting", name: "copywriting", department: "Social & Content", departmentSlug: "social", hubUrl: "https://nuralyf-social-content-hub.vercel.app/", description: "Rewrite landing page or marketing copy" },
  { id: "content-strategy", name: "content-strategy", department: "Social & Content", departmentSlug: "social", hubUrl: "https://nuralyf-social-content-hub.vercel.app/", description: "Topic maps and editorial calendars" },
  { id: "video", name: "video", department: "Social & Content", departmentSlug: "social", hubUrl: "https://nuralyf-social-content-hub.vercel.app/", description: "Video scripts and production storyboards" },
  { id: "pillar-content", name: "pillar-content", department: "Social & Content", departmentSlug: "social", hubUrl: "https://nuralyf-social-content-hub.vercel.app/", description: "Hub-and-cluster authority articles" },
  { id: "email-sequences", name: "email-sequences", department: "Social & Content", departmentSlug: "social", hubUrl: "https://nuralyf-social-content-hub.vercel.app/", description: "Lifecycle and drip email flows" },

  // 05 Finance
  { id: "dcf-model", name: "dcf-model", department: "Finance", departmentSlug: "finance", hubUrl: "https://nuralyf-finance-hub.vercel.app/", description: "Discounted cash-flow valuation" },
  { id: "3-statements", name: "3-statements", department: "Finance", departmentSlug: "finance", hubUrl: "https://nuralyf-finance-hub.vercel.app/", description: "Income statement, balance sheet, and cash flow" },
  { id: "lbo-model", name: "lbo-model", department: "Finance", departmentSlug: "finance", hubUrl: "https://nuralyf-finance-hub.vercel.app/", description: "Leveraged buyout financial modeling" },
  { id: "comps-analysis", name: "comps-analysis", department: "Finance", departmentSlug: "finance", hubUrl: "https://nuralyf-finance-hub.vercel.app/", description: "Comparable company analysis" },
  { id: "pricing", name: "pricing", department: "Finance", departmentSlug: "finance", hubUrl: "https://nuralyf-finance-hub.vercel.app/", description: "Packaging tiers and monetization strategy" },
  { id: "pitch-deck", name: "pitch-deck", department: "Finance", departmentSlug: "finance", hubUrl: "https://nuralyf-finance-hub.vercel.app/", description: "Investor pitch deck outline and narrative" },

  // 06 Operations
  { id: "sop-builder", name: "sop-builder", department: "Operations", departmentSlug: "ops", hubUrl: "https://nuralyf-operations-hub.vercel.app/", description: "Standard Operating Procedures" },
  { id: "incident-postmortem", name: "incident-postmortem", department: "Operations", departmentSlug: "ops", hubUrl: "https://nuralyf-operations-hub.vercel.app/", description: "Blameless incident post-mortems" },
  { id: "business-case", name: "business-case", department: "Operations", departmentSlug: "ops", hubUrl: "https://nuralyf-operations-hub.vercel.app/", description: "ROI calculation and business cases" },
  { id: "launch-runbook", name: "launch-runbook", department: "Operations", departmentSlug: "ops", hubUrl: "https://nuralyf-operations-hub.vercel.app/", description: "Go-live checklists and DNS cutover" },
  { id: "internal-comms", name: "internal-comms", department: "Operations", departmentSlug: "ops", hubUrl: "https://nuralyf-operations-hub.vercel.app/", description: "Status reports, updates, and FAQs" },
  { id: "xlsx", name: "xlsx", department: "Operations", departmentSlug: "ops", hubUrl: "https://nuralyf-operations-hub.vercel.app/", description: "Excel formulas and spreadsheet structures" },

  // 07 Legal
  { id: "contract-review", name: "contract-review", department: "Legal", departmentSlug: "legal", hubUrl: "https://nuralyf-legal-hub.vercel.app/", description: "Clause-by-clause contract review and redlines" },
  { id: "nda-triage", name: "nda-triage", department: "Legal", departmentSlug: "legal", hubUrl: "https://nuralyf-legal-hub.vercel.app/", description: "Fast NDA triage and red-flag check" },
  { id: "legal-risk", name: "legal-risk", department: "Legal", departmentSlug: "legal", hubUrl: "https://nuralyf-legal-hub.vercel.app/", description: "Legal exposure mapping and mitigation" },
  { id: "compliance", name: "compliance", department: "Legal", departmentSlug: "legal", hubUrl: "https://nuralyf-legal-hub.vercel.app/", description: "Regulatory checks (UU PDP, GDPR, ISO)" },
  { id: "docx", name: "docx", department: "Legal", departmentSlug: "legal", hubUrl: "https://nuralyf-legal-hub.vercel.app/", description: "Word tracked-changes style legal edits" },
  { id: "sql-queries", name: "sql-queries", department: "Legal", departmentSlug: "legal", hubUrl: "https://nuralyf-legal-hub.vercel.app/", description: "Read-only SQL queries for audits and legal ops" },
];