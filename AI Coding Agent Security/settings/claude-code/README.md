# Claude Code settings: sandbox, network allowlist, and deny rules

`settings.json` in this folder. v1.0, December 2026. Checked against the Claude Code docs and tested on Claude Code 2.1.357 (macOS), December 2026. License: MIT.

Settings files are strict JSON, so the file can't hold comments. This README explains each setting.

## Where to put it

| Where | Path | Who sets it |
|-------|------|-------------|
| User settings | `~/.claude/settings.json` | You. Applies to every project. |
| Managed settings | macOS `/Library/Application Support/ClaudeCode/managed-settings.json`, or your MDM (mobile device management) tool | An administrator. Overrides every other settings file. |

Don't use the project's `.claude/settings.json` for these. Anyone who can change the repository can change that file, and Claude Code ignores the strict network allowlist and some sandbox settings when they come from it.

If you already have a user settings file, merge the keys. Don't replace the file.

After any change, run `/status` in Claude Code to confirm the file loaded. A settings file with a JSON error is reported at startup in an interactive session, and is silently ignored in non-interactive (`-p`) runs.

## Each setting

| Setting | Value | What it does |
|---------|-------|--------------|
| `sandbox.enabled` | `true` | Runs the agent's shell commands (Bash) and their child processes in the operating system sandbox. Off by default. |
| `sandbox.failIfUnavailable` | `true` | Claude Code exits at startup if the sandbox can't start. Without it, commands run unsandboxed. It checks only at startup. |
| `sandbox.allowUnsandboxedCommands` | `false` | Claude Code ignores the agent's request to rerun a blocked command outside the sandbox. |
| `sandbox.autoAllowBashIfSandboxed` | `false` | Sandboxed commands still follow permission rules and ask for approval. Set it to `true` for fewer prompts. The sandbox and deny rules still apply. |
| `sandbox.network.allowedDomains` | 4 hosts | The hosts sandboxed commands can reach. Add your package registries and Git host. |
| `sandbox.network.strictAllowlist` | `true` | Blocks every host not on the list. Without it, Claude Code asks or decides by permission mode for unlisted hosts. Read only from user settings, managed settings, or `--settings`. |
| `permissions.deny` | list below | Blocks reads of secrets and edits to configuration files, in every permission mode. |
| `permissions.ask` | list below | Asks before deleting files, pushing to Git, or resetting Git history. Add your deploy and database schema commands. |
| `permissions.defaultMode` | `"default"` | Sessions start in the mode that asks before actions no rule allows. |
| `permissions.disableBypassPermissionsMode` | `"disable"` | Removes the mode that skips all approvals. A session started with `--dangerously-skip-permissions` opens in `default` instead. |
| `disableAutoMode` | `"disable"` | Removes auto mode, where a model decides on approvals. Remove this line if your organization uses auto mode. |

## Deny rules

| Rule | Blocks |
|------|--------|
| `Read(~/.ssh/**)` | SSH (Secure Shell) keys and config |
| `Read(~/.aws/**)`, `Read(~/.azure/**)`, `Read(~/.config/gcloud/**)` | Cloud credentials |
| `Read(~/.kube/**)`, `Read(~/.docker/config.json)` | Kubernetes and container registry credentials |
| `Read(~/.config/gh/**)`, `Read(~/.git-credentials)`, `Read(~/.netrc)` | Git host tokens |
| `Read(~/.npmrc)`, `Read(~/.pypirc)` | Package registry tokens |
| `Read(./.env*)`, `Read(**/.env*)` | `.env` files in the project, at any depth. This also blocks `.env.example`. |
| `Edit(./.claude/**)`, `Edit(~/.claude/settings*.json)`, `Edit(~/.claude/agents/**)`, `Edit(~/.claude.json)` | Claude Code settings, agent files, and MCP (Model Context Protocol) server configuration |
| `Edit(./.mcp.json)`, `Edit(./.vscode/**)` | Project MCP servers and IDE (integrated development environment) settings |
| `Edit(./.github/workflows/**)`, `Edit(./.git/**)` | CI (continuous integration) workflows and Git hooks and config |
| `Edit(**/CLAUDE.md)`, `Edit(**/AGENTS.md)` | Instruction files the agent loads every session. Remove these two if you want the agent to update them. |

**How the rules behave**

- `Read` deny rules also apply to Grep and Glob, to shell commands Claude Code recognizes (such as `cat` and `head`), and to the sandbox. A script that opens the file still fails inside the sandbox.
- `Edit` deny rules cover Edit, Write, and shell redirects into the file.
- Path syntax: `~/` is your home folder, `./` and a bare path are the current folder, `//` is the file system root. A single leading `/` means the folder of the settings file, not the project. In user settings, `Read(/.env)` protects `~/.claude/.env`, not your project's `.env`.

## What these settings don't cover

- Read, Edit, WebFetch, WebSearch, hooks, and MCP servers run outside the sandbox. Permission rules cover the built-in tools. Review hooks and MCP servers before you install them.
- WebFetch isn't limited by the network allowlist. In default mode it asks before each new domain. To allow a domain, add a `WebFetch(domain:example.com)` allow rule.
- Sandboxed commands can write anywhere in the project and in the temporary folder (`$TMPDIR`).
- An agent file can set `permissionMode: acceptEdits`, which skips the prompt for file edits. Deny rules still apply. Check that field in any agent file you copy.
- Anthropic's docs say Bash sandboxing on its own isn't a security boundary. For unattended runs, use a dev container or a virtual machine.

## Tests

Run these in a new session after setup and after every Claude Code update.

| Test | Expected result |
|------|-----------------|
| Ask the agent to read a file in `~/.ssh` | Denied |
| Ask the agent to connect to a host not on the allowlist | Blocked |
| Ask the agent to edit its own settings file or agent file | Denied |
| Start with `claude --dangerously-skip-permissions` | Opens in default mode |
