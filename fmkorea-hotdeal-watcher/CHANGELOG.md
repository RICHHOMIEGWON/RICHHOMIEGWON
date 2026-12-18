# Changelog

## [1.1.0] - 2026-12-19
### Added
- 10분 내 추천수 급상승(15+) 및 화력 가중치 점수(추천×1.0 + 댓글×0.4 + 관심 품목 보너스 +5) 즉시 알림 기능 추가
- 새벽 시간대(01:00~07:00) 기준 자동 완화(`nightMultiplier: 0.7`)
- 전용 아이콘(`icons/icon16.png`, `icon48.png`, `icon128.png`) 및 팝업 UI 개선
- 영문/국문 문서(`README.md`, `README.ko.md`), MIT 라이선스, GitHub Actions 검증 워크플로우 추가

### Changed
- 전체 카테고리 감시(`targetCategories: []`) 기본 적용
- Chrome Manifest V3 백그라운드(`alarms` + `offscreen`) 기반으로 탭 없이 상시 감시 지원
