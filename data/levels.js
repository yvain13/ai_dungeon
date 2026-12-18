/*
 * ServiceNow AI Dungeon: all content lives here.
 *
 * LEVELS: one per video. Title = pre + hl + post ("hl" is the highlighted keyword).
 * Quiz questions come from docs/quiz.md: edit that file, then run python3 tools/build_quiz.py.
 * SKILLS: the reward in each chest. Entries without own: true are third-party:
 * not made by this game, @aibytusharm or ServiceNow. Links were checked on 2026-12-13.
 */
window.GAME_CONFIG = {
  channelUrl: "https://www.youtube.com/@aibytusharm",
  repoUrl: "https://github.com/yvain13/ai_dungeon",
  watchThreshold: 0.9,   // share of the video that must actually be played
  minClearSeconds: 120,  // videos shorter than this (that is, ads) never clear a level
  levelsPerClear: 10,    // hero levels gained per cleared level
  projectBonus: 10,      // hero levels for shipping a project
  projectSkill: "canva", // skill unlocked by the ship-a-project side quest
  // Community showcase: GitHub issues in this repo, sent through the issue form
  // .github/ISSUE_TEMPLATE/showcase.yml. Only issues a maintainer labels "showcase" appear.
  showcase: { repo: "yvain13/ai_dungeon", label: "showcase", template: "showcase.yml" }
};

window.PHASES = [
  { name: "Learn", line: "The foundations: knowledge, the SDK and MCP" },
  { name: "Explore", line: "Build real AI experiences, step by step" },
  { name: "Execute", line: "Run ServiceNow from chat, end to end" },
  { name: "Build", line: "Your own AI agent, from idea to portal" }
];

