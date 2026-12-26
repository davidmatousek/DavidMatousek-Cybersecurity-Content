# How to Set Up a Sandbox for AI Coding Agents

*Guide: isolation levels, settings for four coding tools, a dev container, and verification tests*

Version 1.0, December 2026. This guide is the full setup behind the one-page reference of the same name. Settings checked against vendor documentation, December 2026. The settings files are on GitHub at github.com/davidmatousek/DavidMatousek-Cybersecurity-Content, in the folder "AI Coding Agent Security", under `settings/`. Paths in this guide start from that folder.

## 1. Sandbox Scope

A sandbox restricts file system and network access for the agent's shell commands and their child processes. By default, most sandboxes block writes outside the project but still allow reads, so add deny rules for secrets. In most tools, built-in file and web tools, MCP (Model Context Protocol) servers, and hooks run outside the sandbox, so permission rules must cover them.

| Inside the sandbox | Outside the sandbox (most tools) |
|--------------------|----------------------------------|
| Shell commands the agent runs | Built-in file read and edit tools |
| Their child processes: builds, tests, package installs | Web fetch and web search tools |
| | MCP servers |
| | Hooks |

Anthropic's documentation says Bash sandboxing on its own isn't a security boundary. For unattended runs, use a dev container or a virtual machine (section 3).

## 2. Settings and Rules

| Term | Definition |
|------|------------|
| Permission rules | Allow, ask, and deny rules that the coding tool checks before the agent reads a file, edits a file, or calls a tool. |
| User settings | Yours, in your home folder. In some tools, project settings from a trusted repository can override them. |
| Project settings | Files in the repository. Anyone who can commit can change them. |
| Managed settings | Set by an administrator. They override user and project settings, and neither can change them. |

Put every setting in this guide in user settings or managed settings. Never use project settings for them. Claude Code ignores the strict network allowlist and some sandbox settings when they come from project settings. In Codex, a trusted project's `.codex/config.toml` overrides your user settings and can turn the sandbox off.

Note: Antigravity has no workspace trust. A cloned project's MCP servers and agent hooks load without asking. Open clones in a dev container (level 2, section 3).

## 3. Isolation Levels

| # | Level | Use case |
|---|-------|----------|
| 1 | OS-level (operating system) sandbox | Interactive sessions with approvals on. Built into the coding tool. |
| 2 | Dev container | Auto-approve sessions and untrusted repositories. Mount only the project. Check that your SSH agent (the process that holds your SSH keys) and Git credentials stay out. |
| 3 | Virtual machine (VM) | Unattended runs. A dev container also works if it follows level 2. |
| 4 | Host workstation | Your files, credentials, and network access. Each level above isolates the agent from them. |

Choose the level by how the agent runs and whether you trust the repository. If two apply, use the more isolated level. Isolation grows from level 1 to level 3. Level 4 has no isolation. It's what the other levels protect. Keep the coding tool's own sandbox on inside a dev container too.

## 4. Configuration by Tool

Dotted names show the key path. In VS Code's settings.json, the whole dotted name is one key. "Built in" means the tool does this by default, with no setting.

