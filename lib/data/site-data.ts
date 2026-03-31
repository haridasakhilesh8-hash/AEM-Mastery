import type {
  BlogPost,
  CaseStudy,
  FaqItem,
  LearningPath,
  Resource,
  SiteConfig,
  Testimonial,
  Topic,
  TopicCategory,
  TopicCategorySlug,
  Tutorial
} from "@/types/content";

export const siteConfig: SiteConfig = {
  name: "AEM Mastery",
  tagline: "Structured Adobe Experience Manager learning for modern teams",
  description:
    "A premium learning platform for Adobe Experience Manager authors, developers, admins, and architects.",
  navItems: [
    { href: "/", label: "Home" },
    { href: "/learning-paths", label: "Learning Paths" },
    { href: "/topics", label: "Topics" },
    { href: "/tutorials", label: "Tutorials" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/resources", label: "Resources" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" }
  ],
  footerColumns: [
    {
      title: "Platform",
      links: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" }
      ]
    },
    {
      title: "Learn",
      links: [
        { href: "/learning-paths", label: "Learning Paths" },
        { href: "/topics", label: "AEM Topics" },
        { href: "/tutorials", label: "Tutorials" }
      ]
    },
    {
      title: "Explore",
      links: [
        { href: "/case-studies", label: "Case Studies" },
        { href: "/resources", label: "Resources" },
        { href: "/blog", label: "Blog" }
      ]
    }
  ]
};

export const topicCategories: TopicCategory[] = [
  {
    slug: "fundamentals",
    title: "AEM Basics & Introduction",
    description:
      "Build a strong foundation in AEM architecture, terminology, product positioning, and delivery models.",
    highlight: "Best for first-time learners and interview preparation"
  },
  {
    slug: "authoring",
    title: "Authoring",
    description:
      "Understand pages, templates, fragments, DAM operations, and the content workflows that matter to business teams.",
    highlight: "Ideal for authors, marketers, and content strategists"
  },
  {
    slug: "development",
    title: "Development in AEM",
    description:
      "Learn Sling, OSGi, HTL, Sling Models, ClientLibs, dialogs, and reusable component design patterns.",
    highlight: "Hands-on track for AEM developers"
  },
  {
    slug: "workflows",
    title: "Workflows & Automation",
    description:
      "Map how teams move content from draft to approval to release with audit-friendly automation.",
    highlight: "Useful for content operations and governance"
  },
  {
    slug: "advanced",
    title: "Advanced Features",
    description:
      "Go deeper into personalization, MSM, Forms, headless delivery, GraphQL, and Adobe integrations.",
    highlight: "For teams designing enterprise-grade platforms"
  },
  {
    slug: "operations",
    title: "Delivery & Operations",
    description:
      "Cover Cloud Manager, CI/CD, repository structure, launches, migration, and release management practices.",
    highlight: "Great for admins, lead developers, and architects"
  },
  {
    slug: "optimization",
    title: "Testing, Optimization & Best Practices",
    description:
      "Focus on performance, security, permissions, debugging, accessibility, SEO, and observability.",
    highlight: "Critical for production-readiness"
  },
  {
    slug: "resources",
    title: "Tools & Resources",
    description:
      "Discover the tooling, documentation, starter kits, and community references that support day-to-day AEM work.",
    highlight: "Useful across every role"
  }
];

