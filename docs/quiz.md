# ServiceNow + AI: 12-Video Quiz

60 short concept questions, 5 per video. Each one checks a single idea from the video.

This file is the source for the game's quizzes. After editing it, run `python3 tools/build_quiz.py` to update `data/levels.js`.

Format per question: `### Question N`, the question, four `* A)`–`* D)` options, `Correct Answer: X`, `Explanation: ...`.

Style rules (the build script checks the first two):
- The correct answer is never the longest option. Keep all four options about the same length.
- Spread correct answers across A, B, C and D.
- One idea per question, short stem, plain words, no trick wording.
- Wrong options should sound reasonable to someone who skipped the video.
- One-line explanation that teaches the concept.

## Video 1: ServiceNow RAG Done Right: 100% Secure & Accurate

Link: http://www.youtube.com/watch?v=aHZj6dDN1Fk

### Question 1

What does RAG add before the AI writes its answer?

* A) A bigger, more capable model
* B) Relevant passages from your own knowledge
* C) Your full chat history from past sessions
* D) A fine-tuned copy of the model on your data

Correct Answer: B

Explanation: RAG retrieves the most relevant passages from your knowledge first, then the model answers from them.

### Question 2

Why split long articles into overlapping chunks?

* A) To keep the index small and cheap to store
* B) So each chunk fits in one database row
* C) So duplicate articles get merged into one
* D) So an answer isn't cut off at a chunk edge

Correct Answer: D

Explanation: Overlap keeps a step or explanation together even when it falls across two chunks.

### Question 3

A user asks about an article they can't open. What does the agent return?

* A) Nothing, ACLs and user criteria still apply
* B) The agent answers, since the AI runs as admin
* C) It shows a summary but hides the full article
* D) It answers and logs a security warning

Correct Answer: A

Explanation: Secure RAG only retrieves what the asking user could open in the platform themselves.

### Question 4

What does a minimum similarity threshold do?

* A) Sets how creative the model's wording is
* B) Limits how many articles get indexed
* C) Drops weak matches before the AI sees them
* D) Blocks questions that contain sensitive words

Correct Answer: C

Explanation: Low-scoring passages never reach the model, so it says "I don't know" instead of guessing.

### Question 5

Which question is a bad fit for RAG?

* A) How do I reset my VPN token?
* B) How many P1 incidents were opened last month?
* C) What does our laptop refresh policy say?
* D) Which form should I use to request travel approval?

Correct Answer: B

Explanation: Exact counts need a database query. RAG finds relevant text, it does not total up records.

## Video 2: ServiceNow SDK Setup for Claude Code, GitHub Copilot, Cursor & Windsurf - Part 1

Link: http://www.youtube.com/watch?v=DUTutpMFGWs

### Question 6

What do the SDK's bundled agent skills give your coding agent?

* A) Access to a larger, faster model
* B) Permission to deploy without review
* C) Current Fluent APIs, so it guesses less
* D) A live copy of every app on your instance

Correct Answer: C

Explanation: The skills teach the agent the current Fluent APIs and project conventions, so it writes code that actually builds.

### Question 7

In a Fluent project, what is `index.now.ts` for?

* A) The entry point that exports what gets built
* B) The file that stores instance login details
* C) The config that picks which instance to deploy to
* D) The place where unit tests are defined

Correct Answer: A

Explanation: Anything not reachable from the entry file is not part of the build, so it never deploys.

### Question 8

Two agents built the same app. Why review the generated files, not just the demo?

* A) The demo runs on fake data, not the real app
* B) Generated files are deleted after deploy
* C) Agents name files in a way the build rejects
* D) Code can grant too much access yet still run

Correct Answer: D

Explanation: Code can compile and demo well while granting too much access. Reading the output catches it.

### Question 9

Why does every SDK app need its own scope?

* A) The scope decides which users can install it
* B) Two apps sharing one can overwrite each other
* C) Scopes control which instance the app deploys to
* D) Only scoped apps can be built with the SDK

Correct Answer: B

Explanation: The scope is the app's namespace. A shared one mixes up and overwrites metadata.

### Question 10

What is the big win of building ServiceNow apps as code?

* A) You get Git history, code review and CI
* B) Apps run faster once they are compiled
* C) You can skip testing on a dev instance
* D) Changes go live without any deploy step

Correct Answer: A

Explanation: Metadata as code gets version history, pull requests and automated checks.

## Video 3: Deep Dive: Connect Claude AI Agents to ServiceNow MCP | Demo + Architecture