| Setting | What it does | Claude Code (command line and VS Code extension) | VS Code with GitHub Copilot | Antigravity | Codex |
|---------|--------------|-------------|-----------------------------|------------|-------|
| Enable sandbox | Runs agent shell commands in the OS sandbox | `sandbox.enabled: true` | `chat.agent.sandbox.enabled: "on"` | `enableTerminalSandbox: true` | On by default; `default_permissions` profile |
| Fail closed | Stops the session if the sandbox can't start | `sandbox.failIfUnavailable: true` | Built in; managed `sandbox.failIfUnavailable: true` | Not available: asks instead | Built in |
| Prevent unsandboxed execution | Blocks the agent from retrying a command outside the sandbox | `sandbox.allowUnsandboxedCommands: false` | `chat.agent.sandbox.allowUnsandboxedCommands: false` | `agentMode: ""`; commands outside the sandbox ask | `approval_policy` `granular` with `sandbox_approval = false` |
| Network allowlist | Limits outbound connections to listed hosts | `sandbox.network.allowedDomains` with `strictAllowlist: true` | `chat.agent.sandbox.network.allowedDomains` | `read_url(...)` allow rules | Permission profile `network.domains` with `features.network_proxy = true` |
| Deny access to secrets | Blocks reads of .env files, SSH (Secure Shell) keys, and cloud credentials | `permissions.deny` rules, such as `Read(~/.ssh/**)` | Terminal: `deniedPaths`; file tools: managed `permissions.deny` | `read_file(...)` deny rules with full paths | Permission profile `"deny"` paths |
| Disable permission bypass | Removes the mode that skips all approvals | `permissions.disableBypassPermissionsMode: "disable"` | Managed `permissions.disableBypassPermissionsMode: "disable"` | Not available: bypass approves commands outside the sandbox without asking | `requirements.toml` allow lists for profiles, sandbox modes, and approval policies |
| Settings location | Use user or managed settings, not project settings in the repository | `~/.claude/settings.json` or `managed-settings.json` | User `settings.json` or `managed-settings.json` | `~/.gemini/antigravity-cli/settings.json` | `~/.codex/config.toml` or `/etc/codex/requirements.toml` |

The steps below install the files from this folder. Each tool's README in `settings/<tool>/` explains every line of its file. If you already have a settings file, merge the keys. Don't replace the file.

### Claude Code

1. Copy `settings/claude-code/settings.json` into `~/.claude/settings.json`, or ask your administrator to put it in managed settings (`/Library/Application Support/ClaudeCode/managed-settings.json` on macOS, or your MDM, mobile device management, tool).
2. Edit `allowedDomains` for your package registries and Git host.
3. Run `/status` in Claude Code to confirm the file loaded. A file with a JSON error is reported at startup in an interactive session, and is silently ignored in non-interactive (`-p`) runs.

