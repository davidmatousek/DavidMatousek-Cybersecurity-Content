# Security Manifesto

Ten secure-coding rules for AI coding agents, and the check that enforces each one.

## How to use these rules

- Follow every rule below in all code you write or change.
- Each rule names the check that enforces it. If that check isn't set up in this repository, say so when you finish the change.
- If a request would break a rule, name the rule and propose a way that follows it.
- These rules cover the code you write. Your own permissions and sandbox are set outside this file.

## The ten rules

### 1. Use memory-safe languages

Write new code in a memory-safe language such as Rust, Go, Java, C#, Swift, or TypeScript. In Rust, document why each unsafe block is needed.

**Enforce it with:** Design review of the language, and a linter rule for unsafe blocks.

### 2. Validate all input

Validate the type, format, length, and range of every input, using allowlists. Use parameterized queries. Call library functions instead of building shell commands from input. Treat output from any AI model your code calls as untrusted input.

**Enforce it with:** SAST as a required CI check.

### 3. Secure by default

Ship with no default passwords. Support phishing-resistant MFA, such as passkeys, and enable MFA by default for admin accounts. Check authorization on the server and deny by default.

**Enforce it with:** Access-control tests that confirm unauthorized requests are denied.

### 4. Log and alert

Log failed and successful sign-ins and access decisions, with UTC timestamps. Never log passwords, tokens, or sensitive personal data. Send security events to a monitoring tool that alerts a person.

**Enforce it with:** Tests that confirm security events are logged, and alert rules in your monitoring tool.

### 5. Least privilege

Give each service, database account, and API key only the permissions it needs.

**Enforce it with:** Infrastructure-as-code scanning in CI, and review of every permission change.

### 6. Encrypt data

Use TLS 1.3 where possible, and never below TLS 1.2. Encrypt sensitive data at rest. Hash passwords with a slow, salted function such as Argon2. Make algorithms configurable (crypto agility) so you can move to post-quantum key exchange (ML-KEM).

**Enforce it with:** SAST rules for weak cryptography and TLS settings.

### 7. Fail securely

When an error occurs, deny access by default. Show users a generic error message and log the details. Set a timeout on every external call.

**Enforce it with:** Tests for error and timeout paths.

### 8. Check every dependency

Before adding a package, confirm it exists and is the right one. AI models invent package names, and attackers publish packages under those names. Install only from the official registry or your approved internal mirror. Pin exact versions in a committed lockfile.

**Enforce it with:** Reviewer sign-off on each new package, SCA and a lockfile check in CI, and an SBOM for each release.

### 9. Keep secrets out of code

Never put secrets in code, configuration files, or logs. Load them from a secrets manager at runtime.

**Enforce it with:** Secret scanning in a pre-commit hook and in CI.

### 10. Security tests and human review

Write security tests with each change. Leave review and merge to a person.

**Enforce it with:** Branch protection that requires SAST, SCA, and secret scanning to pass, plus a human approval, before merge.

## Definition of done (security)

Done means every check passes. CI runs Code checks, the reviewer runs Human checks, and the agent never marks a check passed.

When you finish a change, list the checks below that apply to it, so the reviewer knows what to run.

| Check | Checked by |
|-------|------------|
| New packages are pinned and free of known vulnerabilities. | Code |
| No secrets or sensitive personal data in code, configuration, or logs. | Code |
| All network traffic uses TLS 1.2 or later. | Code |
| Authorization is checked on the server and denied by default. | Code |
| Errors deny access and show only a generic message. | Code |
| Security events are logged and alerted on. | Code |
| Every external input is validated, including AI model output. | Code |
| Security tests for the change pass. | Code |
| Each service and account has only the permissions it needs. | Human |
| A person approved the change and any new packages. | Human |

## Terms

| Term | Definition |
|------|------------|
| AGENTS.md | A plain-text file of project instructions that coding agents read at the start of a session. |
| Branch protection | A repository setting that blocks a merge until required checks pass and a reviewer approves. |
| CI | Continuous integration, the automated build and test run on every change. |
| Coding agent | An AI tool that writes code and runs commands in your repository. |
| Definition of done | The checks a change must pass before it counts as finished. |
| Infrastructure as code | Cloud and server configuration defined in files, so it can be scanned and reviewed like code. |
| Lockfile | A file that pins the exact version of every package a project uses. |
| MFA | Multi-factor authentication. Phishing-resistant MFA, such as passkeys, can't be captured by a fake sign-in page. |
| ML-KEM | A key-exchange standard built to resist quantum computers (FIPS 203, from the US National Institute of Standards and Technology). |
| Pre-commit hook | A script that runs before each commit and can block it. |
| SAST | Static application security testing, a scanner that reads source code for flaws. |
| SBOM | Software bill of materials, a list of every component in a build. |
| SCA | Software composition analysis, a scanner that checks third-party packages for known vulnerabilities. |
| TLS | Transport Layer Security, the protocol that encrypts network traffic. |

---

Security Manifesto v2.0 · December 2026 · David Matousek · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Views are my own, not my employer's.

Latest version: https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/tree/main/SecurityManifesto
