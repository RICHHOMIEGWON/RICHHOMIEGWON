# RICHHOMIEGWON

단일 플레이어 축구 커리어 게임 세이브를 편집하고 리롤하는 개인용 브라우저 도구입니다.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/RICHHOMIEGWON/RICHHOMIEGWON)

## 이것은 무엇이며 무엇이 아닌가

이 저장소에는 Kickru 브라우저 게임을 위한 작고 개인적인 편의 도구가 들어 있습니다. 취미 프로젝트이며 게임 제작사와 제휴하거나 공식 승인을 받은 것이 아닙니다.

- 도구는 브라우저의 localStorage 세이브에서 작동하며 도구 운영 서버와 통신하지 않습니다.
- 단일 플레이어 용도이며 멀티플레이어, 랭킹 또는 경쟁용이 아닙니다.

## 스크립트 및 기능

### [scripts/reroller.user.js](./scripts/reroller.user.js)

커리어 초기화와 선수 생성을 자동화하는 Tampermonkey userscript입니다. `second-life-football-life-v2` localStorage 값의 `life.core.player.potential`에서 숫자형 잠재력을 읽고, 잠재력이 98에 도달하거나 500회 시도 후 멈춥니다. 페이지 우측 아래의 패널에 상태와 진행 상황(예: `#12/500`)을 표시하며 **시작**, **중지** 버튼이 있습니다.

게임의 한국어 UI 문구, 레이블 및 선택자를 기준으로 버튼과 요소를 찾고, 필요한 버튼이 나타날 때까지 기다립니다.

### [scripts/save-editor.js](./scripts/save-editor.js)

로컬 커리어 세이브를 편집하는 일회성 브라우저 콘솔 스크립트입니다. 실행 시 원본을 `second-life-football-life-v2-backup`에 백업하고, 선수 능력치와 잠재력을 99로 설정하며, 설정에 따라 노화, 부상, 컨디션 및 약발 값을 변경합니다. 수정된 값을 저장하고 페이지를 새로고침합니다.

### [scripts/award-editor.js](./scripts/award-editor.js)

일회성 브라우저 콘솔 스크립트입니다. 세이브를 `second-life-football-life-v2-backup-ballon`에 백업한 뒤, 해당 카테고리의 기존 수상 기록이 없는 각 프로 커리어 연도에 발롱도르 기록을 추가합니다. 변경 사항을 저장하고 페이지를 새로고침합니다.

## 설치

### 리롤러

1. Tampermonkey와 같은 userscript 매니저를 설치합니다.
2. [scripts/reroller.user.js](./scripts/reroller.user.js)를 열고 매니저에 설치합니다.
3. `kickru.com`에서 게임을 열고 Tampermonkey에서 스크립트가 활성화되었는지 확인합니다.

### 세이브 및 수상 기록 편집기

이 스크립트들은 자동 설치되거나 자동 실행되는 userscript가 아니라 일회성 스크립트입니다.

1. 먼저 게임 세이브를 백업합니다.
2. `kickru.com`에서 게임을 열고 `F12`로 브라우저 개발자 도구를 엽니다.
3. **Console** 탭을 선택합니다.
4. 사용할 파일을 열고 전체 내용을 복사해 콘솔에 붙여넣은 뒤 실행합니다.
5. 스크립트는 localStorage를 수정하기 전에 백업을 저장하고, 작업이 끝나면 페이지를 새로고침합니다.

자신의 단일 플레이어 세이브에서만 실행하고, 실행 전 코드를 확인하세요.

## 사용법

### 리롤러

1. 게임을 열고 UI가 로드될 때까지 기다립니다.
2. 화면 우측 아래 패널의 **시작**을 누릅니다.
3. 패널에서 현재 단계와 시도 횟수를 확인합니다. 예를 들어 `#12/500 선수 생성 중`은 500회 중 12번째 선수 생성 단계입니다.
4. 잠재력이 98 이상으로 확인되거나 최대 시도 횟수에 도달하거나 오류가 발생하면 리롤러가 멈춥니다.
5. 정지를 요청하려면 **중지**를 누릅니다. 이미 시작된 클릭이나 비동기 단계는 완료될 수 있습니다.

### 세이브 에디터

실행 전에 [scripts/save-editor.js](./scripts/save-editor.js) 상단의 `OPT` 설정을 확인하세요. 위 안내대로 게임 브라우저 콘솔에서 실행합니다. 변경 사항을 쓰기 전에 백업하고, 실행 후 페이지를 새로고침합니다.

