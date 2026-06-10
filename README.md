# 생각PT MVP — 로컬 웹 실행 가이드

## 실행 방법

```bash
# 1. 프로젝트 폴더로 이동
cd saengakpt-mvp

# 2. Python 내장 서버 실행 (포트 3000)
python -m http.server 3000

# 3. 브라우저에서 열기
# http://localhost:3000
```

> `file://`로 직접 열면 LLM API 호출(CORS) 및 일부 모듈 로딩이 실패할 수 있어, **반드시 http.server로 실행** 권장.

## 현재 구현 상태 (2026-06-08)

| 파일 | 상태 | 비고 |
|---|---|---|
| `index.html` | ✅ 완료 | 랜딩 페이지 (8섹션) |
| `css/main.css` | ✅ 완료 | 디자인 토큰 + 공통 컴포넌트 |
| `diagnose.html` | ✅ 완료 | 진단 Q1~Q6 SPA |
| `result.html` | ✅ 완료 | 결과 화면 6섹션 |
| `train.html` | ✅ 완료 | 위인 렌즈 5단 훈련 SPA |
| `archive.html` | ⏳ 다음 작업 | 성장 아카이브 |
| `js/data.js` | ✅ 완료 | 위인/문항/채점 데이터 |
| `js/storage.js` | ✅ 완료 | localStorage 헬퍼 + 진단 채점 |
| `js/api.js` | ✅ 완료 | Claude Haiku 4.5 + 규칙 폴백 |
| `js/config.js` | ⏳ 사용자 생성 | API 키 (커밋 금지) |

## API 키 설정 (선택)

`js/config.js`를 다음과 같이 만들면 Claude Haiku 4.5로 채점합니다.
**파일이 없거나 키가 비어 있으면 자동으로 규칙 기반 폴백**으로 동작합니다 (시연 가능).

```javascript
// js/config.js — Git 커밋 금지
// 둘 중 한 형태로 작성하면 됩니다. const, window 둘 다 지원합니다.
const CONFIG = {
  ANTHROPIC_API_KEY: 'sk-ant-xxx',          // 비우면 폴백
  ANTHROPIC_MODEL: 'claude-haiku-4-5-20251001',
  MAX_TOKENS: 300
};
window.CONFIG = CONFIG;  // 양쪽에서 접근 가능하게 (안전망)
```

> 브라우저에서 직접 호출하므로 키 노출 위험이 있다. **MVP 시연용에만 사용**하고, 정식 배포 시에는 백엔드 프록시를 둔다.

## 기술 스택

- Vanilla HTML / CSS / JavaScript (ES6+)
- 프레임워크·빌드 도구 없음
- 데이터 저장: `localStorage`
- 폰트: Pretendard (본문) + Gmarket Sans (헤드라인) — CDN
- LLM: Claude Haiku 4.5 (세션당 2회 호출 예정)

## 브랜드 토큰

| 토큰 | 값 |
|---|---|
| 메인 컬러 | `#F59E0B` (앰버) |
| 액센트 | `#D97706` (다크 앰버) |
| 배경 | `#FFFBF5` (앰버 화이트) |
| 텍스트 | `#1F2937` |
| 위인 스타일 컬러 | 연결 `#8B5CF6` / 관찰 `#14B8A6` / 단순화 `#475569` / 역발상 `#EC4899` |
