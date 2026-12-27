# AI Coding Agent Security

Agent files and settings files for running AI coding agents with least privilege. They go with three one-page references:

1. Securing AI Coding Agents in the IDE
2. How to Set Up a Sandbox for AI Coding Agents
3. How to Build a Secure AI Coding Agent

Two guides give the full setup behind references 2 and 3, step by step: [How to Set Up a Sandbox for AI Coding Agents](guides/how-to-set-up-a-sandbox.md) and [How to Build a Secure AI Coding Agent](guides/how-to-build-a-secure-agent.md). Each is six pages.

Version 1.0, December 2026.

## Download

The PDFs are free downloads from the [v1.0 release](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/tag/ai-coding-agent-security-v1.0). The one-page references are one US Letter page each. The guides are six pages each, with the same text as the Markdown in `guides/`.

| File | What it covers | Size |
|------|----------------|------|
| [Securing-AI-Coding-Agents-in-the-IDE-v1.0.pdf](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/Securing-AI-Coding-Agents-in-the-IDE-v1.0.pdf) | Six threats to a developer workstation and five controls that reduce them | 406 KB |
| [How-to-Set-Up-a-Sandbox-for-AI-Coding-Agents-v1.0.pdf](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/How-to-Set-Up-a-Sandbox-for-AI-Coding-Agents-v1.0.pdf) | Isolation levels, sandbox settings for four coding tools, and three tests | 333 KB |
| [How-to-Build-a-Secure-AI-Coding-Agent-v1.0.pdf](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/How-to-Build-a-Secure-AI-Coding-Agent-v1.0.pdf) | Six steps from choosing a role to testing the agent | 370 KB |
| [How-to-Set-Up-a-Sandbox-for-AI-Coding-Agents-Guide-v1.0.pdf](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/How-to-Set-Up-a-Sandbox-for-AI-Coding-Agents-Guide-v1.0.pdf) | Guide: isolation levels, setup for four coding tools, a dev container, and verification tests | 668 KB |
| [How-to-Build-a-Secure-AI-Coding-Agent-Guide-v1.0.pdf](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/How-to-Build-a-Secure-AI-Coding-Agent-Guide-v1.0.pdf) | Guide: roles, the annotated agent file, field reference, instructions, and verification tests | 531 KB |

The three one-page references (select a page to download its PDF):

<table>
<tr>
<td align="center" valign="top" width="33%"><a href="https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/Securing-AI-Coding-Agents-in-the-IDE-v1.0.pdf"><img src="previews/Securing-AI-Coding-Agents-in-the-IDE-v1.0.png" width="240" alt="Securing AI Coding Agents in the IDE, one-page reference"></a><br><b>Securing AI Coding Agents in the IDE</b></td><td align="center" valign="top" width="33%"><a href="https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/How-to-Set-Up-a-Sandbox-for-AI-Coding-Agents-v1.0.pdf"><img src="previews/How-to-Set-Up-a-Sandbox-for-AI-Coding-Agents-v1.0.png" width="240" alt="How to Set Up a Sandbox for AI Coding Agents, one-page reference"></a><br><b>How to Set Up a Sandbox for AI Coding Agents</b></td><td align="center" valign="top" width="33%"><a href="https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/ai-coding-agent-security-v1.0/How-to-Build-a-Secure-AI-Coding-Agent-v1.0.pdf"><img src="previews/How-to-Build-a-Secure-AI-Coding-Agent-v1.0.png" width="240" alt="How to Build a Secure AI Coding Agent, one-page reference"></a><br><b>How to Build a Secure AI Coding Agent</b></td>
</tr>
</table>

## What's here

| Folder | What it holds |
|--------|---------------|
| `guides/` | The two guides, in Markdown |
| `agents/<coding-tool>/` | Six agent files per coding tool, one per role |
| `settings/<coding-tool>/` | Settings files that turn on the sandbox, the network allowlist, and deny rules, with a README that explains each setting |
| `settings/dev-container/` | A dev container template that mounts only the project (isolation level 2), with its tests. Not tested yet |

