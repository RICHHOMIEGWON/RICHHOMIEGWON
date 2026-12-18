# ⚡ POORHOMIEGWON — FMKorea 핫딜 백그라운드 감지기

[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](../LICENSE)
[![English Docs](https://img.shields.io/badge/Docs-English-blue)](README.md)

**[English](README.md)** | **한국어 (Korean)**

에펨코리아 [핫딜 게시판](https://www.fmkorea.com/hotdeal) 탭을 열어두지 않아도 **크롬 브라우저만 켜져 있으면 백그라운드에서 계속 감시**하며, 가격 경쟁력이 뛰어난 딜을 데스크톱 알림으로 띄워주는 **Chrome Manifest V3 확장 프로그램**입니다.

---

## ✨ 주요 기능

1. **초반 화력(추천수·댓글수) 급상승 포착 — 추가 요청 없음**
   - 글 등록 후 **10분 이내**에 **추천수 15 이상**이거나 아래 **화력 점수 20점 이상**에 도달하면 즉시 알림을 보냅니다.
   ```text
   화력 점수 = (추천수 × 1.0) + (댓글수 × 0.4) + 관심 품목 보너스(+5)
   ```
   - 접속자가 적은 **새벽 시간대(01:00~07:00)** 에는 기준을 **0.7배**(추천 11 이상 또는 14점 이상)로 자동 완화해 새벽 대란도 놓치지 않습니다.

2. **댓글 본문 '가격 오류' 키워드 실시간 감지**
   - 일반 핫딜 알림 앱이 읽지 못하는 **게시글 댓글 본문**을 직접 확인해 `가격 오류`, `가격오류`, `오류딜`, `취소엔딩`, `취소각`, `배째`, `잘못 올린`, `가격 실수` 등이 언급되면 댓글 내용 일부와 함께 즉시 알림을 띄웁니다.

3. **전체 카테고리 감시 + 관심 품목 우선순위**
   - 핫딜 게시판의 **모든 카테고리**를 감시합니다.
   - `에어팟` 등 등록된 관심 키워드 글은 최우선으로 확인하며, `리퍼`·`중고`·`렌탈` 같은 노이즈 키워드는 자동 제외합니다.

4. **차단 방지 안전장치**
   - 이전보다 댓글 수가 늘어난 글만 골라 **2.5~4초 랜덤 간격**으로 확인(1주기 최대 8건)합니다.
   - 접근 제한(`403`/`429`)이나 보안문자가 감지되면 자동으로 **10분간 대기**합니다.

---

## 🚀 설치 방법 (30초 완료)

1. 모노레포를 다운로드합니다. (우측 상단 **Code → Download ZIP** 후 압축 해제, 또는 `git clone`)
   ```bash
   git clone https://github.com/RICHHOMIEGWON/RICHHOMIEGWON.git
   cd RICHHOMIEGWON/fmkorea-hotdeal-watcher
   ```
2. 크롬 주소창에 `chrome://extensions` 를 입력해 이동합니다.
3. 우측 상단의 **개발자 모드** 스위치를 켭니다.
4. 좌측 상단의 **압축해제된 확장 프로그램을 로드합니다**를 클릭하고 현재 폴더(`fmkorea-hotdeal-watcher`)를 선택합니다.
5. 크롬 툴바의 확장 프로그램 아이콘(퍼즐 모양)에서 **POORHOMIEGWON**을 열어 **알림 테스트**와 **지금 확인**을 눌러 동작을 확인합니다.

---

## ⚙️ 설정 커스터마이징 (`background.js`)

폴더 안의 `background.js` 상단 `CONFIG` 영역을 수정해 저장한 뒤, `chrome://extensions`에서 **새로고침(↻)** 버튼을 누르면 바로 반영됩니다.

| 설정 항목 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `targetCategories` | `[]` | 빈 배열이면 **전체 카테고리** 감시. 특정 카테고리만 보려면 이름 추가 |
| `priorityTitleKeywords` | `['에어팟', 'airpods', ...]` | 최우선 댓글 확인 + 화력 점수 `+5` 보너스 |
| `excludeTitleKeywords` | `['리퍼', '중고', '렌탈']` | 제목에 포함 시 무시 (전부 보려면 `[]`) |
| `commentErrorKeywords` | `['가격 오류', '오류딜', ...]` | 댓글 본문에 포함 시 즉시 알림 발동 |
| `hotAlert.maxAgeMinutes` | `10` | 초반 화력 판단 시간(분) |
| `hotAlert.minVotes` | `15` | 10분 내 추천수 즉시 알림 기준 |
| `hotAlert.useWeightedScore` | `true` | `false`로 바꾸면 순수 추천수(`minVotes`) 기준만 사용 |
| `hotAlert.scoreThreshold` | `20.0` | 주간 화력 점수 알림 기준 |
| `hotAlert.nightMultiplier` | `0.7` | 새벽(01:00~07:00) 기준 완화 배율 (끄려면 `1.0`) |
| `scanIntervalMinutes` | `1.5` | 백그라운드 목록 확인 주기 (분) |

---

## 🛠️ 배포용 ZIP 만들기 (선택)

확장 프로그램 실행에 필요한 파일만 깔끔하게 묶으려면 아래 스크립트를 실행하세요.

```bash
bash scripts/build-zip.sh
```

---

## ⚠️ 주의사항

- 본 확장 프로그램은 에펨코리아와 무관한 개인용 비공식 도구입니다.
- 사이트 부하 및 IP 차단을 방지하기 위해 확인 주기(`scanIntervalMinutes`)와 게시글 간 지연 시간(`postFetchDelayMs`)을 과도하게 줄이지 않는 것을 권장합니다.
- Windows/macOS에서 알림이 표시되지 않으면 크롬 브라우저 및 OS의 알림 허용 설정을 확인해 주세요.

## 📄 라이선스

저장소의 [MIT License](../LICENSE)
