# Claude Code features verified for DEOS (CLI 2.1.312, checked 2026-11-08)

Source: claude-code-guide agent, reading the code.claude.com docs. Quotes come from WebFetch renderings, so spot-check exact wording.

| Feature | Verified fact | Doc |
|---|---|---|
| Path rules | `.claude/rules/*.md` with frontmatter `paths:` (a YAML list or comma string). This is the only field read. Rules load when Read/Write/Edit touches a matching file, or a Bash cat/head of a single file. Rules without `paths` load at launch. Globs are relative to the folder containing `.claude`. Loading into subagents is inferred, not stated, so it must be tested. | /docs/en/memory.md |
| Subagents | Required: `name`, `description`. Also `tools`, `disallowedTools`, `model` (sonnet/opus/haiku/fable/full id/inherit), `permissionMode`, `skills` (the content is injected), `hooks` (scoped to the agent; ignored for plugin agents), `memory`, `color`, `maxTurns`, `mcpServers`, `effort`, `isolation: worktree`, `background`, `omitClaudeMd`, `initialPrompt`. Unknown fields are ignored silently. Agents can nest 3 layers deep by default; remove `Agent` from `tools` to block that. | /docs/en/sub-agents.md |
| Skills | Fields: `name`, `description`, `when_to_use`, `argument-hint`, `arguments`, `disable-model-invocation`, `user-invocable`, `allowed-tools` (a grant, not a restriction), `disallowed-tools`, `model`, `effort`, `context: fork`, `agent`, `hooks`, `paths`. `$ARGUMENTS`, `$N` and `$name` are supported. `` !`cmd` `` injects the command's output before the prompt, and a failing command aborts the skill. Commands are merged into skills. | /docs/en/skills.md |
| Hook input | Common fields: `session_id`, `cwd`, `hook_event_name`, `permission_mode`, `transcript_path`. **`agent_id` and `agent_type` are present when the hook fires inside a subagent.** | /docs/en/hooks.md |
| PostToolUse | Can't block (the tool already ran). For feedback, use `hookSpecificOutput.additionalContext`, or exit 2 with a stderr warning. | hooks.md |
| Stop / SubagentStop | `{"decision":"block","reason":...}`. Check `stop_hook_active` to avoid loops. The cap is 8 consecutive blocks, then forced end (`CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`). SubagentStop also gets `agent_type` and `last_assistant_message`. | hooks.md |
| SessionStart | Plain stdout or `additionalContext`, max 10,000 chars. Matchers: startup, resume, clear, compact, fork. | hooks.md |
| PreToolUse | `hookSpecificOutput.permissionDecision`: allow, deny, ask or defer, plus `permissionDecisionReason`. Precedence: deny > defer > ask > allow. | hooks.md |
| Matchers | Names with `\|` are exact matches; otherwise the matcher is an unanchored regex (use `^Edit$`). `tool_input.file_path` is absolute for Write/Edit/Read. **Bash edits don't fire Edit/Write hooks.** MultiEdit is legacy. | hooks.md |
| Env | `$CLAUDE_PROJECT_DIR` is the session root. Default timeout 600 s for command hooks. | hooks.md |
| .mcp.json | `{"mcpServers":{"x":{"type":"http","url":...}}}`; stdio uses `command`, `args`, `env` with no type. `${VAR}` and `${VAR:-default}` expand. Interactive sessions prompt for approval of project servers. | /docs/en/mcp.md |
| Plugins | `.claude-plugin/plugin.json` (only `name` is required), plus `skills/`, `agents/`, `hooks/hooks.json`, `.mcp.json`, `bin/`. `${CLAUDE_PLUGIN_ROOT}` is available. A plugin's root CLAUDE.md is NOT loaded. Plugin agents ignore `hooks`, `permissionMode` and `mcpServers`. Local marketplace: `.claude-plugin/marketplace.json`. | /docs/en/plugins/*.md |
| Checkpoints | Native `/rewind` covers file-tool edits only. It doesn't cover Bash-made changes or remote effects, and it partially covers subagent edits. So git checkpoints are still needed. | /docs/en/checkpointing.md |
| Permissions | `Bash(npm run *)` and `Bash(ls:*)` are equivalent forms. | /docs/en/permissions.md |

## Consequences for DEOS
- The critic's and QA's no-source-edit rule can be **enforced** with a PreToolUse hook keyed on `agent_type` (deny Write/Edit outside `design/reviews|reports`). Bash writes bypass it, so the agents' `tools` lists stay narrow as well.
- Stop hooks can enforce "no done without a fresh render", using `stop_hook_active` as the loop guard.
- PostToolUse feedback (the token-drift lint) goes through `additionalContext`.
- The DEOS CLI should be the only way agents write artifacts from Bash, keeping writes predictable.
- Ship as a project workspace first. A plugin package is the later distribution path, which means moving agent-level hooks to plugin-level hooks.
