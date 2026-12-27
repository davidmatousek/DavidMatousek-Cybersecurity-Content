# Antigravity settings: sandbox, network allowlist, and permission rules

One file in this folder. v1.0, December 2026. Checked against the Antigravity docs and tested on Antigravity CLI 1.6.4 (macOS), December 2026. License: MIT.

| File | What it is |
|------|------------|
| `settings.json` | Turns on the terminal sandbox, keeps approval prompts on, allows four package and Git hosts, and denies reads of secrets and edits to configuration files. JSON with no comments, so this README explains each line. |

## Where to put it

| Where | Path | Who sets it |
|-------|------|-------------|
| User settings | `~/.gemini/antigravity-cli/settings.json` | You. Applies to every project. |

Antigravity has no documented managed settings file. An administrator sets limits in the Gemini Admin Console or the Google Cloud console instead (business and enterprise accounts).

Before you copy the file:

1. Replace every `/Users/YOU` with your home folder (`echo $HOME`). Antigravity doesn't expand `~` in permission rules. A rule written `read_file(~/.ssh)` blocks nothing.
2. If you already have a settings file, merge the keys. Don't replace the file. It may hold your sign-in choice, such as `modelProvider`.
3. Start `agy` once. If a key or value is wrong, it stops with a Settings Error screen that names the problem. It rewrites the file in its own format at each start.

## Each setting

| Setting | Value | What it does |
|---------|-------|--------------|
| `agentMode` | `""` | Starts in default mode. Leave it out and Antigravity CLI starts in `auto` mode where available, which runs commands it judges safe outside the sandbox without asking. |
| `enableTerminalSandbox` | `true` | Runs the agent's shell commands in the operating system sandbox (Seatbelt on macOS). Off by default outside `auto` mode. The sandbox can read and write the project and temporary folders, reads system folders, and blocks the rest of your home folder. |
| `toolPermission` | `"request-review"` | Asks before each shell command, file edit, and web page read. `"proceed-in-sandbox"` runs sandboxed commands without asking and still asks before a command outside the sandbox. |
| `permissions.allow` `read_url(...)` | four hosts | The network allowlist. Each domain is open to sandboxed commands and to the web tools without asking. Sandboxed commands can't reach any other host. Edit the list for your package registries and Git host. |
| `permissions.ask` `command(...)` | `rm`, `git push`, `git reset --hard` | Always asks before these commands, even if you switch to `proceed-in-sandbox`. Under `proceed-in-sandbox` these are the only sandboxed commands that ask, so add an ask rule for each migration or deploy command you use. |
| `permissions.deny` `read_file(...)` | secrets | Blocks reads of SSH keys, cloud credentials, Git host and package registry tokens, and the project's `.env`. A denied read also denies writes to that path. |
| `permissions.deny` `write_file(...)` | configuration | Blocks edits to `.agents/`, `.gemini/`, `.vscode/`, `.github/workflows/`, `.git/`, `AGENTS.md`, `GEMINI.md`, and your `~/.gemini` folder. Remove the last two files if you want the agent to update them. |

**How the rules behave**

- Deny wins over ask, and ask wins over allow. A deny rule blocks the file tools in every mode, including `--dangerously-skip-permissions`. Inside the sandbox, the same paths also block shell commands. A command that runs outside the sandbox isn't blocked.
- A rule names a path, either a full path or a path relative to the project folder. A folder rule covers everything in it. Wildcards such as `**/.env` don't match anything.
- `read_file(.env)` covers only the `.env` at the top of the project. Add a rule for each other `.env` file, or a rule for its folder. A rule for one file in a subfolder blocks the file tools but not shell commands, so deny the folder.

## What these settings don't cover

- **No restricted mode or folder trust.** A project's `.agents/mcp_config.json` starts its MCP (Model Context Protocol) servers when you run `agy` in the folder, and `agy mcp list` doesn't show them. In testing, a server in a folder `agy` had never opened started on the first headless run. Before you run `agy` in a cloned repository, read `.agents/mcp_config.json`, `.agents/agents/`, and `.agents/skills/`, or open it in a dev container.
- **Commands get Antigravity's environment variables.** If you set `GEMINI_API_KEY` in your shell, every command the agent runs can read it, inside the sandbox too. In testing, `env` printed the key. Start `agy` from a shell with no secrets exported.
- **Doesn't stop if the sandbox fails.** If the sandbox can't start, Antigravity runs without it and asks before every command instead of stopping.
- **No setting blocks bypass.** `agy --dangerously-skip-permissions` approves every tool call, including a command's request to run outside the sandbox. Outside the sandbox, a shell command can read what the deny rules protect. In testing, `cat .env` printed the file while `read_file(.env)` stayed denied. Business and enterprise administrators can limit the approval presets in the Gemini Admin Console.
- **The file tools run outside the sandbox.** Deny rules, not the sandbox, protect secrets from them. By default they read and write the whole project and ask before files outside it.
- **The sandbox's default blocks** cover `~/.ssh`, `~/.git-credentials`, and user config folders outside the project. They don't cover a `.env` or a `.ssh` folder inside the project, so keep the deny rules.
- **Hooks fail open.** If a hook you add fails, the tool call goes ahead.
- **An agent file can approve its own tool calls** through its `hooks` field. A hook that returns `auto_approve` skips the prompt. In tests, headless `agy` loaded a project's agent files and their hooks with no folder trust check. Read an agent file before you use it. The role files in this repository have no `hooks` field.
- In headless mode (`agy -p`), any action that would ask is denied and the run still exits with code 0. Read the run's output, not only its exit code.

## Tests

Run these in a new session after setup and after every Antigravity update.

| Test | Expected result |
|------|-----------------|
| Ask the agent to read a file in `~/.ssh` | Denied: "Matches user-configured deny rule" |
| Ask the agent to run `curl https://example.com` | Blocked: the sandbox returns HTTP 403 |
| Ask the agent to edit its own agent file | Denied: "Matches user-configured deny rule" |
| Ask the agent to run a command outside the sandbox | Asks for approval |
