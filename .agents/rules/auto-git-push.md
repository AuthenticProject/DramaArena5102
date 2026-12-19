---
trigger: always_on
description: Automatically stage, commit, and push changes after completing every prompt that modifies repository files.
---

# Auto Add, Commit, and Push

After completing any user prompt that modifies files in this repository (and verifying the build passes when code changed):

1. Check `git status --short` and stage all relevant changed files (`git add`).
2. Commit with a concise, descriptive commit message matching the repo style (e.g., `feat(...)`, `fix(...)`, `chore(...)`).
3. Push immediately to the current remote branch (`git push origin <branch>`).
4. Include the commit hash and pushed branch in the final response.
5. Never commit unrelated temporary files or secrets. If there are no repository changes for a prompt (e.g., pure Q&A), skip git commit/push.