### 수상 기록 에디터

위 안내대로 [scripts/award-editor.js](./scripts/award-editor.js)를 게임 브라우저 콘솔에서 실행합니다. 수상 기록을 쓰기 전에 별도 백업을 저장하고 페이지를 새로고침합니다.

## 설정

[scripts/reroller.user.js](./scripts/reroller.user.js)에서 다음 값을 수정할 수 있습니다.

| 상수 | 기본값 | 목적 |
|---|---:|---|
| `TARGET` | `98` | 리롤러가 멈출 잠재력 |
| `MAX` | `500` | 최대 시도 횟수 |

리롤러의 시간 설정은 현재 코드에 직접 입력되어 있습니다. UI 대기 제한 시간은 8,000ms, 확인 간격은 200ms이며 선수 생성 제한 시간은 40,000ms입니다. 그 밖의 대기 및 클릭 간격은 250~3,000ms입니다. UI 동작을 이해하는 경우에만 수정하세요.

[scripts/save-editor.js](./scripts/save-editor.js)의 `OPT` 객체로 다음을 설정합니다.

| 옵션 | 기본값 | 활성화 시 동작 |
|---|---:|---|
| `fixAging` | `true` | 긴 성장 곡선 및 프로필 값을 설정하고 시드 `652147`을 사용 |
| `stopInjuries` | `true` | 숫자형 현재 부상을 지우고 부상/질병 이벤트를 완료 처리 |
| `maxCondition` | `true` | 에너지, 사기, 평판을 100으로 설정 |
| `maxWeakFoot` | `true` | 약발 값을 100으로 설정 |
| `clearAclHistory` | `false` | 이벤트 및 기록에서 코드가 `acl`인 이벤트를 제거 |
| `clearMilitary` | `false` | 해당되는 군 복무 상태를 완료로 설정 |
| `money` | `0` | 0보다 큰 경우 선수 수입에 더할 금액 |

선수 능력치와 잠재력은 옵션과 관계없이 99로 설정됩니다. 수상 기록 에디터에는 사용자가 설정할 상수가 없습니다.

## 문제 해결

### 잠재력을 읽을 수 없음

리롤러는 `life.core.player.potential`에 숫자 값이 있다고 가정합니다. 선수 생성 후 이 값을 읽지 못하면 한국어로 "잠재력을 읽지 못함"에 해당하는 오류를 표시하고 브라우저 콘솔에 오류를 기록합니다.

`F12`로 개발자 도구를 열고 **Console** 탭에서 세이브를 확인합니다.

```javascript
JSON.parse(localStorage.getItem('second-life-football-life-v2'))
```

`life.core.player.potential`이 존재하고 숫자인지 확인합니다. 세이브가 없거나 올바른 JSON이 아니거나 게임의 저장 구조가 바뀌면 스크립트가 작동하지 않을 수 있습니다.

## 한계 및 알려진 문제

- 리롤러는 현재 Kickru의 한국어 UI 문구와 선택자에 맞춰져 있어 UI나 게임 업데이트로 작동하지 않을 수 있습니다.
- UI 요소를 기다려 고정 지연 의존도를 낮추지만, 제한 시간과 고정 대기 시간도 사용합니다.
- 리롤러의 정지 버튼은 플래그를 설정할 뿐 이미 시작된 클릭, 대기 또는 비동기 단계를 취소하지 않습니다.
- 에디터 스크립트는 localStorage를 직접 수정합니다. 먼저 백업을 만들지만, 별도로 세이브를 내보내거나 복사하는 것을 권장합니다.
- 세이브 구조 변경으로 스크립트가 호환되지 않을 수 있습니다.
- 세이브 및 수상 기록 편집기는 콘솔에 붙여넣어 실행하는 스크립트이며 Tampermonkey userscript가 아닙니다.

## 면책 사항

책임은 사용자에게 있습니다. 실행 전에 세이브를 백업하세요. `localStorage.getItem('second-life-football-life-v2')`의 반환값을 내보내거나 복사할 수 있습니다. 게임 이용 약관을 확인하세요. 이 도구는 단일 플레이어 용도로만 사용해야 합니다.

## 라이선스

이 프로젝트는 [MIT 라이선스](./LICENSE)에 따라 배포됩니다.
