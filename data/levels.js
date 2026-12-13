/*
 * ServiceNow AI Dungeon: all level content lives here.
 * Swap a video, question or skill by editing this file only.
 *
 * Title = pre + hl + post. "hl" is the highlighted keyword, as on the playlist infographic.
 * Questions are written from each video's description: check them against the video.
 * timestamp (seconds) is optional: when set, a wrong answer links to that moment.
 */
window.GAME_CONFIG = {
  channelUrl: "https://www.youtube.com/@aibytusharm",
  repoUrl: "https://github.com/yvain13/ai_dungeon",
  watchThreshold: 0.9,   // share of the video that must actually be played
  levelsPerClear: 10,    // hero levels gained per cleared level
  projectBonus: 10       // hero levels for shipping a project
};

/* The learning spine: each level belongs to one phase. */
window.PHASES = [
  { name: "Learn", line: "The foundations: knowledge, the SDK and MCP" },
  { name: "Explore", line: "Build real AI experiences, step by step" },
  { name: "Execute", line: "Run ServiceNow from chat, end to end" }
];

/*
 * Power-ups: third-party skills and plugins, unlocked by clearing a level.
 * None of these are made by this game or by ServiceNow. Links were checked on 2026-12-13.
 */
window.POWERUPS = [
  { id: "graphify", name: "Graphify", power: "Power of knowledge graphs", icon: "◈",
    by: "Graphify Labs", url: "https://github.com/Graphify-Labs/graphify",
    desc: "Maps your whole project (code, docs, PDFs) into a knowledge graph you query instead of grepping. Code is parsed locally.",
    install: "uv tool install graphifyy && graphify install" },
  { id: "superpowers", name: "Superpowers", power: "Power of reasoning", icon: "✦",
    by: "Jesse Vincent (obra)", url: "https://github.com/obra/superpowers",
    desc: "A development method for coding agents: tease out the spec, plan, test-first build, then review. Stops the agent jumping straight to code.",
    install: "/plugin install superpowers@claude-plugins-official" },
  { id: "servicenow-mcp", name: "ServiceNow MCP Server", power: "Power of a local MCP server", icon: "⇄",
    by: "Echelon AI Labs", url: "https://github.com/echelon-ai-labs/servicenow-mcp",
    desc: "An open-source MCP server you run locally so Claude can query, create and update ServiceNow records through the API.",
    install: "git clone https://github.com/echelon-ai-labs/servicenow-mcp.git" },
  { id: "anthropic-skills", name: "Anthropic Agent Skills", power: "Power of official skills", icon: "❖",
    by: "Anthropic", url: "https://github.com/anthropics/skills",
    desc: "Anthropic's own skill collection: the document skills (Word, PDF, PowerPoint, Excel) and examples such as web app testing and MCP server generation.",
    install: "/plugin marketplace add anthropics/skills" },
  { id: "connect-apps", name: "Connect Apps", power: "Power of integration", icon: "⧉",
    by: "Composio", url: "https://github.com/ComposioHQ/awesome-claude-skills",
    desc: "A plugin that lets Claude take real actions across 1,000+ apps (email, issues, Slack), with auth handled by Composio. Needs a Composio API key.",
    install: "claude --plugin-dir ./connect-apps-plugin" },
  { id: "security", name: "Trail of Bits Skills", power: "Power of security analysis", icon: "⛨",
    by: "Trail of Bits", url: "https://github.com/trailofbits/skills",
    desc: "Security research skills for code auditing and testing, from a well-known security firm. Use them to review what your agents build.",
    install: "/plugin marketplace add trailofbits/skills" }
];