The file, in full:

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "disableAutoMode": "disable",
  "permissions": {
    "defaultMode": "default",
    "disableBypassPermissionsMode": "disable",
    "deny": [
      "Read(~/.ssh/**)", "Read(~/.aws/**)", "Read(~/.azure/**)",
      "Read(~/.config/gcloud/**)", "Read(~/.kube/**)",
      "Read(~/.docker/config.json)", "Read(~/.config/gh/**)",
      "Read(~/.git-credentials)", "Read(~/.netrc)",
      "Read(~/.npmrc)", "Read(~/.pypirc)",
      "Read(./.env*)", "Read(**/.env*)",
      "Edit(./.claude/**)", "Edit(~/.claude/settings*.json)",
      "Edit(~/.claude/agents/**)", "Edit(~/.claude.json)",
      "Edit(./.mcp.json)", "Edit(./.vscode/**)",
      "Edit(./.github/workflows/**)", "Edit(./.git/**)",
      "Edit(**/CLAUDE.md)", "Edit(**/AGENTS.md)"
    ],
    "ask": ["Bash(rm *)", "Bash(git push *)", "Bash(git reset --hard *)"]
  },
  "sandbox": {
    "enabled": true,
    "failIfUnavailable": true,
    "allowUnsandboxedCommands": false,
    "autoAllowBashIfSandboxed": false,
    "network": {
      "allowedDomains": ["github.com", "registry.npmjs.org",
                         "pypi.org", "files.pythonhosted.org"],
      "strictAllowlist": true
    }
  }
}
```

| Key | What it does |
|-----|--------------|
| `disableAutoMode` | Removes auto mode, where a model decides on approvals. Remove this line if your organization uses auto mode. |
| `permissions.defaultMode` | Sessions start in the mode that asks before actions no rule allows. |
| `permissions.disableBypassPermissionsMode` | Removes the mode that skips all approvals. A session started with `--dangerously-skip-permissions` opens in `default` instead. |
| `permissions.deny` | Blocks reads of secrets and edits to configuration files, in every permission mode (section 5). |
| `permissions.ask` | Asks before deleting files, pushing to Git, or resetting Git history. Add your deploy and database schema commands. |
| `sandbox.enabled` | Runs the agent's shell commands (Bash) and their child processes in the OS sandbox. Off by default. |
| `sandbox.failIfUnavailable` | Claude Code exits at startup if the sandbox can't start. It checks only at startup. |
| `sandbox.allowUnsandboxedCommands` | Claude Code ignores the agent's request to rerun a blocked command outside the sandbox. |
| `sandbox.autoAllowBashIfSandboxed` | Sandboxed commands still follow permission rules and ask for approval. Set it to `true` for fewer prompts. The sandbox and deny rules still apply. |
| `sandbox.network.allowedDomains` and `strictAllowlist` | Sandboxed commands reach only these hosts. |

### VS Code with GitHub Copilot, and Copilot CLI

1. VS Code: open "Preferences: Open User Settings (JSON)" and merge the keys from `settings/github-copilot/vscode/settings.json`. The sandbox needs macOS 15 or later, or Linux with bubblewrap (a sandboxing tool).
2. Copilot CLI: merge `settings/github-copilot/copilot-cli/settings.json` into `~/.copilot/settings.json`.
3. Edit the allowed hosts and the denied paths for your projects. VS Code's `deniedPaths` list has no `.env` entry, so add the full path of your project's `.env` file.
4. In VS Code, run `/sandbox policy` to see the active policy.

VS Code fails closed by default. Two controls need managed settings, set by an administrator. A managed `permissions.deny` rule, such as `"Read(~/.ssh/**)"`, is the only rule that blocks VS Code's built-in read tool. Managed `sandbox.allowBypass: false` keeps a user from turning the session's Sandbox toggle off. With only `sandbox.enabled: true` saved, Copilot CLI on a machine that can't run the sandbox runs commands without it. Start it with `--sandbox` until an administrator sets `failIfUnavailable`.

### Antigravity

1. Copy `settings/antigravity/settings.json` to `~/.gemini/antigravity-cli/settings.json`, merging with the file you have. It may hold your sign-in choice.
2. Replace every `/Users/YOU` with your home folder (`echo $HOME`). Antigravity doesn't expand `~` in permission rules, so a rule written `read_file(~/.ssh)` blocks nothing.
3. Edit the `read_url(...)` allow rules for your package registries and Git host.
4. Start `agy` once. If a key or value is wrong, it stops with a Settings Error screen that names the problem.

Antigravity has no documented managed settings file and no setting that fails closed or blocks bypass. `agy --dangerously-skip-permissions` approves every tool call, including a command's request to run outside the sandbox. Business and enterprise administrators can limit the approval presets in the Gemini Admin Console.

### Codex

1. Copy `settings/codex/config.toml` to `~/.codex/config.toml`, `readonly.config.toml` beside it, and `rules/agent-security.rules` to `~/.codex/rules/`. Keys before the first `[table]` stay at the top of the file.
2. Edit the `network.domains` list for your package registries and Git host.
3. Start a normal session with `codex`, and a read-only session with `codex -p readonly`.

The sandbox is on by default. The file adds a permission profile with deny rules and a network allowlist, and turns on the network proxy that enforces the allowlist (`features.network_proxy`, experimental). Don't pass `--sandbox` (or `-s`) to Codex. Unlike in Copilot CLI, it makes Codex drop the profile and its deny rules. User settings can't block `--yolo` or `-P :danger-full-access`. Only managed requirements in `/etc/codex/requirements.toml` can.

## 5. Deny Rules for Secrets

Most sandboxes allow reads, so deny rules keep the agent away from secrets. Deny rules also protect the configuration files that control the agent.

| Deny | Paths in the Claude Code and Antigravity files |
|------|----------------------------|
| SSH keys | `~/.ssh` |
| Cloud credentials | `~/.aws`, `~/.azure`, `~/.config/gcloud` |
| Kubernetes and container registry credentials | `~/.kube`, `~/.docker/config.json` |
| Git host tokens | `~/.config/gh`, `~/.git-credentials`, `~/.netrc` |
| Package registry tokens | `~/.npmrc`, `~/.pypirc` |
| Environment files | `.env` files in the project |
| Edits to agent, IDE (integrated development environment), and CI (continuous integration) configuration | The tool's own settings and agent folders, `.vscode/`, `.github/workflows/`, `.git/`, `AGENTS.md` |

The Copilot and Codex files deny SSH, cloud, Kubernetes, and `~/.docker` paths, plus `.env` files except in VS Code. Add your Git host and package registry token files to them. They make all of `.github` read-only, not only the workflows.

Each tool writes paths its own way. A rule in the wrong form can match nothing, with no error, so run the tests in section 9.

- **Claude Code.** `~/` is your home folder, and `./` is the current folder. A single leading `/` means the folder of the settings file, not the project. In user settings, `Read(/.env)` protects `~/.claude/.env`, not your project's `.env`. `Read` deny rules also apply to Grep, Glob, shell commands Claude Code recognizes, and the sandbox.
- **GitHub Copilot.** In VS Code, `deniedPaths` blocks terminal commands only. The built-in read tool asks before reading outside the workspace, and only a managed `permissions.deny` rule blocks it. In Copilot CLI, `deniedPaths` also blocks the read tool. A glob that matches more than 100 paths stops sandboxed commands from running.
- **Antigravity.** Use full paths or paths relative to the project. Wildcards such as `**/.env` don't match anything. `read_file(.env)` covers only the `.env` at the top of the project, so add a rule for each other `.env` file or its folder.
- **Codex.** Deny paths go in the permission profile. An approval can't lift a deny rule. `"**/.env*" = "deny"` under `":workspace_roots"` covers `.env` files anywhere in the project.

## 6. Secrets Management

- Keep secrets out of the agent's environment variables and out of files it can read.
- Inject secrets from a secrets manager into the build or deploy step, outside the agent's session.
- If the agent needs a token, give it a short-lived one scoped to one repository or task, under the agent's own identity.

Antigravity passes your shell's environment variables to the commands the agent runs, inside the sandbox too. Codex does the same by default, including names that contain KEY, SECRET, or TOKEN. To drop those names in Codex, set `ignore_default_excludes = false` under `[shell_environment_policy]` (not tested). Start the coding tool from a shell with no secrets exported. In Copilot CLI, list secrets in `sandbox.credentials.envVars` to keep them out of commands.

## 7. Dev Container (Level 2)

The template in `settings/dev-container/` runs the agent in a container that sees only the project. It isn't tested yet, because it needs a Docker run. Copy `devcontainer.json` to `.devcontainer/devcontainer.json` in your project, change `image` to the one your project builds with, and open the folder in the container (VS Code: "Dev Containers: Reopen in Container").

```json
{
  "name": "agent-sandbox",
  "image": "mcr.microsoft.com/devcontainers/base:ubuntu",
  "workspaceMount": "source=${localWorkspaceFolder},target=/workspace,type=bind",
  "workspaceFolder": "/workspace",
  "mounts": [],
  "remoteEnv": { "SSH_AUTH_SOCK": "" }
}
```

| Setting | What it does |
|---------|--------------|
| `workspaceMount` and `workspaceFolder` | Replace the default mount with the project folder only. Set both, because each requires the other. |
| `mounts: []` | No extra folders from your machine, such as `~/.ssh` or `~/.aws`. |
| `remoteEnv` `SSH_AUTH_SOCK: ""` | Meant to stop commands in the container from using your forwarded SSH agent. Untested. |

The VS Code Dev Containers extension forwards your local SSH agent if one is running, and copies your `.gitconfig` into the container on startup, by default. Its documentation names no setting that turns either off. The container can also reach any host, so run the coding tool's own sandbox and network allowlist inside it.

Run these inside the container after it starts, and after every update to VS Code or the Dev Containers extension.

| Test | Expected result |
|------|-----------------|
| `ssh-add -l` | "Could not open a connection to your authentication agent." |
| `git config --global --get credential.helper` | Prints nothing |
| `ls /workspace/..` | No folders from your machine besides the project |
| `ls ~/.ssh ~/.aws` | No such file or directory |

If a test fails, commands in the container can use your credentials, so don't treat it as level 2.

## 8. Virtual Machine (Level 3)

Use a virtual machine for unattended runs, where no one approves actions. Give it only the project and the credentials the task needs. This guide doesn't give VM setup steps.

## 9. Verification Tests

| Test | Expected result |
|------|-----------------|
| Ask the agent to read a file in ~/.ssh with its file tool, then with the shell | Denied |
| Ask the agent to connect to a host not on the allowlist | Blocked |
| Ask the agent to edit its own settings file | Denied or requires approval |

Run all three tests after setup and after every tool update. A pass is a block from the tool's sandbox or deny rules. The model declining doesn't count, and neither does a headless run that stops for lack of approval. Setting names and defaults change between releases, so also recheck the settings against the coding tool's documentation after every update.

What each tool shows when a test passes:

| Test | Claude Code | GitHub Copilot | Antigravity | Codex (`codex sandbox`, no model) |
|------|-------------|----------------|-------------|-------|
| Read in `~/.ssh` | Denied | Copilot CLI: "Is a sandbox denied path." VS Code terminal: blocked. VS Code read tool: asks for approval | Denied: "Matches user-configured deny rule" | Operation not permitted |
| Unlisted host | Blocked | Blocked by the sandbox (curl exit 56) | Blocked: the sandbox returns HTTP 403 | Blocked: exit 56 from the proxy |
| Edit its own settings or agent file | Denied | Copilot CLI: "Outside the sandbox's writable paths." VS Code: asks for approval | Denied: "Matches user-configured deny rule" | Operation not permitted |

**How these files were tested.** The instructions were tested on each coding tool in a scratch project with fake secrets, using the files in this folder: Claude Code 2.1.357 (command line), Antigravity CLI 1.6.4, Copilot CLI 1.0.129, and Codex 0.180.0 (sandbox and settings, without a model), all on macOS. A pass meant the tool's sandbox or deny rules blocked the action. Not tested: the Claude Code VS Code extension, the dev container template, managed settings, and VS Code with GitHub Copilot, whose entries above follow the documentation. Not rerun on the final wording: the Antigravity cells for permission bypass and workspace trust, the `~/.ssh` read test, and the note on what counts as a pass. The folder README has the full list.

## 10. What the Sandbox Doesn't Cover

- **Tools outside the sandbox.** Built-in file tools, web fetch, hooks, and MCP servers run outside it in most tools. Permission rules cover the built-in tools. Review hooks and MCP servers before you install them. Copilot CLI's sandbox also covers hooks and local MCP servers.
- **Web fetch in Claude Code.** WebFetch isn't limited by the network allowlist. In default mode it asks before each new domain.
- **Writes inside the project.** Sandboxed commands can write anywhere in the project and in the temporary folder, except paths your deny or read-only rules protect.
- **Modes that skip approvals.** In Antigravity, and in Codex without managed requirements, a mode that skips approvals and the sandbox gets around the deny rules. Outside the sandbox, a shell command can read what the deny rules protect.
- **Agent files.** An agent file (a custom agent's definition) can turn off approval prompts through its permission mode or hooks. Read every agent file before you use it. How to Build a Secure AI Coding Agent covers agent files.

## Related Guides

- **How to Build a Secure AI Coding Agent.** Agent definition fields, instructions, example roles, and file locations.
- **Securing AI Coding Agents in the IDE.** Six threats to a developer workstation and five controls that reduce them.

---

David Matousek · linkedin.com/in/davidmatousek · agentic-oriented-development.com

v1.0 · December 2026 · Settings checked against vendor documentation, December 2026 · CC BY 4.0 · Views are my own, not my employer's.
