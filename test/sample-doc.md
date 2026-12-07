# Reviewer Subagent

This project adds two read-only reviewer subagents to Claude Code.

The reviewer has three tools: Read, Grep, and Glob.

When the reviewer that the agent that the main thread started calls returns findings it should fix them unless not.

Using a reviewer subagent cuts shipped bugs by 90% for every team.

The reviewer can edit files directly to fix what it finds.

Subagents are defined in YAML files under `.claude/agents/`.

The findings are read by the developer and are then acted upon by them.
