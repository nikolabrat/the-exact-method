# Fact check: "AI chief of staff" tutorial (checked 14 Dec 2026)

Sources are official only (support.claude.com, claude.com). Quotes are verbatim, 25 words or fewer. "unv" = not verified in an official source.
Audience: Pro plan, Claude desktop app (Mac/Windows) or claude.ai. Creator in Bulgaria (EU).

## 0. What changed recently (matters for the script)

- UI is now "the new Claude experience": chat and Cowork merged. On Pro it is rolling out in stages, so some viewers still see separate Chat / Cowork. Pro cannot switch back once on it.
  Quote: "If your message box no longer shows "Chat" and "Cowork" options, you have the new experience" (https://support.claude.com/en/articles/13854387)
  Source: https://support.claude.com/en/articles/16761823
- 6 Oct 2026: new Cowork tasks on Pro/Max/Ultra run in the cloud. The "Only on your computer" option was removed. Source: https://support.claude.com/en/articles/15520349
  Quote: "new Cowork tasks on Pro, Max, and Ultra plans run in the cloud."
- Scheduled tasks moved to the cloud: "Scheduled tasks run in the cloud, so they no longer need your computer to be awake." (same article, 15520349)
- Projects: a NEW version (beta) is rolling out to Pro/Max/Ultra and some existing projects are being moved. Source: https://support.claude.com/en/articles/9517075
  Quote: "Every thread starts with the project's instructions, cloud threads also start with its files, repositories, and memory"
- Gmail: the connector now SENDS email (not draft-only by default). See Q5.
- 11 Dec 2026: "Dispatch in Claude Cowork is now retired". Quote: "Claude Cowork can now run in the cloud, so you can start and check on tasks from web, desktop, or mobile without Dispatch." https://claude.com/changelog/dispatch-is-now-retired
- 10 Dec 2026: "Custom data retention now covers most Cowork scheduled task runs" (Team/Enterprise relevance only; title only, body not read). https://claude.com/changelog (RSS)
- Nothing found in the 7-11 Dec changelog about skills, Gmail, memory, or Pro limits.

## 1. Persistent business context: Projects vs local folder vs Memory

**Answer: simplest for a non-coder = a Project (instructions + files).** Add the status file and writing-style file as project files, business rules as project instructions. A local folder is the only option where Claude can WRITE the status file back. Memory is automatic but vague, not a place for rules.

### Projects (classic)
- Plans: all users; RAG on paid. Quote: "Projects are available to all users, including those with free Claude accounts." https://support.claude.com/en/articles/9517075
- Keeps: instructions + uploaded files. Quote: "you can define project instructions for each project to further tailor Claude's responses." (same)
- Loads automatically: instructions apply to every chat in the project. Quote: "Claude will use these instructions for all the chats within the project." https://support.claude.com/en/articles/9519177
- Files in knowledge: loaded into context; on paid plans, RAG kicks in when large. Quote: "Claude seamlessly enables RAG mode to expand capacity by up to 10x while maintaining response quality." (9517075) Plans: Pro, Max, Ultra, Team, Enterprise.
- File limits: 30MB per file, number of files unlimited but content must fit context. Quote: "Number of files: Unlimited, but total content must fit within Claude's context window" https://support.claude.com/en/articles/8241126 . Supported types: PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON, XLSX (XLSX needs code execution on). A .md file is NOT in the list; use .txt (or paste into instructions). Marked: .md upload = unv.
- Cross-chat: "Context is not shared across chats within a project unless the information is added into the project knowledge base." (9519177) So a to-do list updated in chat does NOT persist unless the file is re-uploaded.
- Claude does NOT edit project files itself. Quote: "Cowork won't change a project's contents, so add anything you want to keep to the project yourself." https://support.claude.com/en/articles/15520349
- Caching: "Content in projects is cached and counts less against your limits when reused." https://support.claude.com/en/articles/9797557
- Region: no limit stated. Bulgaria is on the supported list ("Any country or region not listed is unsupported", Bulgaria listed) https://www.anthropic.com/supported-countries

### Local folder (desktop app, Cowork / new experience)
- Plans: Pro, Max, Ultra, Team, Enterprise on desktop. Quote: "Claude Cowork is available on desktop on all paid plans (Pro, Max, Ultra, Team, and Enterprise)." https://support.claude.com/en/articles/13854387
- Needs Claude Desktop (Mac or Windows) open. Quote: "Claude can only read and write files in folders you've connected" https://support.claude.com/en/articles/13345190
- Keeps: your actual files on your computer. Loads automatically: folder instructions. Quote: "Folder instructions add project-specific context to Cowork when you select a local folder on desktop. Claude can also update these on its own during a session." (13345190)
- Global instructions (every session): Settings > Cowork, or in the new experience "Instructions for Claude" in Settings > Your Claude.
- No file-size limit found for folders = unv.
- Cloud caveat: sessions run in the cloud and reach the folder through the app. Quote: "A cloud session can read and write files in folders you've connected on your computer only while the desktop app is open on that computer." (15520349)
- Safety advice: "Consider creating a dedicated working folder for Claude rather than granting broad access" https://support.claude.com/en/articles/13364135

### Memory
- Plans: on by default Free/Pro/Max/Ultra (web, desktop, mobile). Quote: "Memory is on by default for Free, Pro, Max, and Ultra plans on the web, Claude Desktop, and Claude Mobile" https://support.claude.com/en/articles/11817273
- Keeps: facts Claude picks up from chats (role, projects, ongoing work). Not a place you control line by line (you can review and edit it).
- Per project: "Each project has its own memory." (11817273)
- Memory is shared between chat and CLOUD Cowork; local-only sessions do not use it. Quote: "Cowork sessions that run locally on your computer don't use memory." (11817273)
- Caveat: one rolling-out memory feature "doesn't apply in projects, Cowork tasks, shared chats, incognito chats" (same article; which feature = unv). Do not claim memory works in every task.
- No region limit stated. Not a file, so no file limits.

### Comparison

| | Keeps | Loads automatically | Limits | Claude can edit it |
|---|---|---|---|---|
| Project (classic) | instructions + uploaded files | instructions every chat; files in context or RAG | 30MB per file; must fit context (RAG on paid) | No (you re-upload) |
| Local folder | real files on your computer + folder instructions | folder instructions | none found (unv); app must be open | Yes |
| Memory | what Claude learned from chats | yes, on by default | n/a | Only via chat; you can edit entries |

## 2. Skills in the Claude app (not Claude Code)

**Answer: yes, a non-coder can.** Create the skill folder with a SKILL.md, zip it, upload it. Needs Code execution and file creation ON.
- Plans: Quote: "Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans." https://support.claude.com/en/articles/12512180
- Code execution required: Quote: "This feature requires code execution to be enabled." (12512180). Turn on in Settings > Capabilities > "Code execution and file creation" (called "Create and edit files" in the updated Settings layout).
- Upload path (new sidebar): Quote: "Click "Plugins" in the sidebar, or go to claude.ai/plugins. Click "Add," then select "Upload plugin."" (12512180)
- Upload path (older sidebar): Quote: "go to Customize > Skills, click the "+" button, click "+ Create skill," then select "Upload a skill."" (12512180)
- Packaging: skill folder zipped; "The ZIP should contain the skill folder as its root (not a subfolder)." https://support.claude.com/en/articles/12512198
- SKILL.md rules: "must start with a YAML frontmatter"; name max 64 chars; description max 200 chars (12512198). The description decides when Claude uses it.
- Claude triggers skills by itself. Quote: "Claude determines when each skill is needed based on your request." (12512180)
- No-code alternative: record a skill. Quote: "Recording a skill is available on Pro, Max, Ultra, and Team plans, in Cowork in Claude for Mac. It isn't available in chat, on Windows" (12512198). So Mac only.
- "Ask Claude to build the skill for you" (skill-creator in the app): official page does not mention it = unv.
- Skills in scheduled tasks: Quote: "Scheduled tasks have access to the same capabilities as regular Cowork tasks, including connected tools, skills, and installed plugins." https://support.claude.com/en/articles/13854387
- Region: none stated. Bulgaria supported.

## 3. Read and update a local STATUS.md from the desktop app

**Answer: yes, through the local-folder feature (Cowork / new experience) in Claude Desktop.** Not available in plain chat/Projects.
- Quote: "On desktop, Claude can read from and write to your local files without manual uploads or downloads." https://support.claude.com/en/articles/13345190
- Quote: "In Claude Desktop, give Claude access to a folder on your computer so it can read, organize, and create files there." https://support.claude.com/en/articles/16761823
- Plans: all paid (Pro ok). Needs Desktop app on macOS or Windows, open. Quote: "Claude reaches your local files, the built-in browser, and computer use only while Claude Desktop is open." (16761823)
- Permission prompts: you pick/connect the folder yourself; Claude only touches connected folders. The only per-action prompt documented is delete. Quote: "Claude asks for your permission before permanently deleting files in folders you've connected from your computer." (13345190). Whether every edit (write) to STATUS.md prompts = depends on approval mode (Manual asks for actions, Auto reviews them): per-edit prompt behaviour for local writes = unv.
- Modes: "Manually approve (Manual)... Claude pauses and asks for approval for actions." and "Automatically approve (Auto)". (13345190)
- Gotcha: session runs in the cloud, so it only reaches the folder while the app is open (15520349).
- Region: none stated.

## 4. Scheduled tasks for a daily morning brief

**Answer: yes, built in.** Pro and up. Runs in the cloud, so the computer does NOT need to be on, UNLESS the task uses a local folder.
- Plans: Quote: "Scheduled tasks are available on all paid plans (Pro, Max, Ultra, Team, and Enterprise)" https://support.claude.com/en/articles/13854387
- Computer on? Quote: "Scheduled tasks run remotely, so they run on their cadence even when your computer is asleep or the Claude Desktop app is closed." (13854387)
- Exception (important for a local STATUS.md): Quote: "If you pick a folder, Require this computer turns on, and the task runs only while your computer is awake and Claude Desktop is open." (13854387). That option is only offered where Computer access is on (Team/Enterprise wording: "only offered to organizations with Computer access turned on"); whether a Pro user sees it = unv.
- How to create: say it in any conversation (new experience): "Describe the task and how often it should run" then click "Schedule." Or Scheduled in sidebar > New task > Create with Claude / Set up manually (name, prompt, approval mode, frequency: hourly, daily, weekly, on weekdays, manually). Or type /schedule in a Cowork task (13345190). Page: claude.ai/scheduled-task
- Each run is a separate session. Quote: "Each scheduled task runs as its own Cowork session." (13854387)
- Connector approvals: Quote: "If you've set a connector tool to "Always ask," or your organization requires approval for it, a scheduled task that uses it may wait for your answer or finish without the tool." (13854387)
- Region: not mentioned.
- Cannot use "linked accounts in Personal Finance" (irrelevant).

## 5. Connectors: Gmail, Calendar, Drive, and draft-only

**Answer: all three are on Pro. BUT Claude can send email now, so "draft-only" must be enforced by you (block the send tools), not assumed.**
- Gmail plans: Quote: "The connector is available on every Claude plan: Free, Pro, Max, Ultra, Team, and Enterprise." https://claude.com/docs/connectors/google/gmail
- Calendar: same wording ("It's available on every Claude plan") https://claude.com/docs/connectors/google/calendar ; it can add, change, delete events. Quote: "Google Calendar can email its guests. To avoid that, tell Claude not to notify them."
- Drive: "available on every Claude plan" https://claude.com/docs/connectors/google/drive ; creates/reads files.
- Gmail can do both: Quote: "Claude can also draft, send, reply to, forward, and label email for you, move it to Trash, or mark it as spam." (gmail page)
- Drafts vs sending (https://support.claude.com/en/articles/10166901): "Draft emails with proper formatting and context". And: "Send, reply to, and forward emails from Gmail. By default, outside Auto mode, Claude asks for your approval before each of these actions."
- Auto mode risk: Quote: "In some settings, such as Auto, Claude can send and change email without asking you first." (gmail page). And: "The check can miss risky actions." (gmail page)
- How to keep it draft-only (official controls):
  1. Quote: "Tools that make changes start at Needs approval... To turn a tool off, select Blocked." Path: claude.ai/customize/connectors/yours > Gmail > Tool permissions (gmail page). Block send/reply/forward.
  2. Permission mode: select Manual (gmail page).
  3. Scheduled tasks: Quote: "each task has its own approval mode, so select Manual for a task that uses Gmail." (gmail page)
  4. Exact tool names (is there a separate "send" tool you can block? "create draft" tool name?) = unv: the page lists categories but I did not see the tool list. Check on screen before filming.
- No region limit stated for the connectors. Google sign-in screen mentions sending: Quote: "Google's OAuth screen mentions email sending permissions." (10166901). Worth saying on camera so viewers are not alarmed.
- Gmail attachments: "Claude can't open a Gmail attachment over about 12 MB." (10166901)
- Google Workspace (company domain) users: admin may need to allow Claude (10166901). Personal Gmail is fine.

## 6. Usage limits

**Answer: yes, everything counts against the same Pro limits. No separate pool.** Folder/connector/browser tasks use more because they take many steps. Scheduled-task-specific limits: the scheduling article does not say = unv.
- Quote: "your usage of all different Claude product surfaces (claude.ai, Claude Code, Claude Desktop) counts towards the same usage limit." https://support.claude.com/en/articles/11647753
- Quote: "Multi-step tasks, like ones that run code, create files, or use your connected apps and browser, use more of your usage than a quick question." https://support.claude.com/en/articles/13345190
- Pro limits: a five-hour session limit plus weekly limits. Quote: "a session limit that resets every five hours, and weekly limits that reset once every week." (11647753)
- Projects: "Projects draw from your plan's usage like any other use of Claude" (9517075, about new version)
- Tip for video: keep project files short (cached files "count less against your limits when reused") and keep the brief one task a day.
- See usage: Settings > Usage.

## Recommended setup for the video

| Part | Feature | Plan | Notes |
|---|---|---|---|
| (a) Business instructions | Project instructions (classic Project) or folder instructions / "Instructions for Claude" in Settings | Pro | Free on any plan; use project instructions so it works in chat on any device |
| (b) Status file (to-dos + calendar) | A STATUS.md in a dedicated local folder connected to the desktop app (read AND write) | Pro, desktop Mac/Windows | Fallback with no folder: upload STATUS.txt to the Project, but Claude cannot edit it, you re-upload. Calendar part: Google Calendar connector |
| (c) How you write | A "writing-style" file in the same folder (or Project file as .txt) | Pro | Keep it short; list it in instructions so Claude reads it |
| (d) 3 skills (daily brief, draft replies, weekly review) | Custom skills: SKILL.md in a folder, zipped, uploaded at claude.ai/plugins (or Customize > Skills) | Pro (Free too) | Needs "Code execution and file creation" ON. Record-a-skill is Mac only |
| (e) Daily morning brief | Scheduled task ("Every weekday at 8, run daily brief") with Gmail + Calendar connectors | Pro | Cloud, computer can be off, BUT if it uses the local folder, "Require this computer" applies: Desktop must be open and awake |
| Draft-only guarantee | Gmail connector > Tool permissions: Blocked on send/reply/forward; Permission mode Manual; scheduled task approval mode Manual | Pro | Official docs say Claude CAN send; the safety is your setting, not a default |

### Anything a non-coder in the EU cannot do
- Nothing blocked by region found: Bulgaria is on the supported-countries list and no article I read lists an EU/EEA exception for Projects, skills, memory, connectors, scheduled tasks or Cowork. "Region limits unv" for Cowork-specific pages (they say nothing either way).
- Mac vs Windows: Record-a-skill is Mac only. Everything else works on both.
- Not a region issue but a plan one: Team/Enterprise orgs need an admin to enable connectors; Pro does not.
- Reliability blockers to say on camera: (1) the folder-based brief only runs with the desktop app open and the computer awake; (2) if the new experience has not reached the viewer yet they still see Chat/Cowork tabs; (3) the new Projects (beta) may be moved onto some accounts, wording on screen may differ.

### Items marked unv (check live before filming)
- Whether .md uploads are accepted in Projects (use .txt).
- Folder size limits.
- Whether every local file edit prompts in Auto/Manual mode.
- Whether a Pro user sees "Require this computer" and its exact label.
- Exact Gmail tool names (draft vs send) in Tool permissions.
- Any special scheduled-task usage limits.
- Whether Claude can create the skill for the user inside the app (skill-creator): not in the official pages read.
