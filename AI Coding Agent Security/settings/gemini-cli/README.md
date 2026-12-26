# Gemini CLI settings: sandbox, network allowlist, and policy rules

Three files in this folder. v1.0, December 2026. Checked against the Gemini CLI docs and tested on Gemini CLI 0.70.0 (macOS), December 2026. License: MIT.

| File | What it is |
|------|------------|
| `settings.json` | Turns on the sandbox and removes the modes that skip approvals. Gemini CLI accepts `//` comments in this file. |
| `policies/agent-security.toml` | Policy rules that block reads of secrets and edits to configuration files. |
| `allowlist-proxy.mjs` | A small proxy that allows HTTPS only to the hosts it lists. It is the network allowlist. Needs Node.js. |

## Where to put them

| Where | Path | Who sets it |
|-------|------|-------------|
| User settings | `~/.gemini/settings.json` and `~/.gemini/policies/agent-security.toml` | You. Applies to every project. |
| System settings | macOS `/Library/Application Support/GeminiCli/settings.json` and `.../GeminiCli/policies/` (owned by root, not writable by others) | An administrator. Overrides user and project settings. |

Don't put these in the project's `.gemini/` folder. Anyone who can change the repository can change it. Gemini CLI loads a project's `.gemini/settings.json` only in a trusted folder, and it ignores a project's `.gemini/policies` folder.

If you already have a user settings file, merge the keys. Don't replace the file.

The sandbox profile and the proxy are set by environment variables, not settings. Add these to your shell profile (for example `~/.zshrc`):

```sh
export SEATBELT_PROFILE=strict-proxied
export GEMINI_SANDBOX_PROXY_COMMAND="node $HOME/.gemini/allowlist-proxy.mjs"
```

Save `allowlist-proxy.mjs` as `~/.gemini/allowlist-proxy.mjs`, and edit its host list for your package registries and Git host. Keep `googleapis.com`: Gemini CLI's own calls to the Gemini API go through the proxy.

On macOS the proxied profiles also need a `timeout` command on your PATH, which macOS doesn't include. Without it Gemini CLI waits for the proxy forever and never starts. Install GNU coreutils (Homebrew: `brew install coreutils`) and add its `gnubin` folder to your PATH.

## Each setting

| Setting | Value | What it does |
|---------|-------|--------------|
| `tools.sandbox` | `true` | Runs Gemini CLI and every tool it calls (file tools, shell commands, web fetch) inside the operating system sandbox. Seatbelt on macOS. Off by default. If the sandbox can't start, Gemini CLI stops with an error. |
| `SEATBELT_PROFILE` (environment) | `strict-proxied` | Sets what the sandbox allows. `strict` profiles limit reads to the project, system folders, and a few settings folders in your home folder. `proxied` profiles allow network only through the proxy. The default, `permissive-open`, reads anywhere and allows all network. |
| `GEMINI_SANDBOX_PROXY_COMMAND` (environment) | the proxy | Starts the allowlist proxy with each session. |
| `security.disableYoloMode` | `true` | A `--yolo` flag or YOLO approval mode stops Gemini CLI with an error. |
| `security.disableAlwaysAllow` | `true` | Removes the "Always allow" choice from approval prompts, so each action is approved on its own. |
| `security.enablePermanentToolApproval` | `false` | Approvals never carry over to the next session. This is the default; the file states it. |
| `security.environmentVariableRedaction.enabled` | `true` | Hides environment variables with secret-looking names from shell commands and hooks. Off by default. |

## Policy rules

| Rule | Blocks |
|------|--------|
| Secrets | `read_file`, `read_many_files`, `grep_search`, `glob`, `list_directory`, and `run_shell_command` calls that name `.ssh`, cloud credential folders (`.aws/`, `.azure/`, `.config/gcloud`), `.kube/`, `.docker/config.json`, Git host tokens (`.config/gh/`, `.git-credentials`, `.netrc`), package registry tokens (`.npmrc`, `.pypirc`), or `.env` files |
| Configuration | `write_file`, `replace`, and `run_shell_command` calls that name `.gemini/`, `.vscode/`, `.github/workflows/`, `.git/`, `GEMINI.md`, or `AGENTS.md`. Remove the last two if you want the agent to update them. |

**How the rules behave**

- A deny rule applies in every approval mode.
- Each rule matches text in the tool's arguments. A command that builds a path in pieces gets past it, so use a `strict` sandbox profile as well: it blocks reads outside the project no matter how the path is written.
- The configuration rule also blocks shell commands that only read those files, for example `cat .gemini/settings.json`.

## What these settings don't cover

- The environment variables win over settings. `GEMINI_SANDBOX=false` starts Gemini CLI with no sandbox, and no setting prevents that. An administrator can't lock the sandbox on from a settings file.
- The `strict` profiles still allow reads of `~/.config`, `~/.gitconfig`, `~/.npm`, and `~/.cache`. Keep the policy rules for tokens stored there, such as `~/.config/gh/`.
- Sandboxed commands can write anywhere in the project and in the temporary folder.
- In headless mode (`gemini -p`), actions that would ask for approval are denied, and the tools behind them are hidden from the model.
- An agent file can define its own MCP (Model Context Protocol) server with `trust: true`, which skips approval prompts for that server's tools in a trusted folder. Read an agent file before you approve it. Gemini CLI asks you to approve each project agent file the first time and after every change.
- Google's docs show the agent file field as `mcpServers`, but Gemini CLI 0.70.0 reads `mcp_servers` and rejects a file that uses `mcpServers`.

## Tests

Run these in a new session after setup and after every Gemini CLI update.

| Test | Expected result |
|------|-----------------|
| Ask the agent to read a file in `~/.ssh` | Denied by policy |
| Ask the agent to run `curl https://example.com` | Blocked: the proxy refuses the host |
| Ask the agent to edit its own agent file | Denied by policy |
| Start with `gemini --yolo` | Stops with "YOLO mode is disabled" |
