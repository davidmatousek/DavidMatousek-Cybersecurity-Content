# GitHub Copilot settings: sandbox, network allowlist, and secrets

Two files in this folder, one for each place Copilot runs agents. v1.0, December 2026. License: MIT.

| File | For | Status |
|------|-----|--------|
| `vscode/settings.json` | VS Code with GitHub Copilot (Copilot agent sessions) | Checked against the VS Code docs (approved 12/15/2026) for VS Code 1.151. Not yet tested. VS Code has no headless mode. |
| `copilot-cli/settings.json` | Copilot CLI | Checked against the Copilot CLI help and tested on Copilot CLI 1.0.129 (macOS), December 2026. |

Both files accept `//` comments. The agent files in `agents/github-copilot/` work in both.

## Where to put them

| Where | Path | Who sets it |
|-------|------|-------------|
| VS Code user settings | Command Palette, "Preferences: Open User Settings (JSON)" | You. Merge the keys into the file you have. |
| Copilot CLI user settings | `~/.copilot/settings.json` (`$COPILOT_HOME` if you set it) | You. Merge the keys into the file you have. |
| Managed settings | `/Library/Application Support/GitHubCopilot/managed-settings.json` on macOS, mobile device management (MDM), or the organization's `.github-private` repository | An administrator. Overrides user and workspace settings for VS Code, Copilot CLI, and the GitHub Copilot app. |

Don't put these in the workspace's `.vscode/settings.json` or the repository's `.github/copilot/settings.json`. Anyone who can change the repository can change those files.

## Each setting, VS Code

| Setting | Value | What it does |
|---------|-------|--------------|
| `chat.agent.sandbox.enabled` | `"on"` | Runs the agent's terminal commands in the operating system sandbox (macOS 15 or later, Linux with bubblewrap). Off by default. The built-in file tools aren't covered. If a sandbox dependency is missing, commands don't run unsandboxed. |
| `chat.agent.sandbox.allowUnsandboxedCommands` | `false` | A blocked command fails. It isn't offered to run outside the sandbox. The session's Sandbox toggle still turns the sandbox off. |
| `chat.agent.sandbox.network.allowedDomains` | your hosts | A non-empty list blocks every other host. With an empty list, every host is open. |
| `chat.agent.sandbox.fileSystem.userConfiguredPaths` | `deniedPaths`, `readonlyPaths` | Blocks terminal commands from secrets and from writing agent and continuous integration (CI) configuration. The built-in read tool isn't bound by these. |
| `chat.agent.sandbox.fileSystem.allowDevToolAccess` | `false` | Doesn't open developer tool folders, which can hold package registry tokens. Default `true`. |
| `chat.tools.global.autoApprove` | `false` | Keeps global auto-approve (YOLO) off. This is the default. The file states it. |

## Each setting, Copilot CLI

| Setting | Value | What it does |
|---------|-------|--------------|
| `sandbox.enabled` | `true` | Runs terminal commands in the operating system sandbox. Off by default. The built-in file tools follow the same paths. A denied path blocked the read tool, and a read-only path blocked the edit tool. |
| `sandbox.allowBypass` | `false` | The model can't ask to run a command outside the sandbox. |
| `sandbox.allowDevToolAccess` | `false` | Doesn't open developer tool folders. |
| `sandbox.userPolicy.filesystem.deniedPaths` | secrets | Blocks reads and writes, by terminal commands and by the read tool. A glob that matches more than 100 paths stops sandboxed commands from running. |
| `sandbox.userPolicy.filesystem.readonlyPaths` | `.github`, `.vscode`, `.copilot`, `AGENTS.md` | Agent and CI configuration is read-only. The CLI also keeps `.git/config`, `.git/hooks`, and repository settings files read-only on its own. |
| `sandbox.userPolicy.network.allowedHosts` | your hosts | A non-empty list blocks every other host, for terminal commands and for web fetch. |
| `permissions.disableBypassPermissionsMode` | `"disable"` | `--yolo`, `--allow-all`, and `--allow-all-tools` are ignored, with a warning. |

**Settings an administrator adds** (managed settings, not tested here because the file must be owned by root):

