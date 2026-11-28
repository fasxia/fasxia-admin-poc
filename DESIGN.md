# FASXIA Admin PoC — Design foundations

사용자 지정 기준: [fasxia/fasxia-admin](https://github.com/fasxia/fasxia-admin).
확인한 원본 커밋: `812ba86c111ec747f4dbfd230dc7690c6abe20a0`.
실제 화면 구성과 메뉴는 이후 사용자 구상으로 결정합니다. 현재 페이지는 시작 화면입니다.

## Source of truth

- `src/styles/theme.css`: 원본에서 추출한 브랜드·의미별 색상, 라이트/다크, 사이드바, 간격, radius 토큰.
- `src/assets/logo.tsx`: 원본과 동일한 9개 원과 3개 연결선의 SVG 지오메트리.
- `public/favicon.svg`, `public/favicon-dark.svg`: 원본의 밝은/어두운 배경용 마크.
- 기본 글꼴: Inter, 한국어는 Apple SD Gothic Neo / Malgun Gothic / system fallback.
  원본의 기본 Inter를 로컬 폰트 패키지로 제공합니다. Manrope 선택 UI는 아직 구현하지 않았습니다.

## Palette

| 용도 | 원본 값 / 토큰 |
| --- | --- |
| 기본 배경 | `#f5f5f4` / `bg-background` |
| 본문 | `#1a1a1a` / `text-foreground` |
| 카드 | `#ffffff` / `bg-card` |
| 주요 액션 (라이트) | `#047857` / `bg-primary` |
| 브랜드 에메랄드 | `#10b981` |
| 어두운 레일/패널 | `#0e0e0e` / `bg-sidebar` |
| 보조 텍스트 | `#525250` / `text-muted-foreground` |
| 구분선 | `#d6d6d3` / `border-border` |
| 기본 radius | `0.5rem` / `rounded-lg` |

기본 간격은 2 / 8 / 16 / 24 / 32px이며 헤더 높이는 64px입니다.
다크 토큰은 `.dark` 클래스에 준비되어 있으며 사이드바는 양쪽 테마에서 어두운 값을 유지합니다.
상태 색상도 원본의 success / warning / danger / info / pending / visit / neutral 값을 따릅니다.
브라우저 기본 스타일(선택 영역, 포커스, 스크롤바, caret)도 같은 토큰을 사용합니다.

## Implementation rules

- 화면을 만들 때 의미 토큰(`bg-background`, `bg-primary`, `text-muted-foreground` 등)을 사용합니다.
- 원본에 없는 색이나 별도 로고를 임의로 만들지 않습니다.
- 상호작용 컴포넌트는 화면 요구가 정해질 때 추가합니다. 아직 UI 라이브러리 전체를 복사하지 않습니다.
- 어드민의 API, 인증, 실제 데이터, 분석 추적 코드는 이 PoC에 포함하지 않습니다.
- 이 추출은 특정 커밋의 스냅샷입니다. 원본의 변경사항이 자동 동기화되지는 않습니다.

참고 파일의 경로와 버전을 고정해, 팀원도 같은 디자인 기준으로 작업할 수 있습니다.
라이선스 고지는 `THIRD_PARTY_NOTICES.md`를 참고합니다.
