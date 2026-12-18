<div align="center">
  <img src="./assets/banner.svg" width="100%" alt="RICHHOMIEGWON Banner" />

  <p>
    <a href="README.md"><img src="https://img.shields.io/badge/Lang-English-2563eb?style=for-the-badge" alt="English" /></a>
    <a href="README.ko.md"><img src="https://img.shields.io/badge/%EC%96%B8%EC%96%B4-%ED%95%9C%EA%B5%AD%EC%96%B4-0f172a?style=for-the-badge" alt="한국어" /></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?style=flat-square&logo=googlechrome&logoColor=fff" alt="Chrome MV3" />
    <img src="https://img.shields.io/badge/Tampermonkey-00485B?style=flat-square&logo=tampermonkey&logoColor=fff" alt="Tampermonkey" />
    <img src="https://img.shields.io/badge/GitHub%20Actions-CI-2088FF?style=flat-square&logo=githubactions&logoColor=fff" alt="GitHub Actions" />
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-16a34a?style=flat-square" alt="MIT License" /></a>
  </p>
</div>

<br />

## 🚀 Projects

Two independent, equally prominent browser utility projects maintained under a single monorepo.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>⚽ <a href="./kickru-tools">kickru-tools</a></h3>
      <p>
        <img src="https://img.shields.io/badge/Type-Userscript%20%26%20Console-0ea5e9?style=flat-square" alt="Userscript" />
        <img src="https://img.shields.io/badge/Target-Kickru-1e293b?style=flat-square" alt="Kickru" />
      </p>
      <p>Personal browser toolkit for editing <code>localStorage</code> saves and automating player rerolls in the single-player football career game <strong>Kickru</strong>.</p>
      <ul>
        <li><strong>Auto Reroller:</strong> Tampermonkey script that loops career resets until target potential is hit</li>
        <li><strong>Save Editor:</strong> One-shot stat, aging, injury &amp; finance tweaks with auto backup</li>
        <li><strong>Award Editor:</strong> Backfills missing Ballon d'Or career records safely</li>
      </ul>
      <p>
        <a href="./kickru-tools/README.md"><strong>📖 English Docs</strong></a> &nbsp;·&nbsp;
        <a href="./kickru-tools/README.ko.md"><strong>🇰🇷 한국어 문서</strong></a> &nbsp;·&nbsp;
        <a href="./kickru-tools"><strong>📂 Code</strong></a>
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ <a href="./fmkorea-hotdeal-watcher">fmkorea-hotdeal-watcher</a></h3>
      <p>
        <img src="https://img.shields.io/badge/Type-Chrome%20Extension%20(MV3)-f59e0b?style=flat-square" alt="Chrome Extension" />
        <img src="https://img.shields.io/badge/Target-FMKorea%20Hotdeal-1e293b?style=flat-square" alt="FMKorea" />
      </p>
      <p>Zero-tab background Chrome extension that monitors <strong>FMKorea Hotdeal</strong> across all categories for high-value deals and price-error alerts.</p>
      <ul>
        <li><strong>Early Surge Alerts:</strong> Instant alert within 10 min on 15+ upvotes or weighted hot score (20+)</li>
        <li><strong>Comment Scanner:</strong> Detects price-error keywords (<code>가격 오류</code>, <code>취소각</code>, etc.) inside comments</li>
        <li><strong>Anti-Block Guard:</strong> Adaptive night threshold (0.7x), randomized delays &amp; auto cooldown</li>
      </ul>
      <p>
        <a href="./fmkorea-hotdeal-watcher/README.md"><strong>📖 English Docs</strong></a> &nbsp;·&nbsp;
        <a href="./fmkorea-hotdeal-watcher/README.ko.md"><strong>🇰🇷 한국어 문서</strong></a> &nbsp;·&nbsp;
        <a href="./fmkorea-hotdeal-watcher"><strong>📂 Code</strong></a>
      </p>
    </td>
  </tr>
</table>

<br />

## 🗂️ Repository Layout

```text
RICHHOMIEGWON/
├── assets/                    # Shared repository artwork
├── kickru-tools/              # Kickru save editor, award editor & Tampermonkey reroller
├── fmkorea-hotdeal-watcher/   # FMKorea hotdeal background monitor (Chrome Manifest V3)
├── .github/workflows/         # Independent CI pipelines per project
└── LICENSE                    # MIT License (applies to all projects)
```

## ⚡ Quick Start

1. Clone this repository and enter `RICHHOMIEGWON/`.
2. Set up Kickru userscripts using [`kickru-tools/README.md`](./kickru-tools/README.md).
3. Load `fmkorea-hotdeal-watcher/` as an unpacked extension from `chrome://extensions`.

---

Maintained by @RICHHOMIEGWON · MIT License