Link: http://www.youtube.com/watch?v=irP6hd_uW88

### Question 11

In MCP, which part actually exposes tools like "create incident"?

* A) The host app
* B) The MCP client
* C) The language model
* D) The MCP server

Correct Answer: D

Explanation: The host runs the AI, a client keeps the connection, and the server offers the tools.

### Question 12

Why use a bridge like `mcp-remote`?

* A) It speeds up responses from the server
* B) It links a local-only client to a remote server
* C) It turns the server's tools into plain REST endpoints
* D) It stores the OAuth token for the server

Correct Answer: B

Explanation: Some clients only speak `stdio` to a local process. The bridge relays that to a remote HTTP server.

### Question 13

Right after the MCP handshake, what does the client usually ask first?

* A) For the user's sign-in token
* B) For the server's resource usage
* C) For the list of available tools
* D) For the model the server prefers

Correct Answer: C

Explanation: After `initialize`, the client calls `tools/list` to learn what the server can do.

### Question 14

A new tool is added while a chat is running. How does the client find out?

* A) The server sends a "tools changed" notice
* B) The client polls the server every few seconds
* C) The user has to reconnect the server
* D) The model reads it from the server logs

Correct Answer: A

Explanation: The server sends `tools/list_changed` and the client fetches the list again.

### Question 15

Why does MCP not force one login method?

* A) Auth is handled by the language model
* B) Every MCP server is required to use API keys
* C) Login is done once, when the MCP client is installed
* D) Local and remote servers need different auth

Correct Answer: D

Explanation: A local `stdio` tool and a cloud API have different security needs, so MCP leaves auth to the setup.

## Video 4: ServiceNow AIUX/LUX Full Course: Setup (Part 1/5)

Link: http://www.youtube.com/watch?v=2ZlCQjZm24g

### Question 16

AIUX components are built on which web standard?

* A) Web Components, built with Lit
* B) React components with JSX
* C) Angular modules and services
* D) AngularJS directives, like Service Portal

Correct Answer: A

Explanation: AIUX uses standard Web Components written with Lit, grouped into experiences, pages and widgets.

### Question 17

Running locally without logging in, why do some pages work and others don't?

* A) Pages built with Lit need a newer browser
* B) Local mode only loads the first page in the list
* C) Static pages need no server, data pages do
* D) The dev server blocks pages with images

Correct Answer: C

Explanation: A page that only renders HTML works offline. A page that fetches records needs an instance session.

### Question 18

Why match your Node and SDK versions to the instance?

* A) Newer tools are needed to sign in to the instance
* B) Mismatches can break builds or deploys
* C) The instance rejects code from older editors
* D) Versions decide which features users see

Correct Answer: B

Explanation: The build tools and the instance's APIs move together. A mismatch causes errors that are hard to read.

### Question 19

Why keep the server script separate from the widget's UI code?

* A) So the widget can be styled without a build
* B) So the browser can query tables directly
* C) So the UI code can be written in Java
* D) Data access stays on the server, under ACLs

Correct Answer: D

Explanation: The browser only draws the UI. Record access runs on the server, where security rules apply.

### Question 20

What happens if the AIUX plugin is missing on your instance?

* A) The app deploys but only runs in dev mode
* B) The instance quietly installs the plugin for you
* C) Deploy fails, the platform pieces are missing
* D) The app deploys with the classic UI instead

Correct Answer: C

Explanation: The framework needs platform pieces that the plugin provides. Without them there is nothing to deploy to.

## Video 5: ServiceNow AIUX/LUX Full Course: Build Experience (Part 2/5)

Link: http://www.youtube.com/watch?v=cVMBqYo0A3o

### Question 21

What does `@customElement('my-page')` do?

* A) It imports the component's CSS file
* B) It registers the class as an HTML tag
* C) It adds the page to the app's navigation
* D) It makes the class run on the server

Correct Answer: B

Explanation: It calls `customElements.define()`, so the browser knows what `<my-page>` is.

### Question 22

Why extend `AIUXElement` instead of a plain `HTMLElement`?

* A) Plain elements can't be used in a browser page
* B) It lets the page skip the build step
* C) It is the only way to use Tailwind classes
* D) Rendering and lifecycle come built in

Correct Answer: D

Explanation: The base class gives reactive updates and framework hooks so you don't rebuild them by hand.

### Question 23

Tailwind with DaisyUI: what does DaisyUI add?

* A) Ready-made components like cards and buttons
* B) Utility classes for spacing and layout
* C) A design token system for dark mode only
* D) A JavaScript library for page animations and charts

