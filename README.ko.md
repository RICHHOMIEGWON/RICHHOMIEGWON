<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:1e3a8a,100:2563eb&height=180&section=header&text=RICHHOMIEGWON&fontSize=46&fontColor=f8fafc&fontAlignY=38&desc=%EA%B0%9C%EC%9D%B8%20%EB%B8%8C%EB%9D%BC%EC%9A%B0%EC%A0%80%20%EC%9E%90%EB%8F%99%ED%99%94%20%26%20%EC%9C%A0%ED%8B%B8%EB%A6%AC%ED%8B%B0%20%ED%97%88%EB%B8%8C&descAlignY=60&descSize=16&animation=fadeIn" width="100%" alt="RICHHOMIEGWON 배너" />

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

## 🚀 프로젝트

단일 모노레포에서 관리되는 두 개의 독립적이고 동등하게 중요한 브라우저 유틸리티 프로젝트입니다.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>⚽ <a href="./kickru-tools">kickru-tools</a></h3>
      <p>
        <img src="https://img.shields.io/badge/Type-Userscript%20%26%20Console-0ea5e9?style=flat-square" alt="Userscript" />
        <img src="https://img.shields.io/badge/Target-Kickru-1e293b?style=flat-square" alt="Kickru" />
      </p>
      <p>싱글 플레이어 축구 커리어 게임 <strong>Kickru</strong>의 <code>localStorage</code> 세이브를 편집하고 선수 리롤을 자동화하는 개인용 브라우저 툴킷입니다.</p>
      <ul>
        <li><strong>자동 리롤러:</strong> 목표 능력치가 될 때까지 커리어 재시작을 반복하는 Tampermonkey 스크립트</li>
        <li><strong>세이브 에디터:</strong> 자동 백업을 지원하는 능력치, 노화, 부상 및 재정의 원클릭 수정 도구</li>
        <li><strong>수상 내역 에디터:</strong> 누락된 발롱도르 커리어 기록을 안전하게 채우는 도구</li>
      </ul>
      <p>
        <a href="./kickru-tools/README.md"><strong>📖 English 문서</strong></a> &nbsp;·&nbsp;
        <a href="./kickru-tools/README.ko.md"><strong>🇰🇷 한국어 문서</strong></a> &nbsp;·&nbsp;
        <a href="./kickru-tools"><strong>📂 코드</strong></a>
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ <a href="./fmkorea-hotdeal-watcher">fmkorea-hotdeal-watcher</a></h3>
      <p>
        <img src="https://img.shields.io/badge/Type-Chrome%20Extension%20(MV3)-f59e0b?style=flat-square" alt="Chrome Extension" />
        <img src="https://img.shields.io/badge/Target-FMKorea%20Hotdeal-1e293b?style=flat-square" alt="FMKorea" />
      </p>
      <p>모든 카테고리의 <strong>FMKorea 핫딜</strong>을 모니터링하여 우수 딜과 가격 오류를 알려주는 탭을 열 필요 없는 백그라운드 Chrome 확장 프로그램입니다.</p>
      <ul>
        <li><strong>초기 급등 알림:</strong> 10분 이내 추천 15개 이상 또는 가중 핫 점수 20점 이상일 때 즉시 알림</li>
        <li><strong>댓글 스캐너:</strong> 댓글에서 (<code>가격 오류</code>, <code>취소각</code> 등) 가격 오류 키워드를 감지</li>
        <li><strong>차단 방지 가드:</strong> 야간 적응형 임계값(0.7배), 무작위 지연 및 자동 쿨다운</li>
      </ul>
      <p>
        <a href="./fmkorea-hotdeal-watcher/README.md"><strong>📖 English 문서</strong></a> &nbsp;·&nbsp;
        <a href="./fmkorea-hotdeal-watcher/README.ko.md"><strong>🇰🇷 한국어 문서</strong></a> &nbsp;·&nbsp;
        <a href="./fmkorea-hotdeal-watcher"><strong>📂 코드</strong></a>
      </p>
    </td>
  </tr>
</table>

<br />

## 🗂️ 저장소 구조

```text
RICHHOMIEGWON/
├── kickru-tools/              # Kickru 세이브 에디터, 수상 내역 에디터 및 Tampermonkey 리롤러
├── fmkorea-hotdeal-watcher/   # FMKorea 핫딜 백그라운드 모니터 (Chrome Manifest V3)
├── .github/workflows/         # 프로젝트별 독립 CI 파이프라인
└── LICENSE                    # MIT 라이선스 (모든 프로젝트에 적용)
```