window.LEVELS = [
  {
    id: 1, phase: "Learn", powerup: "graphify",
    tag: "RAG", monster: "slime",
    pre: "ServiceNow ", hl: "RAG", post: " done right: secure and accurate",
    desc: "Native RAG with AI Search: semantic indexing, chunking, search profiles, and user criteria and ACLs so agents never leak restricted knowledge.",
    videoId: "aHZj6dDN1Fk",
    questions: [
      { q: "What does RAG add to an AI agent's answer?",
        options: ["A bigger model", "Relevant knowledge retrieved before it answers", "Faster typing", "A new UI theme"],
        answer: 1, hint: "Retrieval-Augmented Generation: fetch the right knowledge first, then answer from it." },
      { q: "Why split knowledge articles into chunks before indexing?",
        options: ["To save licence costs", "So search returns focused passages the model can use", "To hide them from users", "Chunking is not needed"],
        answer: 1, hint: "Smaller, focused pieces retrieve more accurately than whole articles." },
      { q: "What does semantic indexing let AI Search do?",
        options: ["Match on meaning, not just exact keywords", "Translate the UI", "Delete old articles", "Speed up the instance"],
        answer: 0, hint: "Semantic search understands what the question means." },
      { q: "How do you stop an agent retrieving knowledge a user shouldn't see?",
        options: ["Ask the model to be careful", "Enforce user criteria and ACLs on what search returns", "Remove all restricted articles", "Use a public instance"],
        answer: 1, hint: "Security is enforced at retrieval: users only get what they can already read." },
      { q: "What do you configure in a search profile?",
        options: ["The user's password", "Which sources are searched and how results come back", "The video player", "Email templates"],
        answer: 1, hint: "A search profile ties sources and search behaviour together." }
    ],
    skill: { name: "Secure RAG", file: "skills/secure-rag.md", builds: "Native RAG on AI Search that respects user criteria and ACLs" }
  },
  {
    id: 2, phase: "Learn", powerup: "superpowers",
    tag: "SDK", monster: "bat",
    pre: "ServiceNow ", hl: "SDK", post: " setup for every coding agent",
    desc: "A zero-assumptions local setup with VS Code, Node.js and the SDK, then official AI skills to build, secure and deploy an AI Agent Management app.",
    videoId: "DUTutpMFGWs",
    questions: [
      { q: "Which tools make up the local development setup?",
        options: ["Excel and Outlook", "VS Code, Node.js and the ServiceNow SDK", "Only a web browser", "Photoshop and Figma"],
        answer: 1, hint: "An editor, a runtime and the SDK itself." },
      { q: "What do the official ServiceNow AI skills give your coding agent?",
        options: ["Platform know-how to build ServiceNow apps the right way", "Free instances", "Admin rights", "A faster laptop"],
        answer: 0, hint: "Skills teach the agent how to work with the platform and SDK." },
      { q: "Which coding agents does the setup work with?",
        options: ["Only Claude Code", "Claude Code, GitHub Copilot, Cursor and Windsurf", "None of them", "Only ChatGPT"],
        answer: 1, hint: "The same SDK setup serves several coding agents." },
      { q: "How was the AI Agent Management app secured?",
        options: ["With a shared password", "With ACLs", "It wasn't", "By hiding the menu"],
        answer: 1, hint: "Access control lists decide who can read and write." },
      { q: "How does the app get onto your instance?",
        options: ["Copy and paste each record", "Build and deploy it with the SDK", "Email it to an admin", "Export a PDF"],
        answer: 1, hint: "The SDK builds the app from source and deploys it." }
    ],
    skill: { name: "SDK Dev Setup", file: "skills/sdk-dev-setup.md", builds: "A local SDK setup and a secured AI Agent Management app" }
  },
  {
    id: 3, phase: "Learn", powerup: "servicenow-mcp",
    tag: "MCP", monster: "skull",
    pre: "Connect Claude agents to ServiceNow ", hl: "MCP", post: "",
    desc: "Architecture and live demo: MCP hosts, clients and servers, the capability handshake, tool execution and enterprise authentication.",
    videoId: "irP6hd_uW88",
    questions: [
      { q: "In MCP, what is the host?",
        options: ["The ServiceNow database", "The AI app the user works in, like Claude Desktop", "A DNS server", "The YouTube player"],
        answer: 1, hint: "The host is the app that runs MCP clients." },
      { q: "What does an MCP server expose to the agent?",
        options: ["Tools and data it can use", "A new language model", "Screen recordings", "Billing data"],
        answer: 0, hint: "Servers offer capabilities such as tools." },
      { q: "What happens in the capability handshake?",
        options: ["The user types a password", "Client and server agree on protocol version and what each supports", "The instance restarts", "Nothing"],
        answer: 1, hint: "It happens when the connection starts." },
      { q: "When the model decides to use a tool, who calls ServiceNow?",
        options: ["The model directly", "The MCP server, after the client sends the tool call", "The browser", "Nobody"],
        answer: 1, hint: "Host → client → server → ServiceNow API." },
      { q: "Why use enterprise authentication such as OAuth?",
        options: ["So the agent acts with the user's own identity and permissions", "To make it slower", "To skip security", "It's only for logging"],
        answer: 0, hint: "The agent should never have more access than the user." }
    ],
    skill: { name: "Connect MCP", file: "skills/connect-mcp.md", builds: "Claude connected to your ServiceNow instance through MCP" }
  },
  {
    id: 4, phase: "Explore",
    tag: "AIUX · Part 1", monster: "ghost",
    pre: "", hl: "AIUX", post: " course: setup",
    desc: "Instance prerequisites, the LUX Lab VS Code extension, connecting to a developer instance, scaffolding a starter project and running it locally.",
    videoId: "2ZlCQjZm24g",
    questions: [
      { q: "What should you check first?",
        options: ["The instance prerequisites", "Your YouTube subscriptions", "The production change calendar", "Nothing"],
        answer: 0, hint: "Make sure the instance is ready before installing anything." },
      { q: "Which extension do you install in VS Code?",
        options: ["LUX Lab", "Prettier only", "A theme pack", "None"],
        answer: 0, hint: "The LUX Lab extension drives the AIUX workflow." },
      { q: "Which instance do you connect to for the course?",
        options: ["Production", "A developer instance", "A colleague's laptop", "Any public site"],
        answer: 1, hint: "Build and learn on a developer instance." },
      { q: "What does scaffolding give you?",
        options: ["A finished product", "A starter project to build on", "A database backup", "A licence key"],
        answer: 1, hint: "A ready-made project structure." },
      { q: "How do you see the starter project working?",
        options: ["Wait for a release", "Run it locally", "Print it", "Email it"],
        answer: 1, hint: "The last step of setup is running it." }
    ],
    skill: { name: "AIUX Setup", file: "skills/aiux-setup.md", builds: "An AIUX starter project running locally" }
  },
  {
    id: 5, phase: "Explore",
    tag: "AIUX · Part 2", monster: "slime",
    pre: "", hl: "AIUX", post: " course: build an experience page",
    desc: "Build an AIUX page from scratch: how it maps to Service Portal, @customElement, Tailwind CSS and DaisyUI, i18n, and sidebar navigation.",
    videoId: "cVMBqYo0A3o",
    questions: [
      { q: "What do AIUX pages map to on the platform?",
        options: ["Service Portal", "Email notifications", "Scheduled jobs", "Update sets"],
        answer: 0, hint: "The page lives on top of Service Portal." },
      { q: "What does the @customElement decorator do?",
        options: ["Registers the class as a web component with a tag name", "Deletes the element", "Adds a database table", "Sets the page colour"],
        answer: 0, hint: "It turns a class into an HTML element you can use." },
      { q: "Which tools style the page?",
        options: ["Tailwind CSS and DaisyUI", "Only inline Word styles", "Flash", "None"],
        answer: 0, hint: "A utility CSS framework plus a component library on top." },
      { q: "What is i18n for?",
        options: ["Speed", "Showing the page's text in different languages", "Security", "Logging"],
        answer: 1, hint: "Internationalization: i, then 18 letters, then n." },
      { q: "How do users reach the new page?",
        options: ["They guess the URL", "You register it in the sidebar navigation", "It appears in email", "They can't"],
        answer: 1, hint: "Add it to the navigation." }
    ],
    skill: { name: "AIUX Experience Page", file: "skills/aiux-experience-page.md", builds: "A custom AIUX experience page in the sidebar" }
  },
  {
    id: 6, phase: "Explore",
    tag: "AIUX · Part 3", monster: "bat",
    pre: "", hl: "AIUX", post: " course: build a Lit.js widget",
    desc: "Reusable AIUX web components with Lit.js: AI metadata decorators like @name and @server, static properties, fallback data and Shadow DOM styles.",
    videoId: "Z6BR1xqPh3A",
    questions: [
      { q: "What is Lit.js used for here?",
        options: ["Building reusable web components", "Training models", "Writing SQL", "Sending email"],
        answer: 0, hint: "Lit is a small library for web components." },
      { q: "What do AI metadata decorators such as @name and @server describe?",
        options: ["The widget, so the platform and AI know what it is and what it calls", "The user's password", "The video", "Nothing useful"],
        answer: 0, hint: "Metadata makes the widget understandable, including in chat." },
      { q: "Why does the widget have fallback data?",
        options: ["So it still shows something sensible before live data is connected", "To hide errors forever", "To slow it down", "For billing"],
        answer: 0, hint: "Live data comes in Part 4." },
      { q: "What does the Shadow DOM do for the widget's CSS?",
        options: ["Scopes it so styles don't leak in or out", "Deletes it", "Makes it global", "Nothing"],
        answer: 0, hint: "Encapsulated styles." },
      { q: "What are static properties used for?",
        options: ["Declaring the properties the widget accepts and reacts to", "Storing passwords", "Setting the instance URL", "Nothing"],
        answer: 0, hint: "They define the widget's inputs." }
    ],
    skill: { name: "AIUX Lit Widget", file: "skills/aiux-lit-widget.md", builds: "A reusable Lit.js widget for AIUX" }
  },
  {
    id: 7, phase: "Explore", powerup: "anthropic-skills",
    tag: "AIUX · Part 4", monster: "skull",
    pre: "", hl: "AIUX", post: " course: connect to the server",
    desc: "Connect the Lit.js widget to a ServiceNow server script, fetch live records securely with GlideRecordSecure and GlideDateTime, and embed it in a page.",
    videoId: "IeOlcPzmIVQ",
    questions: [
      { q: "Where does the widget get its live data?",
        options: ["A server script on the instance", "A hard-coded list", "A spreadsheet", "The browser cache"],
        answer: 0, hint: "The widget talks to backend code on ServiceNow." },
      { q: "Why use GlideRecordSecure instead of GlideRecord?",
        options: ["It is faster", "It enforces ACLs for the current user", "It skips security", "It only reads one row"],
        answer: 1, hint: "Secure means access controls are checked." },
      { q: "What is GlideDateTime used for?",
        options: ["Working with dates and times", "Sending email", "Rendering CSS", "Hashing passwords"],
        answer: 0, hint: "The name says it." },
      { q: "A user lacks read access to some records. With GlideRecordSecure they…",
        options: ["See them anyway", "Don't get them back", "Crash the page", "Get admin rights"],
        answer: 1, hint: "ACLs filter what the query returns." },
      { q: "What is the last step?",
        options: ["Delete the widget", "Embed the live widget in the experience page", "Uninstall LUX Lab", "Nothing"],
        answer: 1, hint: "Put it where users will see it." }
    ],
    skill: { name: "AIUX Server Connect", file: "skills/aiux-server-connect.md", builds: "A live widget backed by a secure server script" }
  },
  {
    id: 8, phase: "Explore",
    tag: "LUX Lab", monster: "ghost",
    pre: "", hl: "LUX Lab", post: ": multi-agent portals",
    desc: "The standalone LUX Lab desktop app with Claude, Gemini, Codex or Ollama, and two multi-agent demos that validate plans against budget and timeline.",
    videoId: "jDap5-uh194",
    questions: [
      { q: "What is LUX Lab in this video?",
        options: ["A standalone desktop app for building AI-native portals", "A ServiceNow table", "A YouTube plugin", "A database"],
        answer: 0, hint: "It runs on its own, outside VS Code." },
      { q: "Which models can LUX Lab work with?",
        options: ["Only one model", "Claude, Gemini, Codex or local Ollama models", "None", "Only image models"],
        answer: 1, hint: "Cloud models or a local one." },
      { q: "Which two multi-agent demos are shown?",
        options: ["A chess bot and a weather app", "An AI Trip Planner and an Enterprise PMO Resource Scheduler", "A calculator and a clock", "None"],
        answer: 1, hint: "One personal, one enterprise." },
      { q: "What do the agents check plans against?",
        options: ["Hard budget and timeline constraints", "Font sizes", "Nothing", "Social media likes"],
        answer: 0, hint: "Plans must fit the money and the dates." },
      { q: "Why use several agents instead of one?",
        options: ["They check each other's work and iterate", "It's cheaper", "One agent can't type", "No reason"],
        answer: 0, hint: "One plans, another validates, and they loop." }
    ],
    skill: { name: "LUX Lab Portal", file: "skills/lux-lab-portal.md", builds: "A multi-agent portal that validates its own plans" }
  },
  {
    id: 9, phase: "Execute", powerup: "connect-apps",
    tag: "MCP Gateway", monster: "bat",
    pre: "MCP App quick setup with the ", hl: "MCP Gateway", post: "",
    desc: "Run the open-source ServiceNow MCP Gateway with npx, set up an OAuth public client with PKCE, connect Claude Desktop and approve changes from chat.",
    videoId: "0INPpNzyJn0",
    questions: [
      { q: "How do you run the ServiceNow MCP Gateway locally?",
        options: ["With npx", "By buying a server", "Inside Excel", "You can't"],
        answer: 0, hint: "One npx command starts it." },
      { q: "Which kind of OAuth client do you set up in ServiceNow?",
        options: ["A public client with PKCE", "No client", "A shared admin account", "Basic auth only"],
        answer: 0, hint: "Public client, plus PKCE." },
      { q: "Why does a public client use PKCE?",
        options: ["It can't keep a client secret safe, so PKCE protects the login flow", "To make tokens last forever", "For styling", "To skip login"],
        answer: 0, hint: "PKCE protects the authorization code without a secret." },
      { q: "Which AI app is connected to the gateway?",
        options: ["Claude Desktop", "Notepad", "Paint", "None"],
        answer: 0, hint: "The desktop chat app." },
      { q: "What do you approve straight from the chat?",
        options: ["ServiceNow change requests", "Holiday leave", "Invoices", "Nothing"],
        answer: 0, hint: "Change approvals without opening ServiceNow." }
    ],
    skill: { name: "MCP Gateway Setup", file: "skills/mcp-gateway-setup.md", builds: "The MCP Gateway running locally with OAuth and PKCE" }
  },
  {
    id: 10, phase: "Execute", powerup: "security",
    tag: "Final boss · MCP Apps", monster: "boss", boss: true,
    pre: "Automate ServiceNow without the UI using ", hl: "MCP Apps", post: "",
    desc: "Interactive, sandboxed HTML apps inside Claude Desktop and Claude Code: pre-filled change forms, live incident charts and human-in-the-loop approvals.",
    videoId: "dRBy5IBVDEo",
    questions: [
      { q: "What is an MCP App?",
        options: ["An interactive, sandboxed HTML interface rendered inside the AI chat", "A mobile app store", "A ServiceNow plugin licence", "A video codec"],
        answer: 0, hint: "UI that lives inside the conversation." },
      { q: "Where do MCP Apps render in the tutorial?",
        options: ["Claude Desktop and Claude Code", "Only in ServiceNow", "In email", "On a printer"],
        answer: 0, hint: "The AI chat clients." },
      { q: "Which of these is shown as an MCP App?",
        options: ["A pre-filled change request form", "A spreadsheet macro", "A desktop wallpaper", "A PDF invoice"],
        answer: 0, hint: "Forms, charts and approvals." },
      { q: "What does human-in-the-loop approval mean here?",
        options: ["The user confirms in chat before the change goes through", "Nobody approves anything", "The AI approves itself", "Approvals happen by email only"],
        answer: 0, hint: "A person stays in control of the action." },
      { q: "What does per-user security guarantee?",
        options: ["Each person acts with their own ServiceNow permissions", "Everyone shares an admin account", "Security is turned off in chat", "Only admins can use it"],
        answer: 0, hint: "The gateway acts as the signed-in user." }
    ],
    skill: { name: "MCP Apps Headless", file: "skills/mcp-apps-headless.md", builds: "Headless ServiceNow workflows with MCP Apps in chat" }
  }
];
