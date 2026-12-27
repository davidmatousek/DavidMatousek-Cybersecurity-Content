# Security Manifesto

Ten secure-coding rules for AI coding agents, and the check that enforces each one. You add the rules to your project's instruction file, and the coding agent reads them at the start of each session. Each rule names the continuous integration (CI) or review check that enforces it. Your team sets up those checks. This folder doesn't include them. The rules cover the code the agent writes. For the agent's own permissions and sandbox, see [AI Coding Agent Security](../AI%20Coding%20Agent%20Security/README.md).

<a href="Security-Manifesto-v2.0.png"><img src="Security-Manifesto-v2.0.png" width="640" alt="Security Manifesto v2.0, the one-page reference"></a>

[View the PDF](Security-Manifesto-v2.0.pdf) · [Download PDF (v2.0, 280 KB)](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/security-manifesto-v2.0/Security-Manifesto-v2.0.pdf)

Version 2.0, December 2026, by David Matousek.

## Files

| File | What it is |
|------|------------|
| [SecurityManifesto.md](SecurityManifesto.md) | The ten rules and the Definition of done (the checks a change must pass before it counts as finished), written for a coding agent to read. Its contents go into your AGENTS.md file, as the setup below shows. |
| [Security-Manifesto-v2.0.pdf](Security-Manifesto-v2.0.pdf) | The same rules on one US Letter page, with setup notes and a glossary. [Download PDF (v2.0, 280 KB)](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/security-manifesto-v2.0/Security-Manifesto-v2.0.pdf) |
| [Security-Manifesto-v2.0.png](Security-Manifesto-v2.0.png) | The page as an image. |
| [v1.0/](v1.0/) | The 2025 version, kept for reference. |

## Set it up

1. **Add the rules to AGENTS.md.** Add the contents of [SecurityManifesto.md](SecurityManifesto.md) to the end of your project's AGENTS.md file, the shared instruction file that many coding agents read. If your project has no AGENTS.md, create one at the repository root. The [agents.md](https://agents.md/) site lists the coding agents that read it. If yours isn't listed, add the contents to the instruction file your agent does read.
2. **Claude Code: load AGENTS.md from CLAUDE.md.** Skip this step if you don't use Claude Code. CLAUDE.md is Claude Code's own instruction file. Claude Code reads AGENTS.md only when the project has no CLAUDE.md. If your project has no CLAUDE.md, step 1 is enough. If it has one, or you add one later, add this line anywhere in it:

   ```markdown
   @AGENTS.md
   ```

   The `@` line is Claude Code's import syntax, and it loads the file into every session. A sentence that only names the file, such as "Follow the rules in AGENTS.md," doesn't.
3. **Set up the checks.** Instruction files (AGENTS.md, CLAUDE.md) are not enforced. The agent can skip a rule, so each rule names the check that enforces it. Add these checks to your CI pipeline and review process:

   | Rule | Check |
   |-------|-------|
   | 1. Use memory-safe languages | Design review of the language chosen for new code, and, if you use Rust, a linter rule that flags `unsafe` blocks (code that turns off Rust's memory-safety checks) |
   | 2. Validate all input | Static application security testing (SAST) as a required CI check |
   | 3. Secure by default | Access-control tests that confirm unauthorized requests are denied |
   | 4. Log and alert | Tests that confirm security events are logged, and alert rules in your monitoring tool |
   | 5. Least privilege | Infrastructure-as-code scanning in CI, and review of every permission change |
   | 6. Encrypt data | SAST rules for weak cryptography and TLS settings |
   | 7. Fail securely | Tests for error and timeout paths |
   | 8. Check every dependency | Reviewer sign-off on each new package, software composition analysis (SCA) and a lockfile check in CI, and a software bill of materials (SBOM) for each release |
   | 9. Keep secrets out of code | Secret scanning in a pre-commit hook and in CI |
   | 10. Security tests and human review | Branch protection that requires SAST, SCA, and secret scanning to pass, plus a human approval, before merge |

4. **Check that the rules loaded.** Start a new session and ask the coding agent to list the security rules it was given. If it can't name the ten rules, the file isn't loaded. This test shows the rules are loaded, not that they're followed. The checks in step 3 do that.


## What changed from v1.0

- Each rule names the check that enforces it, because instruction files are not enforced.
- The setup loads the file into every session. The v1.0 setup named the file in a sentence in CLAUDE.md, which doesn't load it.
- It works with any coding agent that reads AGENTS.md, not only Claude Code.
- New in the rules: confirm a package exists before adding it (AI models invent package names), pin versions in a lockfile, build an SBOM, treat AI model output as untrusted input, support phishing-resistant multi-factor authentication (MFA), hash passwords with a slow, salted function, make algorithms configurable so you can move to post-quantum key exchange, and leave merge to a person.
- New section: a Definition of done, with each item labeled Code (a test or scanner) or Human (a reviewer).
- Removed: the canned replies and refusal message that v1.0 scripted for the agent. They shaped its tone but not the code's security. Also removed: the lists by technology (web, API, database, cloud). Scanner jobs that v1.0 asked the agent to do, such as scanning for secrets, are now checks in CI.
- Shorter: SecurityManifesto.md is 116 lines, down from 189. [Anthropic advises](https://code.claude.com/docs/en/memory) keeping CLAUDE.md under 200 lines, because longer files use more of the agent's context window (the text it can hold at once) and are followed less reliably. Imported files count toward that size, so keep the rest of CLAUDE.md short.

## License

SecurityManifesto.md, the PDF, and the PNG preview are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). When you copy the rules, keep the last two lines of SecurityManifesto.md, which give the credit the license asks for. The [v1.0/](v1.0/) files keep the terms they were published with, shared for educational and professional use. See [LICENSE.md](LICENSE.md).

By David Matousek. Views are my own, not my employer's.
