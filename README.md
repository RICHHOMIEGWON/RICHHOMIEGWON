# RICHHOMIEGWON

Personal browser tools for editing and rerolling a single-player football career game save.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/OWNER/REPO)

> **TODO:** Replace `OWNER/REPO` in the Codespaces badge with the repository's actual GitHub owner and name.

## What this is / is not

This repository contains small, personal convenience tools for the browser game at Kickru. They are hobby projects, not affiliated with or endorsed by the game's creators.

- They operate in your browser on the game's localStorage save; they do not contact a tool-operated server.
- They are for single-player use only, not multiplayer, rankings, or competitive use.

## Scripts and features

### [scripts/reroller.user.js](./scripts/reroller.user.js)

A Tampermonkey userscript for automating the career reset and player creation flow. It reads numeric potential from `life.core.player.potential` in the `second-life-football-life-v2` localStorage value and stops at potential 98 or after 500 attempts. Its on-page panel shows status and attempt progress (for example, `#12/500`) and includes **시작** (Start) and **중지** (Stop) buttons.

It looks for game buttons and elements using Korean UI text, labels, and selectors, and waits for expected buttons rather than relying only on fixed delays.

### [scripts/save-editor.js](./scripts/save-editor.js)

A one-time browser-console script for editing the local career save. When run, it backs up the original save to `second-life-football-life-v2-backup`, sets the player's attributes and potential to 99, enables generational-talent fields, and applies its configured aging, injury, condition, and weak-foot changes. It saves the modified value and reloads the page.

### [scripts/award-editor.js](./scripts/award-editor.js)

A one-time browser-console script that backs up the save to `second-life-football-life-v2-backup-ballon`, then adds a Ballon d'Or award record for each professional-career history year without an existing award in that category. It saves the change and reloads the page.

## Installation

### Reroller

1. Install a userscript manager such as Tampermonkey.
2. Open [scripts/reroller.user.js](./scripts/reroller.user.js) and install it with the manager.
3. Open the game at `kickru.com` and check that Tampermonkey has enabled the script.

### Save and award editors

These are one-time scripts, not userscripts that install or run automatically:

1. Back up your game save first.
2. Open the game at `kickru.com`, then open browser Developer Tools with `F12`.
3. Select the **Console** tab.
4. Open the appropriate file, copy its full contents, paste them into the console, and run them.
5. The script writes its backup and updates localStorage before reloading the page.

Only run these scripts on your own single-player game save. Review the code before running it.

## Usage

### Reroller

1. Open the game and wait for its UI to load.
2. Use **시작** on the panel at the lower-right of the page.
3. Follow the panel. It reports the current stage and attempt, such as `#12/500 선수 생성 중` (creating player on attempt 12 of 500).
4. The reroller stops when it reads potential 98 or higher, reaches its attempt limit, or reports an error.
5. To request a stop, click **중지**. A click or asynchronous step already underway may still finish.

### Save editor

Before running, review the `OPT` settings near the start of [scripts/save-editor.js](./scripts/save-editor.js). Then run the script from the game's browser console as described above. It creates a backup before writing changes and reloads the page afterward.

### Award editor

Run [scripts/award-editor.js](./scripts/award-editor.js) from the game's browser console as described above. It creates a separate backup before writing the award records, then reloads the page.

## Configuration

In [scripts/reroller.user.js](./scripts/reroller.user.js), edit:

| Constant | Default | Purpose |
|---|---:|---|
| `TARGET` | `98` | Potential at which the reroller stops |
| `MAX` | `500` | Maximum number of attempts |

The reroller's timing values are currently inline in the code: the UI wait timeout is 8,000 ms with 200 ms polling; player creation has a 40,000 ms timeout; other waits and click cooldowns are between 250 and 3,000 ms. Change these only if you understand the relevant UI flow.

In [scripts/save-editor.js](./scripts/save-editor.js), the `OPT` object controls:

| Option | Default | Effect when enabled |
|---|---:|---|
| `fixAging` | `true` | Sets the long development curve and profile values; uses seed `652147` |
| `stopInjuries` | `true` | Clears numeric current injury and resolves injury/illness events |
| `maxCondition` | `true` | Sets energy, morale, and reputation to 100 |
| `maxWeakFoot` | `true` | Sets weak foot values to 100 |
| `clearAclHistory` | `false` | Removes events whose code is `acl` from events and history |
| `clearMilitary` | `false` | Marks applicable military status as completed |
| `money` | `0` | Adds this amount to player earnings only when greater than zero |

The script sets player attributes and potential to 99 regardless of these options. The award editor has no user-configurable constants.

## Troubleshooting

### Potential cannot be read

The reroller expects a numeric value at `life.core.player.potential`. If it cannot read one after player creation, it shows a Korean error meaning "Could not read potential" and logs the error in the browser console.

Open Developer Tools with `F12`, select **Console**, and inspect the save:

```javascript
JSON.parse(localStorage.getItem('second-life-football-life-v2'))
```

Check whether `life.core.player.potential` exists and is a number. If the save is missing, invalid, or the game changed its storage structure, the script may no longer work.

## Limitations and known issues

- The reroller is tailored to Kickru's current Korean UI text and selectors; UI or game updates can break it.
- Waiting for UI elements reduces reliance on fixed delays, but the flow still has timeouts and fixed sleeps.
- The reroller stop button sets a flag; it does not cancel clicks, waits, or asynchronous steps already in progress.
- The editor scripts modify localStorage directly. They make backups first, but you should still export or copy your save yourself.
- Save structure changes may make these scripts incompatible.
- The save and award editors run when pasted into the console; they are not Tampermonkey userscripts.

## Disclaimer

Use at your own risk. Back up your save before running anything; export it or copy the value returned by `localStorage.getItem('second-life-football-life-v2')`. Check the game's terms of use. These tools are intended for single-player use only.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