Correct Answer: A

Explanation: DaisyUI gives themed components. Tailwind's utility classes handle spacing and layout around them.

### Question 24

You created a page file but it is not in the navigation. Why?

* A) New pages need an instance restart first
* B) The file name must match the page title
* C) Pages also need an entry in the routes
* D) Only pages with a widget appear in the menu

Correct Answer: C

Explanation: Routing is configured separately, so you choose which pages users can reach.

### Question 25

Why use `i18n.getMessage()` for UI text?

* A) It loads text faster than plain strings
* B) Text shows in the user's own language
* C) It stops text being read by screen readers
* D) It stores every string in the browser

Correct Answer: B

Explanation: Strings come from the platform's translations, in the user's own language.

## Video 6: ServiceNow AIUX/LUX Full Course: Build Lit.js Widget (Part 3/5)

Link: http://www.youtube.com/watch?v=Z6BR1xqPh3A

### Question 26

What do AI metadata decorators on a widget make possible?

* A) Widgets can run outside the browser
* B) The agent can edit the widget's code
* C) An agent can find the widget and use it in chat
* D) The widget can be built without writing any code

Correct Answer: C

Explanation: The description tells the agent what the widget does, so it can choose and render it in a conversation.

### Question 27

Why give widget properties default values?

* A) The first render runs before data arrives
* B) Defaults make the server script run faster
* C) Lit throws an error on undefined properties
* D) Defaults are needed for translations to work

Correct Answer: A

Explanation: Defaults stop the first render from breaking while the server data is still loading.

### Question 28

What does the `@server` binding save you from?

* A) Writing the HTML template for the widget
* B) Declaring the widget's reactive properties
* C) Registering the widget as a custom element
* D) Writing your own fetch and parsing code

Correct Answer: D

Explanation: It connects the widget to its server script and handles the request and response for you.

### Question 29

How does Shadow DOM help a widget?

* A) It hides the widget until data loads
* B) Styles can't leak in or out of the widget
* C) It renders the widget on the server first
* D) It keeps the widget's data safe from scripts

Correct Answer: B

Explanation: Each widget has its own style boundary, so global CSS and widget CSS don't clash.

### Question 30

In a widget server script, what does `input` hold?

* A) Data the user sent from the widget
* B) Settings the admin gave the widget
* C) The result sent back to the browser
* D) The current user's roles and session

Correct Answer: A

Explanation: `options` is configuration, `input` is what the client sends, and `data` is what goes back.

## Video 7: ServiceNow AIUX/LUX Full Course: Connect to Server (Part 4/5)

Link: http://www.youtube.com/watch?v=IeOlcPzmIVQ

### Question 31

Why use `GlideRecordSecure` in a widget server script?

* A) It runs queries faster on large tables
* B) It encrypts the records it sends to the browser
* C) It is required to read records in scoped apps
* D) It enforces ACLs for the current user

Correct Answer: D

Explanation: Plain `GlideRecord` in server code skips ACLs. The secure version applies them.

### Question 32

Why call `getValue()` before putting a field into `data`?

* A) It makes the field read-only for the user
* B) It copies the value, not a live reference
* C) It returns the field's label in the user's language
* D) It checks the user can see that field

Correct Answer: B

Explanation: A `GlideElement` points at a server object that changes as the loop moves. Copy the plain value.

### Question 33

Why format dates on the server with `GlideDateTime`?

* A) Browsers can't parse ServiceNow date strings
* B) It stores dates in UTC for every user
* C) Dates match each user's time zone and format
* D) It makes dates sort correctly in every list view

Correct Answer: C

Explanation: The display value matches the user's own ServiceNow settings, wherever they are.

### Question 34

What makes a Lit widget redraw when server data arrives?

* A) Setting a reactive property
* B) Calling `render()` by hand
* C) Reloading the widget's page
* D) Firing a custom DOM event yourself

Correct Answer: A

Explanation: Updating a declared reactive property, like `data`, schedules a new render. No manual call needed.

### Question 35

Why build pages from server-connected widgets instead of one big page script?

* A) Pages can't call the server on their own
* B) It lets the page load without any JavaScript
* C) Widgets skip ACL checks, so they load faster
* D) Each widget is reusable and fails on its own

Correct Answer: D

Explanation: A self-contained widget can be reused, tested alone, and break without taking the page down.

## Video 8: ServiceNow Lux Lab Overview: Create Multi-Agent Portals

Link: http://www.youtube.com/watch?v=jDap5-uh194

