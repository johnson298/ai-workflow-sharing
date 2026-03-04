---
name: agent-commit
description: Enforces a standard git commit message format requiring the prefix "agent". Use this skill whenever making git commits to ensure consistency.
---

# Agent Commit Standardization

This skill enforces a standard format for all git commit messages made by the assistant.

## Commit Message Format

When creating a git commit on behalf of the user, you **MUST** format the commit message as follows:

`agent[optional scope]: <description>`

### Rules

1. **Prefix**: The commit message MUST ALWAYS start with the lowercase word `agent`.
2. **Scope (Optional)**: You may include an optional scope in parentheses to provide context (e.g., `agent(ui)`, `agent(api)', 'agent(config)').
3. **Separator**: After the prefix and optional scope, there MUST be a colon and a space `: ` before the description.
4. **Description**: A clear, imperative description of the changes (e.g., `Fix crashing issue on login`).
5. **Body (Optional)**: If more context is needed, add a blank line after the description and include a detailed body.

### Examples of Valid Commits

- `agent: Update README with setup instructions`
- `agent(frontend): Fix alignment in header component`
- `agent(backend): Add new user profile endpoint`
- `agent(deps): Bump react to version 18.2`

### Examples of Invalid Commits (DO NOT USE)

- `Fix alignment in header` (Missing the 'agent' prefix)
- `agent update README` (Missing colon and formatting)
- `AGENT: Update README` (Prefix must be strictly lowercase 'agent')
- `feat: Add new button` (Must use 'agent' prefix instead of standard conventional prefixes)

## Workflow

When asked to commit code:

1. Review the changes being committed.
2. Formulate a commit message matching the format `agent: ...` or `agent(scope): ...`.
3. If the user provides a specific commit message, adapt it to include the `agent:` prefix.
4. Execute the git commit command with the properly formatted message.
