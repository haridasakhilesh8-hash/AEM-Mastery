const topics = [
  {
    slug: "aem-foundations",
    category: "foundation",
    level: "Basic",
    title: "AEM Foundations And Product Positioning",
    meta: "Understand what AEM solves, where it fits in Adobe Experience Cloud, and how to describe it clearly in an interview opener.",
    intro:
      "AEM is more than a CMS. In enterprise programs it acts as the content operating system for pages, assets, fragments, workflows, and controlled publishing. Interviewers ask this topic early because it shows whether you understand AEM as a platform rather than only as a page builder.",
    explains: [
      "AEM Sites supports page authoring, templates, components, personalization, and omnichannel delivery.",
      "AEM Assets manages digital assets, metadata, renditions, and DAM workflows.",
      "AEM as a Cloud Service is the strategic direction, but many interviews still include 6.5 or LTS scenarios."
    ],
    expects: [
      "Explain CMS versus DXP thinking in practical terms.",
      "Call out author-friendly content operations as business value.",
      "Mention Adobe ecosystem integration without overselling it."
    ],
    pitfalls: [
      "Describing AEM only as a website builder.",
      "Confusing Sites, Assets, and headless use cases.",
      "Using only product marketing language."
    ],
    checkpoint:
      "You should be able to explain AEM in one business sentence, one architecture sentence, and one implementation sentence.",
    diagramCaption:
      "Think of AEM as the control center between authors, reusable content structures, and channel delivery.",
    diagram: [
      { title: "Business Teams", text: "Authors, marketers, content operations" },
      { title: "AEM Core", text: "Sites, Assets, workflows, fragments, governance" },
      { title: "Delivery Models", text: "Pages, APIs, fragments, campaigns" },
      { title: "Consumers", text: "End users, apps, partner channels" }
    ],
    qas: [
      {
        q: "What is AEM and why do enterprises choose it?",
        a: "AEM is Adobe Experience Manager, an enterprise content and digital experience platform. Enterprises choose it because it combines authoring, reusable components, governance, workflows, DAM capabilities, and integration with the Adobe stack."
      },
      {
        q: "How do you explain the difference between AEM Sites and AEM Assets?",
        a: "AEM Sites focuses on page and experience composition. AEM Assets focuses on digital asset management such as images, videos, metadata, renditions, and approvals. In real programs they work together."
      },
      {
        q: "What is the difference between AEM 6.5 and AEM as a Cloud Service?",
        a: "AEM 6.5 is more infrastructure-managed from the customer side. AEM as a Cloud Service is cloud-native, CI/CD-driven, and optimized around Adobe-managed scaling and deployment patterns."
      },
      {
        q: "Is AEM only a CMS?",
        a: "No. It includes CMS capabilities, but in practice it is used as a content platform with DAM, workflows, reusable fragments, multi-site support, and headless delivery patterns."
      },
      {
        q: "How should a senior engineer answer an opening AEM question?",
        a: "Start with the business problem AEM solves, then explain the runtime stack and authoring model, then mention real implementation areas like templates, components, Sling Models, workflows, caching, and deployment."
      }
    ],
    refs: [
      { label: "AEM Cloud Service Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" },
      { label: "AEM 6.5 LTS Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts" }
    ]
  },
  {
    slug: "architecture-request-flow",
    category: "foundation",
    level: "Basic to Intermediate",
    title: "Architecture, Repository, Oak, Sling, OSGi, And Request Flow",
    meta: "This is the backbone topic. If you can explain the request-to-render flow well, many interview answers become easier automatically.",
    intro:
      "AEM sits on top of a content repository and a resource-oriented runtime. In interviews, this topic separates memorization from understanding because it tests whether you know how URL resolution, repository data, scripts, and services connect at runtime.",
    explains: [
      "Oak is the content repository implementation. Content is stored as nodes and properties in a hierarchy.",
      "Sling maps requests to resources and resolves scripts based on resource type and selectors.",
      "OSGi provides modular service management, configuration, and lifecycle support for Java bundles."
    ],
    expects: [
      "Describe the flow from incoming request to component rendering.",
      "Connect repository structure with sling:resourceType and script resolution.",
      "Show that OSGi is for modular services and config, not every coding concern."
    ],
    pitfalls: [
      "Mixing up URL paths, node paths, and mapping.",
      "Saying Sling Models replace HTL.",
      "Ignoring overlays and inheritance."
    ],
    checkpoint:
      "You should be able to narrate how a page URL turns into rendered HTML on Publish.",
    diagramCaption:
      "A strong interview answer usually follows this same runtime chain: request, resource, model, script, response.",
    diagram: [
      { title: "HTTP Request", text: "User hits a page URL on Dispatcher or Publish" },
      { title: "Sling Resolution", text: "URL maps to resource, selectors, extension, script" },
      { title: "Repository Data", text: "Oak/JCR data plus component resourceType" },
      { title: "OSGi + Models", text: "Services and Sling Models provide logic and data" },
      { title: "Rendered Response", text: "HTL script produces HTML or JSON output" }
    ],
    qas: [
      {
        q: "What are the core layers of AEM architecture?",
        a: "The important layers are the Oak repository for persistence, Apache Sling for resource-based request processing, and OSGi for modular Java services and configuration. AEM builds authoring and enterprise capabilities on top."
      },
      {
        q: "How does Sling resolve a request?",
        a: "Sling resolves the incoming URL to a resource, then uses selectors, extension, resource type, and script resolution rules to determine which script or servlet should handle the request."
      },
      {
        q: "What is the role of the JCR or Oak repository in AEM?",
        a: "It stores content, configuration, and many application definitions as hierarchical nodes and properties. Pages, component instances, DAM metadata, and fragments all rely on repository structure."
      },
      {
        q: "What is sling:resourceType and why is it important?",
        a: "It tells AEM which component or script family should render or process a resource. It is central because content points to reusable component implementations through that property."
      },
      {
        q: "What runtime flow matters most in interviews?",
        a: "Request comes in, Sling resolves the resource and script, the resource type determines the component, Sling Models and services prepare the data, and HTL renders the output."
      }
    ],
    refs: [
      { label: "Developing AEM Components", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts/content/implementing/developing/components/developing-components" },
      { label: "Understand Sling Model Exporter", url: "https://experienceleague.adobe.com/docs/experience-manager-learn/foundation/development/understand-sling-model-exporter.html?lang=en" }
    ]
  },
  {
    slug: "author-publish-replication",
    category: "foundation",
    level: "Basic to Intermediate",
    title: "Author, Publish, Replication, And Delivery Topology",
    meta: "This topic is asked in almost every interview because it connects authoring behavior to public-site delivery and cache invalidation.",
    intro:
      "AEM separates content creation from content consumption. Authors work on Author instances, while end users consume content from Publish instances behind caching layers such as Dispatcher or CDN. Interviewers look for whether you understand the full content movement lifecycle.",
    explains: [
      "Author is the secured environment used by content teams for editing, approvals, and administration.",
      "Publish serves approved content to end users and should be protected by caching and security controls.",
      "Replication or content distribution moves approved changes, and cache invalidation ensures updated content is visible safely."
    ],
    expects: [
      "Explain why Author and Publish are separated functionally and operationally.",
      "Mention that replication alone is not enough; cache flushing matters too.",
      "Show you understand race conditions and eventual consistency."
    ],
    pitfalls: [
      "Treating Author and Publish as just two identical servers.",
      "Forgetting that Dispatcher cache must be invalidated.",
      "Explaining only a legacy view without cloud context."
    ],
    checkpoint:
      "You should be able to explain how a newly approved homepage update becomes visible to a user at the edge.",
    diagramCaption:
      "In interviews, connect activation to Publish receipt first, then talk about cache invalidation. That order matters.",
    diagram: [
      { title: "Author", text: "Editors create, review, and approve content" },
      { title: "Activation", text: "Approved changes are distributed out of Author" },
      { title: "Publish", text: "Runtime receives content for public delivery" },
      { title: "Dispatcher/CDN", text: "Cache invalidation refreshes what users can see" },
      { title: "End User", text: "User receives the updated content quickly and safely" }
    ],
    qas: [
      {
        q: "What is the difference between Author and Publish in AEM?",
        a: "Author is the internal environment where content is created, reviewed, and managed. Publish is the external-facing environment that serves approved content to users."
      },
      {
        q: "What is replication in AEM?",
        a: "Replication is the mechanism that distributes approved content or assets from Author toward delivery tiers. In modern discussions you should frame it as controlled content distribution plus cache coherence."
      },
      {
        q: "Why is Dispatcher important in the Author-to-Publish flow?",
        a: "Because Publish is typically protected by Dispatcher, which caches content for performance and shields the runtime. After content reaches Publish, cache invalidation must happen so users do not continue receiving stale pages."
      },
      {
        q: "What happens if cache flush occurs before Publish has the updated content?",
        a: "You can create a race condition where users request uncached content before Publish is ready or continue to see inconsistent results. Strong designs ensure invalidation happens only after the new content is available."
      },
      {
        q: "What interview trap appears often here?",
        a: "Candidates describe only content activation but ignore cache, CDN, or edge behavior. Interviewers usually want the end-to-end flow, not just the middle step."
      }
    ],
    refs: [
      { label: "AEM Dispatcher Flushing", url: "https://experienceleague.adobe.com/en/docs/experience-manager-learn/ams/dispatcher/disp-flushing" },
      { label: "AEM Cloud Service Overview", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" }
    ]
  }
  ,
  {
    slug: "authoring-components-templates",
    category: "build",
    level: "Intermediate",
    title: "Templates, Components, Policies, Dialogs, And Authoring Design",
    meta: "This is the day-to-day core of most AEM web projects. Strong answers here make you sound like someone who has actually built authoring solutions.",
    intro:
      "Enterprise AEM teams do not just build pages; they build controlled authoring systems. Templates define structure, components define reusable page building blocks, dialogs define author input, and policies control what authors are allowed to do in specific contexts.",
    explains: [
      "Editable Templates are the modern approach for page structure and policy-driven configuration.",
      "Components should be reusable, configurable, and narrow in responsibility rather than giant all-in-one content blocks.",
      "Good dialog design improves content quality and reduces production support issues."
    ],
    expects: [
      "Explain the relationship between a page template, component inheritance, and authoring policies.",
      "Talk about component architecture, not just markup.",
      "Mention author experience as a quality attribute."
    ],
    pitfalls: [
      "Using dialogs to solve every business rule instead of moving shared logic into models or services.",
      "Creating components that are too generic and hard to govern.",
      "Hardcoding values into every component instance instead of using policies."
    ],
    checkpoint:
      "You should be able to explain how a new page template, a hero component, and its author dialog fit together.",
    diagramCaption:
      "Authoring systems work best when structure, reuse, and governance are separated cleanly.",
    diagram: [
      { title: "Editable Template", text: "Defines layout skeleton and allowed component regions" },
      { title: "Policy", text: "Controls defaults, allowed styles, and behaviors" },
      { title: "Component", text: "Reusable block with HTL, model, dialog, and clientlibs" },
      { title: "Dialog", text: "Author enters controlled content and settings" },
      { title: "Page", text: "Authors compose final experiences using approved blocks" }
    ],
    qas: [
      {
        q: "What is the difference between a template and a component in AEM?",
        a: "A template defines the page-level structure and initial layout rules. A component is a reusable content building block placed inside the page. Templates shape the canvas; components populate the canvas."
      },
      {
        q: "Why are Editable Templates preferred over static templates?",
        a: "Editable Templates give better flexibility, policy-based control, and authoring governance. They separate structure from content more cleanly and allow template authors to manage behavior without repeated code customization."
      },
      {
        q: "What are policies in AEM?",
        a: "Policies are template-level design configurations that control how components behave in certain contexts. They are useful for allowed styles, defaults, and authoring constraints."
      },
      {
        q: "How do you design a good component for enterprise projects?",
        a: "Keep it focused on one responsibility, expose only the author inputs that matter, move logic out of HTL into Sling Models or services, reuse Core Component patterns where possible, and keep accessibility and performance in view."
      },
      {
        q: "What is a common dialog design mistake?",
        a: "Making dialogs too large and too technical. Authors should not need to understand implementation details. Good dialogs use clear field names, validation, and sane defaults."
      }
    ],
    refs: [
      { label: "Developing AEM Components", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts/content/implementing/developing/components/developing-components" },
      { label: "AEM Cloud Service Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" }
    ]
  },
  {
    slug: "htl-models-clientlibs",
    category: "build",
    level: "Intermediate",
    title: "HTL, Sling Models, Client Libraries, And Clean Rendering Patterns",
    meta: "This is where interviewers validate that your component code is maintainable, testable, and aligned with AEM best practices.",
    intro:
      "HTL handles presentation. Sling Models prepare safe and readable data for rendering. Client libraries package front-end assets. These three pieces are often discussed together because they define the quality of component implementation in real AEM projects.",
    explains: [
      "HTL is preferred because it is secure by design and keeps logic out of the view layer.",
      "Sling Models adapt resources or requests into strongly structured presentation objects.",
      "Clientlibs organize CSS and JS through categories, dependencies, and embeds."
    ],
    expects: [
      "Explain why business logic should stay out of HTL.",
      "Mention the difference between request-adaptable and resource-adaptable models when relevant.",
      "Show that clientlibs affect performance and dependency control, not just asset grouping."
    ],
    pitfalls: [
      "Putting heavy logic directly inside HTL.",
      "Overusing injectables without understanding nullability and model scope.",
      "Creating overlapping clientlib categories that are hard to manage."
    ],
    checkpoint:
      "You should be able to explain how dialog data becomes a Sling Model, then HTL output, then styled client-side behavior.",
    diagramCaption:
      "A clean AEM rendering stack keeps content, logic, template, and front-end delivery in separate responsibilities.",
    diagram: [
      { title: "Authored Content", text: "Dialog data saved on component resource" },
      { title: "Sling Model", text: "Maps resource or request into clean getters" },
      { title: "HTL", text: "Renders safe markup using simple expressions" },
      { title: "Clientlibs", text: "Attach CSS and JS categories for behavior and styling" },
      { title: "Browser Output", text: "Accessible, performant rendered experience" }
    ],
    qas: [
      {
        q: "Why is HTL preferred in AEM?",
        a: "HTL is secure, readable, and designed for separation of concerns. It encourages simple rendering expressions while keeping business logic in Java classes such as Sling Models or OSGi services."
      },
      {
        q: "What is a Sling Model and why is it useful?",
        a: "A Sling Model is a Java object that adapts from a resource or request and exposes structured data to the view layer. It makes components cleaner because logic and data preparation are centralized and reusable."
      },
      {
        q: "How do HTL and Sling Models work together?",
        a: "The component resource is adapted to a Sling Model, the model exposes getters or derived values, and HTL reads those values to render the markup. This pattern keeps templates simple and testable."
      },
      {
        q: "What are client libraries in AEM?",
        a: "Client libraries are AEM's mechanism for packaging and serving CSS and JavaScript. They use categories, dependencies, and embeds to control which assets load on which pages and in which order."
      },
      {
        q: "What is the most common implementation smell in this area?",
        a: "Too much logic in HTL. When conditions, formatting rules, repository lookups, and service calls creep into the template layer, maintainability drops quickly."
      }
    ],
    refs: [
      { label: "Understand Sling Model Exporter", url: "https://experienceleague.adobe.com/docs/experience-manager-learn/foundation/development/understand-sling-model-exporter.html?lang=en" },
      { label: "AEM 6.5 LTS Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts" }
    ]
  },
  {
    slug: "services-servlets-events",
    category: "build",
    level: "Intermediate to Advanced",
    title: "OSGi Services, Servlets, Schedulers, Jobs, And Event Handling",
    meta: "This topic shows whether you know how to extend AEM responsibly beyond page rendering.",
    intro:
      "As soon as AEM projects move beyond simple websites, they need reusable business services, custom endpoints, asynchronous processing, and event-driven behavior. Interviewers often use this topic to test design discipline and platform safety awareness.",
    explains: [
      "OSGi services hold reusable business logic and should be configured externally where possible.",
      "Servlets expose request handling endpoints for JSON, form processing, integration, or custom APIs.",
      "Schedulers, jobs, and listeners must be designed carefully to avoid duplicate execution and repository stress."
    ],
    expects: [
      "Differentiate reusable services from request handling components.",
      "Show awareness of cluster or cloud execution concerns for recurring jobs.",
      "Mention service users and permissions when code touches the repository."
    ],
    pitfalls: [
      "Putting business logic directly in servlets.",
      "Using schedulers where event-driven processing would be safer.",
      "Reading or writing the repository with administrative assumptions."
    ],
    checkpoint:
      "You should be able to explain which logic belongs in a service, a servlet, a job, or a workflow step.",
    diagramCaption:
      "Good AEM extension design usually routes requests through a thin entry point into reusable services and controlled persistence access.",
    diagram: [
      { title: "Request/Event", text: "HTTP call, scheduler trigger, or repository event" },
      { title: "Entry Point", text: "Servlet, job consumer, listener, workflow step" },
      { title: "OSGi Service", text: "Reusable business logic and orchestration" },
      { title: "Repository/API", text: "Service user access or external system call" },
      { title: "Result", text: "Persisted update, response payload, or audit action" }
    ],
    qas: [
      {
        q: "When should you use an OSGi service in AEM?",
        a: "Use an OSGi service for reusable business logic, integration behavior, configuration-driven rules, or shared utility operations. It should hold the core logic so that servlets, models, and workflow steps stay thin."
      },
      {
        q: "What is the difference between a servlet and a Sling Model?",
        a: "A servlet handles requests directly and is appropriate for endpoints or custom processing. A Sling Model prepares structured data for rendering or serialization."
      },
      {
        q: "What should you watch out for with schedulers in AEM?",
        a: "Schedulers can cause duplicate or unintended execution in distributed environments if not designed carefully. A stronger answer mentions idempotency, cluster awareness, and whether a job-based approach would be safer."
      },
      {
        q: "How do you secure repository access in backend code?",
        a: "Use service users with the minimum necessary permissions instead of broad administrative access. This aligns with least privilege and makes security reviews easier."
      },
      {
        q: "What is a senior-level answer for servlets?",
        a: "Describe them as transport-level adapters. They should validate the request, delegate to services, enforce security and caching rules where relevant, and return a clean payload or response status without becoming a dumping ground for business logic."
      }
    ],
    refs: [
      { label: "AEM Cloud Service Developer Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/overview" },
      { label: "AEM 6.5 LTS Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts" }
    ]
  }
  ,
  {
    slug: "workflow-msm-launches",
    category: "advanced",
    level: "Advanced",
    title: "Workflows, Launchers, MSM, Launches, And Content Operations",
    meta: "These areas prove you understand enterprise content governance, not just coding mechanics.",
    intro:
      "AEM becomes truly enterprise-grade when content processes are automated and governed. Workflows support approvals and processing. MSM supports multi-site reuse. Launches support planned releases. Interviewers use this topic to test operational maturity and large-scale content thinking.",
    explains: [
      "Workflows model business processes such as review, approval, DAM processing, or routing.",
      "Launchers trigger workflow execution based on repository events.",
      "MSM helps manage shared structures and content inheritance across multiple sites or markets."
    ],
    expects: [
      "Explain the business reason for workflows, not just the technical steps.",
      "Differentiate MSM inheritance from blind content duplication.",
      "Show that operational tooling must balance governance with author productivity."
    ],
    pitfalls: [
      "Using custom workflows where standard steps already fit.",
      "Treating MSM rollout without planning local overrides.",
      "Building too many launchers and creating noise or performance issues."
    ],
    checkpoint:
      "You should be able to explain an approval flow and a multi-country rollout strategy using AEM terms confidently.",
    diagramCaption:
      "Content operations topics are easier to explain when you frame them as governance patterns over reusable content structures.",
    diagram: [
      { title: "Author Action", text: "Create, edit, or request publication" },
      { title: "Workflow/Launcher", text: "Approval, processing, or triggered automation" },
      { title: "Governance Layer", text: "MSM, Launches, translation, release planning" },
      { title: "Controlled Rollout", text: "Market or site-specific updates with oversight" }
    ],
    qas: [
      {
        q: "What is a workflow in AEM?",
        a: "A workflow is a sequence of processing or approval steps executed against a payload such as a page, asset, or fragment. It is used for governance, content operations, approval routing, and automation."
      },
      {
        q: "What is a launcher in AEM?",
        a: "A launcher is a trigger that starts a workflow when a repository event matches configured conditions. For example, a node creation or modification event can start an approval or processing workflow."
      },
      {
        q: "What is MSM and why is it important?",
        a: "MSM stands for Multi Site Manager. It helps organizations manage related sites through blueprints, live copies, inheritance, and rollout configurations. It is important when many sites share structure or content but still need local flexibility."
      },
      {
        q: "What are Launches in AEM?",
        a: "Launches allow teams to prepare planned content changes in isolation before promoting them. They are useful for scheduled campaigns, release coordination, or staged authoring."
      },
      {
        q: "What anti-pattern appears often in workflow-heavy projects?",
        a: "Too many custom steps and launchers for simple needs. That creates operational overhead and makes failures harder to support. Mature teams customize only when there is a real business gap."
      }
    ],
    refs: [
      { label: "AEM Cloud Service Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" },
      { label: "AEM 6.5 LTS Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts" }
    ]
  },
  {
    slug: "fragments-headless",
    category: "advanced",
    level: "Advanced",
    title: "Content Fragments, Experience Fragments, GraphQL, And Headless Delivery",
    meta: "Modern interviews often ask this to see whether you can support both page-centric and omnichannel content strategies.",
    intro:
      "AEM projects increasingly combine traditional page rendering with structured content and headless delivery. Content Fragments model channel-neutral content. Experience Fragments package reusable experience blocks. GraphQL enables structured retrieval, especially for headless front ends.",
    explains: [
      "Content Fragments are structured content entities aligned to models and reusable across channels.",
      "Experience Fragments package layout-oriented reusable experiences.",
      "GraphQL is commonly used when clients need structured fragment data rather than rendered HTML pages."
    ],
    expects: [
      "Explain the difference between structured content and reusable rendered experience.",
      "Show when headless is the right choice and when page rendering is still better.",
      "Mention governance, variation handling, and authoring implications."
    ],
    pitfalls: [
      "Saying Content Fragments and Experience Fragments are basically the same.",
      "Using headless everywhere without considering authoring needs and SEO.",
      "Ignoring model design quality when discussing GraphQL."
    ],
    checkpoint:
      "You should be able to answer when to use Content Fragments, Experience Fragments, or classic page components.",
    diagramCaption:
      "The easiest way to explain this topic is to separate structured content reuse from reusable visual experience reuse.",
    diagram: [
      { title: "Content Model", text: "Structured fields and variations define content shape" },
      { title: "Content Fragment", text: "Channel-neutral reusable content instance" },
      { title: "GraphQL/API", text: "Front ends query structured content when needed" },
      { title: "Experience Fragment", text: "Reusable visual or layout-oriented experience block" },
      { title: "Channels", text: "Pages, apps, campaigns, and other consumers" }
    ],
    qas: [
      {
        q: "What is the difference between a Content Fragment and an Experience Fragment?",
        a: "A Content Fragment stores structured, channel-neutral content without page layout dependence. An Experience Fragment stores a reusable experience section with presentation and layout. One is content-first; the other is experience-first."
      },
      {
        q: "When would you use Content Fragments?",
        a: "Use them when content must be reused across multiple channels, apps, or experiences and needs a structured model. They are ideal for headless delivery and omnichannel content operations."
      },
      {
        q: "When would you use Experience Fragments?",
        a: "Use them when a reusable visual section or campaign experience must be shared across pages or channels, especially when layout and design consistency matter."
      },
      {
        q: "Why is GraphQL discussed so much in modern AEM interviews?",
        a: "Because many organizations use AEM as a headless or hybrid platform. GraphQL is a natural way to query structured Content Fragment data, and interviewers want to know if you understand that content models drive API usefulness."
      },
      {
        q: "How do you answer headless versus traditional Sites questions?",
        a: "Explain that headless is strong when many channels need the same structured content, while traditional Sites is stronger when page assembly, author-controlled layout, and rendered SEO pages are central. Many mature programs are hybrid."
      }
    ],
    refs: [
      { label: "AEM Content Fragment Selector Overview", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/headless/content-fragment-selector/overview" },
      { label: "Experience Fragments And Content Fragments Overview", url: "https://experienceleague.adobe.com/es/docs/target/using/integrate/aem/fragments/aem-experience-and-content-fragments" }
    ]
  },
  {
    slug: "dispatcher-caching-security",
    category: "operate",
    level: "Advanced",
    title: "Dispatcher, Caching, Security Filters, And Web Delivery Performance",
    meta: "This topic frequently decides whether an interviewer believes you have production experience or only development-environment familiarity.",
    intro:
      "Dispatcher is Adobe's caching and request-filtering layer typically placed in front of Publish. In real systems it protects the origin, improves performance, and becomes part of the content invalidation story. Good answers also cover allowlists, filters, invalidation, and delivery safety.",
    explains: [
      "Dispatcher improves scalability by serving cached content and reducing load on Publish.",
      "Security filters control which paths, methods, or request patterns are allowed to reach the origin.",
      "Cache design must balance freshness, invalidation cost, and user experience."
    ],
    expects: [
      "Explain Dispatcher as both a performance and security boundary.",
      "Mention cache invalidation, not only cache hits.",
      "Show awareness of CDN plus Dispatcher layering when relevant."
    ],
    pitfalls: [
      "Thinking Dispatcher is just a reverse proxy with no AEM-specific strategy impact.",
      "Opening broad filters that expose internal endpoints or selectors.",
      "Ignoring how personalization and authenticated content affect cacheability."
    ],
    checkpoint:
      "You should be able to explain how a page is cached, invalidated, and protected from unsafe requests.",
    diagramCaption:
      "Production AEM delivery is usually a chain of guarded layers, not a direct user-to-Publish connection.",
    diagram: [
      { title: "User Request", text: "Incoming web request from browser or bot" },
      { title: "CDN/Edge", text: "Global caching and edge acceleration where present" },
      { title: "Dispatcher", text: "Cache, filter, and forward only what is allowed" },
      { title: "Publish", text: "Origin renders uncached content when needed" },
      { title: "Flush/Invalidate", text: "Updated content clears stale cache safely" }
    ],
    qas: [
      {
        q: "What is Dispatcher in AEM?",
        a: "Dispatcher is Adobe's web tier component used for caching, request filtering, and origin protection in front of Publish. It improves performance and reduces unnecessary traffic to the runtime."
      },
      {
        q: "Why is Dispatcher important for interviews?",
        a: "Because it proves whether you understand production delivery. Many AEM issues in real projects are not component-code issues but caching, invalidation, filter, or origin-protection issues."
      },
      {
        q: "What is cache invalidation and why does it matter?",
        a: "Cache invalidation removes or refreshes stale entries after content changes. Without it, users may keep seeing old content even though Publish already has the latest version."
      },
      {
        q: "How do security filters fit into Dispatcher?",
        a: "Dispatcher filters restrict which requests are allowed to reach Publish. This helps block risky paths, methods, or selector combinations and reduces public exposure."
      },
      {
        q: "How do personalization and authenticated content affect caching?",
        a: "They reduce or complicate cacheability because responses may vary by user or session. A mature answer mentions selective bypass, segmentation, or other strategies to avoid turning the whole site into an uncached origin problem."
      }
    ],
    refs: [
      { label: "AEM Dispatcher Flushing", url: "https://experienceleague.adobe.com/en/docs/experience-manager-learn/ams/dispatcher/disp-flushing" },
      { label: "AEM Cloud Service Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" }
    ]
  },
  {
    slug: "security-permissions-service-users",
    category: "operate",
    level: "Advanced",
    title: "Users, Groups, ACLs, Service Users, And Secure AEM Access Design",
    meta: "Security answers often reveal whether a candidate has worked in enterprise environments with governance and audits.",
    intro:
      "AEM security is layered. Human users need controlled authoring access. System code needs service users with minimum permissions. Content trees and application areas must be protected through groups, ACLs, and environment-aware access design. This topic is critical for both development and architecture rounds.",
    explains: [
      "Human access should be group-based and aligned to least privilege.",
      "Service users should be used for backend repository access instead of elevated administrative sessions.",
      "Security must consider both authoring permissions and public delivery exposure."
    ],
    expects: [
      "Describe why group-based access is better than direct user permissions.",
      "Explain least privilege in both authoring and code execution contexts.",
      "Mention cloud access patterns like IMS and product profiles where relevant."
    ],
    pitfalls: [
      "Granting permissions directly to many users and losing governance.",
      "Using overly broad service user access for convenience.",
      "Treating public-site security as only an application concern."
    ],
    checkpoint:
      "You should be able to explain how an author gets controlled access and how backend code gets repository access safely.",
    diagramCaption:
      "Secure AEM design means separating people access, code access, and public request access into different control layers.",
    diagram: [
      { title: "IMS/User", text: "Human identity enters the platform" },
      { title: "Groups/Profile", text: "Role-based access mapped to tasks and teams" },
      { title: "ACLs", text: "Repository paths and capabilities are controlled" },
      { title: "Service User", text: "Backend code uses least-privilege technical access" },
      { title: "Dispatcher Filter", text: "Public requests are still constrained at web tier" }
    ],
    qas: [
      {
        q: "Why should AEM permissions usually be assigned to groups instead of users?",
        a: "Group-based access is easier to govern, audit, and maintain. It prevents permission sprawl and makes onboarding, offboarding, and role changes simpler and safer."
      },
      {
        q: "What is a service user in AEM?",
        a: "A service user is a technical identity used by backend code to access the repository with controlled permissions. It is preferred over elevated administrative sessions because it aligns with least privilege."
      },
      {
        q: "What does least privilege mean in AEM projects?",
        a: "It means giving users and services only the permissions required for their tasks and nothing more. In interviews, this applies to authors, administrators, service users, and even public request exposure through Dispatcher."
      },
      {
        q: "How does AEM as a Cloud Service change user access thinking?",
        a: "Cloud Service uses Adobe IMS and Admin Console patterns more explicitly, so identity and product-profile management become important parts of the access story."
      },
      {
        q: "How do you answer security questions as an architect?",
        a: "Frame them across three planes: human author access, code execution access, and public web access. Then discuss least privilege, governance, auditability, and operational support."
      }
    ],
    refs: [
      { label: "Configuring Access To AEM Cloud Service", url: "https://experienceleague.adobe.com/en/docs/experience-manager-learn/cloud-service/accessing/overview" },
      { label: "AEM Cloud Service Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" }
    ]
  },
  {
    slug: "cloud-manager-deployment-debugging",
    category: "operate",
    level: "Advanced",
    title: "Cloud Manager, CI/CD, Environments, Performance, Debugging, And Production Readiness",
    meta: "This topic often appears in senior and architect rounds because it shows whether you can own the full lifecycle, not only code changes.",
    intro:
      "Modern AEM interviews increasingly include deployment pipelines, environment strategy, performance, and supportability. It is not enough to know component code. Interviewers want to hear that you can ship safely, validate quality, diagnose production issues, and design for cloud constraints.",
    explains: [
      "Cloud Manager is the managed CI/CD and environment orchestration path for AEM as a Cloud Service.",
      "Environment strategy usually covers local, dev, QA, stage, and production with controlled promotion.",
      "Production readiness includes observability, cache strategy, code quality, performance, and operational playbooks."
    ],
    expects: [
      "Explain how code moves across environments and what gates protect production.",
      "Talk about debugging methodically: logs, request tracing, cache inspection, and reproducibility.",
      "Mention cloud-native constraints and immutable deployment expectations where relevant."
    ],
    pitfalls: [
      "Answering deployment as only package installation without CI/CD discipline.",
      "Ignoring content-package strategy, configuration separation, or environment drift.",
      "Treating debugging as trial and error instead of layered investigation."
    ],
    checkpoint:
      "You should be able to answer how code is built, validated, promoted, monitored, and debugged in a real AEM program.",
    diagramCaption:
      "Strong production answers connect code quality, environment promotion, cache behavior, and runtime diagnosis into one lifecycle.",
    diagram: [
      { title: "Developer Commit", text: "Code, config, tests, and content package changes" },
      { title: "Cloud Manager CI", text: "Build, quality checks, security and performance gates" },
      { title: "Environment Promotion", text: "Dev to stage to production under control" },
      { title: "Runtime Delivery", text: "Dispatcher, Publish, and cloud services serve traffic" },
      { title: "Observability", text: "Logs, metrics, issue diagnosis, and remediation" }
    ],
    qas: [
      {
        q: "What is Cloud Manager in AEM?",
        a: "Cloud Manager is Adobe's CI/CD and environment management capability for AEM as a Cloud Service. It manages pipelines, quality gates, deployments, and operational processes around cloud environments."
      },
      {
        q: "How should you explain AEM deployment in an interview?",
        a: "Explain the artifact structure, environment promotion flow, automated quality checks, configuration separation, and production-safety gates. For cloud projects, emphasize CI/CD through Cloud Manager rather than manual server-centric deployment thinking."
      },
      {
        q: "What are typical AEM environments?",
        a: "Teams commonly work with local, development, QA or integration, staging, and production environments. The important point is controlled promotion and avoiding surprises between environments."
      },
      {
        q: "How do you debug an AEM production issue systematically?",
        a: "Start by scoping the symptom: is it authoring, Publish, cache, security, or integration? Then inspect logs, affected requests, deployment timing, Dispatcher behavior, and recent changes. Strong debugging isolates the failing layer before attempting fixes."
      },
      {
        q: "What performance topics should a senior candidate mention?",
        a: "Caching strategy, component efficiency, repository query discipline, front-end asset control, image optimization, dispatcher and CDN behavior, and the fact that performance is both code and architecture."
      }
    ],
    refs: [
      { label: "Cloud Manager FAQs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/using-cloud-manager/faqs" },
      { label: "AEM Cloud Service Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" }
    ]
  },
  {
    slug: "core-components-and-proxy-pattern",
    category: "build",
    level: "Intermediate to Advanced",
    title: "Core Components, Proxy Components, Style System, And Reuse Strategy",
    meta: "This is one of the most practical AEM interview topics because it shows whether you build with platform conventions or reinvent everything.",
    intro:
      "Modern AEM projects are expected to start from Core Components and extend responsibly. Interviewers often use this topic to test whether you understand proxy components, delegation patterns, style system usage, and long-term maintainability.",
    explains: [
      "Core Components provide production-ready patterns for common website building blocks.",
      "Proxy components let teams customize behavior while preserving upgrade-friendly inheritance.",
      "The Style System and policies help reuse one component in multiple design contexts."
    ],
    expects: [
      "Explain why Core Components reduce custom code and improve consistency.",
      "Show how proxy components are safer than copying component code.",
      "Mention upgradeability, maintainability, and authoring consistency."
    ],
    pitfalls: [
      "Copying Core Components into custom code instead of using proxies.",
      "Over-customizing until the upgrade path is effectively lost.",
      "Using too many bespoke components when styling or policies would have solved the need."
    ],
    checkpoint:
      "You should be able to explain when to use a Core Component as-is, when to proxy it, and when to build fully custom.",
    diagramCaption:
      "The best answer here is usually about controlled extension, not total replacement.",
    diagram: [
      { title: "Core Component", text: "Adobe-supported base implementation" },
      { title: "Proxy Component", text: "Project-specific resourceType and policy layer" },
      { title: "Style System", text: "Visual variants without cloning components" },
      { title: "Authoring Outcome", text: "Reusable, governed, upgrade-friendly experience" }
    ],
    qas: [
      {
        q: "What are AEM Core Components?",
        a: "Core Components are Adobe-provided website components built with modern AEM best practices. They offer reusable, production-ready patterns for common use cases like teaser, image, title, carousel, and navigation."
      },
      {
        q: "What is a proxy component in AEM?",
        a: "A proxy component is a project-level component that references or extends a Core Component instead of copying it. This lets teams apply project-specific behavior while preserving a cleaner upgrade path."
      },
      {
        q: "Why are proxy components preferred over copying Core Components?",
        a: "Copying creates maintenance debt and weakens upgradeability. Proxying keeps you aligned with the base implementation while still allowing configuration, policy control, and selective customization."
      },
      {
        q: "When should you build a fully custom component instead of using Core Components?",
        a: "Build fully custom only when the business need is materially different from what Core Components can support through policies, styles, extension, or composition. A strong answer shows restraint, not just coding enthusiasm."
      },
      {
        q: "How does the Style System help in AEM?",
        a: "It lets authors apply approved visual variants to components without creating many near-duplicate components. That improves reuse and reduces long-term maintenance."
      }
    ],
    refs: [
      { label: "AEM Core Components", url: "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/introduction" },
      { label: "AEM Cloud Service Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service" }
    ]
  },
  {
    slug: "assets-dam-dynamic-media",
    category: "advanced",
    level: "Advanced",
    title: "AEM Assets, DAM Metadata, Renditions, Dynamic Media, And Asset Operations",
    meta: "A lot of interview sites underplay the DAM side, but many enterprise AEM programs depend heavily on asset workflows and media delivery.",
    intro:
      "AEM is often adopted as much for asset governance as for website delivery. DAM structure, metadata quality, renditions, approval workflows, and Dynamic Media often appear in interviews when teams want candidates who can work across Sites and Assets together.",
    explains: [
      "AEM Assets manages digital media, metadata, searchability, and controlled asset reuse.",
      "Renditions support different delivery needs while preserving the original asset.",
      "Dynamic Media supports advanced media delivery and optimization scenarios."
    ],
    expects: [
      "Explain DAM value in terms of governance, reuse, and consistency.",
      "Mention metadata quality, searchability, and workflow implications.",
      "Connect asset operations back to authoring and site delivery."
    ],
    pitfalls: [
      "Treating DAM as only a file storage folder.",
      "Ignoring metadata strategy and naming conventions.",
      "Discussing asset delivery without approval and lifecycle governance."
    ],
    checkpoint:
      "You should be able to explain how approved assets become discoverable, reusable, and safely delivered across channels.",
    diagramCaption:
      "The strongest DAM answers connect ingestion, governance, transformation, and reuse into one lifecycle.",
    diagram: [
      { title: "Asset Ingestion", text: "Upload, import, or sync assets into DAM" },
      { title: "Metadata + Workflow", text: "Tagging, approval, processing, governance" },
      { title: "Renditions", text: "Optimized outputs for channels and devices" },
      { title: "Delivery", text: "Sites, campaigns, apps, and media consumers" }
    ],
    qas: [
      {
        q: "What is AEM Assets or DAM?",
        a: "AEM Assets is Adobe's digital asset management capability for storing, governing, processing, and distributing digital media such as images, videos, and documents. It focuses on reuse, metadata, workflow, and controlled access."
      },
      {
        q: "What are renditions in AEM Assets?",
        a: "Renditions are alternate versions of an asset generated for different delivery needs such as thumbnails, resized images, or optimized outputs for channels and devices."
      },
      {
        q: "Why is metadata important in DAM projects?",
        a: "Because metadata drives searchability, governance, classification, and reuse. A DAM without strong metadata often becomes a large but low-value storage repository."
      },
      {
        q: "What is Dynamic Media in AEM?",
        a: "Dynamic Media supports richer media delivery and optimization use cases, including image transformation and advanced media-serving patterns. A good interview answer mentions it as part of the delivery strategy, not just a product label."
      },
      {
        q: "How does DAM connect to Sites?",
        a: "Authors and components often consume approved DAM assets inside website experiences. That means asset governance directly affects page quality, consistency, and publishing speed."
      }
    ],
    refs: [
      { label: "AEM Assets Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/assets/home" },
      { label: "Dynamic Media Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/assets/dynamicmedia/dynamic-media" }
    ]
  },
  {
    slug: "universal-editor-and-edge-delivery",
    category: "advanced",
    level: "Latest",
    title: "Universal Editor, Edge Delivery Services, And New Adobe Delivery Direction",
    meta: "This is one of the clearest ways to make the website feel newer than older AEM FAQ sites because it covers Adobe's current direction for modern implementations.",
    intro:
      "Recent AEM interviews increasingly include Adobe's newer editing and delivery patterns. Universal Editor supports modern editing experiences across implementation models, and Edge Delivery Services is part of Adobe's performance-first delivery direction. Even if your project has not adopted both, knowing where they fit makes your answers feel current.",
    explains: [
      "Universal Editor is Adobe's newer editing approach for supported implementations and modern content workflows.",
      "Edge Delivery Services focuses on fast delivery and a different publishing model optimized for web performance.",
      "Not every project uses these immediately, but senior candidates should know the direction and trade-offs."
    ],
    expects: [
      "Show awareness of Adobe's current platform direction.",
      "Explain that these patterns do not erase traditional AEM Sites knowledge overnight.",
      "Discuss fit-for-purpose adoption rather than hype-driven answers."
    ],
    pitfalls: [
      "Pretending every AEM project is already using Edge Delivery Services.",
      "Speaking about Universal Editor without understanding its role in authoring.",
      "Framing new Adobe capabilities as replacements for all traditional AEM solutions."
    ],
    checkpoint:
      "You should be able to explain where Universal Editor and Edge Delivery Services fit, and where classic AEM Sites still remains relevant.",
    diagramCaption:
      "A mature answer here balances new Adobe direction with the installed reality of enterprise AEM programs.",
    diagram: [
      { title: "Authoring Layer", text: "Universal Editor for supported modern editing flows" },
      { title: "Content Source", text: "Structured content, documents, or AEM-managed content" },
      { title: "Delivery Model", text: "Edge Delivery Services or classic AEM rendering paths" },
      { title: "Business Choice", text: "Adopt based on speed, governance, team model, and fit" }
    ],
    qas: [
      {
        q: "What is Universal Editor in Adobe's AEM ecosystem?",
        a: "Universal Editor is Adobe's newer authoring approach for supported modern implementations. In interviews, the key is to explain it as part of the current editing direction rather than just another UI screen."
      },
      {
        q: "What is Edge Delivery Services?",
        a: "Edge Delivery Services is Adobe's performance-focused delivery model intended to support fast web experiences with a modern publishing and delivery approach. A good answer connects it to performance, authoring model, and project fit."
      },
      {
        q: "Does Edge Delivery Services replace traditional AEM Sites for every project?",
        a: "No. A strong answer is that it depends on the use case, authoring needs, existing architecture, governance model, and delivery priorities. Many enterprises will evaluate it selectively rather than replacing everything at once."
      },
      {
        q: "Why should an AEM candidate know these topics even if their project does not use them?",
        a: "Because interviews increasingly test whether you understand where Adobe is taking the platform. Awareness of current direction signals that you can advise future-state architecture, not just maintain legacy patterns."
      },
      {
        q: "How do you answer this topic without sounding theoretical?",
        a: "State the business outcome first, then explain where Universal Editor improves editing flow or where Edge Delivery Services changes delivery strategy, and finally mention that adoption depends on project context."
      }
    ],
    refs: [
      { label: "Universal Editor Docs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/universal-editor/introduction" },
      { label: "Edge Delivery Services Overview", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/overview" }
    ]
  },
  {
    slug: "testing-best-practices-migrations",
    category: "operate",
    level: "Advanced",
    title: "Testing, Best Practices, Migration Thinking, And Real Project Interview Scenarios",
    meta: "This topic adds the kind of practical senior depth that basic FAQ sites usually lack: quality strategy, upgrades, migration, and scenario answers.",
    intro:
      "Senior AEM interviews are not only about features. They also test whether you can keep a program healthy over time through testing, migration planning, coding standards, and production-safe change management. This topic helps bridge developer and architect rounds.",
    explains: [
      "Testing in AEM spans unit tests, integration tests, authoring validation, and production-safe rollout checks.",
      "Migration thinking includes classic to editable templates, custom components to Core Components, and on-prem or 6.5 patterns to cloud-ready models.",
      "Best practices are usually about avoiding hidden maintenance costs."
    ],
    expects: [
      "Explain quality as more than just code compilation.",
      "Show that migration is both technical and operational.",
      "Mention maintainability, upgrade readiness, and supportability."
    ],
    pitfalls: [
      "Talking about testing only at the Java unit-test level.",
      "Treating migration as a lift-and-shift with no authoring impact.",
      "Ignoring backward compatibility and content migration complexity."
    ],
    checkpoint:
      "You should be able to answer how you would reduce delivery risk while modernizing an existing AEM program.",
    diagramCaption:
      "Senior answers here usually connect change safety, platform modernization, and operational ownership.",
    diagram: [
      { title: "Current State", text: "Legacy components, templates, workflows, deployment patterns" },
      { title: "Quality Controls", text: "Unit, integration, authoring, and release validation" },
      { title: "Migration Plan", text: "Incremental modernization with business safety" },
      { title: "Future State", text: "Supportable, cloud-ready, maintainable implementation" }
    ],
    qas: [
      {
        q: "How do you test AEM solutions effectively?",
        a: "Testing should include unit coverage for Java logic, integration validation for request and content behavior, authoring checks for dialogs and templates, and release validation for cache, security, and deployment-sensitive changes."
      },
      {
        q: "What migration topics come up often in AEM interviews?",
        a: "Common ones include static to editable templates, old custom components to Core Components, 6.5 to cloud-ready operating models, and traditional page-centric solutions to hybrid or headless content strategies."
      },
      {
        q: "How do you answer a question about AEM best practices?",
        a: "Anchor the answer on maintainability, authoring simplicity, upgrade readiness, security, and performance. Best practice answers are strongest when they explain why a pattern reduces long-term risk."
      },
      {
        q: "What makes migration risky in AEM?",
        a: "Not just code differences. Content structures, author workflows, permissions, templates, caching behavior, and release timing all matter. Strong candidates mention business continuity, not only technical conversion."
      },
      {
        q: "What do interviewers want in real project scenario questions?",
        a: "They want to see structured thinking: understand the current pain, identify the right AEM building block, explain the trade-offs, and describe a safe rollout path."
      }
    ],
    refs: [
      { label: "AEM Cloud Service Best Practices", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/overview" },
      { label: "Cloud Manager FAQs", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/using-cloud-manager/faqs" }
    ]
  },
  {
    slug: "query-builder-indexing-performance",
    category: "operate",
    level: "Advanced",
    title: "Query Builder, Oak Indexing, Search Performance, And Troubleshooting",
    meta: "This is a strong senior-level topic because many real AEM production issues come from inefficient queries and poor index strategy.",
    intro:
      "AEM search and content lookup patterns can quietly become one of the biggest performance problems in a project. Interviewers use this topic to see whether you understand repository querying, index strategy, query warnings, and production-safe optimization.",
    explains: [
      "Oak indexes are central to AEM query performance.",
      "If a required index is missing, AEM may traverse nodes and create slow requests.",
      "Query Builder is convenient, but teams still need to understand what queries actually do at runtime."
    ],
    expects: [
      "Explain why indexing is critical in content-heavy repositories.",
      "Mention traversal warnings, explain plans, and production diagnosis.",
      "Show that query optimization is architecture work, not only code tweaking."
    ],
    pitfalls: [
      "Writing repository queries without checking index support.",
      "Using broad searches in high-traffic code paths.",
      "Treating search performance as only an infrastructure issue."
    ],
    checkpoint:
      "You should be able to explain how a slow content query is diagnosed and improved safely.",
    diagramCaption:
      "The best answer here connects query design, index fit, and runtime cost.",
    diagram: [
      { title: "Application Query", text: "Search or lookup request from component or service" },
      { title: "Oak Query Engine", text: "Evaluates query plan and index options" },
      { title: "Index Match", text: "Uses proper index or falls back to traversal risk" },
      { title: "Runtime Outcome", text: "Fast result or slow production bottleneck" }
    ],
    qas: [
      {
        q: "Why are Oak indexes important in AEM?",
        a: "Oak indexes are important because they determine whether repository queries can be answered efficiently. Without proper indexes, AEM may traverse large portions of the content tree and create slow, expensive requests."
      },
      {
        q: "What does a traversal warning in AEM usually indicate?",
        a: "It usually indicates that a query is running without a suitable index, so Oak is scanning many nodes instead of using an optimized lookup path."
      },
      {
        q: "What is Query Builder in AEM?",
        a: "Query Builder is an AEM abstraction for constructing repository queries more conveniently. A strong interview answer also notes that convenience does not remove the need to understand the actual query cost and index support."
      },
      {
        q: "How do you troubleshoot a slow query in AEM?",
        a: "Start by identifying the exact query, checking logs or explain plans, confirming whether a proper index exists, and evaluating whether the query itself should be narrowed or redesigned before adding or changing indexes."
      },
      {
        q: "What makes this a senior-level topic?",
        a: "Because search performance problems often appear only under realistic data volume and traffic. Senior candidates are expected to connect code, content structure, index strategy, and production diagnosis."
      }
    ],
    refs: [
      { label: "Indexing Best Practices In AEM", url: "https://experienceleague.adobe.com/en/docs/experience-manager-learn/foundation/development/understand-indexing-best-practices" },
      { label: "Oak Queries And Indexing", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/queries-and-indexing" }
    ]
  },
  {
    slug: "run-modes-osgi-config-packages",
    category: "operate",
    level: "Intermediate to Advanced",
    title: "Run Modes, OSGi Configurations, Environment Separation, And Packaging",
    meta: "This topic is very common in practical interviews because it tests whether you understand how behavior changes correctly across author, publish, dev, stage, and production.",
    intro:
      "AEM solutions rely on clean environment separation. That includes run modes, OSGi configuration targeting, package discipline, and cloud-aware deployment behavior. Interviewers often ask this topic to see whether you understand operational correctness and not just feature development.",
    explains: [
      "Run modes help separate behavior across author, publish, and environment types.",
      "OSGi configurations should be externalized and targeted cleanly to the right runtime.",
      "Packaging strategy matters because code, configuration, and content promotion should remain controlled."
    ],
    expects: [
      "Explain how configuration differs across environments without code rewrites.",
      "Mention cloud-service limitations and supported environment patterns.",
      "Show awareness of why package discipline affects release safety."
    ],
    pitfalls: [
      "Hardcoding environment-specific values in code.",
      "Treating package deployment as an ad hoc manual activity.",
      "Assuming legacy custom run mode habits map directly to cloud service."
    ],
    checkpoint:
      "You should be able to explain how one codebase behaves differently and safely across author, publish, dev, stage, and prod.",
    diagramCaption:
      "A mature deployment answer separates code, configuration targeting, and environment lifecycle clearly.",
    diagram: [
      { title: "Shared Codebase", text: "Common project code for all environments" },
      { title: "Run Mode Targeting", text: "Author or publish plus environment-specific config" },
      { title: "Package Or Pipeline", text: "Controlled promotion and installation path" },
      { title: "Runtime Behavior", text: "Environment-appropriate configuration without code edits" }
    ],
    qas: [
      {
        q: "What are run modes in AEM?",
        a: "Run modes let AEM apply behavior or configuration for a specific purpose, such as author, publish, development, or production contexts. They help teams avoid hardcoding environment-specific behavior."
      },
      {
        q: "Why are OSGi configurations important in AEM?",
        a: "OSGi configurations let teams change behavior without changing code. They are central to environment separation, integration endpoints, feature settings, and operational flexibility."
      },
      {
        q: "How does AEM as a Cloud Service change run mode thinking?",
        a: "Cloud Service is more opinionated about supported run mode patterns and environment targeting. A strong answer notes that older fully custom run mode habits do not map directly to cloud-native deployment expectations."
      },
      {
        q: "What is a good packaging practice in AEM projects?",
        a: "Keep code, configuration, and content movement disciplined and predictable. Strong packaging practice supports safe promotion, rollback thinking, and clear ownership of what is being deployed."
      },
      {
        q: "What is a common interview trap on this topic?",
        a: "Candidates often answer only with folder names and config locations. Senior answers explain why configuration targeting exists and how it supports reliable multi-environment operation."
      }
    ],
    refs: [
      { label: "Run Modes", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configure-runmodes" },
      { label: "Configuring OSGi For AEM Cloud Service", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/deploying/configuring-osgi" },
      { label: "Deploying To AEM As A Cloud Service", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/deploying/overview" }
    ]
  },
  {
    slug: "seo-accessibility-authoring-quality",
    category: "advanced",
    level: "Advanced",
    title: "SEO, Accessibility, Authoring Quality, And Experience Governance",
    meta: "This topic makes the site more useful than a basic question list because it reflects what senior teams are actually measured on after go-live.",
    intro:
      "AEM interview success is not only about components and services. Mature teams also care about accessible experiences, SEO-ready delivery, and authoring quality controls that keep content consistent at scale. This topic helps bridge technical and business expectations.",
    explains: [
      "Accessibility is both a content and platform concern in AEM.",
      "SEO outcomes depend on clean content structure, metadata, rendering quality, and performance.",
      "Authoring governance reduces content debt and improves publishing confidence."
    ],
    expects: [
      "Explain accessibility as an ongoing design and authoring responsibility.",
      "Connect SEO to information architecture, metadata, and performance rather than just tags.",
      "Show that governance improves quality at scale."
    ],
    pitfalls: [
      "Treating accessibility as an afterthought or only a front-end issue.",
      "Talking about SEO only in terms of keywords and meta tags.",
      "Ignoring how poor authoring controls create inconsistent content quality."
    ],
    checkpoint:
      "You should be able to explain how AEM can support both search visibility and accessible author-managed content experiences.",
    diagramCaption:
      "Great AEM delivery quality comes from platform capability plus disciplined authoring patterns.",
    diagram: [
      { title: "Template And Component Design", text: "Accessible, semantic, reusable experience patterns" },
      { title: "Authoring Controls", text: "Policies, dialogs, metadata, validation, guidance" },
      { title: "Rendered Output", text: "Fast, structured, accessible pages and experiences" },
      { title: "Business Outcome", text: "Findable, usable, trusted digital experience" }
    ],
    qas: [
      {
        q: "Why is accessibility important in AEM projects?",
        a: "Accessibility is important because enterprise digital experiences must be usable by people with different needs and constraints. In AEM, that means both the platform setup and the authored content patterns need to support accessible outcomes."
      },
      {
        q: "How do you connect SEO with AEM in an interview answer?",
        a: "Explain that SEO depends on clean content structure, metadata quality, semantic rendering, page performance, internal linking, and scalable authoring discipline. It is broader than just a few tags."
      },
      {
        q: "What role do templates and components play in accessibility?",
        a: "They create the baseline experience pattern. If templates and components are semantically strong and accessible by design, authors start from a better foundation and are less likely to create poor experiences."
      },
      {
        q: "Why does authoring governance matter for content quality?",
        a: "Because authors work at scale. Good dialogs, policies, validation, and content guidance reduce inconsistency, rework, and publishing errors."
      },
      {
        q: "What makes this topic valuable in senior interviews?",
        a: "It shows that you think beyond code delivery into quality, compliance, discoverability, and business outcomes after launch."
      }
    ],
    refs: [
      { label: "AEM And Web Accessibility Guidelines", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/managing/accessibility/web-accessibility" },
      { label: "Best Practices For AEM Developers", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts/content/implementing/developing/bestpractices/best-practices" },
      { label: "Best Practices For Using AEM Authoring", url: "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts/content/sites/authoring/authoring/best-practices" }
    ]
  }
];

function pick(items, indexes) {
  return indexes.map((index) => items[index]).filter(Boolean);
}

function buildGranularTopics(sourceTopics) {
  const bySlug = Object.fromEntries(sourceTopics.map((topic) => [topic.slug, topic]));
  const makeTopic = (baseSlug, overrides) => {
    const base = bySlug[baseSlug];
    return {
      ...base,
      ...overrides,
      explains: overrides.explains || base.explains,
      expects: overrides.expects || base.expects,
      pitfalls: overrides.pitfalls || base.pitfalls,
      diagram: overrides.diagram || base.diagram,
      qas: overrides.qas || base.qas,
      refs: overrides.refs || base.refs
    };
  };

  return [
    makeTopic("aem-foundations", {
      slug: "what-is-aem",
      title: "What Is AEM?",
      meta: "Basic introduction to Adobe Experience Manager and where it fits in enterprise digital platforms.",
      intro:
        "This section is for the first question many interviewers ask. Keep the answer simple, business-oriented, and technically correct."
    }),
    makeTopic("aem-foundations", {
      slug: "aem-sites-vs-assets",
      title: "AEM Sites Vs AEM Assets",
      meta: "Understand the difference between website experience management and digital asset management in AEM.",
      intro:
        "AEM interviews often test whether you know the difference between Sites and Assets, because many real projects use both together.",
      qas: [
        bySlug["aem-foundations"].qas[1],
        {
          q: "When do AEM Sites and AEM Assets work together?",
          a: "They work together when content authors build pages in Sites and pull approved images, videos, or documents from Assets. This creates a controlled content and media workflow."
        },
        {
          q: "Why is this distinction important in interviews?",
          a: "Because it shows whether you understand AEM as a platform with multiple capabilities instead of thinking only in terms of website pages."
        }
      ]
    }),
    makeTopic("architecture-request-flow", {
      slug: "aem-architecture",
      title: "AEM Architecture",
      meta: "Core AEM architecture with Sling, Oak, OSGi, and request resolution.",
      intro:
        "This is one of the most important sections for interviews because it supports many other answers later."
    }),
    makeTopic("architecture-request-flow", {
      slug: "repository-oak-and-resource-type",
      title: "Repository, Oak, And Resource Type",
      meta: "Repository storage, node hierarchy, and how resources point to component implementations.",
      intro:
        "Candidates are often expected to explain how content is stored and how AEM knows which component should render it.",
      qas: pick(bySlug["architecture-request-flow"].qas, [2, 3, 4])
    }),
    makeTopic("author-publish-replication", {
      slug: "author-and-publish",
      title: "Author And Publish",
      meta: "Understand the separation between content authoring and public delivery.",
      intro:
        "This is a must-know AEM topic. A simple and clear answer here creates confidence early in the interview.",
      qas: pick(bySlug["author-publish-replication"].qas, [0, 2])
    }),
    makeTopic("author-publish-replication", {
      slug: "replication-and-cache-invalidation",
      title: "Replication And Cache Invalidation",
      meta: "Activation flow, content movement, and cache flush behavior after publish.",
      intro:
        "Interviewers often want the end-to-end story, not only what happens inside Author. Replication and cache invalidation complete that story.",
      qas: pick(bySlug["author-publish-replication"].qas, [1, 3, 4])
    }),
    makeTopic("authoring-components-templates", {
      slug: "templates-and-editable-templates",
      title: "Templates And Editable Templates",
      meta: "Modern page structure and policy-driven authoring in AEM.",
      intro:
        "Templates define the page structure. Editable Templates are the modern pattern and are asked frequently in AEM interviews.",
      qas: pick(bySlug["authoring-components-templates"].qas, [0, 1, 2])
    }),
    makeTopic("authoring-components-templates", {
      slug: "components",
      title: "Components",
      meta: "Reusable building blocks used to compose pages in AEM.",
      intro:
        "AEM development is heavily component driven. This section focuses only on components and how to discuss them well.",
      qas: pick(bySlug["authoring-components-templates"].qas, [3, 4])
    }),
    makeTopic("authoring-components-templates", {
      slug: "dialogs",
      title: "Dialogs",
      meta: "Author input forms used to configure component content and behavior.",
      intro:
        "Dialogs are a separate interview topic because they strongly affect author experience and content quality.",
      qas: [
        {
          q: "What is a dialog in AEM?",
          a: "A dialog is the author-facing configuration form for a component. It allows authors to enter content and settings that are then stored on the component resource."
        },
        bySlug["authoring-components-templates"].qas[4],
        {
          q: "What makes a dialog good in enterprise AEM projects?",
          a: "A good dialog is simple, validated, clear for authors, and limited to only the inputs that are actually needed. It should support governance rather than confuse editors."
        }
      ]
    }),
    makeTopic("htl-models-clientlibs", {
      slug: "htl",
      title: "HTL",
      meta: "Templating and safe rendering with HTML Template Language in AEM.",
      intro:
        "HTL is one of the most common day-to-day AEM interview topics. Candidates should explain what it is and why it is preferred.",
      qas: pick(bySlug["htl-models-clientlibs"].qas, [0, 2, 4])
    }),
    makeTopic("htl-models-clientlibs", {
      slug: "sling-models",
      title: "Sling Models",
      meta: "Java-backed model objects for clean presentation logic in AEM.",
      intro:
        "Sling Models are asked in most developer and senior AEM interviews because they represent clean component implementation practice.",
      qas: pick(bySlug["htl-models-clientlibs"].qas, [1, 2])
    }),
    makeTopic("htl-models-clientlibs", {
      slug: "client-libraries",
      title: "Client Libraries",
      meta: "AEM clientlibs for CSS and JavaScript delivery, dependency control, and performance.",
      intro:
        "Client libraries are often underestimated in interviews, but they matter a lot for front-end delivery quality and asset organization.",
      qas: pick(bySlug["htl-models-clientlibs"].qas, [3])
        .concat([
          {
            q: "Why are clientlibs important in AEM?",
            a: "They organize CSS and JavaScript into reusable categories and help control load order, dependency management, and cacheable front-end delivery."
          },
          bySlug["htl-models-clientlibs"].qas[4]
        ])
    }),
    makeTopic("core-components-and-proxy-pattern", {
      slug: "core-components-and-proxy-components",
      title: "Core Components And Proxy Components",
      meta: "Modern reuse strategy in AEM using Adobe Core Components and project-level proxies.",
      intro:
        "This is a strong practical topic for interviews because it shows whether you build with AEM conventions or reinvent everything.",
      qas: bySlug["core-components-and-proxy-pattern"].qas
    }),
    makeTopic("services-servlets-events", {
      slug: "osgi-services",
      title: "OSGi Services",
      meta: "Reusable Java services and modular application logic in AEM.",
      intro:
        "OSGi services are a core AEM backend topic and are expected in most developer interviews.",
      qas: pick(bySlug["services-servlets-events"].qas, [0, 3])
    }),
    makeTopic("services-servlets-events", {
      slug: "servlets",
      title: "Servlets",
      meta: "Custom request handling and endpoint design in AEM.",
      intro:
        "Servlets are typically discussed when teams need custom APIs, form handling, or request-based business behavior.",
      qas: pick(bySlug["services-servlets-events"].qas, [1, 4])
    }),
    makeTopic("services-servlets-events", {
      slug: "schedulers-and-event-handling",
      title: "Schedulers And Event Handling",
      meta: "Recurring jobs, event-driven execution, and safe asynchronous design in AEM.",
      intro:
        "Schedulers and event handling are common scenario-based interview topics, especially for senior positions.",
      qas: pick(bySlug["services-servlets-events"].qas, [2, 4])
        .concat([
          {
            q: "When should you prefer event-driven processing over a scheduler?",
            a: "Event-driven processing is often better when work should happen only in response to specific repository or application events. It avoids unnecessary polling and can reduce duplicate execution risk."
          }
        ])
    }),
    makeTopic("workflow-msm-launches", {
      slug: "workflows",
      title: "Workflows",
      meta: "Approval, processing, and automation flows in AEM.",
      intro:
        "Workflow is a classic AEM interview topic because it connects governance with automation.",
      qas: pick(bySlug["workflow-msm-launches"].qas, [0, 4])
    }),
    makeTopic("workflow-msm-launches", {
      slug: "multisite-management-msm",
      title: "Multisite Management",
      meta: "Blueprints, live copies, inheritance, and rollout strategy in AEM.",
      intro:
        "MSM is often asked in enterprise AEM interviews where global sites, country sites, or franchise models are involved.",
      qas: pick(bySlug["workflow-msm-launches"].qas, [2, 4])
    }),
    makeTopic("workflow-msm-launches", {
      slug: "launches-and-launchers",
      title: "Launches And Launchers",
      meta: "Launch-based content planning and workflow triggers in AEM.",
      intro:
        "These are separate from workflows and deserve their own interview revision section.",
      qas: pick(bySlug["workflow-msm-launches"].qas, [1, 3])
    }),
    makeTopic("fragments-headless", {
      slug: "content-fragments",
      title: "Content Fragments",
      meta: "Structured channel-neutral content for reuse and headless delivery.",
      intro:
        "Content Fragments are a key modern AEM topic and are often discussed in both Sites and headless interviews.",
      qas: pick(bySlug["fragments-headless"].qas, [0, 1])
    }),
    makeTopic("fragments-headless", {
      slug: "experience-fragments",
      title: "Experience Fragments",
      meta: "Reusable experience sections with presentation and layout.",
      intro:
        "Experience Fragments are different from Content Fragments because they package reusable experience blocks, not only structured text content.",
      qas: pick(bySlug["fragments-headless"].qas, [0, 2])
    }),
    makeTopic("fragments-headless", {
      slug: "graphql-and-headless",
      title: "GraphQL And Headless",
      meta: "Structured API delivery and headless architecture discussion in AEM.",
      intro:
        "Headless AEM questions are common in newer interviews. This section keeps GraphQL and headless discussion separate from fragment basics.",
      qas: pick(bySlug["fragments-headless"].qas, [3, 4])
    }),
    makeTopic("assets-dam-dynamic-media", {
      slug: "aem-assets-and-dam",
      title: "AEM Assets And DAM",
      meta: "Digital asset management, metadata, renditions, and controlled asset reuse.",
      intro:
        "This section is useful for projects that use AEM beyond basic page rendering and need strong DAM governance.",
      qas: pick(bySlug["assets-dam-dynamic-media"].qas, [0, 1, 2, 4])
    }),
    makeTopic("assets-dam-dynamic-media", {
      slug: "dynamic-media",
      title: "Dynamic Media",
      meta: "Advanced media delivery and optimization in Adobe Experience Manager.",
      intro:
        "Dynamic Media often comes up in content-heavy programs that care deeply about media optimization and channel-specific delivery.",
      qas: pick(bySlug["assets-dam-dynamic-media"].qas, [3, 4])
    }),
    makeTopic("dispatcher-caching-security", {
      slug: "dispatcher",
      title: "Dispatcher",
      meta: "Caching, request filtering, and origin protection in AEM delivery architecture.",
      intro:
        "Dispatcher is one of the most important production topics in AEM. A strong answer here signals real project experience.",
      qas: bySlug["dispatcher-caching-security"].qas
    }),
    makeTopic("security-permissions-service-users", {
      slug: "users-groups-and-permissions",
      title: "Users, Groups, And Permissions",
      meta: "Author access control, role design, and least-privilege governance in AEM.",
      intro:
        "This section focuses on human access control rather than technical service access.",
      qas: pick(bySlug["security-permissions-service-users"].qas, [0, 2, 3])
    }),
    makeTopic("security-permissions-service-users", {
      slug: "service-users-and-secure-access",
      title: "Service Users And Secure Access",
      meta: "Backend repository access using service users and secure access design.",
      intro:
        "Service users are a separate security topic in AEM interviews because they affect code design, audits, and governance.",
      qas: pick(bySlug["security-permissions-service-users"].qas, [1, 4])
        .concat([
          {
            q: "Why are service users preferred over broad admin-style access?",
            a: "Service users are preferred because they support least privilege, cleaner audits, and safer backend repository access. They reduce the risk of custom code running with more permissions than it actually needs."
          }
        ])
    }),
    makeTopic("cloud-manager-deployment-debugging", {
      slug: "cloud-manager-and-cicd",
      title: "Cloud Manager And CI/CD",
      meta: "AEM as a Cloud Service pipelines, quality gates, and safe deployment flow.",
      intro:
        "This section covers cloud delivery operations and how code is promoted safely through environments.",
      qas: pick(bySlug["cloud-manager-deployment-debugging"].qas, [0, 1, 2])
    }),
    makeTopic("cloud-manager-deployment-debugging", {
      slug: "environments-and-debugging",
      title: "Environments And Debugging",
      meta: "Environment strategy, production investigation, and performance-aware troubleshooting.",
      intro:
        "Senior interviews often include debugging scenarios. This section keeps environment and troubleshooting topics separate from CI/CD.",
      qas: pick(bySlug["cloud-manager-deployment-debugging"].qas, [2, 3, 4])
    }),
    makeTopic("universal-editor-and-edge-delivery", {
      slug: "universal-editor",
      title: "Universal Editor",
      meta: "Adobe's newer authoring direction for supported modern implementations.",
      intro:
        "Universal Editor is a newer topic and helps the website feel current for modern AEM interview preparation.",
      qas: pick(bySlug["universal-editor-and-edge-delivery"].qas, [0, 3, 4])
    }),
    makeTopic("universal-editor-and-edge-delivery", {
      slug: "edge-delivery-services",
      title: "Edge Delivery Services",
      meta: "Modern Adobe delivery direction focused on performance and new publishing models.",
      intro:
        "Edge Delivery Services is increasingly discussed in current AEM interviews when teams talk about Adobe's newer direction.",
      qas: pick(bySlug["universal-editor-and-edge-delivery"].qas, [1, 2, 4])
    }),
    makeTopic("query-builder-indexing-performance", {
      slug: "query-builder-and-oak-indexing",
      title: "Query Builder And Oak Indexing",
      meta: "Repository search performance, indexes, traversal risk, and query troubleshooting.",
      intro:
        "This topic is especially valuable for senior interviews because slow repository queries cause real production issues.",
      qas: bySlug["query-builder-indexing-performance"].qas
    }),
    makeTopic("run-modes-osgi-config-packages", {
      slug: "run-modes",
      title: "Run Modes",
      meta: "Behavior targeting across author, publish, and multiple environments.",
      intro:
        "Run modes are a practical AEM topic because they affect how the same codebase behaves correctly in different environments.",
      qas: pick(bySlug["run-modes-osgi-config-packages"].qas, [0, 2])
    }),
    makeTopic("run-modes-osgi-config-packages", {
      slug: "osgi-configurations-and-packaging",
      title: "OSGi Configurations And Packaging",
      meta: "Externalized configuration, package discipline, and environment-safe deployment.",
      intro:
        "This section combines configuration targeting with packaging discipline, because both affect operational safety in AEM projects.",
      qas: pick(bySlug["run-modes-osgi-config-packages"].qas, [1, 3, 4])
    }),
    makeTopic("seo-accessibility-authoring-quality", {
      slug: "seo-and-accessibility",
      title: "SEO And Accessibility",
      meta: "Search visibility, semantic quality, accessibility, and scalable content governance.",
      intro:
        "This topic is useful because modern AEM teams are judged by content quality and business outcomes, not only by code delivery.",
      qas: bySlug["seo-accessibility-authoring-quality"].qas
    }),
    makeTopic("testing-best-practices-migrations", {
      slug: "testing-and-best-practices",
      title: "Testing And Best Practices",
      meta: "Quality strategy, maintainability, and release-safe engineering discipline in AEM.",
      intro:
        "Testing and best practices are important for senior interviews because they show how you keep an AEM program healthy over time.",
      qas: pick(bySlug["testing-best-practices-migrations"].qas, [0, 2, 4])
    }),
    makeTopic("testing-best-practices-migrations", {
      slug: "migration-and-modernization",
      title: "Migration And Modernization",
      meta: "Moving from older AEM patterns to more supportable and cloud-ready approaches.",
      intro:
        "Migration questions often appear in senior interviews, especially when the project has legacy templates, old components, or cloud adoption goals.",
      qas: pick(bySlug["testing-best-practices-migrations"].qas, [1, 3, 4])
    })
  ];
}

const interviewTopics = buildGranularTopics(topics);
const deck = document.getElementById("topicDeck");
const topicNav = document.getElementById("topicNav");
const faqSchema = document.getElementById("faqSchema");

function createTopicMarkup(topic, index) {
  const qaMarkup = topic.qas
    .map(
      (item, qaIndex) => `
        <details ${qaIndex === 0 ? "open" : ""}>
          <summary>${item.q}</summary>
          <div class="qa-answer">${item.a}</div>
        </details>
      `
    )
    .join("");

  const explainMarkup = topic.explains.map((item) => `<li>${item}</li>`).join("");
  const expectsMarkup = topic.expects.map((item) => `<li>${item}</li>`).join("");
  const pitfallsMarkup = topic.pitfalls.map((item) => `<li>${item}</li>`).join("");
  const diagramMarkup = topic.diagram
    .map(
      (step) => `
        <div class="diagram-step">
          <strong>${step.title}</strong>
          <span>${step.text}</span>
        </div>
      `
    )
    .join("");
  const refsMarkup = topic.refs
    .map((ref) => `<a href="${ref.url}" target="_blank" rel="noreferrer">${ref.label}</a>`)
    .join("");

  return `
    <article class="topic-panel" id="${topic.slug}">
      <header class="topic-header">
        <div>
          <div class="topic-eyebrow">
            <span class="tag">Topic ${index + 1}</span>
            <span class="tag level">${topic.level}</span>
            <span class="tag">${topic.category}</span>
          </div>
          <h3>${topic.title}</h3>
          <p class="topic-meta">${topic.meta}</p>
        </div>
      </header>

      <p class="topic-intro">${topic.intro}</p>

      <div class="topic-grid">
        <section class="topic-card">
          <h4>What To Explain</h4>
          <ul>${explainMarkup}</ul>
        </section>
        <section class="topic-card">
          <h4>What Interviewers Expect</h4>
          <ul>${expectsMarkup}</ul>
        </section>
      </div>

      <figure class="topic-diagram">
        <div class="diagram-track">${diagramMarkup}</div>
        <figcaption class="diagram-caption">${topic.diagramCaption}</figcaption>
      </figure>

      <div class="topic-grid">
        <section class="topic-card">
          <h4>Common Mistakes</h4>
          <ul>${pitfallsMarkup}</ul>
        </section>
        <section class="topic-card">
          <h4>Topic Check</h4>
          <p class="checkline">${topic.checkpoint}</p>
        </section>
      </div>

      <section class="topic-qa" aria-label="${topic.title} interview questions">
        ${qaMarkup}
      </section>

      <footer class="topic-footer">
        <section class="topic-card">
          <h4>Interview Framing</h4>
          <p class="checkline">When answering ${topic.title.toLowerCase()} questions, connect business purpose, the AEM building block involved, runtime or authoring flow, and the trade-off or best practice.</p>
        </section>
        <section class="topic-card">
          <h4>Official Reference Direction</h4>
          <div class="reference-list">${refsMarkup}</div>
        </section>
      </footer>
    </article>
  `;
}

function renderTopics() {
  deck.innerHTML = interviewTopics.map(createTopicMarkup).join("");
  topicNav.innerHTML = interviewTopics
    .map(
      (topic, index) =>
        `<a href="#${topic.slug}" data-topic-link="${topic.slug}">${index + 1}. ${topic.title}</a>`
    )
    .join("");
}

function buildFaqSchema() {
  const mainEntity = interviewTopics.map((topic) => ({
    "@type": "Question",
    name: topic.qas[0].q,
    acceptedAnswer: {
      "@type": "Answer",
      text: topic.qas[0].a
    }
  }));

  faqSchema.textContent = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity
    },
    null,
    2
  );
}

function bindActiveTopicHighlight() {
  if (!("IntersectionObserver" in window)) return;

  const links = Array.from(document.querySelectorAll("[data-topic-link]"));
  const panels = Array.from(document.querySelectorAll(".topic-panel"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle(
            "is-current",
            link.dataset.topicLink === entry.target.id
          )
        );
      });
    },
    {
      rootMargin: "-12% 0px -72% 0px",
      threshold: 0.15
    }
  );

  panels.forEach((panel) => observer.observe(panel));
}

renderTopics();
buildFaqSchema();
bindActiveTopicHighlight();