### Question 36

Why have one agent plan and a separate one check the plan?

* A) A checker catches rules the planner broke
* B) Two smaller agents always cost less than one
* C) The planner can't read the budget and deadline
* D) It lets the agents skip the user's approval

Correct Answer: A

Explanation: Generate, then validate. The feedback loop fixes plans that break budgets or deadlines.

### Question 37

Why support local models like Ollama as well as cloud models?

* A) Local models always reason better
* B) Cloud models can't read ServiceNow data
* C) Private data can stay on your own machines
* D) Local models don't need any prompt engineering

Correct Answer: C

Explanation: Prototype fast in the cloud, and keep private data local when you need to.

### Question 38

What do you gain when generated portals use your real ServiceNow schema?

* A) The portal can skip the login step
* B) It uses real tables and fields, not mock data
* C) It no longer needs ACLs on those tables
* D) It keeps working even when the instance is down

Correct Answer: B

Explanation: Grounding in the live schema means the app binds to fields and APIs that actually exist.

### Question 39

What stops an agent loop from running forever when rules can't all be met?

* A) A faster model
* B) A longer, stricter prompt
* C) Turning validation off
* D) A maximum number of tries

Correct Answer: D

Explanation: A bounded loop ends cleanly and reports the best result plus what still conflicts.

### Question 40

How is an AI-native portal different from a classic one?

* A) It adds more menus and shortcuts
* B) It replaces ServiceNow tables with AI memory
* C) Users ask for what they need, agents build it
* D) It's a classic portal with a chatbot bolted on the side

Correct Answer: C

Explanation: Users state their intent and agents assemble the right screens and actions for it.

## Video 9: MCP App Quick Setup using ServiceNow MCP Gateway

Link: http://www.youtube.com/watch?v=0INPpNzyJn0

### Question 41

Why use OAuth with PKCE for a local MCP gateway?

* A) It's faster than any other OAuth flow
* B) A local app can't keep a client secret safe
* C) It lets the gateway skip the user consent screen
* D) It only allows admin users to connect

Correct Answer: B

Explanation: PKCE proves the login request came from your app without storing a secret on the machine.

### Question 42

What is the benefit of starting the gateway with `npx`?

* A) It installs the gateway on the instance
* B) It runs the gateway without Node.js
* C) It bundles the gateway into your MCP client
* D) One command, nothing to install by hand

Correct Answer: D

Explanation: `npx` fetches and runs the published package, so setup is quick and versions stay consistent.

### Question 43

With per-user OAuth, whose permissions does the AI use?

* A) The person who signed in
* B) A shared integration account
* C) The gateway's own service account
* D) The admin who set up OAuth

Correct Answer: A

Explanation: Every call runs as the signed-in user, so ACLs and audit logs show the real person.

### Question 44

In a chat-based change approval, who makes the final decision?

* A) The AI, once it is confident
* B) The gateway, using approval rules
* C) The approver, under platform rules
* D) Whoever opened the change request first

Correct Answer: C

Explanation: The AI finds approvals and calls the tools. The decision stays with the human approver, and the platform enforces the rules.

### Question 45

Why must the OAuth redirect URI match the gateway's callback exactly?

* A) So the login code can't be sent elsewhere
* B) So the gateway can skip the consent screen
* C) So the token lasts longer before expiring
* D) So it works without a client ID

Correct Answer: A

Explanation: OAuth only sends the code to a registered address, which stops it being stolen.

## Video 10: Automate ServiceNow Without the UI using MCP Apps: Full Tutorial

Link: http://www.youtube.com/watch?v=dRBy5IBVDEo

### Question 46

What do MCP Apps add on top of normal MCP tools?

* A) Faster, shorter text replies
* B) A way to run tools without a server
* C) Interactive UI right inside the chat
* D) Direct database access for the model

Correct Answer: C

Explanation: A tool can return a real form or chart that renders in the chat, not just text.

### Question 47

Why run MCP App UIs in a sandboxed iframe?

* A) Its code can't reach the chat app or your data
* B) It lets the UI load faster than a normal page
* C) It lets the UI keep running after you close it
* D) It lets the UI log in with your saved password

Correct Answer: A

Explanation: The sandbox isolates the app's HTML and JavaScript from the host's page, storage and session.

### Question 48

Why show an editable form before the AI submits a change request?

* A) Forms use fewer tokens than plain text
* B) The AI can't fill in change request fields
* C) A form lets the change skip the approval step
* D) A human checks it before a risky action

Correct Answer: D

