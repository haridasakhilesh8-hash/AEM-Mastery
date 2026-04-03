import type { Tutorial, TutorialCategory } from "@/types/content";

const tutorialCategoriesList: TutorialCategory[] = [
  "Foundations",
  "Authoring",
  "Development",
  "Workflows",
  "Advanced Delivery",
  "Operations",
  "Quality & Optimization"
];

function section(
  title: string,
  description: string,
  steps: string[],
  codeSample?: Tutorial["sections"][number]["codeSample"]
) {
  return { title, description, steps, codeSample };
}

function tutorial(entry: Tutorial): Tutorial {
  return entry;
}

export const tutorialCategories = tutorialCategoriesList;

export const tutorialCatalog: Tutorial[] = [
  tutorial({
    slug: "tour-of-the-aem-platform",
    title: "Tour of the AEM Platform",
    description:
      "A guided walkthrough of Sites, Assets, authoring, and the core delivery model for new learners.",
    summary:
      "This tutorial gives first-time learners a practical orientation to AEM so they can understand what the platform includes, how teams use it, and why it matters in enterprise digital programs.",
    category: "Foundations",
    level: "Beginner",
    duration: "18 min",
    audience: ["Author", "Developer", "Marketer"],
    prerequisites: ["Basic understanding of websites, content management, and digital teams"],
    objectives: [
      "Describe AEM in both business and technical terms",
      "Understand how Sites, Assets, and shared content capabilities connect",
      "Recognize which AEM areas matter most for different roles"
    ],
    sections: [
      section("Map the platform", "Start by understanding what AEM includes before diving into implementation details.", [
        "Identify AEM Sites as the page authoring and digital experience layer.",
        "Identify AEM Assets as the digital asset management layer.",
        "Note that fragments, workflows, search, and integrations connect both business and technical work."
      ]),
      section("Connect AEM to team responsibilities", "Once you know the modules, connect them to the people who use them every day.", [
        "Authors care about templates, components, assets, and approvals.",
        "Developers care about Sling, HTL, component architecture, and deployment.",
        "Admins and architects care about topology, governance, release management, and integration patterns."
      ])
    ],
    example: {
      title: "Retail campaign hub",
      description:
        "A retailer uses AEM to let marketers launch campaign pages, reuse approved assets, localize content for regional sites, and publish safely without engineering support for every content change."
    },
    takeaways: [
      "AEM is more than a page editor.",
      "The platform supports both content operations and technical delivery.",
      "Understanding the module landscape makes later tutorials easier."
    ],
    relatedTopics: ["what-is-aem", "aem-versions-and-deployment-models"],
    nextTutorials: ["request-flow-walkthrough", "author-to-publish-content-flow"],
    featured: true
  }),
  tutorial({
    slug: "request-flow-walkthrough",
    title: "Understand the AEM Request Flow",
    description:
      "Trace a page request from URL resolution to Sling rendering so architecture concepts feel concrete.",
    summary:
      "This tutorial walks through what happens when a request enters AEM, how Sling resolves the resource and script, and where models and services shape the final response.",
    category: "Foundations",
    level: "Beginner",
    duration: "22 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["What AEM is and the role of pages, templates, and components"],
    objectives: [
      "Understand the request-to-render lifecycle in AEM",
      "Connect resources, resource types, scripts, and Sling Models",
      "Explain how repository content affects rendered output"
    ],
    sections: [
      section("Follow the runtime path", "Break the request into predictable stages so the architecture feels less abstract.", [
        "Start with the incoming URL and understand how it maps to a resource.",
        "Observe how `sling:resourceType` determines which component family will handle rendering.",
        "Understand that the final response often combines repository data, model logic, and HTL templates."
      ]),
      section(
        "See where code and content meet",
        "AEM is easiest to debug when you know whether the issue lives in content, script resolution, or Java logic.",
        [
          "Inspect the content node and confirm the resource type is correct.",
          "Check which HTL script or servlet Sling resolves for the request.",
          "Confirm the Sling Model or OSGi service is returning the expected data."
        ],
        {
          language: "text",
          caption: "Simple request flow outline",
          code: "/content/site/en/home\n  -> sling:resourceType = app/components/page\n  -> page.html loads child components\n  -> Sling Model adapts resource\n  -> HTL renders final markup"
        }
      )
    ],
    example: {
      title: "Homepage component issue",
      description:
        "A homepage renders without its hero content. By checking the content node, resource type, model logic, and HTL output, the team narrows the issue down quickly instead of guessing."
    },
    takeaways: [
      "AEM rendering follows a predictable request flow.",
      "Content structure and script resolution are tightly connected.",
      "The request path is one of the best mental models for debugging."
    ],
    relatedTopics: ["aem-architecture", "author-publish-dispatcher"],
    nextTutorials: ["author-to-publish-content-flow", "repository-tour-and-content-lookup"]
  }),
  tutorial({
    slug: "author-to-publish-content-flow",
    title: "Author to Publish Content Flow",
    description:
      "See how content moves through approval, activation, cache invalidation, and public delivery.",
    summary:
      "This tutorial connects authoring activity to the public site so learners understand why author and publish are separated and why dispatcher behavior matters after activation.",
    category: "Foundations",
    level: "Beginner",
    duration: "20 min",
    audience: ["Author", "Admin"],
    prerequisites: ["Basic understanding of authoring, publishing, and site delivery"],
    objectives: [
      "Explain the difference between Author and Publish environments",
      "Understand why cache invalidation matters after activation",
      "Recognize where workflow and governance fit into release flow"
    ],
    sections: [
      section("Separate internal work from public delivery", "Start with the core topology so later publishing discussions make sense.", [
        "Use Author for content creation, approvals, and administration.",
        "Use Publish for public delivery and keep it shielded by caching and security layers.",
        "Treat content activation as part of a wider release flow, not the whole story."
      ]),
      section("Make sure users see the right version", "Publishing is incomplete if cache invalidation is missing or mistimed.", [
        "Activate or distribute content only after review is complete.",
        "Flush or invalidate dispatcher cache after the new content is safely available.",
        "Confirm public delivery behavior by checking the page through the same route users take."
      ])
    ],
    example: {
      title: "Urgent homepage update",
      description:
        "A marketer fixes a pricing error on Author, routes the page through a fast approval, publishes it, and confirms the dispatcher no longer serves the stale version."
    },
    takeaways: [
      "Author and Publish solve different needs.",
      "Cache invalidation is part of delivery quality.",
      "Publishing should be controlled, observable, and repeatable."
    ],
    relatedTopics: ["author-publish-dispatcher", "workflows-and-approvals"],
    nextTutorials: ["build-your-first-landing-page", "approval-workflow-for-marketing-pages"]
  }),
  tutorial({
    slug: "build-your-first-landing-page",
    title: "Build Your First AEM Landing Page",
    description:
      "Use templates and components to create a polished campaign page without custom code.",
    summary:
      "This tutorial shows new authors how AEM page assembly works in practice, from choosing the right template to combining reusable components into a complete page.",
    category: "Authoring",
    level: "Beginner",
    duration: "25 min",
    audience: ["Author", "Marketer"],
    prerequisites: ["Basic understanding of pages, templates, and publishing flow"],
    objectives: [
      "Create a page using an existing template",
      "Place approved components in a clear content order",
      "Prepare the page for review and publishing"
    ],
    sections: [
      section("Start from the right template", "Good pages usually start with a governed template instead of a blank canvas.", [
        "Create the page under the correct site section.",
        "Choose the template designed for the campaign or content type.",
        "Review any template guidance before you begin editing."
      ]),
      section("Assemble the experience", "Use the allowed components intentionally instead of filling the page with every available option.", [
        "Add a hero, supporting copy, imagery, and calls to action in a clear sequence.",
        "Reuse approved assets and fragments where possible.",
        "Preview the page before routing it for approval or publication."
      ])
    ],
    example: {
      title: "Quarterly campaign launch",
      description:
        "A campaign manager creates a landing page for a seasonal offer using an approved promotional template, a hero component, supporting content blocks, and DAM-managed imagery."
    },
    takeaways: [
      "Templates create structure and guardrails.",
      "Components should support a clear content flow.",
      "Preview and review are part of good authoring discipline."
    ],
    relatedTopics: ["pages-templates-and-components", "core-components-and-content-policies"],
    nextTutorials: ["creating-pages-and-page-properties", "configure-template-policies-for-authors"]
  }),
  tutorial({
    slug: "creating-pages-and-page-properties",
    title: "Creating Pages and Managing Page Properties",
    description:
      "Learn how to create pages cleanly and configure the page-level settings that affect navigation, metadata, and publishing behavior.",
    summary:
      "This tutorial focuses on the authoring basics that many teams skip too quickly, especially page naming, hierarchy, metadata, and the page properties that affect downstream behavior.",
    category: "Authoring",
    level: "Beginner",
    duration: "19 min",
    audience: ["Author", "Marketer"],
    prerequisites: ["Basic AEM navigation and familiarity with site structure"],
    objectives: [
      "Create pages in the right part of the site tree",
      "Use page properties deliberately instead of as an afterthought",
      "Avoid common naming and hierarchy mistakes"
    ],
    sections: [
      section("Place the page correctly", "A clean page tree helps navigation, permissions, and content governance stay manageable.", [
        "Create the page under the correct site section and language root.",
        "Use readable names that work for both authors and URLs.",
        "Check whether the content belongs in a shared pattern before creating a net-new page."
      ]),
      section("Use page properties intentionally", "Page properties influence more than the authoring screen, so they deserve review before launch.", [
        "Review title, navigation title, description, and scheduling fields.",
        "Confirm any metadata or SEO settings required by the site model.",
        "Check publishing or scheduling assumptions before routing the page for review."
      ])
    ],
    example: {
      title: "Event registration page",
      description:
        "A content author creates an event page under the correct year and campaign section, sets a clear navigation title, and adds scheduling metadata before publishing."
    },
    takeaways: [
      "Page hierarchy affects more than content organization.",
      "Naming and page properties influence SEO, navigation, and governance.",
      "Good page setup reduces cleanup later."
    ],
    relatedTopics: ["pages-templates-and-components", "seo-accessibility-and-performance"],
    nextTutorials: ["build-your-first-landing-page", "organize-your-dam-for-campaign-scale"]
  }),
  tutorial({
    slug: "cloud-service-readiness-checklist",
    title: "Cloud Service Readiness Checklist",
    description:
      "Review the platform and delivery questions teams should answer before moving toward AEM as a Cloud Service.",
    summary:
      "This tutorial helps teams think through the operational and project-structure implications of moving toward AEM as a Cloud Service instead of treating it as a simple hosting change.",
    category: "Operations",
    level: "Beginner",
    duration: "16 min",
    audience: ["Admin", "Architect", "Developer"],
    prerequisites: ["Awareness of AEM 6.5 or existing deployment models"],
    objectives: [
      "Understand how cloud delivery changes release habits",
      "Recognize the importance of pipeline readiness and code quality",
      "Identify technical and governance questions to answer early"
    ],
    sections: [
      section("Assess your starting point", "Migration readiness begins with knowing what your current implementation depends on.", [
        "Inventory custom code, integrations, and environment-specific assumptions.",
        "Review how packages, configs, and content are currently promoted.",
        "Identify any workflows that rely on manual infrastructure intervention."
      ]),
      section("Plan for cloud-first operations", "Cloud readiness is as much about delivery discipline as platform capability.", [
        "Align the project structure with pipeline-driven deployment.",
        "Decide how code quality, testing, and content governance will be enforced.",
        "Make environment promotion and release ownership explicit."
      ])
    ],
    example: {
      title: "Legacy modernization review",
      description:
        "A team preparing for AEM as a Cloud Service documents environment assumptions, tightens its build and test process, and identifies customizations that need to be refactored before migration."
    },
    takeaways: [
      "Cloud readiness starts before migration work begins.",
      "Pipelines, code quality, and packaging matter more in cloud-first delivery.",
      "Operational ownership should be clarified early."
    ],
    relatedTopics: ["aem-versions-and-deployment-models", "cloud-manager-and-cicd"],
    nextTutorials: ["local-sdk-project-bootstrap", "pipeline-ready-aem-project-checklist"]
  }),
  tutorial({
    slug: "repository-tour-and-content-lookup",
    title: "Repository Tour and Content Lookup",
    description:
      "Navigate key repository paths and understand how code, content, templates, and policies relate.",
    summary:
      "This tutorial helps developers and admins build confidence in the repository by walking through the major paths and explaining what each area is used for in real AEM projects.",
    category: "Development",
    level: "Intermediate",
    duration: "20 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["AEM architecture basics and simple request-flow understanding"],
    objectives: [
      "Recognize the purpose of the main repository paths",
      "Understand where templates, policies, content, and DAM assets live",
      "Use repository inspection to troubleshoot configuration issues"
    ],
    sections: [
      section("Know the core paths", "Repository navigation gets easier once you know the expected purpose of each top-level area.", [
        "Use `/content` for site content and page structures.",
        "Use `/content/dam` for assets and related metadata.",
        "Use `/apps`, `/conf`, and indexes with care so implementation and governance stay organized."
      ]),
      section("Use repository inspection for troubleshooting", "Many AEM issues become clearer when you verify where the configuration or content actually lives.", [
        "Check the content node for resource type and authored properties.",
        "Check policy and template configuration when authoring behavior feels wrong.",
        "Inspect path structure before assuming the issue is in Java code."
      ])
    ],
    example: {
      title: "Policy mismatch investigation",
      description:
        "A component appears with the wrong style options. The team traces the page path, template policy, and component configuration through the repository to find the mismatch."
    },
    takeaways: [
      "Repository literacy reduces debugging time.",
      "Paths often reveal whether the issue is content, config, or code.",
      "AEM projects feel more manageable when the repository is not a black box."
    ],
    relatedTopics: ["repository-structure-crx-jcr", "project-setup-and-local-development"],
    nextTutorials: ["local-sdk-project-bootstrap", "service-and-model-wiring-basics"]
  }),
  tutorial({
    slug: "working-with-core-components",
    title: "Working with Core Components",
    description:
      "Learn how to reuse Adobe Core Components effectively before reaching for custom implementation.",
    summary:
      "This tutorial helps teams build faster and more consistently by understanding when Core Components are enough, how policies extend them, and where custom code should start only after reuse options are exhausted.",
    category: "Authoring",
    level: "Intermediate",
    duration: "21 min",
    audience: ["Developer", "Author", "Architect"],
    prerequisites: ["Templates, components, and authoring basics"],
    objectives: [
      "Understand the strengths of Core Components",
      "Use policies and styles before creating custom forks",
      "Keep component ecosystems maintainable"
    ],
    sections: [
      section("Start with the reusable baseline", "Core Components reduce the amount of custom code teams need to own over time.", [
        "Review the existing Core Component options before starting a new build.",
        "Compare the authored requirements with what the reusable component already supports.",
        "Look for policy, style system, or wrapper-based solutions before building from scratch."
      ]),
      section("Extend without creating chaos", "Customization is sometimes necessary, but it should follow a clear reason and a maintainable pattern.", [
        "Keep custom extensions focused on real content or design requirements.",
        "Document where the team still relies on standard component behavior.",
        "Avoid forking multiple components when a policy or style option would solve the need."
      ])
    ],
    example: {
      title: "Promo card reuse",
      description:
        "A team uses the Core Teaser component with policy-driven defaults and style variations instead of building several nearly identical promo-card components."
    },
    takeaways: [
      "Core Components are a platform asset, not a shortcut to ignore.",
      "Policies often solve more than custom code.",
      "Less custom surface area usually means lower support cost."
    ],
    relatedTopics: ["core-components-and-content-policies", "editable-templates-and-component-development"],
    nextTutorials: ["configure-template-policies-for-authors", "multi-component-landing-page-build"]
  }),
  tutorial({
    slug: "configure-template-policies-for-authors",
    title: "Configure Template Policies for Authors",
    description:
      "Use content policies and style controls to make pages more flexible without sacrificing governance.",
    summary:
      "This tutorial explains how policies help teams control component behavior, design options, and allowed variants without hardcoding everything into content or building unnecessary customizations.",
    category: "Authoring",
    level: "Intermediate",
    duration: "22 min",
    audience: ["Developer", "Author"],
    prerequisites: ["Working knowledge of templates, components, and page creation"],
    objectives: [
      "Understand what content policies control",
      "Reduce repeated author configuration with policy defaults",
      "Balance flexibility and governance in authoring systems"
    ],
    sections: [
      section("Define the right guardrails", "Policies are most useful when they simplify decisions for authors without limiting legitimate use cases.", [
        "Choose which styles, variants, and behaviors should be reusable at the template level.",
        "Set defaults for common authoring decisions so pages start in a good state.",
        "Keep the policy focused on authoring governance, not custom business logic."
      ]),
      section("Test the author experience", "A good policy is not complete until you confirm authors understand and benefit from it.", [
        "Create a test page from the template and review the allowed component behavior.",
        "Confirm style choices match design system expectations.",
        "Adjust labels and policy defaults if authors still need too many workarounds."
      ])
    ],
    example: {
      title: "Product page governance",
      description:
        "A global product page template uses policies to limit hero styles, configure default image behavior, and keep authors inside approved design patterns."
    },
    takeaways: [
      "Policies remove repeated author decisions.",
      "Good governance feels helpful, not restrictive.",
      "Template-level configuration keeps component reuse cleaner."
    ],
    relatedTopics: ["core-components-and-content-policies", "pages-templates-and-components"],
    nextTutorials: ["working-with-core-components", "multi-component-landing-page-build"]
  }),
  tutorial({
    slug: "fragment-strategy-for-multichannel-content",
    title: "Fragment Strategy for Multichannel Content",
    description:
      "Choose between experience fragments and content fragments for campaign, app, and reusable web scenarios.",
    summary:
      "This tutorial helps teams decide how to reuse content responsibly across web pages, campaigns, applications, and emerging delivery channels without blurring layout-oriented reuse with structured content reuse.",
    category: "Authoring",
    level: "Intermediate",
    duration: "26 min",
    audience: ["Author", "Architect", "Content Strategist"],
    prerequisites: ["Basic page authoring and reusable content awareness"],
    objectives: [
      "Understand the difference between experience fragments and content fragments",
      "Pick the right reuse model for the delivery channel",
      "Avoid content duplication that becomes hard to govern later"
    ],
    sections: [
      section("Choose the right fragment type", "The fragment decision should begin with the reuse pattern, not with the tool somebody used last time.", [
        "Use experience fragments when the layout and presentation should travel together.",
        "Use content fragments when structured content must feed multiple channels.",
        "Keep shared taxonomy and naming clear so fragments are findable later."
      ]),
      section("Model reuse before scale", "Fragment strategy is easiest to fix when the library is small and hardest after teams create years of duplicates.", [
        "Define which teams can create, approve, and update reusable fragments.",
        "Document the ownership of channel-neutral content.",
        "Plan where fragments will be surfaced in templates, APIs, or campaigns."
      ])
    ],
    example: {
      title: "Campaign and app content reuse",
      description:
        "A marketing banner is managed as an experience fragment for web placement, while structured product highlights are managed as content fragments for both web and mobile consumption."
    },
    takeaways: [
      "Fragment choices should follow reuse needs.",
      "Experience fragments and content fragments solve different problems.",
      "Governance matters early when fragment libraries start growing."
    ],
    relatedTopics: ["experience-fragments-and-content-fragments", "headless-aem-and-graphql"],
    nextTutorials: ["content-fragment-modeling-basics", "graph-ql-powered-content-fragment-delivery"]
  }),
  tutorial({
    slug: "content-fragment-modeling-basics",
    title: "Content Fragment Modeling Basics",
    description:
      "Learn how to model structured content in AEM so it can be reused cleanly across web, app, and headless delivery.",
    summary:
      "This tutorial focuses on turning content strategy into usable Content Fragment Models, with an emphasis on fields, governance, and reuse across multiple delivery channels.",
    category: "Authoring",
    level: "Intermediate",
    duration: "27 min",
    audience: ["Author", "Content Strategist", "Architect"],
    prerequisites: ["Basic understanding of content fragments and cross-channel reuse"],
    objectives: [
      "Translate business content into a stable model",
      "Choose fields that support reuse instead of layout assumptions",
      "Keep model governance manageable as channels increase"
    ],
    sections: [
      section("Design the content model first", "Structured content works best when the fields reflect durable business meaning instead of one channel's layout.", [
        "List the core content entities and their reusable attributes.",
        "Separate editorial content from layout or presentation decisions.",
        "Use field names that make sense to both authors and developers."
      ]),
      section("Validate the model against real channels", "A content model is only useful if it works outside the first page where somebody imagined it.", [
        "Test whether the model can support multiple web placements and a mobile view.",
        "Check author usability before finalizing the field structure.",
        "Document ownership and review expectations for future model changes."
      ])
    ],
    example: {
      title: "Product story model",
      description:
        "A product content model includes title, value proposition, supporting highlights, compliance notes, and CTA text that can feed both a product landing page and a mobile app screen."
    },
    takeaways: [
      "Structured content should outlive a single page design.",
      "Model fields should represent content meaning, not layout choices.",
      "Author usability is part of a good model."
    ],
    relatedTopics: ["experience-fragments-and-content-fragments", "headless-aem-and-graphql"],
    nextTutorials: ["graph-ql-powered-content-fragment-delivery", "planning-an-aem-integration-landscape"]
  }),
  tutorial({
    slug: "organize-your-dam-for-campaign-scale",
    title: "Organize Your DAM for Campaign Scale",
    description:
      "Set up folder strategy, metadata, and naming rules that help large marketing teams find and reuse assets.",
    summary:
      "This tutorial focuses on the operational side of AEM Assets so teams can keep asset libraries usable as campaigns, brands, and regions expand.",
    category: "Authoring",
    level: "Beginner",
    duration: "18 min",
    audience: ["Author", "Marketer", "Admin"],
    prerequisites: ["Basic AEM navigation and asset upload familiarity"],
    objectives: [
      "Design a DAM folder structure that supports campaign work",
      "Use metadata and naming to improve findability",
      "Reduce duplicate or hard-to-govern assets"
    ],
    sections: [
      section("Create an asset structure authors can trust", "Folder design should reflect how teams actually retrieve and reuse assets later.", [
        "Group assets by meaningful business dimensions such as brand, campaign, or region.",
        "Use naming patterns that remain readable after hundreds of uploads.",
        "Decide which areas are for shared reusable assets and which are campaign-specific."
      ]),
      section("Use metadata to improve retrieval", "Good metadata turns the DAM from a storage bin into a discoverable working library.", [
        "Define a small set of required tags or metadata fields.",
        "Train teams to apply those fields consistently during upload.",
        "Review search behavior regularly to find gaps in taxonomy or naming."
      ])
    ],
    example: {
      title: "Regional product launch",
      description:
        "A regional marketing team organizes product imagery by market and launch period, tags the assets with product family and language, and makes those assets reusable across multiple landing pages."
    },
    takeaways: [
      "DAM quality depends on structure and metadata discipline.",
      "Folder sprawl makes reuse slower and riskier.",
      "Findability should be designed, not assumed."
    ],
    relatedTopics: ["digital-asset-management", "forms-search-and-navigation"],
    nextTutorials: ["creating-pages-and-page-properties", "approval-workflow-for-marketing-pages"]
  }),
  tutorial({
    slug: "local-sdk-project-bootstrap",
    title: "Local SDK Project Bootstrap",
    description:
      "Go from project archetype to a working local AEM setup with a clearer mental model of module responsibilities.",
    summary:
      "This tutorial gives developers a practical starting point for local AEM work, including project generation, module awareness, and a simple mental model for how code and content are packaged.",
    category: "Development",
    level: "Intermediate",
    duration: "30 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["Basic Maven awareness and AEM architecture familiarity"],
    objectives: [
      "Understand the structure of an AEM project generated from the archetype",
      "Run a local SDK workflow with fewer blind spots",
      "Identify where core code, UI apps, and content packages live"
    ],
    sections: [
      section("Generate and inspect the project", "The first task is not coding. It is learning how the project is assembled.", [
        "Create the project scaffold from the archetype.",
        "Review the module layout before deploying anything.",
        "Identify the modules responsible for core code, UI apps, front-end assets, and content."
      ]),
      section("Build a repeatable local workflow", "Local development gets smoother once the sequence is predictable.", [
        "Start the local SDK environment and confirm access to Author.",
        "Deploy the relevant modules in a consistent order.",
        "Use a small change cycle so you know which module or config affected the result."
      ])
    ],
    example: {
      title: "New team member onboarding",
      description:
        "A new developer joins an AEM team, generates the archetype, reviews the modules with a senior engineer, and deploys a starter component into the local SDK to understand the end-to-end workflow."
    },
    takeaways: [
      "Module clarity reduces local setup confusion.",
      "A small, repeatable workflow is better than trial and error.",
      "Project structure is part of implementation quality."
    ],
    relatedTopics: ["project-setup-and-local-development", "repository-structure-crx-jcr"],
    nextTutorials: ["service-and-model-wiring-basics", "htl-fundamentals-for-component-authors"]
  }),
  tutorial({
    slug: "service-and-model-wiring-basics",
    title: "Service and Model Wiring Basics",
    description:
      "Connect OSGi services and Sling Models in a way that keeps custom AEM code focused and reusable.",
    summary:
      "This tutorial shows how to separate service logic from rendering logic so your components stay easier to maintain, test, and reason about over time.",
    category: "Development",
    level: "Intermediate",
    duration: "28 min",
    audience: ["Developer"],
    prerequisites: ["Local AEM setup and basic Java annotation familiarity"],
    objectives: [
      "Understand how Sling Models adapt content for rendering",
      "See when logic belongs in a service instead of a template",
      "Use dependency injection to keep code modular"
    ],
    sections: [
      section("Separate logic from rendering", "Keep the view focused on presentation by moving data preparation into models and shared logic into services.", [
        "Use a Sling Model to adapt the resource or request.",
        "Inject only the data or services needed for the component's job.",
        "Keep cross-component rules in a reusable service instead of copying them into multiple models."
      ]),
      section(
        "Wire the classes together cleanly",
        "A small amount of structure early prevents a lot of messy template logic later.",
        [
          "Register the shared business rule or integration helper as an OSGi service.",
          "Inject the service into the Sling Model with a focused responsibility.",
          "Expose only presentation-ready getters to the HTL template."
        ],
        {
          language: "java",
          caption: "Simple model and service pattern",
          code: "@Model(adaptables = Resource.class)\npublic class HeroModel {\n  @OSGiService\n  private PromoService promoService;\n\n  @ValueMapValue\n  private String title;\n\n  public String getEyebrow() {\n    return promoService.resolveEyebrow(title);\n  }\n}"
        }
      )
    ],
    example: {
      title: "Promo banner rules",
      description:
        "A shared service applies consistent eyebrow rules across multiple promotional components, while each Sling Model exposes only the fields the matching HTL template needs."
    },
    takeaways: [
      "Sling Models prepare data for views.",
      "Services keep reusable logic out of templates.",
      "Clean wiring makes components more maintainable."
    ],
    relatedTopics: ["sling-osgi-fundamentals", "htl-sling-models-and-rendering"],
    nextTutorials: ["htl-fundamentals-for-component-authors", "build-a-reusable-hero-component"]
  }),
  tutorial({
    slug: "htl-fundamentals-for-component-authors",
    title: "HTL Fundamentals for AEM Components",
    description:
      "Learn the HTL patterns that make AEM components readable, secure, and easier to maintain.",
    summary:
      "This tutorial focuses on the view layer of AEM components so developers can write cleaner templates, avoid logic-heavy markup, and work more confidently with Sling Models.",
    category: "Development",
    level: "Intermediate",
    duration: "24 min",
    audience: ["Developer"],
    prerequisites: ["Basic component structure and Sling Model awareness"],
    objectives: [
      "Understand HTL's role in component rendering",
      "Keep business logic out of the template layer",
      "Use common rendering patterns more consistently"
    ],
    sections: [
      section("Keep the template focused on presentation", "HTL should tell a clear rendering story, not act like a hidden programming language.", [
        "Render the component using model getters instead of heavy inline conditions.",
        "Use `data-sly-test`, `data-sly-list`, and placeholders deliberately.",
        "Keep variable naming readable for future maintainers."
      ]),
      section(
        "Use safe patterns for real components",
        "A small amount of discipline in HTL can prevent a lot of confusion later.",
        [
          "Handle optional data with clear conditions.",
          "Avoid putting transformation logic into the template.",
          "Pair HTL with model methods that expose presentation-ready values."
        ],
        {
          language: "html",
          caption: "Simple HTL pattern using a model",
          code: "<div data-sly-use.model=\"com.acme.core.models.CardModel\">\n  <h2 data-sly-test=\"${model.title}\">${model.title}</h2>\n  <p data-sly-test=\"${model.description}\">${model.description}</p>\n</div>"
        }
      )
    ],
    example: {
      title: "Card component cleanup",
      description:
        "A card component with messy conditional markup becomes easier to read after its data preparation moves into the Sling Model and the HTL template returns to simple rendering."
    },
    takeaways: [
      "HTL should stay presentation-oriented.",
      "Sling Models and HTL work best as a pair.",
      "Readable templates reduce long-term maintenance cost."
    ],
    relatedTopics: ["htl-sling-models-and-rendering", "editable-templates-and-component-development"],
    nextTutorials: ["build-a-reusable-hero-component", "dialog-and-clientlib-integration"]
  }),
  tutorial({
    slug: "build-a-reusable-hero-component",
    title: "Build a Reusable Hero Component",
    description:
      "Create a custom hero using Sling Models, HTL, dialog configuration, and structured front-end assets.",
    summary:
      "This tutorial combines several AEM development concepts into a single practical build so learners can see how dialog fields, models, templates, and front-end behavior come together.",
    category: "Development",
    level: "Intermediate",
    duration: "45 min",
    audience: ["Developer"],
    prerequisites: ["Sling Models basics, HTL basics, and local AEM project setup"],
    objectives: [
      "Create a component with a clear authored data model",
      "Render the component with HTL and a Sling Model",
      "Keep the implementation reusable and accessible"
    ],
    sections: [
      section("Define the author contract", "Good components start with a deliberate authoring model instead of a giant dialog.", [
        "Choose the minimum useful fields such as heading, supporting text, image, and CTA.",
        "Decide which values belong in policy defaults instead of author content.",
        "Keep the component focused on one clear page responsibility."
      ]),
      section(
        "Render a clean component",
        "Use the model to normalize authored data and keep the template focused on markup.",
        [
          "Read authored properties in the Sling Model.",
          "Apply safe defaults or derived values in Java instead of inside HTL conditions.",
          "Render semantic markup with room for responsive styling."
        ],
        {
          language: "html",
          caption: "Simple HTL structure for a hero component",
          code: "<section class=\"cmp-hero\">\n  <p data-sly-test=\"${model.eyebrow}\">${model.eyebrow}</p>\n  <h1>${model.title}</h1>\n  <p>${model.description}</p>\n  <a data-sly-test=\"${model.ctaUrl}\" href=\"${model.ctaUrl}\">${model.ctaLabel}</a>\n</section>"
        }
      )
    ],
    example: {
      title: "Reusable campaign hero",
      description:
        "A team builds one hero component that can support seasonal campaigns, product launches, and content-led landing pages by relying on a small authored contract and policy-driven defaults."
    },
    takeaways: [
      "Reusable components begin with a focused authored contract.",
      "Models keep logic out of HTL.",
      "Good component design balances author flexibility and implementation clarity."
    ],
    relatedTopics: ["htl-sling-models-and-rendering", "editable-templates-and-component-development"],
    nextTutorials: ["dialog-and-clientlib-integration", "multi-component-landing-page-build"]
  }),
  tutorial({
    slug: "servlet-endpoints-in-aem",
    title: "Servlet Endpoints in AEM",
    description:
      "Build AEM servlets for JSON or utility endpoints without confusing them with page rendering components.",
    summary:
      "This tutorial helps developers understand when a servlet is the right fit, how it should be registered, and how to keep endpoint behavior aligned with the rest of the platform.",
    category: "Development",
    level: "Intermediate",
    duration: "26 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["Sling basics and local AEM setup"],
    objectives: [
      "Know when to use a servlet instead of component rendering",
      "Register endpoints in a way that is easy to reason about",
      "Keep endpoint logic maintainable and secure"
    ],
    sections: [
      section("Choose the right endpoint pattern", "Not every request belongs in a page component. Some requests should be handled directly by a servlet.", [
        "Use servlets for focused utility or JSON responses.",
        "Register by resource type or path only when the tradeoff is clear.",
        "Keep the servlet narrow in responsibility and delegate business logic elsewhere."
      ]),
      section(
        "Return predictable responses",
        "Good endpoint design is about clarity, stability, and security, not just output format.",
        [
          "Validate input and decide what should happen when content is missing.",
          "Return only the data the consumer needs.",
          "Log failures in a way that helps operations teams troubleshoot later."
        ],
        {
          language: "java",
          caption: "Simple Sling servlet outline",
          code: "@Component(service = Servlet.class)\n@SlingServletPaths(\"/bin/aem-mastery/search\")\npublic class SearchServlet extends SlingSafeMethodsServlet {\n  @Override\n  protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) {\n    response.setContentType(\"application/json\");\n  }\n}"
        }
      )
    ],
    example: {
      title: "Search suggestion endpoint",
      description:
        "A search box on a resource center page calls a small servlet that returns only the suggestion data the front end needs, while the heavy search rules remain in a shared service."
    },
    takeaways: [
      "Servlets should stay focused and predictable.",
      "Endpoint logic belongs outside the view layer.",
      "Registration style should match the use case deliberately."
    ],
    relatedTopics: ["servlets-clientlibs-and-dialogs", "forms-search-and-navigation"],
    nextTutorials: ["dialog-and-clientlib-integration", "search-driven-resource-center"]
  }),
  tutorial({
    slug: "dialog-and-clientlib-integration",
    title: "Dialog and ClientLib Integration",
    description:
      "Connect author dialog fields to front-end behavior and packaged CSS or JavaScript cleanly.",
    summary:
      "This tutorial shows how authored configuration can shape front-end behavior without turning your component into an unmaintainable mixture of dialog tricks and fragile JavaScript.",
    category: "Development",
    level: "Intermediate",
    duration: "35 min",
    audience: ["Developer"],
    prerequisites: ["Component basics, front-end asset packaging awareness, and Sling Model familiarity"],
    objectives: [
      "Design dialogs that expose meaningful options to authors",
      "Map authored configuration into predictable front-end behavior",
      "Package assets through ClientLibs without overloading pages"
    ],
    sections: [
      section("Design the dialog around intent", "Dialog fields should help authors make content decisions, not reveal implementation details.", [
        "Expose only the settings the author actually needs to control.",
        "Use clear field labels and validation to reduce content mistakes.",
        "Keep advanced technical settings out of the primary dialog when possible."
      ]),
      section(
        "Bridge authored settings to the front end",
        "Use stable, well-named properties so front-end behavior stays understandable.",
        [
          "Map dialog fields into model properties with consistent names.",
          "Pass only the required values into the rendered markup.",
          "Keep ClientLib categories focused so unrelated pages do not load unnecessary code."
        ],
        {
          language: "xml",
          caption: "Simple dialog field example",
          code: "<autoplay\n  jcr:primaryType=\"nt:unstructured\"\n  sling:resourceType=\"granite/ui/components/coral/foundation/form/checkbox\"\n  text=\"Enable autoplay\"\n  name=\"./autoplay\" />"
        }
      )
    ],
    example: {
      title: "Carousel behavior control",
      description:
        "A carousel component lets authors control autoplay, delay, and CTA visibility through clear dialog fields while the front-end code consumes only the normalized values needed for behavior."
    },
    takeaways: [
      "A strong dialog makes components easier to author and support.",
      "ClientLibs should reflect real page needs, not convenience dumping grounds.",
      "Front-end behavior should be driven by clear authored intent."
    ],
    relatedTopics: ["servlets-clientlibs-and-dialogs", "editable-templates-and-component-development"],
    nextTutorials: ["servlet-endpoints-in-aem", "multi-component-landing-page-build"]
  }),
  tutorial({
    slug: "multi-component-landing-page-build",
    title: "Multi-Component Landing Page Build",
    description:
      "Combine template structure, policies, dialogs, and front-end assets to create a scalable landing page system.",
    summary:
      "This tutorial brings together the building blocks of a real page system so developers can practice how multiple components cooperate within one governed page template.",
    category: "Development",
    level: "Advanced",
    duration: "48 min",
    audience: ["Developer", "Architect"],
    prerequisites: ["Component development basics, policies, HTL, and dialog familiarity"],
    objectives: [
      "Design a page using multiple reusable components",
      "Keep component interactions predictable through template structure",
      "Validate the authoring experience at page level, not just component level"
    ],
    sections: [
      section("Compose the page system", "Think about the landing page as a system of responsibilities instead of a single large template.", [
        "Choose which content blocks are reusable and which belong only to this template.",
        "Decide how the page structure guides content order and layout rhythm.",
        "Use policies and defaults to reduce repetitive author setup."
      ]),
      section("Validate the full author journey", "A page system succeeds only when authors can assemble it confidently under project pressure.", [
        "Test how components behave together inside the template.",
        "Check whether defaults, placeholders, and component labels are still clear at page scale.",
        "Review responsiveness, accessibility, and content completeness before release."
      ])
    ],
    example: {
      title: "Quarterly product launch page",
      description:
        "A product launch landing page uses a hero, proof points, teaser cards, FAQs, and conversion CTA blocks while maintaining consistent author guidance through template structure and policies."
    },
    takeaways: [
      "Templates and components should be evaluated together.",
      "Page-level author experience matters as much as component-level correctness.",
      "Governed page systems reduce launch friction."
    ],
    relatedTopics: ["editable-templates-and-component-development", "core-components-and-content-policies"],
    nextTutorials: ["seo-and-accessibility-checklist-for-aem-pages", "pipeline-ready-aem-project-checklist"]
  }),
  tutorial({
    slug: "approval-workflow-for-marketing-pages",
    title: "Approval Workflow for Marketing Pages",
    description:
      "Create a simple content workflow that routes pages through review before publication.",
    summary:
      "This tutorial introduces practical workflow design by showing how a page can move through review and approval without creating unnecessary operational friction.",
    category: "Workflows",
    level: "Intermediate",
    duration: "24 min",
    audience: ["Author", "Admin"],
    prerequisites: ["Author-to-publish basics and page authoring familiarity"],
    objectives: [
      "Understand when a workflow step adds value",
      "Create a simple approval sequence that authors can follow",
      "Avoid overcomplicated governance for common publishing needs"
    ],
    sections: [
      section("Design the review path", "Good workflows reflect real decision points instead of adding approval for its own sake.", [
        "Identify who must review the page before publication.",
        "Keep the approval chain as short as real governance allows.",
        "Make task ownership explicit so pages do not stall in review."
      ]),
      section("Run the workflow with realistic content", "A workflow should be tested with actual author behavior, not just a happy-path diagram.", [
        "Launch the workflow on a draft page and confirm notifications reach the correct users.",
        "Test what happens when changes are requested or approvals are delayed.",
        "Verify that publication only happens after the required review path is complete."
      ])
    ],
    example: {
      title: "Campaign review chain",
      description:
        "A launch page moves from content author to marketing lead to brand reviewer before activation, with each step focused on a real business decision instead of generic approval noise."
    },
    takeaways: [
      "Workflow design should reflect real governance needs.",
      "Simple workflows often work better than clever ones.",
      "Review ownership must be visible to keep content moving."
    ],
    relatedTopics: ["workflows-and-approvals", "author-publish-dispatcher"],
    nextTutorials: ["regional-site-rollout-with-msm", "release-planning-for-aem-teams"]
  }),
  tutorial({
    slug: "targeted-homepage-experience-planning",
    title: "Targeted Homepage Experience Planning",
    description:
      "Define an audience-aware experience without overcomplicating authoring or measurement.",
    summary:
      "This tutorial introduces personalization planning through a realistic content and experience lens so teams can decide where targeting adds value and where it adds avoidable complexity.",
    category: "Advanced Delivery",
    level: "Advanced",
    duration: "21 min",
    audience: ["Marketer", "Architect"],
    prerequisites: ["Page authoring familiarity and basic audience segmentation awareness"],
    objectives: [
      "Understand when personalization is worth the extra complexity",
      "Plan targeted experiences around real audience differences",
      "Keep authoring and measurement manageable"
    ],
    sections: [
      section("Define the targeting goal", "Personalization works best when the audience difference is meaningful and measurable.", [
        "Choose a scenario where audience needs genuinely differ.",
        "Write down what should change for each audience and why.",
        "Avoid inventing multiple variants before proving the idea is useful."
      ]),
      section("Keep delivery and measurement simple", "The best targeted experience is one the team can maintain and evaluate without constant friction.", [
        "Limit the number of variants authors need to manage.",
        "Make sure the targeting setup can be reviewed and explained clearly.",
        "Decide how success will be measured before launch."
      ])
    ],
    example: {
      title: "First-time versus returning visitors",
      description:
        "A software company adjusts homepage proof points and CTA emphasis for first-time visitors compared with returning prospects who already know the product category."
    },
    takeaways: [
      "Targeting should solve a specific content problem.",
      "Too many variants quickly become hard to govern.",
      "Measurement needs to be planned before launch."
    ],
    relatedTopics: ["personalization-and-contexthub", "adobe-integrations"],
    nextTutorials: ["planning-an-aem-integration-landscape", "release-planning-for-aem-teams"]
  }),
  tutorial({
    slug: "regional-site-rollout-with-msm",
    title: "Regional Site Rollout with MSM",
    description:
      "Set up a blueprint and live copies for a global content rollout with regional variation control.",
    summary:
      "This tutorial shows how Multi-Site Manager helps global organizations reuse central content while still giving local teams the freedom they legitimately need.",
    category: "Workflows",
    level: "Advanced",
    duration: "42 min",
    audience: ["Author", "Architect", "Admin"],
    prerequisites: ["Basic page authoring and rollout governance awareness"],
    objectives: [
      "Understand the relationship between blueprints and live copies",
      "Plan where central governance should stop and regional ownership should begin",
      "Avoid duplicate regional builds that drift over time"
    ],
    sections: [
      section("Design the rollout model", "MSM is strongest when the blueprint reflects real shared content and not just a copy of the initial site tree.", [
        "Choose which sections should stay centrally governed.",
        "Define where local teams can deviate from shared content safely.",
        "Align the rollout model with translation and asset ownership rules."
      ]),
      section("Validate how updates will propagate", "Rollout behavior should be tested before launch so regional teams know what to expect.", [
        "Run a controlled change through the blueprint and observe the live copy result.",
        "Document which changes should and should not inherit automatically.",
        "Train regional teams on when to suspend inheritance or request shared updates."
      ])
    ],
    example: {
      title: "Global product announcement",
      description:
        "A corporate team updates a shared product launch blueprint while regional teams localize messaging, assets, and local compliance details through controlled live copy behavior."
    },
    takeaways: [
      "MSM works best when ownership boundaries are clear.",
      "Blueprint design affects long-term regional stability.",
      "Rollout rules should be tested before scale."
    ],
    relatedTopics: ["msm-and-localization", "workflows-and-approvals"],
    nextTutorials: ["release-planning-for-aem-teams", "migration-and-upgrade-playbook"]
  }),
  tutorial({
    slug: "graph-ql-powered-content-fragment-delivery",
    title: "GraphQL-Powered Content Fragment Delivery",
    description:
      "Publish structured AEM content to downstream channels using content fragment models and GraphQL.",
    summary:
      "This tutorial demonstrates how structured content becomes usable by downstream channels when models, queries, and governance are planned together instead of independently.",
    category: "Advanced Delivery",
    level: "Advanced",
    duration: "40 min",
    audience: ["Developer", "Architect"],
    prerequisites: ["Content fragment modeling basics and headless content awareness"],
    objectives: [
      "Understand how GraphQL fits into headless AEM delivery",
      "Connect content models to query design",
      "Keep headless delivery aligned with editorial governance"
    ],
    sections: [
      section("Model first, query second", "Headless delivery gets unstable when queries are driving the model instead of the other way around.", [
        "Start from a stable content model that reflects editorial meaning.",
        "Decide what downstream clients actually need from the content.",
        "Keep content ownership and publishing flow clear for headless teams."
      ]),
      section(
        "Design practical queries",
        "Queries should return useful data with predictable structure, not an uncontrolled content dump.",
        [
          "Query only the fields required by the consuming experience.",
          "Keep naming and fragment relationships consistent across content types.",
          "Validate the output against at least two different channel use cases."
        ],
        {
          language: "graphql",
          caption: "Simple content fragment query",
          code: "query ProductStoryByPath {\n  productStoryByPath(_path: \"/content/dam/aem-mastery/fragments/product-story\") {\n    item {\n      title\n      summary\n      highlights\n    }\n  }\n}"
        }
      )
    ],
    example: {
      title: "Website and mobile app reuse",
      description:
        "A product team uses the same product-story fragment model to populate a product detail page on the website and a supporting content module in a mobile app."
    },
    takeaways: [
      "Headless success starts with content modeling discipline.",
      "GraphQL queries should reflect real consumer needs.",
      "Editorial governance still matters in API-based delivery."
    ],
    relatedTopics: ["headless-aem-and-graphql", "experience-fragments-and-content-fragments"],
    nextTutorials: ["planning-an-aem-integration-landscape", "search-driven-resource-center"]
  }),
  tutorial({
    slug: "search-driven-resource-center",
    title: "Build a Search-Driven Resource Center",
    description:
      "Plan navigation, filtering, and findability patterns for large AEM content libraries.",
    summary:
      "This tutorial connects information architecture and implementation thinking so teams can design resource centers that remain usable as their content inventory grows.",
    category: "Advanced Delivery",
    level: "Intermediate",
    duration: "30 min",
    audience: ["Developer", "Author", "Architect"],
    prerequisites: ["Basic site structure and content categorization awareness"],
    objectives: [
      "Design search and filter behavior around real user tasks",
      "Keep taxonomy aligned across content and UI",
      "Use AEM content structure to support findability"
    ],
    sections: [
      section("Plan the information architecture", "Search works better when the content model and taxonomy are already coherent.", [
        "Identify the content types users are actually trying to find.",
        "Define the most useful filters before designing the UI.",
        "Make sure content authors can maintain the metadata required by search."
      ]),
      section("Turn search behavior into a product experience", "A resource center is more than a query result list. It should guide discovery.", [
        "Design navigation and landing states for users who do not search immediately.",
        "Use filter combinations that stay readable and explainable.",
        "Review empty-state behavior and fallback navigation."
      ])
    ],
    example: {
      title: "Developer documentation hub",
      description:
        "A developer hub lets users browse implementation guides by role, product area, and difficulty while still offering direct search for specific technical topics."
    },
    takeaways: [
      "Search quality depends on metadata and IA quality.",
      "Filters should match real user tasks.",
      "A resource center should support both browsing and direct retrieval."
    ],
    relatedTopics: ["forms-search-and-navigation", "digital-asset-management"],
    nextTutorials: ["dispatcher-rule-review-workshop", "seo-and-accessibility-checklist-for-aem-pages"]
  }),
  tutorial({
    slug: "pipeline-ready-aem-project-checklist",
    title: "Make an AEM Project Pipeline Ready",
    description:
      "Review project structure, test gates, and deployment expectations for Cloud Manager delivery.",
    summary:
      "This tutorial helps teams prepare their codebase and release habits for pipeline-driven delivery so deployment becomes more repeatable and less dependent on tribal knowledge.",
    category: "Operations",
    level: "Advanced",
    duration: "28 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["Local project setup and basic cloud delivery awareness"],
    objectives: [
      "Understand what pipeline-readiness really means",
      "Reduce avoidable deployment failures caused by weak packaging habits",
      "Align project quality with cloud deployment expectations"
    ],
    sections: [
      section("Review project readiness before the build", "Pipelines surface problems quickly, which is useful only if the team knows what to check before pressing deploy.", [
        "Confirm the project structure matches the expected module responsibilities.",
        "Review environment-specific assumptions and package content.",
        "Check whether tests and quality rules cover the riskiest areas."
      ]),
      section("Treat the pipeline as a delivery contract", "A healthy pipeline is a sign that the project is disciplined, not just lucky.", [
        "Make build and test results visible to the team, not only to release owners.",
        "Fix recurring failures instead of normalizing them.",
        "Document release expectations so the whole team knows what production readiness means."
      ])
    ],
    example: {
      title: "Promotion-ready release train",
      description:
        "A platform team uses a release checklist covering package boundaries, test status, configuration review, and content readiness before sending the build into Cloud Manager."
    },
    takeaways: [
      "Pipeline success starts with project discipline before deployment.",
      "Weak packaging habits become visible quickly in cloud delivery.",
      "Release quality improves when the team shares the same readiness bar."
    ],
    relatedTopics: ["cloud-manager-and-cicd", "project-setup-and-local-development"],
    nextTutorials: ["dispatcher-rule-review-workshop", "release-planning-for-aem-teams"]
  }),
  tutorial({
    slug: "dispatcher-rule-review-workshop",
    title: "Dispatcher Rule Review Workshop",
    description:
      "Audit cache and security rules to improve runtime safety and delivery consistency.",
    summary:
      "This tutorial shows how to review dispatcher rules as both a performance concern and a security concern, which is how they behave in real production programs.",
    category: "Operations",
    level: "Advanced",
    duration: "32 min",
    audience: ["Developer", "Admin", "Architect"],
    prerequisites: ["Basic author-publish-dispatcher understanding and release awareness"],
    objectives: [
      "Understand how dispatcher rules affect caching and access control",
      "Review rule sets with production behavior in mind",
      "Avoid stale-content or overly open delivery configurations"
    ],
    sections: [
      section("Audit the cache and filter model together", "Performance and security are linked in dispatcher work, so review them as one delivery story.", [
        "Check which paths should be cacheable and which should not.",
        "Review whether sensitive or administrative endpoints are sufficiently restricted.",
        "Look for rules that accidentally allow stale or unsafe behavior."
      ]),
      section(
        "Validate the rules against launch behavior",
        "Rules that look fine on paper can still fail during a real release or traffic spike.",
        [
          "Test invalidation flow after content activation.",
          "Confirm that unpublished or restricted paths do not leak through delivery.",
          "Review whether high-traffic assets and pages behave predictably under cache pressure."
        ],
        {
          language: "text",
          caption: "Simple dispatcher filter example",
          code: "/filter {\n  /0001 { /type \"allow\" /url \"/content/*\" }\n  /0002 { /type \"deny\" /url \"/system/*\" }\n}"
        }
      )
    ],
    example: {
      title: "Launch-day cache review",
      description:
        "Before a major campaign, the team reviews cache invalidation rules, confirms blocked internal paths stay blocked, and tests the public route that most visitors will actually hit."
    },
    takeaways: [
      "Dispatcher affects both security and speed.",
      "Cache rules should be tested with real release behavior in mind.",
      "Production safety depends on more than raw performance."
    ],
    relatedTopics: ["dispatcher-caching-and-security", "author-publish-dispatcher"],
    nextTutorials: ["security-and-permissions-hardening", "debugging-a-broken-component-release"]
  }),
  tutorial({
    slug: "security-and-permissions-hardening",
    title: "Security and Permissions Hardening",
    description:
      "Review permissions, service access, and delivery-tier rules so the platform stays secure as more teams use it.",
    summary:
      "This tutorial helps teams think about AEM security in practical terms by connecting user permissions, service behavior, and delivery controls instead of treating them as separate topics.",
    category: "Operations",
    level: "Advanced",
    duration: "25 min",
    audience: ["Admin", "Architect", "Developer"],
    prerequisites: ["Basic understanding of users, groups, and dispatcher behavior"],
    objectives: [
      "Review AEM permissions with least-privilege thinking",
      "Recognize the difference between author access and delivery access",
      "Use service and delivery rules more deliberately"
    ],
    sections: [
      section("Review access by responsibility", "A secure platform keeps permissions aligned with actual job boundaries instead of convenience.", [
        "Check who can author, publish, administer, and modify templates.",
        "Separate broad admin access from day-to-day authoring permissions.",
        "Review service-level behavior so integrations and jobs have only the access they need."
      ]),
      section("Harden the public surface", "The public site should expose only what users need, not what the internal platform happens to make possible.", [
        "Verify dispatcher and publish access rules against public use cases.",
        "Review whether administrative or debugging paths are properly blocked.",
        "Document security assumptions so future releases do not accidentally weaken them."
      ])
    ],
    example: {
      title: "Regional author permissions cleanup",
      description:
        "A global platform team tightens author-group permissions, narrows publish-related rights, and reviews dispatcher rules after discovering several teams had broader access than required."
    },
    takeaways: [
      "Least privilege should apply to both people and services.",
      "Author permissions and public delivery controls solve different risks.",
      "Security reviews should happen before a problem is discovered publicly."
    ],
    relatedTopics: ["dispatcher-caching-and-security", "testing-and-debugging"],
    nextTutorials: ["dispatcher-rule-review-workshop", "migration-and-upgrade-playbook"]
  }),
  tutorial({
    slug: "debugging-a-broken-component-release",
    title: "Debugging a Broken Component Release",
    description:
      "Walk through a realistic troubleshooting sequence for an issue that appears after deployment.",
    summary:
      "This tutorial helps teams move from reactive guessing to a more deliberate debugging flow when a component behaves differently after a release.",
    category: "Quality & Optimization",
    level: "Advanced",
    duration: "27 min",
    audience: ["Developer", "Admin"],
    prerequisites: ["Basic deployment, component, and log-reading familiarity"],
    objectives: [
      "Create a repeatable debugging sequence",
      "Separate content issues from code and config issues",
      "Use evidence instead of assumptions during incident response"
    ],
    sections: [
      section("Narrow the problem quickly", "The first goal is not to solve everything. It is to isolate the failure domain.", [
        "Compare the broken behavior across author, publish, and cached delivery paths.",
        "Check whether the issue appears on all pages or only certain content instances.",
        "Review whether the failure lines up with code, config, or cache changes."
      ]),
      section("Follow the evidence trail", "Logs, content state, and deployment history should lead the debugging flow.", [
        "Inspect logs and confirm whether model or service errors are present.",
        "Review the deployed configuration and package contents.",
        "Capture the root cause and add a regression check or runbook note before closing the issue."
      ])
    ],
    example: {
      title: "Stage-only hero failure",
      description:
        "A hero component works locally but fails in stage because a service configuration was missing from the deployment package. The team confirms the gap through logs and package review."
    },
    takeaways: [
      "Fast debugging depends on narrowing the failure domain first.",
      "Logs and package review beat guesswork.",
      "Good teams turn incidents into better safeguards."
    ],
    relatedTopics: ["testing-and-debugging", "cloud-manager-and-cicd"],
    nextTutorials: ["dispatcher-rule-review-workshop", "security-and-permissions-hardening"]
  }),
  tutorial({
    slug: "seo-and-accessibility-checklist-for-aem-pages",
    title: "SEO and Accessibility Checklist for AEM Pages",
    description:
      "Apply content and component quality checks before a site or campaign goes live.",
    summary:
      "This tutorial frames SEO and accessibility as part of delivery quality, showing how authors and developers can review page readiness together instead of treating these concerns as separate audits.",
    category: "Quality & Optimization",
    level: "Intermediate",
    duration: "24 min",
    audience: ["Author", "Developer", "Marketer"],
    prerequisites: ["Basic page authoring and component usage awareness"],
    objectives: [
      "Review metadata, structure, and usability before release",
      "Understand where accessibility issues come from in AEM implementations",
      "Turn quality checks into a reusable pre-launch habit"
    ],
    sections: [
      section("Review the page as content and code", "SEO and accessibility problems often sit at the intersection of editorial choices and implementation details.", [
        "Check headings, titles, descriptions, and image alt text.",
        "Confirm that the page structure supports clear reading and navigation.",
        "Review whether components expose semantic markup and keyboard-friendly behavior."
      ]),
      section("Turn checks into a release habit", "Quality improves fastest when the team repeats a short, practical review before every launch.", [
        "Create a lightweight pre-publish checklist authors can follow.",
        "Identify component patterns that repeatedly cause accessibility or SEO issues.",
        "Fix the shared template or component instead of patching every page individually."
      ])
    ],
    example: {
      title: "Campaign readiness review",
      description:
        "Before a campaign launch, the team corrects missing alt text, weak page metadata, and inconsistent heading structure by reviewing both page content and the shared landing page template."
    },
    takeaways: [
      "SEO and accessibility are shared responsibilities.",
      "Page quality improves when checks happen before launch day.",
      "Fixing shared patterns beats repeating one-off corrections."
    ],
    relatedTopics: ["seo-accessibility-and-performance", "pages-templates-and-components"],
    nextTutorials: ["search-driven-resource-center", "release-planning-for-aem-teams"]
  }),
  tutorial({
    slug: "planning-an-aem-integration-landscape",
    title: "Planning an AEM Integration Landscape",
    description:
      "Map what should live in AEM versus Adobe services or external APIs before implementation starts.",
    summary:
      "This tutorial helps architects and senior developers define clearer boundaries between AEM, Adobe ecosystem tools, and outside systems so the implementation stays maintainable.",
    category: "Advanced Delivery",
    level: "Advanced",
    duration: "29 min",
    audience: ["Architect", "Developer", "Marketer"],
    prerequisites: ["Architecture basics and awareness of business-system dependencies"],
    objectives: [
      "Clarify what AEM should own versus what other systems should own",
      "Avoid overloading AEM with the wrong responsibilities",
      "Design integrations that still support editorial governance"
    ],
    sections: [
      section("Define system ownership early", "Many integration problems begin because no one decided which system should own which responsibility.", [
        "List the business capabilities involved in the experience.",
        "Decide where content, audience rules, analytics, and product data should originate.",
        "Keep the editorial workflow visible when planning integrations."
      ]),
      section("Design for maintainability, not just connectivity", "An integration is only successful if teams can support it after the project launch.", [
        "Choose integration shapes that fit the pace of change and reliability needs.",
        "Document data contracts and fallback behavior for failures.",
        "Review how downstream dependencies affect release planning and debugging."
      ])
    ],
    example: {
      title: "Campaign with product enrichment",
      description:
        "AEM owns editorial campaign content while product data comes from an external service and analytics events flow to Adobe tools, with each system scoped to a clear role."
    },
    takeaways: [
      "Good integration design starts with ownership boundaries.",
      "AEM should not become the accidental owner of every data concern.",
      "Supportability matters as much as connectivity."
    ],
    relatedTopics: ["adobe-integrations", "headless-aem-and-graphql"],
    nextTutorials: ["pipeline-ready-aem-project-checklist", "release-planning-for-aem-teams"]
  }),
  tutorial({
    slug: "release-planning-for-aem-teams",
    title: "Release Planning for AEM Teams",
    description:
      "Coordinate launches, upgrades, and content readiness across technical and business stakeholders.",
    summary:
      "This tutorial treats release planning as a cross-functional discipline that must align content, code, cache behavior, approvals, and environment readiness before launch.",
    category: "Operations",
    level: "Advanced",
    duration: "26 min",
    audience: ["Admin", "Architect", "Content Strategist"],
    prerequisites: ["Publishing flow familiarity and basic deployment awareness"],
    objectives: [
      "Build a release plan that covers both content and code",
      "Reduce launch surprises caused by poor coordination",
      "Connect governance steps to technical readiness"
    ],
    sections: [
      section("Plan the release from the whole system perspective", "AEM releases succeed when business and technical readiness are managed together.", [
        "List the content, code, config, and cache changes included in the release.",
        "Confirm approvals and environment readiness before launch day.",
        "Document rollback and fallback expectations for the riskiest areas."
      ]),
      section("Run a disciplined launch review", "The final review should confirm the experience users will actually receive, not just internal task completion.", [
        "Validate the public path through the same cached route end users will take.",
        "Check whether important content has passed the full review workflow.",
        "Capture lessons learned immediately after the release to improve the next cycle."
      ])
    ],
    example: {
      title: "Quarterly release train",
      description:
        "A platform team coordinates a quarterly AEM release that includes new templates, updated pages, dispatcher rule changes, and a staged content rollout aligned to marketing launch timing."
    },
    takeaways: [
      "AEM releases are both technical and editorial events.",
      "Launch quality depends on coordination, not just code correctness.",
      "Public-path validation matters before declaring success."
    ],
    relatedTopics: ["migration-upgrades-and-launches", "cloud-manager-and-cicd"],
    nextTutorials: ["migration-and-upgrade-playbook", "dispatcher-rule-review-workshop"]
  }),
  tutorial({
    slug: "tooling-stack-for-new-aem-teams",
    title: "Tooling Stack for New AEM Teams",
    description:
      "Choose the core tools, docs, and starter assets that make onboarding smoother for mixed-skill teams.",
    summary:
      "This tutorial gives teams a practical starter toolkit so they can reduce onboarding friction and keep early implementation work focused on learning the platform instead of fighting setup inconsistency.",
    category: "Foundations",
    level: "Beginner",
    duration: "15 min",
    audience: ["Developer", "Admin", "Author"],
    prerequisites: ["Basic awareness of the AEM platform"],
    objectives: [
      "Identify the most useful tools for day-to-day AEM work",
      "Reduce onboarding confusion for mixed-skill teams",
      "Build a more consistent local and documentation workflow"
    ],
    sections: [
      section("Choose the essential tools", "A strong starter toolkit makes the team faster and reduces environment drift.", [
        "Use a code editor and Maven workflow that the team can support consistently.",
        "Know when to inspect repository content directly through CRXDE Lite.",
        "Keep official documentation easy to reach during implementation work."
      ]),
      section("Turn tools into a team workflow", "Tools help most when the team uses them consistently rather than individually improvising.", [
        "Document the local setup order for new team members.",
        "Capture the most common commands and package workflows in one place.",
        "Point people to the same core docs and starter references."
      ])
    ],
    example: {
      title: "New project kickoff",
      description:
        "A newly formed AEM team standardizes on its editor setup, local build commands, CRXDE usage, and documentation links so onboarding can happen in hours instead of days."
    },
    takeaways: [
      "A shared toolchain reduces onboarding pain.",
      "The best references are the ones the team can consistently find and use.",
      "Tooling clarity creates delivery momentum."
    ],
    relatedTopics: ["tools-and-community", "project-setup-and-local-development"],
    nextTutorials: ["local-sdk-project-bootstrap", "tour-of-the-aem-platform"]
  }),
  tutorial({
    slug: "migration-and-upgrade-playbook",
    title: "Migration and Upgrade Playbook",
    description:
      "Prepare for version upgrades or platform migration with a practical plan that covers content, code, integrations, and governance.",
    summary:
      "This tutorial helps teams move beyond vague upgrade planning by turning migration readiness into a clear checklist of technical, editorial, and operational concerns.",
    category: "Operations",
    level: "Advanced",
    duration: "31 min",
    audience: ["Admin", "Architect", "Developer"],
    prerequisites: ["Cloud readiness, release planning, and environment awareness"],
    objectives: [
      "Assess migration or upgrade readiness across the full platform",
      "Reduce surprises caused by hidden customizations or process gaps",
      "Build a phased plan instead of a single risky event"
    ],
    sections: [
      section("Inventory what will move or change", "Migration work becomes less risky when the team understands the real scope before making promises.", [
        "Review custom components, services, templates, and integrations.",
        "Identify content structures or workflows that depend on legacy assumptions.",
        "Document environment, deployment, and permission differences that will matter after migration."
      ]),
      section("Turn readiness into a phased plan", "The safest migrations usually happen through staged learning, not one big leap of faith.", [
        "Group work into assessment, remediation, validation, and rollout phases.",
        "Define how content, code, and platform teams will share ownership.",
        "Plan release and rollback strategy before the migration window arrives."
      ])
    ],
    example: {
      title: "AEM 6.5 modernization effort",
      description:
        "A team preparing for a cloud-oriented future inventories custom code, identifies environment-specific deployment habits, and phases the migration into remediation, test, and staged rollout steps."
    },
    takeaways: [
      "Migration planning is cross-functional work.",
      "Inventory and remediation reduce late surprises.",
      "Phased validation is safer than a single large-cutover mindset."
    ],
    relatedTopics: ["migration-upgrades-and-launches", "cloud-manager-and-cicd"],
    nextTutorials: ["cloud-service-readiness-checklist", "release-planning-for-aem-teams"]
  }),
];

export function getFeaturedTutorial() {
  return tutorialCatalog.find((entry) => entry.featured) ?? tutorialCatalog[0];
}