window.SKILLS = [
  {"id": "graphify", "name": "Graphify", "power": "Power of knowledge graphs", "icon": "◈", "by": "Graphify Labs", "url": "https://github.com/Graphify-Labs/graphify", "desc": "Maps your whole project (code, docs, PDFs) into a knowledge graph you query instead of grepping. Code is parsed locally.", "install": ["uv tool install graphifyy", "graphify install"]},
  {"id": "servicenow-sdk", "name": "ServiceNow SDK skill", "power": "Power of Fluent", "icon": "◆", "by": "ServiceNow", "url": "https://github.com/ServiceNow/sdk", "desc": "ServiceNow's official agent skill: your coding agent reads the SDK's own docs and your live instance before it writes Fluent code.", "install": ["/plugin install servicenow-sdk@claude-plugins-official"]},
  {"id": "mcp-builder", "name": "mcp-builder", "power": "Power of building MCP servers", "icon": "❖", "by": "Anthropic", "url": "https://github.com/anthropics/skills/tree/main/skills/mcp-builder", "desc": "Anthropic's guide for building high-quality MCP servers that connect an AI to any API, in Python (FastMCP) or TypeScript.", "install": ["/plugin marketplace add anthropics/skills", "/plugin install example-skills@anthropic-agent-skills"]},
  {"id": "frontend-design", "name": "frontend-design", "power": "Power of design", "icon": "✎", "by": "Anthropic", "url": "https://github.com/anthropics/skills/tree/main/skills/frontend-design", "desc": "Anthropic's skill for distinctive, intentional UI: a clear visual direction, good typography, and nothing that looks like a template.", "install": ["/plugin marketplace add anthropics/skills", "/plugin install example-skills@anthropic-agent-skills"]},
  {"id": "figma", "name": "Figma skills", "power": "Power of design to code", "icon": "◐", "by": "Figma", "url": "https://www.figma.com/community/ai-skills?resource_type=skills", "desc": "Figma's plugin and skills: your agent reads Figma designs to build matching UI, and can write back to the canvas. Some features need a paid Figma seat.", "install": ["claude plugin install figma@claude-plugins-official"]},
  {"id": "web-artifacts-builder", "name": "web-artifacts-builder", "power": "Power of rich interfaces", "icon": "▦", "by": "Anthropic", "url": "https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder", "desc": "Anthropic's skill for multi-component HTML interfaces with React, Tailwind CSS and shadcn/ui, with state and routing.", "install": ["/plugin marketplace add anthropics/skills", "/plugin install example-skills@anthropic-agent-skills"]},
  {"id": "security", "name": "Trail of Bits skills", "power": "Power of security analysis", "icon": "⛨", "by": "Trail of Bits", "url": "https://github.com/trailofbits/skills", "desc": "Security research skills for code auditing and testing, from a well-known security firm. Use them to review what your agents build.", "install": ["/plugin marketplace add trailofbits/skills"]},
  {"id": "superpowers", "name": "Superpowers", "power": "Power of reasoning", "icon": "✦", "by": "Jesse Vincent (obra)", "url": "https://github.com/obra/superpowers", "desc": "A working method for coding agents: pin down the spec, plan, build test-first, then review. Stops the agent jumping straight to code.", "install": ["/plugin install superpowers@claude-plugins-official"]},
  {"id": "sn-mcp-gateway", "name": "ServiceNow MCP Gateway", "power": "Power of a local MCP gateway", "icon": "⇄", "by": "@aibytusharm", "own": true, "url": "https://github.com/yvain13/Servicenow-mcp-gateway", "desc": "Turn any Table API or Scripted REST API into an MCP tool from a web UI, show real ServiceNow forms in the chat, and sign in with OAuth so ACLs apply.", "install": ["npx servicenow-mcp-gateway"]},
  {"id": "document-skills", "name": "Document skills", "power": "Power of documents", "icon": "▤", "by": "Anthropic", "url": "https://github.com/anthropics/skills/tree/main/skills/pdf", "desc": "Anthropic's own document skills: read, create and edit PDF, Word (with tracked changes), Excel and PowerPoint files.", "install": ["/plugin marketplace add anthropics/skills", "/plugin install document-skills@anthropic-agent-skills"]},
  {"id": "canva", "name": "Canva skills", "power": "Power of sharing", "icon": "✿", "by": "Canva", "url": "https://github.com/canva-sdks/canva-skills", "desc": "Canva's agent skills: turn your project into a YouTube thumbnail, an Instagram post or a flyer you can still edit in Canva.", "install": ["/plugin marketplace add canva-sdks/canva-skills", "/plugin install canva@canva-skills"]}
,
  {"id": "bingeflix-pack", "kind": "download", "name": "Bingeflix build pack", "power": "Power of a working blueprint", "icon": "▣", "by": "@aibytusharm", "own": true, "url": "https://github.com/yvain13/yt-aibytusharM-Materials/raw/main/ai-agents/AI%20agent-%20Movie%20Recommender%20Specifications.zip", "folder": "https://github.com/yvain13/yt-aibytusharM-Materials/tree/main/ai-agents", "desc": "The full spec for the Movie Recommender agent and the Bingeflix portal: a run book for your coding agent, seed scripts for 50 movies, and working tool and API scripts.", "install": ["Unzip it, then open bingeflix-build in Claude Code", "Claude reads AGENTS.md (how) and SPEC.md (what)"]},
  {"id": "showcase", "kind": "showcase", "name": "Community showcase", "power": "Power of the community", "icon": "★", "by": "the community", "own": true, "url": "#showcase", "desc": "See what other heroes built: their Bingeflix agents, Surprise me shelves and portals, with a link to each project on GitHub.", "install": []}
];