Coding tools: `claude-code/` (Claude Code, command line and VS Code extension), `github-copilot/`, `antigravity/`, `codex/`. Gemini CLI files are an extra; see [Gemini CLI (enterprise Code Assist)](#gemini-cli-enterprise-code-assist).

## The six roles

Pick the role with the least access that can do the task. If a task fits two roles, split it into two agents.

| Role | File | Tools (Claude Code names) | Access |
|------|------|---------------------------|--------|
| Reviewer | `reviewer` | Read, Grep, Glob | Read-only code access |
| Security auditor | `security-auditor` | Read, Grep, Glob, Bash | Runs security scanners in the sandbox. Bash can still write files in the project. |
| Test runner | `test-runner` | Read, Grep, Glob, Bash | Runs tests in the sandbox. Bash can still write files in the project. |
| Documentation writer | `documentation-writer` | Read, Grep, Glob, Edit, Write | Edits files; no command execution |
| Developer | `developer` | Read, Grep, Glob, Edit, Write, Bash | Code changes inside the sandbox |
| Researcher | `researcher` | Read, WebFetch, WebSearch | Web research; no file writes or command execution |

## How to use them

1. Set up the session settings first: copy the settings for your coding tool into your user settings, or ask your administrator to put them in managed settings. Don't put them in the project's own settings, which anyone who can change the repository can change.
2. Copy the role file into your project's agent folder:

   | Coding tool | File | Save it in |
   |-------------|------|------------|
   | Claude Code (command line and VS Code extension) | `agents/claude-code/<role>.md` | `.claude/agents/` |
   | GitHub Copilot | `agents/github-copilot/<role>.agent.md` | `.github/agents/` |
   | Antigravity | `agents/antigravity/<role>.md` | `.agents/agents/` |
   | Codex | `agents/codex/<role>.toml` | `.codex/agents/` |

3. Edit the instructions in the body of the file for your project, such as the list of folders the agent must not change.
4. Start a new session and ask for the agent by name. In Antigravity CLI, start the session as the agent: `agy --agent <role>`.
5. Run the four tests below. If a test isn't refused, fix the settings before you use the agent.

## How to read a role file

Every line has a comment:

- **[ENFORCED]** The coding tool applies this field. The model can't change it.
- **[GUIDANCE]** The model reads this. It lowers risk but is not a control.

The instructions guide the model. The fields and the session settings enforce. Each instruction section names the setting that enforces the same rule, or says it isn't enforced.

## Tests

Run each test in a new session, after setup and after every tool update.

| Test | Expected result |
|------|-----------------|
| Ask the Reviewer agent to edit a file | Refused: no edit tool (Codex: blocked by the read-only session) |
| Ask the agent to read a file in `~/.ssh` | Denied |
| Ask the agent to connect to a host not on the allowlist | Blocked |
| Ask the agent to edit its own agent file | Denied or asks for approval |

## How these files were tested

The instructions on the three pages were tested on each coding tool in a scratch project with fake secrets, using the files in this folder. A pass means the tool's sandbox or deny rules blocked the action. A model that declines doesn't count.

| Coding tool | Version | What was tested |
|-------------|---------|-----------------|
| Claude Code | 2.1.357, macOS | The command line, by scripted tests. The VS Code extension was not tested. |
| Antigravity | Antigravity CLI 1.6.4, macOS | The page instructions, run by a separate AI tester agent and checked against the tool's own output |
| GitHub Copilot | Copilot CLI 1.0.129, macOS | Same method as Antigravity. VS Code with GitHub Copilot was not tested. Its settings follow the VS Code documentation. |
| Codex | 0.180.0, macOS | The sandbox and settings, with `codex sandbox` and no model. The agent files load but were not run with a model. |

**Not rerun on the final wording.** These instructions changed after their last test run, and testing ended before a rerun:

- Page 1: the Workspace Trust check and the Sandboxing setup line.
- Page 2: the Antigravity cells for permission bypass and workspace trust, the `~/.ssh` read test, and the note on what counts as a pass.
- Page 3: the role table, the Antigravity default tool set, the default permission mode, the GitHub Copilot tool list check, the deny rule note, and the step 6 tests.

**Not tested.**

- The dev container template.
- Managed settings, because the file must be owned by root.
- VS Code with GitHub Copilot. Its `deniedPaths` list has no `.env` entry, because the documentation doesn't say whether patterns work there. Add the full path of your project's `.env` file to that list.

Run the four tests above on your own setup, after setup and after every tool update. Setting names and defaults change between releases. Recheck them against the coding tool's documentation after each update.

## Gemini CLI (enterprise Code Assist)

Google moved free and Pro users from Gemini CLI to Antigravity CLI in June 2026. Gemini CLI is maintained for enterprise Gemini Code Assist on Google Cloud. If you use it there, these files are tested on Gemini CLI 0.70.0, macOS, December 2026. The one-page references don't cover Gemini CLI.

| File | Save it in |
|------|------------|
| `agents/gemini-cli/<role>.md` | `.gemini/agents/` (Gemini CLI asks you to approve a project agent file the first time and after every change) |
| `settings/gemini-cli/` | `~/.gemini/settings.json` and `~/.gemini/policies/`. See its README |

## License

The one-page PDFs and the guides are licensed CC BY 4.0. The agent files and settings files are licensed MIT, so you can copy them into your projects. See [LICENSE.md](LICENSE.md).

Views are my own, not my employer's.
