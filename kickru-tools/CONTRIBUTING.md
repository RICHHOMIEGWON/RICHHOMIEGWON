# Contributing

Thanks for your interest in this project. It's a small, personal set of
single-player browser tools, but contributions and bug reports are welcome.

## Before you start

- These scripts are for single-player use on your own game save. Please keep
  any contribution within that scope — no server-side ranking manipulation
  or match-outcome tampering.
- Open an issue first for anything beyond a small fix, so we can discuss the
  approach.

## Running the tests

No install step is required; the tests only use Node's built-in modules.

```bash
npm test
```

This runs `tests/test-save-editor.js` and `tests/test-award-editor.js`
against mock localStorage saves and checks that each script behaves as
documented in the README.

## Making a change

1. Fork the repo and create a branch.
2. Make your change in `scripts/`.
3. If you changed `save-editor.js` or `award-editor.js`, update or add a test
   in `tests/` that covers it.
4. Run `npm test` and make sure it passes.
5. Open a pull request describing what changed and why.

## Code style

- Keep scripts dependency-free and paste-into-console friendly.
- Keep user-facing messages in Korean, matching the existing scripts, unless
  you're adding an English-only variant.
- Always back up the save before writing to it (see the existing
  `-backup` / `-backup-ballon` keys for the pattern).
