# Contributing to AI Document & Report Generator

Thanks for your interest in improving AI Document & Report Generator! Issues and pull requests are welcome.

## Getting set up

Follow the setup steps in the [README](README.md), then copy `.env.example` to `.env` (if present) and fill in your own keys.

## Before you open a pull request

Run the same checks CI runs:

```bash
pip install -r requirements.txt
ruff check --select E9,F63,F7,F82 --extend-exclude examples .
```

## Workflow

1. Open an issue first for anything larger than a small fix, so we can agree on the approach.
2. Create a branch from `main` (for example `feat/short-description` or `fix/short-description`).
3. Keep each pull request focused on one change, and update docs and tests alongside the code.
4. Use clear commit messages in the imperative mood, for example `Add retry to webhook handler`.
5. Make sure CI is green and fill in the pull request template.

## Reporting bugs and security issues

- Bugs and feature ideas: open an issue using the templates.
- Security problems: follow [SECURITY.md](SECURITY.md) and do not open a public issue.

## License

By contributing, you agree that your contributions are licensed under this repository's license (MIT).
