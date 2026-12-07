# reviewers

A Claude Code plugin with two reviewer subagents. Each one does a single review job and reports findings without fixing them.

- `code-reviewer` reviews a code change (git diff or file paths) for correctness bugs. Output: `path:line [bug|risk] problem. fix.`
- `prose-reviewer` reviews a document for unclear sentences, unsupported claims and factual errors. Output: `path:line [unclear|unsupported|wrong] "quote" problem. rewrite: "..."`

## Install

From a local clone:

```bash
claude plugin marketplace add /path/to/reviewer-subagent
claude plugin install reviewers@reviewer-subagent
```

From GitHub, once the repo is pushed:

```bash
claude plugin marketplace add <owner>/<repo>
claude plugin install reviewers@reviewer-subagent
```

## Use

In any project:

```
Use the reviewers:code-reviewer subagent to review my diff
Use the reviewers:prose-reviewer subagent to review docs/guide.md
```

Use the full `reviewers:` name. Other plugins (for example `feature-dev` and `pr-review-toolkit`) also ship an agent called `code-reviewer`.

## Update

Changes reach installed copies only when `version` in `.claude-plugin/plugin.json` goes up. After pushing a new version:

```bash
claude plugin marketplace update reviewer-subagent
claude plugin update reviewers@reviewer-subagent
```

Then restart Claude Code.

## Read-only by design

Both agents have only `Read`, `Grep` and `Glob`, so they cannot change files or run commands. `code-reviewer` cannot run `git diff` itself: the main session passes it the diff output or the changed file paths, which Claude does on its own when you ask for a diff review.

## Tests

`test/buggy-sample.js` (code) and `test/sample-doc.md` (prose) are fixtures with planted problems for checking the agents.
