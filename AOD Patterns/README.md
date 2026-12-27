# AOD Patterns

*A Developer's Guide to Building with AI Coding Tools*, by David Matousek. Version 1.0, December 2026.

A coding agent is the AI that writes and edits code in your repo. It works fast, but it can't decide what done means for your project. The developer still owns three things: what done means, what the coding agent sees, and the proof that the work is done. This guide shows you how to own them, one build step at a time.

The guide teaches Agentic-Oriented Development (AOD), a method that applies object-oriented design principles to setting up and running coding agents. It uses AOD frameworks first. Industry practices appear under their own names, with credit.

[View the guide PDF](AOD-Patterns-Guide-v1.0.pdf) · [Download PDF (v1.0, 4.9 MB)](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/aod-patterns-v1.0/AOD-Patterns-Guide-v1.0.pdf)

## Files

| File | What it is | License |
|------|------------|---------|
| [AOD-Patterns-Guide-v1.0.pdf](AOD-Patterns-Guide-v1.0.pdf) | The guide, 157 pages. [Download PDF (v1.0, 4.9 MB)](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/aod-patterns-v1.0/AOD-Patterns-Guide-v1.0.pdf) | All rights reserved |
| AOD Patterns card deck | All 44 pattern cards, fronts and backs, laid out for double-sided printing with cut marks. [Download PDF (v1.0, 17 MB)](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/aod-patterns-v1.0/AOD-Patterns-Deck-v1.0.pdf) | CC BY 4.0 |
| AOD Patterns card sheets | Each card on its own letter-size page. [Download PDF (v1.0, 26 MB)](https://github.com/davidmatousek/DavidMatousek-Cybersecurity-Content/releases/download/aod-patterns-v1.0/AOD-Patterns-Sheets-v1.0.pdf) | CC BY 4.0 |
| [cards/](cards/) | Every card, front and back, as a PNG. Browse them below in [The pattern cards](#the-pattern-cards) | CC BY 4.0 |

## What's inside

Chapter 0 explains why a coding agent needs a framework around it. Chapters 1-8 are the eight steps of building an application with AI coding tools. Steps 2, 4, and 7 are the three you own.

| Step (and chapter) | What you produce |
|--------------------|------------------|
| 1. Pick Your Project Type | The project type, and whether the repo is ready |
| 2. Define Done | A Definition of Done, the checkable list of what finished means |
| 3. Architect the Solution | The design, its tools, and limits on what the coding agent can reach |
| 4. Manage Your Context | A short instruction file and rules for what each session loads |
| 5. Optimize Your Tokenomics (managing AI cost) | Cost per successful task, a cost baseline, and spend caps |
| 6. Build in Loops | Small tasks built against tests, each reviewed and committed |
| 7. Prove It Works | Evidence for every Definition of Done item, including security scans |
| 8. Document and Improve | Changes to the harness (the coding tool and the checks around it) from what you learned |

Chapter 9 gives quick starts for nine project types. Chapter 10 lists every pattern and anti-pattern and maps each step to the major coding tools.

## The pattern cards

Each of the 44 cards has two sides. The front helps you choose a pattern: when to use it, and its benefits and costs. The back helps you apply it: the steps, and what to tell the coding agent. Each side is a 1080 x 1350 PNG in [cards/](cards/). Click a card to open its front, or use the links under it.

### Chapter 0: the framework

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/pressure-test-front.png"><img src="cards/pressure-test-front.png" width="180" alt="The Pressure Test, front of the card"></a><br><b>The Pressure Test</b><br><a href="cards/pressure-test-front.png">front</a> · <a href="cards/pressure-test-back.png">back</a></td>
</tr>
</table>

### Step 1: Pick Your Project Type

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/product-triad-front.png"><img src="cards/product-triad-front.png" width="180" alt="Product Triad, front of the card"></a><br><b>Product Triad</b><br><a href="cards/product-triad-front.png">front</a> · <a href="cards/product-triad-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/agent-type-taxonomy-front.png"><img src="cards/agent-type-taxonomy-front.png" width="180" alt="Agent Type Taxonomy, front of the card"></a><br><b>Agent Type Taxonomy</b><br><a href="cards/agent-type-taxonomy-front.png">front</a> · <a href="cards/agent-type-taxonomy-back.png">back</a></td>
</tr>
</table>

### Step 2: Define Done

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/spec-driven-development-front.png"><img src="cards/spec-driven-development-front.png" width="180" alt="Spec-Driven Development, front of the card"></a><br><b>Spec-Driven Development</b><br><a href="cards/spec-driven-development-front.png">front</a> · <a href="cards/spec-driven-development-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/definition-of-done-front.png"><img src="cards/definition-of-done-front.png" width="180" alt="Definition of Done, front of the card"></a><br><b>Definition of Done</b><br><a href="cards/definition-of-done-front.png">front</a> · <a href="cards/definition-of-done-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/intent-preservation-front.png"><img src="cards/intent-preservation-front.png" width="180" alt="Intent Preservation, front of the card"></a><br><b>Intent Preservation</b><br><a href="cards/intent-preservation-front.png">front</a> · <a href="cards/intent-preservation-back.png">back</a></td>
</tr>
</table>

### Step 3: Architect the Solution

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/governance-triad-front.png"><img src="cards/governance-triad-front.png" width="180" alt="Governance Triad, front of the card"></a><br><b>Governance Triad</b><br><a href="cards/governance-triad-front.png">front</a> · <a href="cards/governance-triad-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/voice-principles-front.png"><img src="cards/voice-principles-front.png" width="180" alt="VOICE Principles, front of the card"></a><br><b>VOICE Principles</b><br><a href="cards/voice-principles-front.png">front</a> · <a href="cards/voice-principles-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/ai-governance-front.png"><img src="cards/ai-governance-front.png" width="180" alt="AI Governance, front of the card"></a><br><b>AI Governance</b><br><a href="cards/ai-governance-front.png">front</a> · <a href="cards/ai-governance-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/trust-boundary-front.png"><img src="cards/trust-boundary-front.png" width="180" alt="Deterministic Controls at Trust Boundaries, front of the card"></a><br><b>Deterministic Controls at Trust Boundaries</b><br><a href="cards/trust-boundary-front.png">front</a> · <a href="cards/trust-boundary-back.png">back</a></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/governance-execution-separation-front.png"><img src="cards/governance-execution-separation-front.png" width="180" alt="Governance/Execution Separation, front of the card"></a><br><b>Governance/Execution Separation</b><br><a href="cards/governance-execution-separation-front.png">front</a> · <a href="cards/governance-execution-separation-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/agent-specialization-front.png"><img src="cards/agent-specialization-front.png" width="180" alt="Agent Specialization, front of the card"></a><br><b>Agent Specialization</b><br><a href="cards/agent-specialization-front.png">front</a> · <a href="cards/agent-specialization-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/orchestrator-facade-front.png"><img src="cards/orchestrator-facade-front.png" width="180" alt="Orchestrator Facade, front of the card"></a><br><b>Orchestrator Facade</b><br><a href="cards/orchestrator-facade-front.png">front</a> · <a href="cards/orchestrator-facade-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/agent-factory-front.png"><img src="cards/agent-factory-front.png" width="180" alt="Agent Factory, front of the card"></a><br><b>Agent Factory</b><br><a href="cards/agent-factory-front.png">front</a> · <a href="cards/agent-factory-back.png">back</a></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/swappable-behaviors-front.png"><img src="cards/swappable-behaviors-front.png" width="180" alt="Swappable Behaviors, front of the card"></a><br><b>Swappable Behaviors</b><br><a href="cards/swappable-behaviors-front.png">front</a> · <a href="cards/swappable-behaviors-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/escalation-chains-front.png"><img src="cards/escalation-chains-front.png" width="180" alt="Escalation Chains, front of the card"></a><br><b>Escalation Chains</b><br><a href="cards/escalation-chains-front.png">front</a> · <a href="cards/escalation-chains-back.png">back</a></td>
</tr>
</table>

### Step 4: Manage Your Context

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/context-encapsulation-front.png"><img src="cards/context-encapsulation-front.png" width="180" alt="Context Encapsulation, front of the card"></a><br><b>Context Encapsulation</b><br><a href="cards/context-encapsulation-front.png">front</a> · <a href="cards/context-encapsulation-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/three-layer-model-front.png"><img src="cards/three-layer-model-front.png" width="180" alt="Three-Layer Model, front of the card"></a><br><b>Three-Layer Model</b><br><a href="cards/three-layer-model-front.png">front</a> · <a href="cards/three-layer-model-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/base-context-front.png"><img src="cards/base-context-front.png" width="180" alt="Base Context, front of the card"></a><br><b>Base Context</b><br><a href="cards/base-context-front.png">front</a> · <a href="cards/base-context-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/specialized-context-front.png"><img src="cards/specialized-context-front.png" width="180" alt="Specialized Context, front of the card"></a><br><b>Specialized Context</b><br><a href="cards/specialized-context-front.png">front</a> · <a href="cards/specialized-context-back.png">back</a></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/context-audit-front.png"><img src="cards/context-audit-front.png" width="180" alt="Context Audit, front of the card"></a><br><b>Context Audit</b><br><a href="cards/context-audit-front.png">front</a> · <a href="cards/context-audit-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/subagent-delegation-front.png"><img src="cards/subagent-delegation-front.png" width="180" alt="Subagent Delegation, front of the card"></a><br><b>Subagent Delegation</b><br><a href="cards/subagent-delegation-front.png">front</a> · <a href="cards/subagent-delegation-back.png">back</a></td>
</tr>
</table>

### Step 5: Optimize Your Tokenomics

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/tokenomics-front.png"><img src="cards/tokenomics-front.png" width="180" alt="Tokenomics, front of the card"></a><br><b>Tokenomics</b><br><a href="cards/tokenomics-front.png">front</a> · <a href="cards/tokenomics-back.png">back</a></td>
</tr>
</table>

### Step 6: Build in Loops

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/wave-strategy-front.png"><img src="cards/wave-strategy-front.png" width="180" alt="Wave Strategy, front of the card"></a><br><b>Wave Strategy</b><br><a href="cards/wave-strategy-front.png">front</a> · <a href="cards/wave-strategy-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/loop-front.png"><img src="cards/loop-front.png" width="180" alt="The Loop, front of the card"></a><br><b>The Loop</b><br><a href="cards/loop-front.png">front</a> · <a href="cards/loop-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/loop-engineering-front.png"><img src="cards/loop-engineering-front.png" width="180" alt="Loop Engineering, front of the card"></a><br><b>Loop Engineering</b><br><a href="cards/loop-engineering-front.png">front</a> · <a href="cards/loop-engineering-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/adaptive-replanning-front.png"><img src="cards/adaptive-replanning-front.png" width="180" alt="Adaptive Replanning, front of the card"></a><br><b>Adaptive Replanning</b><br><a href="cards/adaptive-replanning-front.png">front</a> · <a href="cards/adaptive-replanning-back.png">back</a></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/tdd-for-agents-front.png"><img src="cards/tdd-for-agents-front.png" width="180" alt="TDD for Agents, front of the card"></a><br><b>TDD for Agents</b><br><a href="cards/tdd-for-agents-front.png">front</a> · <a href="cards/tdd-for-agents-back.png">back</a></td>
</tr>
</table>

### Step 7: Prove It Works

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/checkpoint-gates-front.png"><img src="cards/checkpoint-gates-front.png" width="180" alt="Checkpoint Gates, front of the card"></a><br><b>Checkpoint Gates</b><br><a href="cards/checkpoint-gates-front.png">front</a> · <a href="cards/checkpoint-gates-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/reflective-execution-front.png"><img src="cards/reflective-execution-front.png" width="180" alt="Reflective Execution, front of the card"></a><br><b>Reflective Execution</b><br><a href="cards/reflective-execution-front.png">front</a> · <a href="cards/reflective-execution-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/evals-and-loops-front.png"><img src="cards/evals-and-loops-front.png" width="180" alt="Evals and Loops, front of the card"></a><br><b>Evals and Loops</b><br><a href="cards/evals-and-loops-front.png">front</a> · <a href="cards/evals-and-loops-back.png">back</a></td>
</tr>
</table>

### Step 8: Document and Improve

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/aura-metrics-front.png"><img src="cards/aura-metrics-front.png" width="180" alt="AURA Metrics, front of the card"></a><br><b>AURA Metrics</b><br><a href="cards/aura-metrics-front.png">front</a> · <a href="cards/aura-metrics-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/knowledge-loop-front.png"><img src="cards/knowledge-loop-front.png" width="180" alt="Knowledge Loop, front of the card"></a><br><b>Knowledge Loop</b><br><a href="cards/knowledge-loop-front.png">front</a> · <a href="cards/knowledge-loop-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/agentic-maturity-ladder-front.png"><img src="cards/agentic-maturity-ladder-front.png" width="180" alt="Agentic Maturity Ladder, front of the card"></a><br><b>Agentic Maturity Ladder</b><br><a href="cards/agentic-maturity-ladder-front.png">front</a> · <a href="cards/agentic-maturity-ladder-back.png">back</a></td>
</tr>
</table>

### Chapter 10: orchestration

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/hybrid-orchestration-front.png"><img src="cards/hybrid-orchestration-front.png" width="180" alt="Hybrid Orchestration, front of the card"></a><br><b>Hybrid Orchestration</b><br><a href="cards/hybrid-orchestration-front.png">front</a> · <a href="cards/hybrid-orchestration-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/agent-orchestration-front.png"><img src="cards/agent-orchestration-front.png" width="180" alt="Agent Orchestration, front of the card"></a><br><b>Agent Orchestration</b><br><a href="cards/agent-orchestration-front.png">front</a> · <a href="cards/agent-orchestration-back.png">back</a></td>
</tr>
</table>

### Anti-patterns

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/vibe-coding-front.png"><img src="cards/vibe-coding-front.png" width="180" alt="Vibe Coding, front of the card"></a><br><b>Vibe Coding</b><br><a href="cards/vibe-coding-front.png">front</a> · <a href="cards/vibe-coding-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/swiss-army-agent-front.png"><img src="cards/swiss-army-agent-front.png" width="180" alt="Swiss Army Agent, front of the card"></a><br><b>Swiss Army Agent</b><br><a href="cards/swiss-army-agent-front.png">front</a> · <a href="cards/swiss-army-agent-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/over-tooling-front.png"><img src="cards/over-tooling-front.png" width="180" alt="Over-Tooling, front of the card"></a><br><b>Over-Tooling</b><br><a href="cards/over-tooling-front.png">front</a> · <a href="cards/over-tooling-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/context-pollution-front.png"><img src="cards/context-pollution-front.png" width="180" alt="Context Pollution, front of the card"></a><br><b>Context Pollution</b><br><a href="cards/context-pollution-front.png">front</a> · <a href="cards/context-pollution-back.png">back</a></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="cards/context-sprawl-front.png"><img src="cards/context-sprawl-front.png" width="180" alt="Context Sprawl, front of the card"></a><br><b>Context Sprawl</b><br><a href="cards/context-sprawl-front.png">front</a> · <a href="cards/context-sprawl-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/context-hoarding-front.png"><img src="cards/context-hoarding-front.png" width="180" alt="Context Hoarding, front of the card"></a><br><b>Context Hoarding</b><br><a href="cards/context-hoarding-front.png">front</a> · <a href="cards/context-hoarding-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/trust-without-verify-front.png"><img src="cards/trust-without-verify-front.png" width="180" alt="Trust Without Verify, front of the card"></a><br><b>Trust Without Verify</b><br><a href="cards/trust-without-verify-front.png">front</a> · <a href="cards/trust-without-verify-back.png">back</a></td>
<td align="center" valign="top" width="25%"><a href="cards/player-coach-front.png"><img src="cards/player-coach-front.png" width="180" alt="Player-Coach, front of the card"></a><br><b>Player-Coach</b><br><a href="cards/player-coach-front.png">front</a> · <a href="cards/player-coach-back.png">back</a></td>
</tr>
</table>

## License

The 44 pattern cards (the card images in [cards/](cards/), the one-page sheets, their diagrams, and the deck and sheets PDFs) are © 2026 David Matousek and licensed under the Creative Commons Attribution 4.0 International License ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), full text in [cards/LICENSE](cards/LICENSE)). You may share and adapt them for any purpose if you give credit: "AOD Patterns pattern cards by David Matousek, CC BY 4.0."

The guide itself, *AOD Patterns: A Developer's Guide to Building with AI Coding Tools*, is © 2026 David Matousek, all rights reserved. Product and standard names on the cards belong to their owners.

## Where the frameworks come from

The AOD frameworks in this guide come from the web book *Agentic-Oriented Development: From Objects to Agents*. You can read it in full at [agentic-oriented-development.com](https://www.agentic-oriented-development.com/book).
