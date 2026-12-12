/*
 * ServiceNow AI Dungeon: all level content lives here.
 * Swap a video, question or skill by editing this file only.
 *
 * PLACEHOLDERS: levels 6-10 reuse the first five videos until the real
 * ones are chosen. Questions, hints and timestamps are drafts: check each
 * one against its video before launch.
 */
window.GAME_CONFIG = {
  channelUrl: "https://www.youtube.com/@aibytusharm",
  // Set to the repo URL once it exists, e.g. "https://github.com/<you>/ai-dungeon",
  // so chest buttons open skill files on GitHub. Empty = link to the file on this site.
  repoUrl: "https://github.com/yvain13/ai_dungeon",
  watchThreshold: 0.9,   // share of the video that must actually be played
  levelsPerClear: 10,    // hero levels gained per cleared dungeon level
  projectBonus: 10       // hero levels for shipping a project
};

window.LEVELS = [
  {
    id: 1,
    room: "The Gate",
    title: "ServiceNow MCP deep dive",
    promise: "How AI agents connect to ServiceNow",
    videoId: "irP6hd_uW88",
    monster: "slime",
    questions: [
      { q: "What does an MCP server give an AI agent?",
        options: ["A faster model", "Tools, resources and prompts it can use", "A new database", "A UI theme"],
        answer: 1, hint: "Servers expose capabilities the agent can call.", timestamp: 60 },
      { q: "In MCP, which side discovers and calls the tools?",
        options: ["The client inside the AI host app", "The ServiceNow instance", "The browser cache", "GitHub"],
        answer: 0, hint: "Host apps run an MCP client that talks to servers.", timestamp: 120 },
      { q: "Which message format does MCP use under the hood?",
        options: ["SOAP", "GraphQL", "JSON-RPC 2.0", "CSV"],
        answer: 2, hint: "Requests and responses are JSON-RPC messages.", timestamp: 180 },
      { q: "Which two transports does MCP commonly use?",
        options: ["FTP and SMTP", "stdio and streamable HTTP", "Bluetooth and USB", "SSH and Telnet"],
        answer: 1, hint: "Local servers use stdio, remote ones use HTTP.", timestamp: 240 },
      { q: "What should control what the agent can do on your instance?",
        options: ["Nothing, agents are trusted", "The model's temperature", "The user's roles and ACLs behind the connection", "The video quality"],
        answer: 2, hint: "The connected user's permissions still apply.", timestamp: 300 }
    ],
    skill: { name: "Connect MCP", file: "skills/connect-mcp.md", builds: "An agent connected to your PDI through MCP" }
  },
  {
    id: 2,
    room: "The Chat Chamber",
    title: "MCP Apps: ServiceNow without the UI",
    promise: "Interactive ServiceNow forms inside the chat",
    videoId: "dRBy5IBVDEo",
    monster: "bat",
    questions: [
      { q: "What does an MCP App add on top of plain MCP tools?",
        options: ["A paid licence", "Interactive UI rendered inside the chat", "A new programming language", "Offline mode"],
        answer: 1, hint: "Tools can return UI, not just text.", timestamp: 60 },
      { q: "Where does an MCP App's UI run?",
        options: ["In a sandboxed frame in the host", "Directly on the ServiceNow node", "In the GPU", "In a terminal only"],
        answer: 0, hint: "The host renders it in a sandbox for safety.", timestamp: 120 },
      { q: "What happens when the user submits the in-chat form?",
        options: ["Nothing is saved", "An email is printed", "The data goes back through a tool call to ServiceNow", "The chat restarts"],
        answer: 2, hint: "The UI calls back into the server's tools.", timestamp: 180 },
      { q: "Main benefit for a ServiceNow user?",
        options: ["They never need an account", "They finish the task without leaving the chat", "Reports get bigger", "It replaces ACLs"],
        answer: 1, hint: "The point is: ServiceNow without opening the UI.", timestamp: 240 },
      { q: "What should a form inside chat still respect?",
        options: ["Only the model's opinion", "Mandatory fields and data validation", "Screen brightness", "Nothing"],
        answer: 1, hint: "Same data rules as the platform form.", timestamp: 300 }
    ],
    skill: { name: "MCP App Form", file: "skills/mcp-app-form.md", builds: "An interactive ServiceNow form inside chat" }
  },
  {
    id: 3,
    room: "The Forge",
    title: "AI agents with Claude Code + ServiceNow SDK",
    promise: "Build an incident investigation agent as code",
    videoId: "dkcdbaifMsU",
    monster: "skull",
    questions: [
      { q: "What is the ServiceNow SDK used for?",
        options: ["Editing videos", "Building ServiceNow apps as source code", "Hosting websites", "Running SQL only"],
        answer: 1, hint: "Apps become files you can version and review.", timestamp: 60 },
      { q: "Which language does ServiceNow Fluent use?",
        options: ["TypeScript", "COBOL", "Rust", "Visual Basic"],
        answer: 0, hint: "Fluent is a TypeScript-based way to define metadata.", timestamp: 120 },
      { q: "Which command deploys the built app to your instance?",
        options: ["now-sdk delete", "now-sdk install", "git clone", "npm uninstall"],
        answer: 1, hint: "Build first, then install to the instance.", timestamp: 180 },
      { q: "What does Claude Code do in this workflow?",
        options: ["Hosts the instance", "Writes and edits the app's code from your instructions", "Replaces the SDK", "Licenses ServiceNow"],
        answer: 1, hint: "The coding agent writes the files, the SDK deploys them.", timestamp: 240 },
      { q: "What should an incident investigation agent do first?",
        options: ["Close the incident", "Gather context: related CIs, changes and similar incidents", "Email the CEO", "Delete logs"],
        answer: 1, hint: "Investigate before acting.", timestamp: 300 }
    ],
    skill: { name: "SDK Incident Agent", file: "skills/sdk-incident-agent.md", builds: "An incident investigation agent built with the SDK" }
  },
  {
    id: 4,
    room: "The Hall of Portals",
    title: "LUX Lab: multi-agent portals",
    promise: "Several agents behind one portal",
    videoId: "jDap5-uh194",
    monster: "ghost",
    questions: [
      { q: "Why split work across several agents?",
        options: ["It looks cooler", "Each agent can focus on one job with its own tools", "To use more licences", "Agents can't share data"],
        answer: 1, hint: "Specialists beat one agent doing everything.", timestamp: 60 },
      { q: "What does an orchestrator agent do?",
        options: ["Routes each request to the right specialist", "Stores videos", "Draws the UI", "Resets passwords only"],
        answer: 0, hint: "It decides who handles what.", timestamp: 120 },
      { q: "What is the portal's job in this setup?",
        options: ["Train the model", "Give users one front door to all the agents", "Replace the CMDB", "Run backups"],
        answer: 1, hint: "One experience, many agents behind it.", timestamp: 180 },
      { q: "What must stay consistent across agents?",
        options: ["Their font", "Security, context and the user's identity", "Their names", "Nothing"],
        answer: 1, hint: "Who the user is follows them across agents.", timestamp: 240 },
      { q: "A good first step when scaffolding the portal?",
        options: ["Build all agents at once", "Start with one agent and one clear use case", "Skip testing", "Ship to prod"],
        answer: 1, hint: "Scaffold small, then add agents.", timestamp: 300 }
    ],
    skill: { name: "LUX Portal", file: "skills/lux-portal.md", builds: "A scaffolded multi-agent portal" }
  },
  {
    id: 5,
    room: "The Workshop",
    title: "AIUX/LUX course, Part 1: Setup",
    promise: "Set up an AIUX project end to end",
    videoId: "2ZlCQjZm24g",
    monster: "slime",
    questions: [
      { q: "What do you need before starting the project?",
        options: ["A personal developer instance (PDI) and admin access", "A production instance", "A paid plugin store", "Nothing at all"],
        answer: 0, hint: "Build on a PDI, never prod.", timestamp: 60 },
      { q: "Why keep the project in source control?",
        options: ["It's required by YouTube", "To track, review and roll back changes", "To make it slower", "To hide it"],
        answer: 1, hint: "Git gives history and review.", timestamp: 120 },
      { q: "Where should credentials for your instance live?",
        options: ["Hard-coded in the source", "In a local config or secret store, not in git", "In the README", "In a public gist"],
        answer: 1, hint: "Never commit secrets.", timestamp: 180 },
      { q: "How do you check the setup works?",
        options: ["Deploy a tiny change and see it on the instance", "Wait a week", "Ask a colleague to guess", "Reinstall the OS"],
        answer: 0, hint: "Prove the loop with something small.", timestamp: 240 },
      { q: "What makes a good AIUX experience?",
        options: ["Hiding what the AI did", "Clear feedback on what the AI did and why", "Lots of popups", "No undo"],
        answer: 1, hint: "Users should see and trust the AI's actions.", timestamp: 300 }
    ],
    skill: { name: "AIUX Setup", file: "skills/aiux-setup.md", builds: "An AIUX project set up end to end" }
  },
  {
    id: 6,
    room: "The Library",
    title: "Building ServiceNow apps with Claude Code",
    promise: "Ship a scoped app with a coding agent",
    videoId: "irP6hd_uW88",
    placeholder: true,
    monster: "bat",
    questions: [
      { q: "What is a CLAUDE.md file for?",
        options: ["Billing", "Project instructions and context for the coding agent", "Storing passwords", "Video subtitles"],
        answer: 1, hint: "It tells the agent how your project works.", timestamp: 60 },
      { q: "Why work in a scoped app?",
        options: ["It isolates your app's code and data", "It's faster to type", "It removes ACLs", "It's required for videos"],
        answer: 0, hint: "Scope keeps your app separate from global.", timestamp: 120 },
      { q: "Before accepting agent-written code you should…",
        options: ["Merge immediately", "Review the diff and test on your PDI", "Delete the tests", "Turn off logging"],
        answer: 1, hint: "You own the code the agent writes.", timestamp: 180 },
      { q: "Best way to ask the agent for a big feature?",
        options: ["One vague sentence", "Plan first, then build in small steps", "Ask for everything at once", "Don't describe it"],
        answer: 1, hint: "Plan, then iterate.", timestamp: 240 },
      { q: "What helps the agent fix its own mistakes?",
        options: ["Build and test output it can read", "Closing the terminal", "Larger fonts", "Less context"],
        answer: 0, hint: "Feedback loops let the agent self-correct.", timestamp: 300 }
    ],
    skill: { name: "SDK App", file: "skills/sdk-app.md", builds: "A scoped ServiceNow app built with Claude Code" }
  },
  {
    id: 7,
    room: "The Crypt of Servers",
    title: "MCP server course",
    promise: "Write your own MCP server for ServiceNow",
    videoId: "dRBy5IBVDEo",
    placeholder: true,
    monster: "skull",
    questions: [
      { q: "What three things define an MCP tool?",
        options: ["Name, description and input schema", "Colour, size and font", "URL, port and IP", "Owner, date and price"],
        answer: 0, hint: "The agent reads these to decide when to call it.", timestamp: 60 },
      { q: "Which request lists a server's tools?",
        options: ["tools/list", "GET /index.html", "list_all_things", "SELECT * FROM tools"],
        answer: 0, hint: "The client asks the server what it offers.", timestamp: 120 },
      { q: "Why does a tool's description matter so much?",
        options: ["It's shown in ads", "The model uses it to choose the right tool", "It sets the timeout", "It doesn't matter"],
        answer: 1, hint: "Descriptions are prompts for the model.", timestamp: 180 },
      { q: "How should the server call ServiceNow?",
        options: ["Screen scraping", "Through the REST APIs with a properly scoped account", "By emailing admins", "With the admin password in code"],
        answer: 1, hint: "Use the APIs and least-privilege credentials.", timestamp: 240 },
      { q: "What should a tool return on failure?",
        options: ["A clear error the model can understand", "Nothing", "A crash", "A random record"],
        answer: 0, hint: "Good errors let the agent recover.", timestamp: 300 }
    ],
    skill: { name: "MCP Server", file: "skills/mcp-server.md", builds: "Your own MCP server for ServiceNow" }
  },
  {
    id: 8,
    room: "The Pipeline",
    title: "CI/CD with the ServiceNow SDK",
    promise: "Build and deploy apps automatically",
    videoId: "dkcdbaifMsU",
    placeholder: true,
    monster: "ghost",
    questions: [
      { q: "What does CI do on every change?",
        options: ["Builds and tests the app automatically", "Deletes the branch", "Emails the code", "Nothing"],
        answer: 0, hint: "Continuous integration catches breaks early.", timestamp: 60 },
      { q: "Where do instance credentials go in a pipeline?",
        options: ["In the repo", "In the pipeline's secret store", "In the commit message", "In a comment"],
        answer: 1, hint: "Pipelines have encrypted secrets for this.", timestamp: 120 },
      { q: "Safe deploy order?",
        options: ["Prod first", "Dev → test → prod", "Random", "Only prod"],
        answer: 1, hint: "Promote through environments.", timestamp: 180 },
      { q: "Why build in the pipeline, not on a laptop?",
        options: ["Laptops are slow", "Repeatable builds from the same clean source", "It's cheaper", "No reason"],
        answer: 1, hint: "Same input, same output, every time.", timestamp: 240 },
      { q: "If a deploy breaks test, you should…",
        options: ["Push to prod anyway", "Stop, fix and re-run the pipeline", "Delete test", "Ignore it"],
        answer: 1, hint: "A failing stage blocks promotion.", timestamp: 300 }
    ],
    skill: { name: "SDK CI/CD", file: "skills/sdk-cicd.md", builds: "A CI/CD pipeline for an SDK app" }
  },
  {
    id: 9,
    room: "The Warded Vault",
    title: "ServiceNow AI security deep dive",
    promise: "Guardrails for agents on your instance",
    videoId: "jDap5-uh194",
    placeholder: true,
    monster: "bat",
    questions: [
      { q: "What is prompt injection?",
        options: ["A faster prompt", "Untrusted text trying to give the agent new instructions", "A database index", "A UI bug"],
        answer: 1, hint: "Data pretending to be instructions.", timestamp: 60 },
      { q: "Which account should an agent use?",
        options: ["System admin", "A least-privilege account with only needed roles", "A shared login", "Any account"],
        answer: 1, hint: "Least privilege limits damage.", timestamp: 120 },
      { q: "When should a human approve an action?",
        options: ["Never", "For risky or irreversible changes", "Only on Fridays", "For every read"],
        answer: 1, hint: "Human in the loop for high-impact steps.", timestamp: 180 },
      { q: "Why log agent actions?",
        options: ["For an audit trail of what was done and why", "To slow it down", "For decoration", "It's not needed"],
        answer: 0, hint: "You need to see what happened later.", timestamp: 240 },
      { q: "Where should secrets never appear?",
        options: ["In a vault", "In prompts, logs or chat transcripts", "In the secret store", "In encrypted config"],
        answer: 1, hint: "Anything in context can leak.", timestamp: 300 }
    ],
    skill: { name: "AI Guardrails", file: "skills/ai-guardrails.md", builds: "Guardrails for agents on your instance" }
  },
  {
    id: 10,
    room: "The Boss Lair",
    title: "Final boss: the full AI build",
    promise: "Everything from levels 1 to 9, end to end",
    videoId: "2ZlCQjZm24g",
    placeholder: true,
    boss: true,
    monster: "boss",
    questions: [
      { q: "An agent needs to read incidents from your PDI. First step?",
        options: ["Give it the admin password", "Connect it through an MCP server with a scoped account", "Export a CSV weekly", "Screen-share"],
        answer: 1, hint: "Level 1: connect through MCP.", timestamp: 60 },
      { q: "Users want to raise a request without leaving chat. Use…",
        options: ["An MCP App form", "A PDF", "A phone call", "A new instance"],
        answer: 0, hint: "Level 2: forms inside chat.", timestamp: 120 },
      { q: "You want the app versioned and reviewable. Build it with…",
        options: ["Only the UI", "The ServiceNow SDK in git", "Sticky notes", "Update sets emailed around"],
        answer: 1, hint: "Level 3: apps as code.", timestamp: 180 },
      { q: "Three agents, one front door. That's a…",
        options: ["Multi-agent portal", "Spreadsheet", "Single script", "Cron job"],
        answer: 0, hint: "Level 4: portals with an orchestrator.", timestamp: 240 },
      { q: "Before going live, the agent should have…",
        options: ["No limits", "Least privilege, human approval for risky steps and audit logs", "Admin rights", "A bigger model only"],
        answer: 1, hint: "Level 9: guardrails.", timestamp: 300 }
    ],
    skill: { name: "AI FDE Playbook", file: "skills/ai-fde-playbook.md", builds: "The full AI build on ServiceNow, end to end" }
  }
];