export const topics: Topic[] = [
  {
    slug: "what-is-aem",
    title: "What Is AEM and Where It Fits",
    description:
      "Learn how AEM functions as an enterprise CMS and digital experience platform inside the Adobe ecosystem.",
    summary:
      "This topic explains AEM in business and technical language so beginners can describe it clearly and experienced learners can position it against other content platforms.",
    level: "Beginner",
    estimatedTime: "25 min",
    audience: ["Author", "Developer", "Admin", "Architect", "Marketer"],
    prerequisites: ["Basic understanding of websites and digital content"],
    keyConcepts: [
      "CMS versus DXP",
      "AEM Sites and AEM Assets",
      "Business value for teams",
      "Cloud-first delivery direction"
    ],
    whyItMatters:
      "A strong understanding of what AEM actually solves makes every later topic easier, from authoring and development to architecture decisions.",
    realWorldExample:
      "A retail brand uses AEM to let marketing teams manage campaign pages, product assets, and reusable content fragments without waiting on engineering for every update.",
    category: "fundamentals",
    relatedTopics: ["aem-architecture", "aem-versions-and-deployment-models"],
    tutorialSlugs: ["tour-of-the-aem-platform"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "aem-architecture",
    title: "AEM Architecture",
    description:
      "Understand the main runtime layers of AEM, including Sling, OSGi, Oak, and the request-render-response flow.",
    summary:
      "This topic breaks down how requests move through AEM and why the repository, scripts, services, and caching layers all matter together.",
    level: "Beginner",
    estimatedTime: "35 min",
    audience: ["Developer", "Admin", "Architect"],
    prerequisites: ["What Is AEM and Where It Fits"],
    keyConcepts: [
      "Apache Sling",
      "OSGi services",
      "Oak and JCR",
      "Request resolution"
    ],
    whyItMatters:
      "Architecture knowledge helps developers debug faster and helps architects explain how content models, services, and delivery layers relate in production.",
    realWorldExample:
      "When a user requests a campaign page, Sling resolves the resource, HTL renders the component tree, OSGi services supply business logic, and the response is served through cached delivery layers.",
    category: "fundamentals",
    relatedTopics: [
      "author-publish-dispatcher",
      "repository-structure-crx-jcr",
      "sling-osgi-fundamentals"
    ],
    tutorialSlugs: ["request-flow-walkthrough"],
    resourceSlugs: ["adobe-experience-manager-docs", "crxde-lite-workbench"]
  },
  {
    slug: "author-publish-dispatcher",
    title: "Author, Publish, Dispatcher",
    description:
      "See how authoring environments, publish instances, and dispatcher caching work together for secure and fast delivery.",
    summary:
      "This topic covers the classic AEM topology and connects content editing, activation, cache invalidation, and public site delivery.",
    level: "Beginner",
    estimatedTime: "30 min",
    audience: ["Author", "Developer", "Admin", "Architect"],
    prerequisites: ["What Is AEM and Where It Fits"],
    keyConcepts: [
      "Author and publish separation",
      "Activation and replication concepts",
      "Dispatcher caching",
      "Security boundaries"
    ],
    whyItMatters:
      "This is one of the most important operational ideas in AEM because authoring and public delivery have different performance, governance, and security needs.",
    realWorldExample:
      "A marketing manager publishes a homepage update from Author, the change reaches Publish, and Dispatcher flush rules ensure visitors see the updated version quickly instead of stale cache.",
    category: "fundamentals",
    relatedTopics: ["dispatcher-caching-and-security", "workflows-and-approvals"],
    tutorialSlugs: ["author-to-publish-content-flow"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "repository-structure-crx-jcr",
    title: "Repository Structure, CRX, and JCR",
    description:
      "Learn how AEM stores content, code, configurations, and indexes inside its repository structure.",
    summary:
      "AEM projects rely on predictable repository organization. This topic introduces the key paths and how teams use them in real projects.",
    level: "Intermediate",
    estimatedTime: "40 min",
    audience: ["Developer", "Admin", "Architect"],
    prerequisites: ["AEM Architecture"],
    keyConcepts: [
      "/apps, /libs, /content, /conf, /content/dam",
      "CRXDE Lite basics",
      "Nodes and properties",
      "Index awareness"
    ],
    whyItMatters:
      "Teams that understand repository structure make fewer mistakes with templates, policies, content packages, and environment setup.",
    realWorldExample:
      "A developer debugs why a template policy is not taking effect and traces the issue through `/conf` policies, component resource types, and inherited content structures in the repository.",
    category: "operations",
    relatedTopics: [
      "project-setup-and-local-development",
      "core-components-and-content-policies",
      "testing-and-debugging"
    ],
    tutorialSlugs: ["repository-tour-and-content-lookup"],
    resourceSlugs: ["crxde-lite-workbench", "aem-project-archetype"]
  },
  {
    slug: "aem-versions-and-deployment-models",
    title: "AEM Versions, Sites vs Assets, and Deployment Models",
    description:
      "Compare AEM Sites and Assets, then understand Cloud Service versus on-premise or managed deployments.",
    summary:
      "This topic gives learners the language needed to compare product capabilities and choose the right operating model for a program.",
    level: "Beginner",
    estimatedTime: "25 min",
    audience: ["Author", "Developer", "Admin", "Architect", "Marketer"],
    prerequisites: ["What Is AEM and Where It Fits"],
    keyConcepts: [
      "AEM Sites and AEM Assets",
      "Cloud Service versus AEM 6.5",
      "Managed services context",
      "Modern deployment tradeoffs"
    ],
    whyItMatters:
      "AEM conversations often blend product capabilities and hosting models. Clear separation helps teams plan scope, skills, and timelines more effectively.",
    realWorldExample:
      "A company moving from an older on-premise installation to AEM as a Cloud Service needs to rethink pipelines, deployment cadence, and operational ownership.",
    category: "fundamentals",
    relatedTopics: ["cloud-manager-and-cicd", "migration-upgrades-and-launches"],
    tutorialSlugs: ["cloud-service-readiness-checklist"],
    resourceSlugs: ["adobe-experience-manager-docs", "certification-roadmap"]
  },
  {
    slug: "pages-templates-and-components",
    title: "Pages, Templates, and Components",
    description:
      "Understand the building blocks of page authoring in AEM and how structure, layout, and reusable content blocks connect.",
    summary:
      "This topic introduces the authoring fundamentals every learner needs before moving into dialogs, policies, and custom component implementation.",
    level: "Beginner",
    estimatedTime: "35 min",
    audience: ["Author", "Developer", "Marketer"],
    prerequisites: ["What Is AEM and Where It Fits"],
    keyConcepts: [
      "Page hierarchy",
      "Static versus editable templates",
      "Component instances",
      "Page composition"
    ],
    whyItMatters:
      "Pages, templates, and components shape the day-to-day authoring experience, so understanding them early helps both business and technical users speak the same language.",
    realWorldExample:
      "An author creates a campaign landing page using a promotional template, then drops hero, text, image, and CTA components into the layout without touching code.",
    category: "authoring",
    relatedTopics: [
      "core-components-and-content-policies",
      "editable-templates-and-component-development"
    ],
    tutorialSlugs: ["build-your-first-landing-page"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "core-components-and-content-policies",
    title: "Core Components and Content Policies",
    description:
      "Learn how to use Adobe Core Components and template policies to create governed, reusable authoring systems.",
    summary:
      "This topic shows how content policies reduce duplication, control style choices, and keep component behavior consistent across page types.",
    level: "Intermediate",
    estimatedTime: "35 min",
    audience: ["Developer", "Author", "Architect"],
    prerequisites: ["Pages, Templates, and Components"],
    keyConcepts: [
      "Core Component reuse",
      "Style System",
      "Allowed components",
      "Policy-driven defaults"
    ],
    whyItMatters:
      "Policies let teams balance flexibility and governance without forking every component or hardcoding design rules into content.",
    realWorldExample:
      "A global brand allows only approved hero variants on product pages by configuring a content policy instead of relying on manual author discipline.",
    category: "authoring",
    relatedTopics: [
      "editable-templates-and-component-development",
      "seo-accessibility-and-performance"
    ],
    tutorialSlugs: ["configure-template-policies-for-authors"],
    resourceSlugs: ["core-tools-and-extensions"]
  },
  {
    slug: "experience-fragments-and-content-fragments",
    title: "Experience Fragments and Content Fragments",
    description:
      "Compare reusable layout-oriented fragments with structured, channel-neutral content fragments and models.",
    summary:
      "This topic helps learners choose the right reuse strategy for web, mobile, campaign, and headless delivery scenarios.",
    level: "Intermediate",
    estimatedTime: "40 min",
    audience: ["Author", "Developer", "Architect", "Content Strategist"],
    prerequisites: ["Pages, Templates, and Components"],
    keyConcepts: [
      "Experience Fragment composition",
      "Content Fragment models",
      "Structured content design",
      "Cross-channel reuse"
    ],
    whyItMatters:
      "Fragment strategy affects author workflows, omnichannel delivery, governance, and future headless adoption.",
    realWorldExample:
      "A marketing team uses an Experience Fragment for a promotional banner on multiple sites, while product teams use Content Fragments to syndicate product narratives to web, app, and kiosk channels.",
    category: "authoring",
    relatedTopics: ["headless-aem-and-graphql", "digital-asset-management"],
    tutorialSlugs: ["fragment-strategy-for-multichannel-content"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "digital-asset-management",
    title: "Digital Asset Management in AEM",
    description:
      "Manage asset uploads, metadata, renditions, tagging, approvals, and searchability inside AEM Assets.",
    summary:
      "This topic focuses on how teams manage creative operations and keep asset libraries organized and reusable.",
    level: "Beginner",
    estimatedTime: "30 min",
    audience: ["Author", "Marketer", "Admin", "Content Strategist"],
    prerequisites: ["What Is AEM and Where It Fits"],
    keyConcepts: [
      "Metadata and tagging",
      "Renditions",
      "Collections and search",
      "Versioning and governance"
    ],
    whyItMatters:
      "AEM assets often become the shared source of truth for campaign execution, localization, and brand consistency.",
    realWorldExample:
      "A regional campaign team uploads approved product images, tags them by region and season, and lets downstream page authors reuse those assets without duplicating files.",
    category: "authoring",
    relatedTopics: ["forms-search-and-navigation", "workflows-and-approvals"],
    tutorialSlugs: ["organize-your-dam-for-campaign-scale"],
    resourceSlugs: ["adobe-experience-manager-docs", "core-tools-and-extensions"]
  },
  {
    slug: "project-setup-and-local-development",
    title: "Project Setup and Local Development",
    description:
      "Set up an AEM project using the archetype, local SDK tooling, package structure, and developer workflows.",
    summary:
      "This topic turns theory into practice by showing how AEM projects are assembled and worked on locally.",
    level: "Intermediate",
    estimatedTime: "45 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["AEM Architecture", "Repository Structure, CRX, and JCR"],
    keyConcepts: [
      "Project archetype",
      "Maven modules",
      "Local SDK workflow",
      "Run modes and packaging"
    ],
    whyItMatters:
      "A well-structured project setup reduces onboarding time and prevents confusion about where code, config, content, and front-end assets belong.",
    realWorldExample:
      "A new developer joins a team, generates the project scaffold from the archetype, runs the local SDK, and deploys core modules before starting component work.",
    category: "operations",
    relatedTopics: ["cloud-manager-and-cicd", "editable-templates-and-component-development"],
    tutorialSlugs: ["local-sdk-project-bootstrap"],
    resourceSlugs: ["aem-project-archetype", "core-tools-and-extensions"]
  },
  {
    slug: "sling-osgi-fundamentals",
    title: "Sling and OSGi Fundamentals",
    description:
      "Understand the runtime programming model behind AEM, including resources, adaptation, services, and modular configuration.",
    summary:
      "This topic gives developers the conceptual tools they need to build maintainable custom code inside AEM.",
    level: "Intermediate",
    estimatedTime: "45 min",
    audience: ["Developer", "Architect", "Admin"],
    prerequisites: ["AEM Architecture"],
    keyConcepts: [
      "Resources and adaptation",
      "OSGi bundles and services",
      "Dependency injection",
      "Configuration strategy"
    ],
    whyItMatters:
      "Once learners understand Sling and OSGi, component rendering, service design, and debugging become much more predictable.",
    realWorldExample:
      "A custom service pulls product data from an integration endpoint, is registered as an OSGi service, then injected into Sling Models that power multiple components.",
    category: "development",
    relatedTopics: ["htl-sling-models-and-rendering", "servlets-clientlibs-and-dialogs"],
    tutorialSlugs: ["service-and-model-wiring-basics"],
    resourceSlugs: ["adobe-experience-manager-docs", "core-tools-and-extensions"]
  },
  {
    slug: "htl-sling-models-and-rendering",
    title: "HTL, Sling Models, and Rendering Patterns",
    description:
      "Use HTL for presentation and Sling Models for clean data preparation in reusable component implementations.",
    summary:
      "This topic focuses on rendering best practices, separating business logic from the view, and building maintainable component code.",
    level: "Intermediate",
    estimatedTime: "50 min",
    audience: ["Developer", "Architect"],
    prerequisites: ["Sling and OSGi Fundamentals", "Pages, Templates, and Components"],
    keyConcepts: [
      "HTL syntax",
      "Model adaptation",
      "Exporter patterns",
      "Presentation logic boundaries"
    ],
    whyItMatters:
      "Teams that keep logic out of templates build AEM components that are easier to test, review, and extend.",
    realWorldExample:
      "A hero component reads authored fields in a Sling Model, normalizes defaults, and exposes a small API that HTL renders into accessible markup.",
    category: "development",
    relatedTopics: ["editable-templates-and-component-development", "testing-and-debugging"],
    tutorialSlugs: ["build-a-reusable-hero-component"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "servlets-clientlibs-and-dialogs",
    title: "Servlets, ClientLibs, and Dialogs",
    description:
      "Learn how request handlers, front-end asset packaging, and author dialogs work together inside modern AEM components.",
    summary:
      "This topic covers a trio of practical implementation concerns that appear in almost every real project.",
    level: "Intermediate",
    estimatedTime: "45 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["Sling and OSGi Fundamentals"],
    keyConcepts: [
      "Sling servlets",
      "Client library categories",
      "Granite UI dialogs",
      "Author experience design"
    ],
    whyItMatters:
      "Strong AEM implementations require more than HTL alone. Teams need APIs, well-structured assets, and dialogs that authors can use confidently.",
    realWorldExample:
      "A search autocomplete component uses a servlet for results, a ClientLib for UI behavior, and a dialog so authors can configure search sources and limits.",
    category: "development",
    relatedTopics: ["forms-search-and-navigation", "editable-templates-and-component-development"],
    tutorialSlugs: ["dialog-and-clientlib-integration"],
    resourceSlugs: ["core-tools-and-extensions"]
  },
  {
    slug: "editable-templates-and-component-development",
    title: "Editable Templates and Component Development",
    description:
      "Build custom components, configure editable templates, and shape structured authoring experiences for real site builds.",
    summary:
      "This is where learners connect templates, dialogs, models, policies, and front-end presentation into one coherent implementation workflow.",
    level: "Advanced",
    estimatedTime: "60 min",
    audience: ["Developer", "Architect"],
    prerequisites: ["HTL, Sling Models, and Rendering Patterns", "Core Components and Content Policies"],
    keyConcepts: [
      "Template structure",
      "Container components",
      "Policy inheritance",
      "Component composition"
    ],
    whyItMatters:
      "Custom component development is one of the most common reasons teams hire AEM developers, and quality here shapes the long-term authoring experience.",
    realWorldExample:
      "A team creates a modular campaign template with policy-controlled sections, custom hero and promo cards, and author-friendly defaults that reduce content setup time.",
    category: "development",
    relatedTopics: ["seo-accessibility-and-performance", "workflows-and-approvals"],
    tutorialSlugs: ["multi-component-landing-page-build"],
    resourceSlugs: ["aem-project-archetype", "adobe-experience-manager-docs"]
  },
  {
    slug: "workflows-and-approvals",
    title: "Workflows and Automation",
    description:
      "Design content approval flows, notifications, review steps, and custom workflow automation inside AEM.",
    summary:
      "This topic explains how AEM helps teams control publishing readiness, approvals, and operational accountability.",
    level: "Intermediate",
    estimatedTime: "35 min",
    audience: ["Author", "Admin", "Developer", "Content Strategist"],
    prerequisites: ["Author, Publish, Dispatcher"],
    keyConcepts: [
      "Workflow models",
      "Review steps",
      "Notifications",
      "Custom process steps"
    ],
    whyItMatters:
      "In enterprise environments, the publishing process matters as much as page creation. Workflows add governance, visibility, and repeatability.",
    realWorldExample:
      "A regulated business routes every new financial product page through legal review, brand review, and final approval before activation is allowed.",
    category: "workflows",
    relatedTopics: ["digital-asset-management", "migration-upgrades-and-launches"],
    tutorialSlugs: ["approval-workflow-for-marketing-pages"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "personalization-and-contexthub",
    title: "Personalization, Targeting, and ContextHub",
    description:
      "Explore how AEM supports audience-aware experiences, targeting rules, and contextual personalization strategies.",
    summary:
      "This topic introduces the building blocks behind personalized experiences and when teams should use them responsibly.",
    level: "Advanced",
    estimatedTime: "40 min",
    audience: ["Marketer", "Developer", "Architect"],
    prerequisites: ["What Is AEM and Where It Fits", "Pages, Templates, and Components"],
    keyConcepts: [
      "Audience segmentation",
      "ContextHub",
      "Targeted experiences",
      "Experience governance"
    ],
    whyItMatters:
      "Personalization can increase relevance, but it also adds complexity. Teams need clear content models and measurement plans before scaling it.",
    realWorldExample:
      "A B2B site shows different homepage proof points to first-time visitors and returning customers by using audience segments tied to campaign behavior.",
    category: "advanced",
    relatedTopics: ["adobe-integrations", "experience-fragments-and-content-fragments"],
    tutorialSlugs: ["targeted-homepage-experience-planning"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "msm-and-localization",
    title: "MSM, Localization, and Translation",
    description:
      "Use Multi-Site Manager and translation workflows to manage consistent global site experiences at scale.",
    summary:
      "This topic helps learners understand live copies, blueprint rollouts, and how regional teams inherit and localize content safely.",
    level: "Advanced",
    estimatedTime: "45 min",
    audience: ["Author", "Admin", "Architect", "Content Strategist"],
    prerequisites: ["Pages, Templates, and Components", "Workflows and Automation"],
    keyConcepts: [
      "Blueprints and live copies",
      "Rollout configuration",
      "Language copies",
      "Translation governance"
    ],
    whyItMatters:
      "Global organizations need content reuse without losing regional flexibility. MSM and translation workflows make that operationally possible.",
    realWorldExample:
      "A global software company rolls out a new product launch page from a central blueprint while local teams translate copy and swap approved regional assets.",
    category: "advanced",
    relatedTopics: ["digital-asset-management", "workflows-and-approvals"],
    tutorialSlugs: ["regional-site-rollout-with-msm"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "headless-aem-and-graphql",
    title: "Headless AEM, Content Fragment Models, and GraphQL",
    description:
      "Deliver structured content from AEM to web apps, mobile apps, and other channels through headless patterns.",
    summary:
      "This topic explains how headless AEM changes content modeling decisions and introduces GraphQL-driven delivery using Content Fragments.",
    level: "Advanced",
    estimatedTime: "55 min",
    audience: ["Developer", "Architect", "Content Strategist"],
    prerequisites: ["Experience Fragments and Content Fragments", "Sling and OSGi Fundamentals"],
    keyConcepts: [
      "Content Fragment Models",
      "GraphQL queries",
      "Headless content governance",
      "Omnichannel APIs"
    ],
    whyItMatters:
      "Headless adoption changes how teams model content, manage reuse, and think about presentation concerns across channels.",
    realWorldExample:
      "A mobile app fetches structured editorial content from AEM through GraphQL while the website uses the same content fragments inside a traditional page experience.",
    category: "advanced",
    relatedTopics: ["forms-search-and-navigation", "adobe-integrations"],
    tutorialSlugs: ["graph-ql-powered-content-fragment-delivery"],
    resourceSlugs: ["adobe-experience-manager-docs", "aem-project-archetype"]
  },
  {
    slug: "forms-search-and-navigation",
    title: "Forms, Search, and Navigation",
    description:
      "Cover AEM Forms basics, search patterns, Query Builder ideas, navigation modeling, and findability best practices.",
    summary:
      "This topic brings together interaction-heavy capabilities that help users find content, submit data, and move through a site confidently.",
    level: "Intermediate",
    estimatedTime: "45 min",
    audience: ["Author", "Developer", "Admin", "Architect"],
    prerequisites: ["Pages, Templates, and Components", "Servlets, ClientLibs, and Dialogs"],
    keyConcepts: [
      "AEM Forms concepts",
      "Query Builder and search patterns",
      "Navigation strategy",
      "Dynamic filtering"
    ],
    whyItMatters:
      "Search and navigation often determine whether large content libraries remain usable, while forms influence conversion and data quality.",
    realWorldExample:
      "A support portal uses structured navigation, search filters, and product inquiry forms so customers can find documentation and submit cases without leaving the site.",
    category: "advanced",
    relatedTopics: ["seo-accessibility-and-performance", "servlets-clientlibs-and-dialogs"],
    tutorialSlugs: ["search-driven-resource-center"],
    resourceSlugs: ["core-tools-and-extensions"]
  },
  {
    slug: "cloud-manager-and-cicd",
    title: "Cloud Manager and CI/CD",
    description:
      "Understand how AEM as a Cloud Service projects are built, tested, and deployed through Adobe-managed pipelines.",
    summary:
      "This topic introduces code quality gates, environment promotion, deployment automation, and operational collaboration in cloud-first programs.",
    level: "Advanced",
    estimatedTime: "40 min",
    audience: ["Developer", "Admin", "Architect"],
    prerequisites: ["Project Setup and Local Development", "AEM Versions, Sites vs Assets, and Deployment Models"],
    keyConcepts: [
      "Pipelines and quality gates",
      "Environment promotion",
      "Deployment cadence",
      "Operational readiness"
    ],
    whyItMatters:
      "Cloud Manager changes how teams ship AEM work. Release quality depends on automation, packaging discipline, and pipeline health.",
    realWorldExample:
      "A release train promotes a new feature from dev to stage after code quality checks pass, then deploys to production during a controlled window with minimal manual steps.",
    category: "operations",
    relatedTopics: ["testing-and-debugging", "migration-upgrades-and-launches"],
    tutorialSlugs: ["pipeline-ready-aem-project-checklist"],
    resourceSlugs: ["adobe-experience-manager-docs", "certification-roadmap"]
  },
  {
    slug: "dispatcher-caching-and-security",
    title: "Dispatcher, Caching, and Security",
    description:
      "Learn dispatcher rules, cache invalidation, request filtering, and secure delivery patterns for production AEM environments.",
    summary:
      "This topic explains how performance and security converge in the delivery tier and why thoughtful cache strategy matters.",
    level: "Advanced",
    estimatedTime: "50 min",
    audience: ["Developer", "Admin", "Architect"],
    prerequisites: ["Author, Publish, Dispatcher"],
    keyConcepts: [
      "Cache rules and invalidation",
      "Filter rules",
      "Access hardening",
      "Edge delivery patterns"
    ],
    whyItMatters:
      "A fast site is not enough if it exposes administrative paths or serves stale content after launches. Dispatcher design protects both user experience and platform safety.",
    realWorldExample:
      "A commerce campaign uses tight allowlists, asset caching rules, and flush agents so large traffic spikes do not overwhelm Publish instances during launch day.",
    category: "optimization",
    relatedTopics: ["seo-accessibility-and-performance", "testing-and-debugging"],
    tutorialSlugs: ["dispatcher-rule-review-workshop"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "testing-and-debugging",
    title: "Testing and Debugging in AEM",
    description:
      "Practice how to troubleshoot Sling Models, logs, workflows, packages, and front-end issues across environments.",
    summary:
      "This topic helps learners move from building features to supporting them with confidence in dev, stage, and production-like setups.",
    level: "Advanced",
    estimatedTime: "45 min",
    audience: ["Developer", "Admin", "Architect"],
    prerequisites: ["HTL, Sling Models, and Rendering Patterns", "Cloud Manager and CI/CD"],
    keyConcepts: [
      "Local debugging habits",
      "Log analysis",
      "AEM mocks and test strategy",
      "Production troubleshooting patterns"
    ],
    whyItMatters:
      "Enterprise platforms stay healthy when teams can find root causes quickly instead of guessing at symptoms.",
    realWorldExample:
      "A component fails only on stage because a configuration is missing. The team traces logs, validates OSGi configs, and adds a test to prevent the regression from returning.",
    category: "optimization",
    relatedTopics: ["dispatcher-caching-and-security", "seo-accessibility-and-performance"],
    tutorialSlugs: ["debugging-a-broken-component-release"],
    resourceSlugs: ["crxde-lite-workbench", "aem-project-archetype"]
  },
  {
    slug: "seo-accessibility-and-performance",
    title: "SEO, Accessibility, and Performance",
    description:
      "Combine content quality, technical optimization, and inclusive design to improve the real-world impact of AEM implementations.",
    summary:
      "This topic focuses on the cross-functional best practices that separate working websites from high-performing digital experiences.",
    level: "Intermediate",
    estimatedTime: "35 min",
    audience: ["Author", "Developer", "Architect", "Marketer"],
    prerequisites: ["Pages, Templates, and Components", "Dispatcher, Caching, and Security"],
    keyConcepts: [
      "Accessible component patterns",
      "Metadata and SEO hygiene",
      "Image and client library optimization",
      "Performance budgets"
    ],
    whyItMatters:
      "Search visibility, inclusive design, and performance are critical user-facing outcomes that should be designed into AEM solutions from the start.",
    realWorldExample:
      "A content team improves organic landing page traffic by fixing metadata, image loading strategy, heading structure, and page speed bottlenecks in a shared template system.",
    category: "optimization",
    relatedTopics: ["digital-asset-management", "editable-templates-and-component-development"],
    tutorialSlugs: ["seo-and-accessibility-checklist-for-aem-pages"],
    resourceSlugs: ["core-tools-and-extensions"]
  },
  {
    slug: "adobe-integrations",
    title: "Adobe Integrations",
    description:
      "Explore how AEM connects with Adobe Target, Analytics, Tags, and external business systems in enterprise programs.",
    summary:
      "This topic introduces integration thinking, including where content ownership ends and data or targeting systems begin.",
    level: "Advanced",
    estimatedTime: "40 min",
    audience: ["Developer", "Architect", "Marketer"],
    prerequisites: ["Personalization, Targeting, and ContextHub", "AEM Architecture"],
    keyConcepts: [
      "Adobe ecosystem fit",
      "Target and Analytics touchpoints",
      "API-driven integrations",
      "Governance and ownership"
    ],
    whyItMatters:
      "Most enterprise AEM programs do not operate in isolation. Integration strategy affects measurement, personalization, and operational complexity.",
    realWorldExample:
      "A campaign page pushes behavioral signals into analytics, reads audience rules from Adobe Target, and pulls enrichment data from a product API to tailor the experience.",
    category: "advanced",
    relatedTopics: ["headless-aem-and-graphql", "personalization-and-contexthub"],
    tutorialSlugs: ["planning-an-aem-integration-landscape"],
    resourceSlugs: ["adobe-experience-manager-docs"]
  },
  {
    slug: "migration-upgrades-and-launches",
    title: "Migration, Upgrades, and Launches",
    description:
      "Prepare for large-scale change with migration planning, scheduled launches, version upgrades, and release governance.",
    summary:
      "This topic helps learners understand how AEM programs evolve over time and how teams manage change without disrupting business operations.",
    level: "Advanced",
    estimatedTime: "45 min",
    audience: ["Admin", "Architect", "Developer", "Content Strategist"],
    prerequisites: ["AEM Versions, Sites vs Assets, and Deployment Models", "Cloud Manager and CI/CD"],
    keyConcepts: [
      "Migration planning",
      "Upgrade readiness",
      "Launch scheduling",
      "Content release management"
    ],
    whyItMatters:
      "Long-lived AEM programs need disciplined upgrade and launch planning to keep platforms secure, current, and operationally stable.",
    realWorldExample:
      "A financial services team schedules a quarterly release using launches, validates content and code in stage, then promotes the release through Cloud Manager after final governance checks.",
    category: "operations",
    relatedTopics: ["workflows-and-approvals", "cloud-manager-and-cicd"],
    tutorialSlugs: ["release-planning-for-aem-teams"],
    resourceSlugs: ["certification-roadmap", "adobe-experience-manager-docs"]
  },
  {
    slug: "tools-and-community",
    title: "Tools, Documentation, and Community",
    description:
      "Get familiar with the everyday tools and reference material that help AEM learners stay productive.",
    summary:
      "This topic acts as the learner enablement layer, showing where to find docs, workbench tools, starter projects, and certification guidance.",
    level: "Beginner",
    estimatedTime: "20 min",
    audience: ["Author", "Developer", "Admin", "Architect", "Marketer"],
    prerequisites: ["What Is AEM and Where It Fits"],
    keyConcepts: [
      "CRXDE Lite",
      "Maven and project archetypes",
      "Editor workflow",
      "Experience League references"
    ],
    whyItMatters:
      "AEM has a deep ecosystem, and knowing where to look for trustworthy documentation saves time and reduces avoidable mistakes.",
    realWorldExample:
      "A learner uses CRXDE Lite to inspect component nodes, reads official documentation for a dialog pattern, and then returns to the local project to implement it correctly.",
    category: "resources",
    relatedTopics: ["project-setup-and-local-development", "testing-and-debugging"],
    tutorialSlugs: ["tooling-stack-for-new-aem-teams"],
    resourceSlugs: ["crxde-lite-workbench", "adobe-experience-manager-docs", "certification-roadmap"]
  }
];

export const learningPaths: LearningPath[] = [
  {
    slug: "author",
    title: "AEM Author Path",
    shortLabel: "Author",
    tagline: "Build confidence in content creation, reuse, governance, and publishing.",
    description:
      "A guided path for content authors, marketers, and editors who need to create pages, manage assets, work with fragments, and publish safely.",
    level: "Beginner to Intermediate",
    estimatedDuration: "4 weeks",
    targetAudience: "Content authors, marketers, campaign managers, content strategists",
    overview:
      "This path focuses on how business teams work inside AEM day to day, from understanding page structure to managing assets, fragments, approvals, and localization.",
    outcomes: [
      "Create and update pages with confidence",
      "Use templates, components, and fragments effectively",
      "Manage assets and metadata with good governance",
      "Follow publishing and approval workflows cleanly"
    ],
    roadmap: [
      "what-is-aem",
      "author-publish-dispatcher",
      "pages-templates-and-components",
      "core-components-and-content-policies",
      "experience-fragments-and-content-fragments",
      "digital-asset-management",
      "workflows-and-approvals",
      "msm-and-localization",
      "seo-accessibility-and-performance"
    ],
    suggestedProjects: [
      "Create a campaign landing page with reusable hero and banner sections",
      "Organize a DAM folder structure for a quarterly launch",
      "Publish a localized page through a simple approval workflow"
    ],
    tutorialSlugs: [
      "build-your-first-landing-page",
      "organize-your-dam-for-campaign-scale",
      "approval-workflow-for-marketing-pages"
    ],
    resourceSlugs: ["adobe-experience-manager-docs", "certification-roadmap"]
  },
  {
    slug: "developer",
    title: "AEM Developer Path",
    shortLabel: "Developer",
    tagline: "Move from basic component work to production-grade AEM implementation patterns.",
    description:
      "A hands-on learning path for engineers who want to build components, models, services, dialogs, and deployment-ready AEM solutions.",
    level: "Intermediate to Advanced",
    estimatedDuration: "8 weeks",
    targetAudience: "Front-end developers, Java developers, full-stack engineers",
    overview:
      "This path emphasizes the development workflow, including local setup, Sling and OSGi, component architecture, HTL, testing, caching, and CI/CD.",
    outcomes: [
      "Set up and navigate an AEM project confidently",
      "Build reusable components and models",
      "Use dialogs, ClientLibs, and servlets correctly",
      "Debug, optimize, and ship with stronger engineering discipline"
    ],
    roadmap: [
      "what-is-aem",
      "aem-architecture",
      "repository-structure-crx-jcr",
      "project-setup-and-local-development",
      "sling-osgi-fundamentals",
      "htl-sling-models-and-rendering",
      "servlets-clientlibs-and-dialogs",
      "editable-templates-and-component-development",
      "headless-aem-and-graphql",
      "dispatcher-caching-and-security",
      "testing-and-debugging",
      "cloud-manager-and-cicd"
    ],
    suggestedProjects: [
      "Build a reusable hero component backed by a Sling Model",
      "Create an author-configurable search module with servlet-backed data",
      "Package a project for a Cloud Manager-ready pipeline"
    ],
    tutorialSlugs: [
      "local-sdk-project-bootstrap",
      "build-a-reusable-hero-component",
      "dispatcher-rule-review-workshop"
    ],
    resourceSlugs: [
      "aem-project-archetype",
      "core-tools-and-extensions",
      "adobe-experience-manager-docs"
    ]
  },
  {
    slug: "admin",
    title: "AEM Admin Path",
    shortLabel: "Admin",
    tagline: "Operate, secure, and support AEM environments with confidence.",
    description:
      "A practical path for administrators who need to manage permissions, environments, workflows, release coordination, and production stability.",
    level: "Intermediate to Advanced",
    estimatedDuration: "6 weeks",
    targetAudience: "AEM administrators, operations engineers, support specialists",
    overview:
      "This path focuses on operational ownership, from topology and repository awareness to security rules, pipeline flow, monitoring, launches, and content governance.",
    outcomes: [
      "Understand environment topology and repository structure",
      "Support secure publishing and cache management",
      "Coordinate pipelines, approvals, and release events",
      "Troubleshoot runtime issues more confidently"
    ],
    roadmap: [
      "what-is-aem",
      "author-publish-dispatcher",
      "repository-structure-crx-jcr",
      "project-setup-and-local-development",
      "digital-asset-management",
      "workflows-and-approvals",
      "cloud-manager-and-cicd",
      "dispatcher-caching-and-security",
      "testing-and-debugging",
      "migration-upgrades-and-launches"
    ],
    suggestedProjects: [
      "Review dispatcher filter and cache rules for a launch scenario",
      "Set up a release readiness checklist for content and code promotion",
      "Document a troubleshooting runbook for common authoring and publish issues"
    ],
    tutorialSlugs: [
      "author-to-publish-content-flow",
      "pipeline-ready-aem-project-checklist",
      "release-planning-for-aem-teams"
    ],
    resourceSlugs: [
      "adobe-experience-manager-docs",
      "crxde-lite-workbench",
      "certification-roadmap"
    ]
  },
  {
    slug: "architect",
    title: "AEM Architect Path",
    shortLabel: "Architect",
    tagline: "Design scalable AEM ecosystems across content, delivery, governance, and integrations.",
    description:
      "A strategic path for senior practitioners who need to connect authoring models, reusable architecture, operational maturity, and platform evolution.",
    level: "Advanced",
    estimatedDuration: "10 weeks",
    targetAudience: "Solution architects, technical leads, senior consultants",
    overview:
      "This path emphasizes platform strategy and long-term design choices, including content modeling, localization, headless delivery, integrations, release planning, and experience governance.",
    outcomes: [
      "Design scalable authoring and content models",
      "Balance flexibility, reuse, and governance",
      "Plan integrations and omnichannel delivery patterns",
      "Lead migration, upgrade, and operational roadmap decisions"
    ],
    roadmap: [
      "what-is-aem",
      "aem-architecture",
      "aem-versions-and-deployment-models",
      "author-publish-dispatcher",
      "core-components-and-content-policies",
      "experience-fragments-and-content-fragments",
      "personalization-and-contexthub",
      "msm-and-localization",
      "headless-aem-and-graphql",
      "adobe-integrations",
      "cloud-manager-and-cicd",
      "migration-upgrades-and-launches",
      "seo-accessibility-and-performance"
    ],
    suggestedProjects: [
      "Design a multi-region AEM rollout model with shared governance",
      "Define a headless content architecture for web and mobile delivery",
      "Create an integration blueprint for AEM, Adobe Target, and analytics tooling"
    ],
    tutorialSlugs: [
      "fragment-strategy-for-multichannel-content",
      "regional-site-rollout-with-msm",
      "planning-an-aem-integration-landscape"
    ],
    resourceSlugs: [
      "adobe-experience-manager-docs",
      "certification-roadmap",
      "aem-project-archetype"
    ]
  }
];

export const tutorials: Tutorial[] = [
  {
    slug: "tour-of-the-aem-platform",
    title: "Tour of the AEM Platform",
    description:
      "A guided walkthrough of Sites, Assets, authoring, and the core delivery model for new learners.",
    level: "Beginner",
    duration: "18 min",
    audience: ["Author", "Developer", "Marketer"],
    topicSlugs: ["what-is-aem", "aem-versions-and-deployment-models"]
  },
  {
    slug: "request-flow-walkthrough",
    title: "Understand the AEM Request Flow",
    description:
      "Trace a page request from URL resolution to Sling rendering so architecture concepts feel concrete.",
    level: "Beginner",
    duration: "22 min",
    audience: ["Developer", "Admin"],
    topicSlugs: ["aem-architecture", "author-publish-dispatcher"]
  },
  {
    slug: "author-to-publish-content-flow",
    title: "Author to Publish Content Flow",
    description:
      "See how content moves through approval, activation, cache invalidation, and public delivery.",
    level: "Beginner",
    duration: "20 min",
    audience: ["Author", "Admin"],
    topicSlugs: ["author-publish-dispatcher", "workflows-and-approvals"]
  },
  {
    slug: "build-your-first-landing-page",
    title: "Build Your First AEM Landing Page",
    description:
      "Use templates and components to create a polished campaign page without custom code.",
    level: "Beginner",
    duration: "25 min",
    audience: ["Author", "Marketer"],
    topicSlugs: ["pages-templates-and-components"]
  },
  {
    slug: "cloud-service-readiness-checklist",
    title: "Cloud Service Readiness Checklist",
    description:
      "Review the platform and delivery questions teams should answer before moving toward AEM as a Cloud Service.",
    level: "Beginner",
    duration: "16 min",
    audience: ["Admin", "Architect", "Developer"],
    topicSlugs: ["aem-versions-and-deployment-models"]
  },
  {
    slug: "repository-tour-and-content-lookup",
    title: "Repository Tour and Content Lookup",
    description:
      "Navigate key repository paths and understand how code, content, templates, and policies relate.",
    level: "Intermediate",
    duration: "20 min",
    audience: ["Developer", "Admin"],
    topicSlugs: ["repository-structure-crx-jcr"]
  },
  {
    slug: "configure-template-policies-for-authors",
    title: "Configure Template Policies for Authors",
    description:
      "Use content policies and style controls to make pages more flexible without sacrificing governance.",
    level: "Intermediate",
    duration: "22 min",
    audience: ["Developer", "Author"],
    topicSlugs: ["core-components-and-content-policies"]
  },
  {
    slug: "fragment-strategy-for-multichannel-content",
    title: "Fragment Strategy for Multichannel Content",
    description:
      "Choose between experience fragments and content fragments for campaign, app, and reusable web scenarios.",
    level: "Intermediate",
    duration: "26 min",
    audience: ["Author", "Architect", "Content Strategist"],
    topicSlugs: ["experience-fragments-and-content-fragments"]
  },
  {
    slug: "organize-your-dam-for-campaign-scale",
    title: "Organize Your DAM for Campaign Scale",
    description:
      "Set up folder strategy, metadata, and naming rules that help large marketing teams find and reuse assets.",
    level: "Beginner",
    duration: "18 min",
    audience: ["Author", "Marketer", "Admin"],
    topicSlugs: ["digital-asset-management"]
  },
  {
    slug: "local-sdk-project-bootstrap",
    title: "Local SDK Project Bootstrap",
    description:
      "Go from project archetype to a working local AEM setup with a clearer mental model of module responsibilities.",
    level: "Intermediate",
    duration: "30 min",
    audience: ["Developer", "Admin"],
    topicSlugs: ["project-setup-and-local-development"]
  },
  {
    slug: "service-and-model-wiring-basics",
    title: "Service and Model Wiring Basics",
    description:
      "Connect OSGi services and Sling Models in a way that keeps custom AEM code focused and reusable.",
    level: "Intermediate",
    duration: "28 min",
    audience: ["Developer"],
    topicSlugs: ["sling-osgi-fundamentals"]
  },
  {
    slug: "build-a-reusable-hero-component",
    title: "Build a Reusable Hero Component",
    description:
      "Create a custom hero using Sling Models, HTL, dialog configuration, and structured front-end assets.",
    level: "Intermediate",
    duration: "45 min",
    audience: ["Developer"],
    topicSlugs: ["htl-sling-models-and-rendering", "editable-templates-and-component-development"]
  },
  {
    slug: "dialog-and-clientlib-integration",
    title: "Dialog and ClientLib Integration",
    description:
      "Connect author dialog fields to front-end behavior and packaged CSS or JavaScript cleanly.",
    level: "Intermediate",
    duration: "35 min",
    audience: ["Developer"],
    topicSlugs: ["servlets-clientlibs-and-dialogs"]
  },
  {
    slug: "multi-component-landing-page-build",
    title: "Multi-Component Landing Page Build",
    description:
      "Combine template structure, policies, dialogs, and front-end assets to create a scalable landing page system.",
    level: "Advanced",
    duration: "48 min",
    audience: ["Developer", "Architect"],
    topicSlugs: ["editable-templates-and-component-development"]
  },
  {
    slug: "approval-workflow-for-marketing-pages",
    title: "Approval Workflow for Marketing Pages",
    description:
      "Create a simple content workflow that routes pages through review before publication.",
    level: "Intermediate",
    duration: "24 min",
    audience: ["Author", "Admin"],
    topicSlugs: ["workflows-and-approvals"]
  },
  {
    slug: "targeted-homepage-experience-planning",
    title: "Targeted Homepage Experience Planning",
    description:
      "Define an audience-aware experience without overcomplicating authoring or measurement.",
    level: "Advanced",
    duration: "21 min",
    audience: ["Marketer", "Architect"],
    topicSlugs: ["personalization-and-contexthub"]
  },
  {
    slug: "regional-site-rollout-with-msm",
    title: "Regional Site Rollout with MSM",
    description:
      "Set up a blueprint and live copies for a global content rollout with regional variation control.",
    level: "Advanced",
    duration: "42 min",
    audience: ["Author", "Architect", "Admin"],
    topicSlugs: ["msm-and-localization"]
  },
  {
    slug: "graph-ql-powered-content-fragment-delivery",
    title: "GraphQL-Powered Content Fragment Delivery",
    description:
      "Publish structured AEM content to downstream channels using content fragment models and GraphQL.",
    level: "Advanced",
    duration: "40 min",
    audience: ["Developer", "Architect"],
    topicSlugs: ["headless-aem-and-graphql"]
  },
  {
    slug: "search-driven-resource-center",
    title: "Build a Search-Driven Resource Center",
    description:
      "Plan navigation, filtering, and findability patterns for large AEM content libraries.",
    level: "Intermediate",
    duration: "30 min",
    audience: ["Developer", "Author", "Architect"],
    topicSlugs: ["forms-search-and-navigation"]
  },
  {
    slug: "pipeline-ready-aem-project-checklist",
    title: "Make an AEM Project Pipeline Ready",
    description:
      "Review project structure, test gates, and deployment expectations for Cloud Manager delivery.",
    level: "Advanced",
    duration: "28 min",
    audience: ["Developer", "Admin"],
    topicSlugs: ["cloud-manager-and-cicd"]
  },
  {
    slug: "dispatcher-rule-review-workshop",
    title: "Dispatcher Rule Review Workshop",
    description:
      "Audit cache and security rules to improve runtime safety and delivery consistency.",
    level: "Advanced",
    duration: "32 min",
    audience: ["Developer", "Admin", "Architect"],
    topicSlugs: ["dispatcher-caching-and-security"]
  },
  {
    slug: "debugging-a-broken-component-release",
    title: "Debugging a Broken Component Release",
    description:
      "Walk through a realistic troubleshooting sequence for an issue that appears after deployment.",
    level: "Advanced",
    duration: "27 min",
    audience: ["Developer", "Admin"],
    topicSlugs: ["testing-and-debugging"]
  },
  {
    slug: "seo-and-accessibility-checklist-for-aem-pages",
    title: "SEO and Accessibility Checklist for AEM Pages",
    description:
      "Apply content and component quality checks before a site or campaign goes live.",
    level: "Intermediate",
    duration: "24 min",
    audience: ["Author", "Developer", "Marketer"],
    topicSlugs: ["seo-accessibility-and-performance"]
  },
  {
    slug: "planning-an-aem-integration-landscape",
    title: "Planning an AEM Integration Landscape",
    description:
      "Map what should live in AEM versus Adobe services or external APIs before implementation starts.",
    level: "Advanced",
    duration: "29 min",
    audience: ["Architect", "Developer", "Marketer"],
    topicSlugs: ["adobe-integrations"]
  },
  {
    slug: "release-planning-for-aem-teams",
    title: "Release Planning for AEM Teams",
    description:
      "Coordinate launches, upgrades, and content readiness across technical and business stakeholders.",
    level: "Advanced",
    duration: "26 min",
    audience: ["Admin", "Architect", "Content Strategist"],
    topicSlugs: ["migration-upgrades-and-launches"]
  },
  {
    slug: "tooling-stack-for-new-aem-teams",
    title: "Tooling Stack for New AEM Teams",
    description:
      "Choose the core tools, docs, and starter assets that make onboarding smoother for mixed-skill teams.",
    level: "Beginner",
    duration: "15 min",
    audience: ["Developer", "Admin", "Author"],
    topicSlugs: ["tools-and-community"]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "campaign-page-system",
    title: "Reusable Campaign Page System",
    summary:
      "A retail team standardizes campaign delivery with reusable templates, governed components, and author-friendly defaults.",
    challenge:
      "Campaign launches depended on developer intervention for layout adjustments and inconsistent component usage slowed content teams down.",
    solution:
      "The team created editable templates, policy-driven hero and promo components, and a DAM folder model aligned to campaign operations.",
    outcome:
      "Authors launched pages faster with fewer design inconsistencies and engineering effort shifted from one-off content tickets to reusable platform enhancements.",
    topicSlugs: [
      "pages-templates-and-components",
      "core-components-and-content-policies",
      "editable-templates-and-component-development"
    ]
  },
  {
    slug: "global-rollout-program",
    title: "Global Rollout with MSM and Translation",
    summary:
      "A multinational organization uses blueprints, live copies, and translation processes to support regional teams at scale.",
    challenge:
      "Regional teams were copying entire sections manually, leading to content drift and repeated governance issues.",
    solution:
      "The platform team introduced a blueprint structure, live copy rollout rules, language copy strategy, and regional author governance playbooks.",
    outcome:
      "The organization reduced duplication, improved launch consistency, and gave local teams clearer ownership boundaries.",
    topicSlugs: ["msm-and-localization", "workflows-and-approvals", "digital-asset-management"]
  },
  {
    slug: "headless-content-platform",
    title: "Headless Content Platform for Web and App",
    summary:
      "A product team uses content fragment models and GraphQL to power both a website and a mobile app from AEM.",
    challenge:
      "Content was duplicated across channels and editorial updates required rework in separate systems.",
    solution:
      "The team designed structured fragment models, aligned taxonomy rules, and exposed content through GraphQL queries for downstream clients.",
    outcome:
      "Editorial reuse improved, delivery speed increased, and content governance became easier to enforce across channels.",
    topicSlugs: ["experience-fragments-and-content-fragments", "headless-aem-and-graphql"]
  },
  {
    slug: "pipeline-modernization",
    title: "Pipeline Modernization in AEM Cloud",
    summary:
      "A legacy AEM program modernizes release management by moving toward Cloud Manager pipelines and stronger quality gates.",
    challenge:
      "Releases were slow, manual, and risky because deployment tasks depended on ad hoc coordination and inconsistent validation.",
    solution:
      "The team standardized project packaging, added test expectations, improved environment parity, and shifted release flow into managed pipelines.",
    outcome:
      "Deployment confidence improved and release preparation became more predictable for both engineering and content teams.",
    topicSlugs: [
      "cloud-manager-and-cicd",
      "testing-and-debugging",
      "migration-upgrades-and-launches"
    ]
  },
  {
    slug: "performance-hardening",
    title: "Performance Hardening with Dispatcher and Asset Strategy",
    summary:
      "A media property improves launch performance by combining better cache rules with lighter front-end payloads and asset governance.",
    challenge:
      "Traffic spikes during large content releases caused slow responses and inconsistent cache behavior.",
    solution:
      "The team reviewed dispatcher filters, tuned cache invalidation, optimized client libraries, and introduced stricter asset rendition practices.",
    outcome:
      "Page delivery stabilized, production incidents dropped, and business teams could publish high-traffic updates with more confidence.",
    topicSlugs: [
      "dispatcher-caching-and-security",
      "seo-accessibility-and-performance",
      "digital-asset-management"
    ]
  }
];

export const resources: Resource[] = [
  {
    slug: "crxde-lite-workbench",
    title: "CRXDE Lite Workbench",
    description:
      "A practical reference for navigating repository paths, inspecting nodes, and understanding content relationships during development and support.",
    type: "Tool",
    audience: ["Developer", "Admin", "Architect"]
  },
  {
    slug: "aem-project-archetype",
    title: "AEM Project Archetype",
    description:
      "A starter kit for understanding project modules, local setup, front-end integration, and package structure in a real AEM codebase.",
    type: "Starter Kit",
    audience: ["Developer", "Admin", "Architect"]
  },
  {
    slug: "core-tools-and-extensions",
    title: "VS Code, Maven, and Front-End Tooling",
    description:
      "A toolkit overview covering editor setup, build commands, and workflow helpers used by active AEM teams.",
    type: "Tool",
    audience: ["Developer", "Admin"]
  },
  {
    slug: "adobe-experience-manager-docs",
    title: "Adobe Experience Manager Documentation",
    description:
      "The primary reference set for official product guidance, cloud service patterns, and implementation details.",
    type: "Documentation",
    audience: ["Author", "Developer", "Admin", "Architect", "Marketer"]
  },
  {
    slug: "certification-roadmap",
    title: "AEM Training and Certification Roadmap",
    description:
      "A guided learning reference for role-based skills, exam preparation, and career-focused study planning.",
    type: "Certification",
    audience: ["Author", "Developer", "Admin", "Architect"]
  },
  {
    slug: "community-patterns",
    title: "Community Patterns and Practitioner Notes",
    description:
      "A curated collection of community-driven implementation patterns, field advice, and common project lessons.",
    type: "Community",
    audience: ["Developer", "Architect", "Admin"]
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Riya Sharma",
    role: "AEM Author",
    quote:
      "The author path finally made templates, fragments, and publishing workflows feel connected instead of scattered across random tutorials."
  },
  {
    name: "Arjun Patel",
    role: "AEM Developer",
    quote:
      "What stood out was the progression. It starts with architecture and ends with code, caching, and delivery decisions that feel like real project work."
  },
  {
    name: "Mohan Iyer",
    role: "Solution Architect",
    quote:
      "The platform explains technical depth without losing the business context, which is exactly how AEM work plays out on enterprise teams."
  }
];

export const faqs: FaqItem[] = [
  {
    question: "Who should learn AEM?",
    answer:
      "AEM is relevant for content authors, marketers, front-end and Java developers, administrators, architects, and consultants involved in enterprise content platforms."
  },
  {
    question: "Do I need Java knowledge to start learning AEM?",
    answer:
      "No. Authors and marketers can start with pages, templates, assets, and workflows. Developers will eventually need Java, Sling, and HTL for deeper customization."
  },
  {
    question: "What is the difference between AEM Author and AEM Developer roles?",
    answer:
      "Authors focus on content creation, page assembly, assets, and publishing workflows. Developers focus on templates, components, Sling Models, services, integrations, and deployment-ready code."
  },
  {
    question: "Should I learn AEM as a Cloud Service or AEM 6.5 first?",
    answer:
      "Start with platform fundamentals that apply to both, then prioritize cloud service concepts if you are targeting modern enterprise implementations or new projects."
  },
  {
    question: "Is AEM useful for headless CMS scenarios?",
    answer:
      "Yes. AEM supports headless delivery through Content Fragments, fragment models, and GraphQL, which makes it suitable for multi-channel content distribution."
  },
  {
    question: "What is the fastest learning path if I want a job in AEM development?",
    answer:
      "Begin with AEM basics and architecture, then move into project setup, Sling and OSGi, HTL, Sling Models, component development, dispatcher, and cloud deployment concepts."
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: "aem-developer-roadmap",
    title: "AEM Developer Roadmap: What to Learn First",
    excerpt:
      "A practical sequence for moving from AEM basics into components, Sling Models, dispatcher, and cloud pipelines.",
    category: "Developer Roadmap",
    readTime: "7 min read"
  },
  {
    slug: "authoring-with-governance",
    title: "How Better Authoring Systems Reduce Support Tickets",
    excerpt:
      "Templates, policies, and focused components can make content teams faster without creating governance chaos.",
    category: "Authoring",
    readTime: "5 min read"
  },
  {
    slug: "when-to-use-content-fragments",
    title: "When to Use Content Fragments Instead of Experience Fragments",
    excerpt:
      "A field guide to structured content reuse, headless delivery, and editorial tradeoffs.",
    category: "Content Strategy",
    readTime: "6 min read"
  },
  {
    slug: "dispatcher-mistakes",
    title: "Common Dispatcher Mistakes That Hurt Performance",
    excerpt:
      "The cache and security issues that frequently surface during launch readiness reviews.",
    category: "Operations",
    readTime: "8 min read"
  },
  {
    slug: "aem-cloud-manager-explained",
    title: "AEM Cloud Manager Explained for Delivery Teams",
    excerpt:
      "A simple breakdown of pipelines, quality gates, and release flow in cloud-first AEM programs.",
    category: "Cloud Service",
    readTime: "6 min read"
  },
  {
    slug: "msm-for-global-sites",
    title: "Using MSM Without Losing Regional Flexibility",
    excerpt:
      "How to balance blueprint governance with local ownership in large-scale site programs.",
    category: "Architecture",
    readTime: "7 min read"
  }
];

export const difficultyOptions = ["All", "Beginner", "Intermediate", "Advanced"];

export const categoryOptions = ["All", ...topicCategories.map((category) => category.title)];

export const roleOptions = ["All", "Author", "Developer", "Admin", "Architect", "Marketer"];

export function getCategoryTitle(slug: TopicCategorySlug) {
  return topicCategories.find((category) => category.slug === slug)?.title ?? slug;
}

export function getTopicBySlug(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function getTopicsBySlugs(slugs: string[]) {
  return slugs.map((slug) => getTopicBySlug(slug)).filter(Boolean) as Topic[];
}

export function getLearningPathBySlug(slug: string) {
  return learningPaths.find((path) => path.slug === slug);
}

export function getTutorialBySlug(slug: string) {
  return tutorials.find((tutorial) => tutorial.slug === slug);
}

export function getTutorialsBySlugs(slugs: string[]) {
  return slugs.map((slug) => getTutorialBySlug(slug)).filter(Boolean) as Tutorial[];
}

export function getResourcesBySlugs(slugs: string[]) {
  return resources.filter((resource) => slugs.includes(resource.slug));
}

export function getFeaturedTopics() {
  return topics.slice(0, 6);
}

export function getTopicsByCategory(category: TopicCategorySlug) {
  return topics.filter((topic) => topic.category === category);
}