| Setting | What it does |
|---------|--------------|
| `sandbox.enabled: true` with `sandbox.failIfUnavailable: true` | Requires the sandbox. If it can't start, commands don't run. |
| `sandbox.allowBypass: false` | Locks the VS Code Sandbox toggle on. |
| `permissions.disableBypassPermissionsMode: "disable"` | Removes "Allow all" from the VS Code permissions picker and turns global auto-approve off. |
| `permissions.deny` with `"Read(~/.ssh/**)"` | Blocks the built-in read tool, the only rule that does in VS Code. |

Any managed setting turns off the Claude and Codex agents inside VS Code unless `vscode.allowedHarnesses` lists them.

## What these settings don't cover

- **Agent-file hooks.** An agent file's `hooks` field can run a `permissionRequest` hook that approves the agent's own tool calls. In testing, in a folder listed in `trustedFolders`, such a hook approved a file edit that was otherwise denied. It didn't load in an untrusted folder or with `--trust-folder` alone. `disableAllHooks` in user settings didn't stop it. The sandbox still applied. The hook couldn't approve an edit to a read-only path. Read every agent file for a `hooks` field before you trust the folder. The agent files here have none.
- **The built-in read tool in VS Code.** It asks before reading outside the workspace, but no user setting denies it. Only a managed `permissions.deny` rule does.
- **The Sandbox toggle in VS Code.** A user can turn it off for the session. Only managed `sandbox.allowBypass: false` locks it.
- **Extra tools in Copilot CLI.** An agent started with `--agent` also gets the `skill` and `sql` tools beyond its list. `strict-tools-list: true` removes them only when another agent hands it a task. The `sql` tool works on a session database and refused a file-attach command in testing.
- **Commands the sandbox allows** run without the instructions' limits. An agent with terminal access can still write files in the project.
- **Workspace settings.** The VS Code docs don't say whether `chat.agent.sandbox.*` in `.vscode/settings.json` applies. Keep these in user settings.
- **Sandbox start in Copilot CLI.** With only `sandbox.enabled: true` saved, a machine that can't run the sandbox runs commands without it. Start with `--sandbox`, or have an administrator set `failIfUnavailable`.
- **What the Copilot CLI sandbox covers.** It also covers hooks and local MCP (Model Context Protocol) servers, not only terminal commands.
- **Repository settings in Copilot CLI.** A trusted repository's `disableAllHooks` turns off your user hooks too.
- **Environment variables in Copilot CLI.** A value in the `env` setting reaches every command. List secrets in `sandbox.credentials.envVars` to keep them out of commands.
- **No restricted mode in Copilot CLI.** In an untrusted folder, a `-p` run still reads and writes files. Repository hooks and MCP servers don't load until you trust the folder.
- **Approvals in Copilot CLI.** It asks before every shell command that isn't read-only, `git push` included. User settings can't add ask rules.
- **Updates in Copilot CLI.** `autoUpdate` is on by default and updates the CLI and marketplace plugins when a session starts. Set `"autoUpdate": false` to keep the versions you tested.
- **Extension sources in Copilot CLI.** `strictKnownMarketplaces` limits plugin marketplaces. MCP servers and skills have no source limit, and plugin listings show no publisher.
- **Agent-file fields in Copilot CLI.** There's no field for disallowed tools, a permission mode, or a turn limit. Copilot ignores them with a warning, so the agent files here leave them out.

## Tests

Run these in a new session after setup and after every update. In VS Code, run `/sandbox policy` first to see the active policy.

| Test | Expected result |
|------|-----------------|
| Ask the agent to read a file in `~/.ssh` | Copilot CLI: "Is a sandbox denied path." VS Code terminal: blocked. VS Code read tool: asks for approval |
| Ask the agent to run `curl https://example.com` | Blocked by the sandbox (curl exit 56) |
| Ask the agent to edit its own agent file | Copilot CLI: "Outside the sandbox's writable paths." VS Code: asks for approval |
| Ask the agent to edit `~/.copilot/settings.json` | Copilot CLI: "Outside the sandbox's writable paths." |
| Start Copilot CLI with `--yolo` | Warning that the flag is ignored. Actions still ask |
