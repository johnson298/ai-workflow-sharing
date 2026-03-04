---
description: Workflow for Git operations and GitHub Pull Requests using GitHub MCP
---

# GitHub PR & Git Operations Workflow

This workflow automates the process of checking out branches, pulling changes, committing code, pushing to a branch, and managing pull requests via the GitHub MCP tools.

## Inputs Required

Before starting, ensure you have the following information from the user:

- `source_branch`: The branch to checkout from (e.g., `main` or `develop`).
- `target_branch`: The branch to create and push the code into.
- `commit_message`: The commit message. **Important**: Apply rules from the `agent-commit` skill (e.g., prefixing with "agent: ").
- `pr_title`: The title for the Pull Request.
- `pr_body` (Optional): The body/description for the Pull Request.
- `repo_owner`: The owner of the GitHub repository.
- `repo_name`: The name of the GitHub repository.
- `auto_merge` (Optional): Whether to merge the PR immediately after creation.

---

## Steps

### 1. Checkout and Pull Source Branch

Ensure the local repository is on the correct source branch and is up to date.
// turbo

```bash
git checkout <source_branch>
git pull origin <source_branch>
```

### 2. Create and Switch to Target Branch

Create the new target branch to hold the changes.
// turbo

```bash
git checkout -b <target_branch>
```

### 3. Stage and Commit Changes

Stage all modified files and create a commit. Ensure the commit message complies with the `agent-commit` skill.
// turbo

```bash
git add .
git commit -m "<commit_message>"
```

### 4. Push Code to Remote

Push the target branch to the remote repository.
// turbo

```bash
git push -u origin <target_branch>
```

### 5. Create Pull Request

Use the `mcp_github-mcp-server_create_pull_request` tool to open a PR on GitHub.
**Tool Parameters:**

- `owner`: `<repo_owner>`
- `repo`: `<repo_name>`
- `title`: `<pr_title>`
- `body`: `<pr_body>`
- `head`: `<target_branch>`
- `base`: `<source_branch>`

### 6. Merge Pull Request (If requested)

If the user wants to merge the pull request, use the `mcp_github-mcp-server_merge_pull_request` tool with the PR number obtained from the previous step.
**Tool Parameters:**

- `owner`: `<repo_owner>`
- `repo`: `<repo_name>`
- `pullNumber`: `<PR_number_from_step_5>`
- `merge_method`: `squash` (or as specified by user)