window.LEVELS = [
  {
    id: 1,
    phase: "Learn",
    tag: "RAG",
    monster: "slime",
    pre: "ServiceNow ",
    hl: "RAG",
    post: " done right: secure and accurate",
    desc: "Native RAG with AI Search: semantic indexing, chunking, search profiles, and user criteria and ACLs so agents never leak restricted knowledge.",
    videoId: "aHZj6dDN1Fk",
    skill: "graphify",
    questions: [
      {"q": "What does RAG add before the AI writes its answer?", "options": ["A bigger, more capable model", "Relevant passages from your own knowledge", "Your full chat history from past sessions", "A fine-tuned copy of the model on your data"], "answer": 1, "explain": "RAG retrieves the most relevant passages from your knowledge first, then the model answers from them."},
      {"q": "Why split long articles into overlapping chunks?", "options": ["To keep the index small and cheap to store", "So each chunk fits in one database row", "So duplicate articles get merged into one", "So an answer isn't cut off at a chunk edge"], "answer": 3, "explain": "Overlap keeps a step or explanation together even when it falls across two chunks."},
      {"q": "A user asks about an article they can't open. What does the agent return?", "options": ["Nothing, ACLs and user criteria still apply", "The agent answers, since the AI runs as admin", "It shows a summary but hides the full article", "It answers and logs a security warning"], "answer": 0, "explain": "Secure RAG only retrieves what the asking user could open in the platform themselves."},
      {"q": "What does a minimum similarity threshold do?", "options": ["Sets how creative the model's wording is", "Limits how many articles get indexed", "Drops weak matches before the AI sees them", "Blocks questions that contain sensitive words"], "answer": 2, "explain": "Low-scoring passages never reach the model, so it says \"I don't know\" instead of guessing."},
      {"q": "Which question is a bad fit for RAG?", "options": ["How do I reset my VPN token?", "How many P1 incidents were opened last month?", "What does our laptop refresh policy say?", "Which form should I use to request travel approval?"], "answer": 1, "explain": "Exact counts need a database query. RAG finds relevant text, it does not total up records."}
    ]
  },
  {
    id: 2,
    phase: "Learn",
    tag: "SDK",
    monster: "bat",
    pre: "ServiceNow ",
    hl: "SDK",
    post: " setup for every coding agent",
    desc: "A zero-assumptions local setup with VS Code, Node.js and the SDK, then official AI skills to build, secure and deploy an AI Agent Management app.",
    videoId: "DUTutpMFGWs",
    skill: "servicenow-sdk",
    questions: [
      {"q": "What do the SDK's bundled agent skills give your coding agent?", "options": ["Access to a larger, faster model", "Permission to deploy without review", "Current Fluent APIs, so it guesses less", "A live copy of every app on your instance"], "answer": 2, "explain": "The skills teach the agent the current Fluent APIs and project conventions, so it writes code that actually builds."},
      {"q": "In a Fluent project, what is `index.now.ts` for?", "options": ["The entry point that exports what gets built", "The file that stores instance login details", "The config that picks which instance to deploy to", "The place where unit tests are defined"], "answer": 0, "explain": "Anything not reachable from the entry file is not part of the build, so it never deploys."},
      {"q": "Two agents built the same app. Why review the generated files, not just the demo?", "options": ["The demo runs on fake data, not the real app", "Generated files are deleted after deploy", "Agents name files in a way the build rejects", "Code can grant too much access yet still run"], "answer": 3, "explain": "Code can compile and demo well while granting too much access. Reading the output catches it."},
      {"q": "Why does every SDK app need its own scope?", "options": ["The scope decides which users can install it", "Two apps sharing one can overwrite each other", "Scopes control which instance the app deploys to", "Only scoped apps can be built with the SDK"], "answer": 1, "explain": "The scope is the app's namespace. A shared one mixes up and overwrites metadata."},
      {"q": "What is the big win of building ServiceNow apps as code?", "options": ["You get Git history, code review and CI", "Apps run faster once they are compiled", "You can skip testing on a dev instance", "Changes go live without any deploy step"], "answer": 0, "explain": "Metadata as code gets version history, pull requests and automated checks."}
    ]
  },
  {
    id: 3,
    phase: "Learn",
    tag: "MCP",
    monster: "skull",
    pre: "Connect Claude agents to ServiceNow ",
    hl: "MCP",
    post: "",
    desc: "Architecture and live demo: MCP hosts, clients and servers, the capability handshake, tool execution and enterprise authentication.",
    videoId: "irP6hd_uW88",
    skill: "mcp-builder",
    questions: [
      {"q": "In MCP, which part actually exposes tools like \"create incident\"?", "options": ["The host app", "The MCP client", "The language model", "The MCP server"], "answer": 3, "explain": "The host runs the AI, a client keeps the connection, and the server offers the tools."},
      {"q": "Why use a bridge like `mcp-remote`?", "options": ["It speeds up responses from the server", "It links a local-only client to a remote server", "It turns the server's tools into plain REST endpoints", "It stores the OAuth token for the server"], "answer": 1, "explain": "Some clients only speak `stdio` to a local process. The bridge relays that to a remote HTTP server."},
      {"q": "Right after the MCP handshake, what does the client usually ask first?", "options": ["For the user's sign-in token", "For the server's resource usage", "For the list of available tools", "For the model the server prefers"], "answer": 2, "explain": "After `initialize`, the client calls `tools/list` to learn what the server can do."},
      {"q": "A new tool is added while a chat is running. How does the client find out?", "options": ["The server sends a \"tools changed\" notice", "The client polls the server every few seconds", "The user has to reconnect the server", "The model reads it from the server logs"], "answer": 0, "explain": "The server sends `tools/list_changed` and the client fetches the list again."},
      {"q": "Why does MCP not force one login method?", "options": ["Auth is handled by the language model", "Every MCP server is required to use API keys", "Login is done once, when the MCP client is installed", "Local and remote servers need different auth"], "answer": 3, "explain": "A local `stdio` tool and a cloud API have different security needs, so MCP leaves auth to the setup."}
    ]
  },
  {
    id: 4,
    phase: "Explore",
    tag: "AIUX · Part 1",
    monster: "ghost",
    pre: "",
    hl: "AIUX",
    post: " course: setup",
    desc: "Instance prerequisites, the LUX Lab VS Code extension, connecting to a developer instance, scaffolding a starter project and running it locally.",
    videoId: "2ZlCQjZm24g",
    skill: "frontend-design",
    questions: [
      {"q": "AIUX components are built on which web standard?", "options": ["Web Components, built with Lit", "React components with JSX", "Angular modules and services", "AngularJS directives, like Service Portal"], "answer": 0, "explain": "AIUX uses standard Web Components written with Lit, grouped into experiences, pages and widgets."},
      {"q": "Running locally without logging in, why do some pages work and others don't?", "options": ["Pages built with Lit need a newer browser", "Local mode only loads the first page in the list", "Static pages need no server, data pages do", "The dev server blocks pages with images"], "answer": 2, "explain": "A page that only renders HTML works offline. A page that fetches records needs an instance session."},
      {"q": "Why match your Node and SDK versions to the instance?", "options": ["Newer tools are needed to sign in to the instance", "Mismatches can break builds or deploys", "The instance rejects code from older editors", "Versions decide which features users see"], "answer": 1, "explain": "The build tools and the instance's APIs move together. A mismatch causes errors that are hard to read."},
      {"q": "Why keep the server script separate from the widget's UI code?", "options": ["So the widget can be styled without a build", "So the browser can query tables directly", "So the UI code can be written in Java", "Data access stays on the server, under ACLs"], "answer": 3, "explain": "The browser only draws the UI. Record access runs on the server, where security rules apply."},
      {"q": "What happens if the AIUX plugin is missing on your instance?", "options": ["The app deploys but only runs in dev mode", "The instance quietly installs the plugin for you", "Deploy fails, the platform pieces are missing", "The app deploys with the classic UI instead"], "answer": 2, "explain": "The framework needs platform pieces that the plugin provides. Without them there is nothing to deploy to."}
    ]
  },
  {
    id: 5,
    phase: "Explore",
    tag: "AIUX · Part 2",
    monster: "slime",
    pre: "",
    hl: "AIUX",
    post: " course: build an experience page",
    desc: "Build an AIUX page from scratch: how it maps to Service Portal, @customElement, Tailwind CSS and DaisyUI, i18n, and sidebar navigation.",
    videoId: "cVMBqYo0A3o",
    skill: "figma",
    questions: [
      {"q": "What does `@customElement('my-page')` do?", "options": ["It imports the component's CSS file", "It registers the class as an HTML tag", "It adds the page to the app's navigation", "It makes the class run on the server"], "answer": 1, "explain": "It calls `customElements.define()`, so the browser knows what `<my-page>` is."},
      {"q": "Why extend `AIUXElement` instead of a plain `HTMLElement`?", "options": ["Plain elements can't be used in a browser page", "It lets the page skip the build step", "It is the only way to use Tailwind classes", "Rendering and lifecycle come built in"], "answer": 3, "explain": "The base class gives reactive updates and framework hooks so you don't rebuild them by hand."},
      {"q": "Tailwind with DaisyUI: what does DaisyUI add?", "options": ["Ready-made components like cards and buttons", "Utility classes for spacing and layout", "A design token system for dark mode only", "A JavaScript library for page animations and charts"], "answer": 0, "explain": "DaisyUI gives themed components. Tailwind's utility classes handle spacing and layout around them."},
      {"q": "You created a page file but it is not in the navigation. Why?", "options": ["New pages need an instance restart first", "The file name must match the page title", "Pages also need an entry in the routes", "Only pages with a widget appear in the menu"], "answer": 2, "explain": "Routing is configured separately, so you choose which pages users can reach."},
      {"q": "Why use `i18n.getMessage()` for UI text?", "options": ["It loads text faster than plain strings", "Text shows in the user's own language", "It stops text being read by screen readers", "It stores every string in the browser"], "answer": 1, "explain": "Strings come from the platform's translations, in the user's own language."}
    ]
  },
  {
    id: 6,
    phase: "Explore",
    tag: "AIUX · Part 3",
    monster: "bat",
    pre: "",
    hl: "AIUX",
    post: " course: build a Lit.js widget",
    desc: "Reusable AIUX web components with Lit.js: AI metadata decorators like @name and @server, static properties, fallback data and Shadow DOM styles.",
    videoId: "Z6BR1xqPh3A",
    skill: "web-artifacts-builder",
    questions: [
      {"q": "What do AI metadata decorators on a widget make possible?", "options": ["Widgets can run outside the browser", "The agent can edit the widget's code", "An agent can find the widget and use it in chat", "The widget can be built without writing any code"], "answer": 2, "explain": "The description tells the agent what the widget does, so it can choose and render it in a conversation."},
      {"q": "Why give widget properties default values?", "options": ["The first render runs before data arrives", "Defaults make the server script run faster", "Lit throws an error on undefined properties", "Defaults are needed for translations to work"], "answer": 0, "explain": "Defaults stop the first render from breaking while the server data is still loading."},
      {"q": "What does the `@server` binding save you from?", "options": ["Writing the HTML template for the widget", "Declaring the widget's reactive properties", "Registering the widget as a custom element", "Writing your own fetch and parsing code"], "answer": 3, "explain": "It connects the widget to its server script and handles the request and response for you."},
      {"q": "How does Shadow DOM help a widget?", "options": ["It hides the widget until data loads", "Styles can't leak in or out of the widget", "It renders the widget on the server first", "It keeps the widget's data safe from scripts"], "answer": 1, "explain": "Each widget has its own style boundary, so global CSS and widget CSS don't clash."},
      {"q": "In a widget server script, what does `input` hold?", "options": ["Data the user sent from the widget", "Settings the admin gave the widget", "The result sent back to the browser", "The current user's roles and session"], "answer": 0, "explain": "`options` is configuration, `input` is what the client sends, and `data` is what goes back."}
    ]
  },
  {
    id: 7,
    phase: "Explore",
    tag: "AIUX · Part 4",
    monster: "skull",
    pre: "",
    hl: "AIUX",
    post: " course: connect to the server",
    desc: "Connect the Lit.js widget to a ServiceNow server script, fetch live records securely with GlideRecordSecure and GlideDateTime, and embed it in a page.",
    videoId: "IeOlcPzmIVQ",
    skill: "security",
    questions: [
      {"q": "Why use `GlideRecordSecure` in a widget server script?", "options": ["It runs queries faster on large tables", "It encrypts the records it sends to the browser", "It is required to read records in scoped apps", "It enforces ACLs for the current user"], "answer": 3, "explain": "Plain `GlideRecord` in server code skips ACLs. The secure version applies them."},
      {"q": "Why call `getValue()` before putting a field into `data`?", "options": ["It makes the field read-only for the user", "It copies the value, not a live reference", "It returns the field's label in the user's language", "It checks the user can see that field"], "answer": 1, "explain": "A `GlideElement` points at a server object that changes as the loop moves. Copy the plain value."},
      {"q": "Why format dates on the server with `GlideDateTime`?", "options": ["Browsers can't parse ServiceNow date strings", "It stores dates in UTC for every user", "Dates match each user's time zone and format", "It makes dates sort correctly in every list view"], "answer": 2, "explain": "The display value matches the user's own ServiceNow settings, wherever they are."},
      {"q": "What makes a Lit widget redraw when server data arrives?", "options": ["Setting a reactive property", "Calling `render()` by hand", "Reloading the widget's page", "Firing a custom DOM event yourself"], "answer": 0, "explain": "Updating a declared reactive property, like `data`, schedules a new render. No manual call needed."},
      {"q": "Why build pages from server-connected widgets instead of one big page script?", "options": ["Pages can't call the server on their own", "It lets the page load without any JavaScript", "Widgets skip ACL checks, so they load faster", "Each widget is reusable and fails on its own"], "answer": 3, "explain": "A self-contained widget can be reused, tested alone, and break without taking the page down."}
    ]
  },
  {
    id: 8,
    phase: "Explore",
    tag: "LUX Lab",
    monster: "ghost",
    pre: "",
    hl: "LUX Lab",
    post: ": multi-agent portals",
    desc: "The standalone LUX Lab desktop app with Claude, Gemini, Codex or Ollama, and two multi-agent demos that validate plans against budget and timeline.",
    videoId: "jDap5-uh194",
    skill: "superpowers",
    questions: [
      {"q": "Why have one agent plan and a separate one check the plan?", "options": ["A checker catches rules the planner broke", "Two smaller agents always cost less than one", "The planner can't read the budget and deadline", "It lets the agents skip the user's approval"], "answer": 0, "explain": "Generate, then validate. The feedback loop fixes plans that break budgets or deadlines."},
      {"q": "Why support local models like Ollama as well as cloud models?", "options": ["Local models always reason better", "Cloud models can't read ServiceNow data", "Private data can stay on your own machines", "Local models don't need any prompt engineering"], "answer": 2, "explain": "Prototype fast in the cloud, and keep private data local when you need to."},
      {"q": "What do you gain when generated portals use your real ServiceNow schema?", "options": ["The portal can skip the login step", "It uses real tables and fields, not mock data", "It no longer needs ACLs on those tables", "It keeps working even when the instance is down"], "answer": 1, "explain": "Grounding in the live schema means the app binds to fields and APIs that actually exist."},
      {"q": "What stops an agent loop from running forever when rules can't all be met?", "options": ["A faster model", "A longer, stricter prompt", "Turning validation off", "A maximum number of tries"], "answer": 3, "explain": "A bounded loop ends cleanly and reports the best result plus what still conflicts."},
      {"q": "How is an AI-native portal different from a classic one?", "options": ["It adds more menus and shortcuts", "It replaces ServiceNow tables with AI memory", "Users ask for what they need, agents build it", "It's a classic portal with a chatbot bolted on the side"], "answer": 2, "explain": "Users state their intent and agents assemble the right screens and actions for it."}
    ]
  },
  {
    id: 9,
    phase: "Execute",
    tag: "MCP Gateway",
    monster: "bat",
    pre: "MCP App quick setup with the ",
    hl: "MCP Gateway",
    post: "",
    desc: "Run the open-source ServiceNow MCP Gateway with npx, set up an OAuth public client with PKCE, connect Claude Desktop and approve changes from chat.",
    videoId: "0INPpNzyJn0",
    skill: "sn-mcp-gateway",
    questions: [
      {"q": "Why use OAuth with PKCE for a local MCP gateway?", "options": ["It's faster than any other OAuth flow", "A local app can't keep a client secret safe", "It lets the gateway skip the user consent screen", "It only allows admin users to connect"], "answer": 1, "explain": "PKCE proves the login request came from your app without storing a secret on the machine."},
      {"q": "What is the benefit of starting the gateway with `npx`?", "options": ["It installs the gateway on the instance", "It runs the gateway without Node.js", "It bundles the gateway into your MCP client", "One command, nothing to install by hand"], "answer": 3, "explain": "`npx` fetches and runs the published package, so setup is quick and versions stay consistent."},
      {"q": "With per-user OAuth, whose permissions does the AI use?", "options": ["The person who signed in", "A shared integration account", "The gateway's own service account", "The admin who set up OAuth"], "answer": 0, "explain": "Every call runs as the signed-in user, so ACLs and audit logs show the real person."},
      {"q": "In a chat-based change approval, who makes the final decision?", "options": ["The AI, once it is confident", "The gateway, using approval rules", "The approver, under platform rules", "Whoever opened the change request first"], "answer": 2, "explain": "The AI finds approvals and calls the tools. The decision stays with the human approver, and the platform enforces the rules."},
      {"q": "Why must the OAuth redirect URI match the gateway's callback exactly?", "options": ["So the login code can't be sent elsewhere", "So the gateway can skip the consent screen", "So the token lasts longer before expiring", "So it works without a client ID"], "answer": 0, "explain": "OAuth only sends the code to a registered address, which stops it being stolen."}
    ]
  },
  {
    id: 10,
    phase: "Execute",
    tag: "MCP Apps",
    monster: "ghost",
    pre: "Automate ServiceNow without the UI using ",
    hl: "MCP Apps",
    post: "",
    desc: "Interactive, sandboxed HTML apps inside Claude Desktop and Claude Code: pre-filled change forms, live incident charts and human-in-the-loop approvals.",
    videoId: "dRBy5IBVDEo",
    skill: "document-skills",
    questions: [
      {"q": "What do MCP Apps add on top of normal MCP tools?", "options": ["Faster, shorter text replies", "A way to run tools without a server", "Interactive UI right inside the chat", "Direct database access for the model"], "answer": 2, "explain": "A tool can return a real form or chart that renders in the chat, not just text."},
      {"q": "Why run MCP App UIs in a sandboxed iframe?", "options": ["Its code can't reach the chat app or your data", "It lets the UI load faster than a normal page", "It lets the UI keep running after you close it", "It lets the UI log in with your saved password"], "answer": 0, "explain": "The sandbox isolates the app's HTML and JavaScript from the host's page, storage and session."},
      {"q": "Why show an editable form before the AI submits a change request?", "options": ["Forms use fewer tokens than plain text", "The AI can't fill in change request fields", "A form lets the change skip the approval step", "A human checks it before a risky action"], "answer": 3, "explain": "High-impact changes get a human review step, so mistakes are caught before they reach production."},
      {"q": "Why show incident counts in an MCP App chart, not an AI-typed table?", "options": ["Text tables aren't allowed in MCP clients", "Numbers go straight from data to chart", "Charts let the model skip calling the tool", "The model can't read numbers from a table"], "answer": 1, "explain": "The tool hands data straight to the chart, so the model can't misread or change a number."},
      {"q": "What does \"headless ServiceNow\" mean?", "options": ["ServiceNow runs without a database", "ServiceNow's own UI is switched off for everyone", "AI agents change records with no rules applied", "You work through chat, ServiceNow does the work"], "answer": 3, "explain": "ServiceNow stays the governed system of record, and people reach it through AI and chat instead of its own UI."}
    ]
  },
  {
    id: 11,
    phase: "Build",
    tag: "AI Agents 1/2",
    monster: "slime",
    pre: "",
    hl: "AI Agents",
    post: " in AI Agent Studio: concepts and demo",
    desc: "What a ServiceNow AI agent is made of, then a live demo of AI Agent Studio and the AI agent form.",
    videoId: "txvxvC4BuaY",
    skill: "bingeflix-pack",
    questions: [
      {"q": "What makes an AI agent different from a single prompt?", "options": ["It answers from one fixed prompt only", "It plans steps and picks tools toward a goal", "It only works inside the Service Portal", "It needs a developer to approve every reply first"], "answer": 1, "explain": "An agent works toward a goal: it decides the next step, calls a tool, reads the result and carries on."},
      {"q": "In AI Agent Studio, what are an agent's instructions for?", "options": ["They set the agent's colour and icon", "They list which users may chat with it", "The steps and rules the agent should follow", "They store every past conversation the agent had"], "answer": 2, "explain": "Instructions are the agent's playbook: what to do, in what order, and what never to do."},
      {"q": "What is a tool in AI Agent Studio?", "options": ["An action it can call, like a script or a flow", "A report showing how often the agent runs", "A plugin that adds a new language model", "A dashboard widget that shows the agent's answers"], "answer": 0, "explain": "Tools are how an agent acts: scripts, flows, searches and other actions it can choose to run."},
      {"q": "Why set a tool to supervised mode?", "options": ["So it runs faster in the background", "So it skips the agent's instructions", "So it can run without any ACL checks at all", "So a person approves before it acts"], "answer": 3, "explain": "Supervised tools wait for a human to confirm, which suits actions with real impact."},
      {"q": "What does a trigger on an AI agent do?", "options": ["Stops the agent when it makes a mistake", "Starts it automatically when a record changes", "Picks which language model the agent uses", "Sends the agent's answer by email to the user"], "answer": 1, "explain": "A trigger runs the agent on its own, for example when a new record matching a condition is created."}
    ]
  },
  {
    id: 12,
    phase: "Build",
    tag: "Final boss · AI Agents 2/2",
    monster: "boss",
    boss: true,
    pre: "Build ",
    hl: "Bingeflix",
    post: ": a movie-recommender agent and portal",
    desc: "Use AI to build a Movie Recommender agent with four script tools and a trigger, plus the Bingeflix portal that runs it and shows its picks.",
    videoId: "Yy3umEeVO5k",
    skill: "showcase",
    questions: [
      {"q": "Where does the Bingeflix movie catalog live?", "options": ["In a custom movies table on the instance", "In an external movie database API", "In a knowledge base, one article per movie", "In a JSON file bundled inside the portal page"], "answer": 2, "explain": "Each movie is a knowledge article with a facts block the tools read, so the catalog is easy to edit."},
      {"q": "Why does the agent's search tool score keywords instead of using RAG?", "options": ["Keyword search is always more accurate", "AI Search may not be on the instance", "RAG cannot read knowledge articles", "The agent is not allowed to call AI Search"], "answer": 1, "explain": "A simple keyword score works on any instance. Semantic search would find more, if it is available."},
      {"q": "How does the agent start when someone asks for picks in the portal?", "options": ["A trigger fires when a new run record is created", "The portal opens a chat with the agent for the user", "An admin starts it from AI Agent Studio", "A scheduled job checks for requests each hour"], "answer": 0, "explain": "The portal inserts a queued run, and the record-create trigger hands it to the agent."},
      {"q": "Why do Bingeflix's tools run in autopilot mode?", "options": ["Autopilot tools skip all security checks", "Autopilot is the only mode script tools support", "Autopilot makes the language model faster", "No one is there to approve a background run"], "answer": 3, "explain": "The trigger runs the agent in the background, so there is nobody to click approve. ACLs limit what it can write."},
      {"q": "In the first build, picks were saved with every field empty. What was missing?", "options": ["A Now Assist license for the portal", "Field-level create ACLs for the viewer role", "A second trigger on the recommendations table", "An index on the movie catalog articles"], "answer": 1, "explain": "The agent runs with only the viewer role, so without create ACLs the insert worked but dropped every value."}
    ]
  }
];
