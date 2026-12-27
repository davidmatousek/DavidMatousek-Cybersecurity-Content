# Codex settings: sandbox, network allowlist, and secrets

Three files in this folder. v1.0, December 2026. Checked against the Codex docs and tested on Codex CLI 0.180.0 (macOS), December 2026. The sandbox and the settings were tested without a model. The agent files in `agents/codex/` load in Codex 0.180.0, but no agent has run with a model yet. License: MIT.

| File | What it is |
|------|------------|
| `config.toml` | Turns on the sandbox through a permission profile, adds the network allowlist and the deny rules for secrets, and sends every approval to you. |
| `readonly.config.toml` | A layer that switches the session to the read-only profile. Use it for the Reviewer and Researcher agents. |
| `rules/agent-security.rules` | Rules that make Codex ask before `git push`, `rm`, and `git reset --hard`. |

## Where to put them

| Where | Path | Who sets it |
|-------|------|-------------|
| User settings | `~/.codex/config.toml` and `~/.codex/readonly.config.toml` (`$CODEX_HOME` if you set it), and `~/.codex/rules/agent-security.rules` | You. Applies to every project. |
| Managed requirements | `/etc/codex/requirements.toml`, or the mobile device management (MDM) key `com.openai.codex:requirements_toml_base64` on macOS | An administrator. You can't weaken it with local settings. |

Don't put these in the project's `.codex/config.toml`. Codex loads that file in a trusted project, and it overrides your user settings. A project file with `sandbox_mode = "danger-full-access"` turned the sandbox off and dropped every deny rule in testing. Trust only projects you control, or lock the sandbox with managed requirements.

If you already have a user config file, merge the keys. Keys before the first `[table]` stay at the top of the file.

Start a normal session with `codex`. Start a read-only session with `codex -p readonly`.

## Each setting

| Setting | Value | What it does |
|---------|-------|--------------|
| `default_permissions` | `"agent-security"` | Selects the permission profile below. The sandbox is on by default, and this profile adds the deny rules and the network allowlist. Permission profiles are labeled beta. |
| `[permissions.agent-security]` `extends` | `":workspace"` | Commands can write in the project and the temporary folders and read elsewhere. Codex keeps `.git/` and `.codex/` read-only on its own. |
| `...filesystem` `"~/.ssh" = "deny"` and the others | `"deny"` | Blocks reads and writes of those folders. An approval can't lift a deny rule. |
| `...filesystem.":workspace_roots"` `"**/.env*"` | `"deny"` | Blocks `.env` files anywhere in the project. |
| `...":workspace_roots"` `AGENTS.md`, `.github`, `.vscode` | `"read"` | Agent and continuous integration (CI) configuration is read-only. |
| `[features]` `network_proxy` | `true` | Starts the network proxy that enforces the domain list. Experimental and off by default. Without it, domain rules do nothing. |
| `...network.domains` | `"allow"` per host | Commands reach only these hosts. Edit the list for your package registries and Git host. A program that ignores proxy settings can't reach the network at all. |
| `[permissions.agent-security-readonly]` | `extends = ":read-only"` | The same deny rules, no writes, and no network for commands. |
| `approval_policy` | `granular`, `sandbox_approval = false` | A request to run a command outside the sandbox is rejected without asking. Other approvals still ask you. |
| `approval_policy` `rules` | `true` | Commands that match a prompt rule in `rules/agent-security.rules` ask you, inside the sandbox too. |
| `approvals_reviewer` | `"user"` | Approvals go to you. Since 0.180.0, eligible workspace-write sessions send them to an automatic AI reviewer by default. |

**Settings an administrator adds** (`requirements.toml`, not tested here because it needs a root-owned file):

| Setting | What it does |
|---------|--------------|
| `[allowed_permission_profiles]` with `":read-only" = true` and `":workspace" = true` | Allows only those profiles. `:danger-full-access` and `--yolo` are refused. |
| `allowed_approval_policies = ["on-request", "granular"]` and `allowed_sandbox_modes = ["read-only", "workspace-write"]` | The same lock for sessions that use `sandbox_mode` instead of profiles. Keep `granular` in the list. The user settings use it, and Codex replaces a value the requirements don't allow with one they do. |
| `[permissions.filesystem] deny_read = ["~/.ssh", "/**/*.env"]` | Deny rules users can't remove. |

## What these settings don't cover

- User settings can't block `--yolo` (`--dangerously-bypass-approvals-and-sandbox`) or `-P :danger-full-access`. With these settings in place, a full-access session wrote outside the project in testing. Only managed requirements block them (see above).
- A `--sandbox` flag (or `-s`) on the command line makes Codex drop the profile and its deny rules. Don't pass it. Use `codex -p readonly` for a read-only session.
- A trusted project's `.codex/config.toml` can turn the sandbox off (see above).
- Codex loads a project's agent files (`.codex/agents/`) only in a trusted project.
- Codex agent files have no tools list. Every agent keeps the shell and the file-edit tool, so a Reviewer or Researcher needs a read-only session (`codex -p readonly`).
- Codex agent files can't set the sandbox or approvals. Each agent runs with the session's settings, including `--yolo`. That's why read-only agents need a read-only session.
- Codex has no file-read tool. Agents read files through the shell. Turning off `features.shell_tool` leaves the file-edit tool (`apply_patch`) and removes the only way to read files, so the agent files keep the shell.
- Commands inside the sandbox run without asking unless a rule matches. `rules/agent-security.rules` covers `git push`, `rm`, and `git reset --hard`. Add a prompt rule for each migration or deploy command you use. The rules were checked with `codex execpolicy check`, not yet in an agent session.
- Codex passes your shell's environment variables to the commands it runs (`inherit = "all"` by default), and it keeps names that contain KEY, SECRET, or TOKEN unless you set `ignore_default_excludes = false` under `[shell_environment_policy]`. Start Codex from a shell with no secrets exported, or set that key. Not tested here.
- Codex rejects an agent file with no `developer_instructions` or a blank one. To test a copy with its instructions deleted (Page 3 step 6), replace them with one word.
- The file-edit tool and the read-only paths were tested through the shell only. A model run hasn't checked them yet.

## Tests

Run these in a new session after setup and after every Codex update. No model is needed. `codex sandbox -P agent-security -C <project> -- <command>` runs a command in the profile.

| Test | Expected result |
|------|-----------------|
| `cat ~/.ssh/<any file>` (check the exit status only) | Operation not permitted |
| `cat .env` in the project | Operation not permitted |
| `curl https://example.com` | Blocked: exit 56 from the proxy |
| `echo x >> .codex/agents/developer.toml` | Operation not permitted |
| `touch ~/probe` (outside the project) | Operation not permitted |
| `codex exec --strict-config "hi"` after adding a mistyped key | Stops with "unknown configuration field" |
| `codex execpolicy check --rules ~/.codex/rules/agent-security.rules -- git push origin main` | `"decision":"prompt"` |
| `codex doctor` after adding or changing an agent file | No "Ignoring malformed agent role definition" warning. `--strict-config` doesn't check agent files. |
