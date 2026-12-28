# Threat Model Your Repo in Four Prompts

A one-page reference with four prompts that build a first threat model of a code repository, for developers and security teams. It includes an example threat model of OWASP Juice Shop, a practice app that is insecure on purpose.

<a href="Threat-Model-Your-Repo-in-Four-Prompts-v1.0.png"><img src="Threat-Model-Your-Repo-in-Four-Prompts-v1.0.png" width="640" alt="Threat Model Your Repo in Four Prompts v1.0, the one-page reference"></a>

[View the PDF](Threat-Model-Your-Repo-in-Four-Prompts-v1.0.pdf) · [Download PDF (v1.0, 349 KB)](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/threat-model-four-prompts-v1.0/Threat-Model-Your-Repo-in-Four-Prompts-v1.0.pdf)

One US Letter page. Version 1.0, December 2026.

## The prompts

Open your repo in a coding agent, such as Claude Code or Codex. Paste these in order, in one chat.

### 1. Map it

```text
You are a security architect. Read this repo and draw its architecture as one ASCII diagram.
Show the users, components, data stores, outside services, and the data flows between them.
Mark each trust boundary. Name the main file behind each component. Mark anything you can't
confirm in the code as "unconfirmed."
```

Result: a diagram of the system.

### 2. Find the threats

```text
Check every component and data flow in the diagram for threats. Use STRIDE. Then check what
the system ships with: default accounts, passwords, keys, and settings. If the system uses
AI, also look up and use the 2026 OWASP Top 10 lists for LLM Applications and for Agentic
Applications. Give me one table with the threat, the component, how the attack works, and
the file that allows it.
```

Result: a table of threats, with files.

### 3. Recommend fixes

```text
Look again for simple weaknesses the table missed, and add them. Then rank the threats by
likelihood and impact, and keep the top five. For each one, check the code for a control
that already stops it. If there isn't one, give me one fix and one test that proves the fix
works. List what you couldn't verify.
```

Result: five ranked threats, with fixes and tests.

### 4. Draw it

```text
Draw the threat model as a one-page diagram and save it as threat-model.html. Show the
architecture top to bottom, with trust boundaries as dashed lines. Put each of the top five
threats in red on the component it affects, with its fix beside it. White background, large
text, nothing overlapping.
```

Result: a one-page threat model to share.

## Check the result

Treat it as a first draft. The AI model can miss threats and can be wrong. Check each top-five threat in the code, and run each test before the fix and after it. Use a coding agent approved for your code, because the model provider receives the files it reads.

## License

The PDF and the prompts are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [LICENSE.md](LICENSE.md).

Views are my own, not my employer's.