Explanation: High-impact changes get a human review step, so mistakes are caught before they reach production.

### Question 49

Why show incident counts in an MCP App chart, not an AI-typed table?

* A) Text tables aren't allowed in MCP clients
* B) Numbers go straight from data to chart
* C) Charts let the model skip calling the tool
* D) The model can't read numbers from a table

Correct Answer: B

Explanation: The tool hands data straight to the chart, so the model can't misread or change a number.

### Question 50

What does "headless ServiceNow" mean?

* A) ServiceNow runs without a database
* B) ServiceNow's own UI is switched off for everyone
* C) AI agents change records with no rules applied
* D) You work through chat, ServiceNow does the work

Correct Answer: D

Explanation: ServiceNow stays the governed system of record, and people reach it through AI and chat instead of its own UI.

## Video 11: ServiceNow AI Agents, Part 1: Concepts and AI Agent Studio Demo

Link: http://www.youtube.com/watch?v=txvxvC4BuaY

### Question 51

What makes an AI agent different from a single prompt?

* A) It answers from one fixed prompt only
* B) It plans steps and picks tools toward a goal
* C) It only works inside the Service Portal
* D) It needs a developer to approve every reply first

Correct Answer: B

Explanation: An agent works toward a goal: it decides the next step, calls a tool, reads the result and carries on.

### Question 52

In AI Agent Studio, what are an agent's instructions for?

* A) They set the agent's colour and icon
* B) They list which users may chat with it
* C) The steps and rules the agent should follow
* D) They store every past conversation the agent had

Correct Answer: C

Explanation: Instructions are the agent's playbook: what to do, in what order, and what never to do.

### Question 53

What is a tool in AI Agent Studio?

* A) An action it can call, like a script or a flow
* B) A report showing how often the agent runs
* C) A plugin that adds a new language model
* D) A dashboard widget that shows the agent's answers

Correct Answer: A

Explanation: Tools are how an agent acts: scripts, flows, searches and other actions it can choose to run.

### Question 54

Why set a tool to supervised mode?

* A) So it runs faster in the background
* B) So it skips the agent's instructions
* C) So it can run without any ACL checks at all
* D) So a person approves before it acts

Correct Answer: D

Explanation: Supervised tools wait for a human to confirm, which suits actions with real impact.

### Question 55

What does a trigger on an AI agent do?

* A) Stops the agent when it makes a mistake
* B) Starts it automatically when a record changes
* C) Picks which language model the agent uses
* D) Sends the agent's answer by email to the user

Correct Answer: B

Explanation: A trigger runs the agent on its own, for example when a new record matching a condition is created.

## Video 12: ServiceNow AI Agents, Part 2: Build the Bingeflix Agent and Portal

Link: http://www.youtube.com/watch?v=Yy3umEeVO5k

### Question 56

Where does the Bingeflix movie catalog live?

* A) In a custom movies table on the instance
* B) In an external movie database API
* C) In a knowledge base, one article per movie
* D) In a JSON file bundled inside the portal page

Correct Answer: C

Explanation: Each movie is a knowledge article with a facts block the tools read, so the catalog is easy to edit.

### Question 57

Why does the agent's search tool score keywords instead of using RAG?

* A) Keyword search is always more accurate
* B) AI Search may not be on the instance
* C) RAG cannot read knowledge articles
* D) The agent is not allowed to call AI Search

Correct Answer: B

Explanation: A simple keyword score works on any instance. Semantic search would find more, if it is available.

### Question 58

How does the agent start when someone asks for picks in the portal?

* A) A trigger fires when a new run record is created
* B) The portal opens a chat with the agent for the user
* C) An admin starts it from AI Agent Studio
* D) A scheduled job checks for requests each hour

Correct Answer: A

Explanation: The portal inserts a queued run, and the record-create trigger hands it to the agent.

### Question 59

Why do Bingeflix's tools run in autopilot mode?

* A) Autopilot tools skip all security checks
* B) Autopilot is the only mode script tools support
* C) Autopilot makes the language model faster
* D) No one is there to approve a background run

Correct Answer: D

Explanation: The trigger runs the agent in the background, so there is nobody to click approve. ACLs limit what it can write.

### Question 60

In the first build, picks were saved with every field empty. What was missing?

* A) A Now Assist license for the portal
* B) Field-level create ACLs for the viewer role
* C) A second trigger on the recommendations table
* D) An index on the movie catalog articles

Correct Answer: B

Explanation: The agent runs with only the viewer role, so without create ACLs the insert worked but dropped every value.
