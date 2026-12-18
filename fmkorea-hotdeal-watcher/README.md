# ⚡ POORHOMIEGWON

[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](../LICENSE)
[![Korean Docs](https://img.shields.io/badge/%EB%AC%B8%EC%84%9C-%ED%95%9C%EA%B5%AD%EC%96%B4-blue)](README.ko.md)

**English** | **[한국어 (Korean)](README.ko.md)**

A lightweight **Chrome Manifest V3 extension** that monitors the [FMKorea Hotdeal Board](https://www.fmkorea.com/hotdeal) in the background—even when no FMKorea tab is open—and sends instant desktop notifications for:

1. **Early Viral / High-Demand Deals**: Posts that rapidly accumulate upvotes or weighted engagement within **10 minutes** of publication.
2. **Comment-Based Price Error Detection**: Posts whose **comments** mention price-error indicators (e.g., `가격 오류`, `오류딜`, `취소엔딩`, `취소각`, `배째`, `잘못 올린`).

---

## ✨ Key Features

- **True Background Monitoring (No Open Tab Required)**: Uses Chrome `alarms` + `offscreen` DOM parsing to scan every 90 seconds while Chrome is running.
- **All-Category Coverage + Priority Boost**: Monitors every category on `/hotdeal` while prioritizing user-defined keywords (default: `에어팟`, `airpods`, `mxp63`, `mxp93`) and excluding noise (`리퍼`, `중고`, `렌탈`).
- **Dual-Signal Alerting**:
  - **Hot Surge Alert (Zero Extra Requests)**: Evaluates directly from the board list using both raw upvotes (`>= 15` within 10 min) and a weighted score:
    ```
    Hot Score = (Upvotes × 1.0) + (Comments × 0.4) + Priority Bonus (+5)
    ```
    Automatically relaxes thresholds by `0.7x` during late-night low-traffic hours (`01:00–07:00`).
  - **Price-Error Comment Alert**: Fetches only posts whose comment count increased since the last scan, sorted by priority and comment velocity.
- **Rate-Limit Protection**: Randomized `2.5–4.0s` delay between post fetches, capped at `8` posts per cycle, with an automatic **10-minute cooldown** if HTTP `403`/`429` or CAPTCHA text is detected.
- **One-Click Navigation**: Clicking any desktop notification opens the deal directly in a new Chrome tab.

---

## 🚀 Installation (Local Unpacked Extension)

1. Clone this monorepo (or download it with **Code → Download ZIP**):
   ```bash
   git clone https://github.com/RICHHOMIEGWON/RICHHOMIEGWON.git
   cd RICHHOMIEGWON/fmkorea-hotdeal-watcher
   ```
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the current (`fmkorea-hotdeal-watcher`) folder.
5. Open the extension popup from the Chrome toolbar and click **알림 테스트** (Test Alert) and **지금 확인** (Scan Now).

---

## ⚙️ Configuration (`background.js`)

Edit the `CONFIG` object at the top of `background.js`, then click the **Reload (↻)** icon on `chrome://extensions`:

| Option | Default | Description |
| :--- | :--- | :--- |
| `targetCategories` | `[]` | Empty array monitors **all categories**. Add category names to restrict. |
| `priorityTitleKeywords` | `['에어팟', 'airpods', ...]` | Checked first and receives `+5` hot-score bonus. |
| `excludeTitleKeywords` | `['리퍼', '중고', '렌탈']` | Posts matching these words in the title are ignored. |
| `commentErrorKeywords` | `['가격 오류', '오류딜', ...]` | Triggers alert when matched in any comment body. |
| `hotAlert.maxAgeMinutes` | `10` | Maximum post age (minutes) for early surge alerts. |
| `hotAlert.minVotes` | `15` | Upvote threshold for immediate surge alert. |
| `hotAlert.useWeightedScore` | `true` | Set to `false` to use only raw `minVotes`. |
| `hotAlert.scoreThreshold` | `20.0` | Weighted score threshold for daytime hours. |
| `hotAlert.nightMultiplier` | `0.7` | Multiplier during `01:00–07:00` (set `1.0` to disable). |
| `scanIntervalMinutes` | `1.5` | Background list scan interval (minutes). |

---

## 📁 Project Structure

```text
fmkorea-hotdeal-watcher/
├── manifest.json                 # Chrome Extension Manifest V3 config
├── background.js                 # Service worker: alarms, scoring, fetching, notifications
├── offscreen.html                # Offscreen document host for DOMParser
├── offscreen.js                  # HTML parser for hotdeal list & comment bodies
├── popup.html                    # Toolbar popup UI
├── popup.js                      # Popup state & controls
├── icons/                        # Extension icons (16, 48, 128px)
├── scripts/build-zip.sh          # Helper to package a clean release ZIP
├── README.md                     # English documentation
├── README.ko.md                  # Korean documentation
└── CHANGELOG.md                  # Version history
```

The shared MIT license is at the repository root (`../LICENSE`).

---

## ⚠️ Disclaimer

This project is an unofficial personal utility not affiliated with FMKorea. Please keep the default rate-limiting intervals (`scanIntervalMinutes >= 1.5`, `postFetchDelayMs >= 2500`) to avoid putting unnecessary load on the website.

## 📄 License

Licensed under the repository's [MIT License](../LICENSE).
