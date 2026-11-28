# FASXIA Admin PoC

FASXIA 어드민 화면을 검토하기 위한 독립된 디자인 PoC 프로젝트입니다.
React, TypeScript, Vite와 Tailwind CSS로 구성했습니다.
화면 구상은 이후 요청에 따라 구현하며, 현재 화면은 실행 확인용입니다.

## 디자인 기준

색상·로고·기본 글꼴은 [fasxia/fasxia-admin](https://github.com/fasxia/fasxia-admin)을
기준으로 맞췄습니다. 토큰과 원본 커밋은 `DESIGN.md`에 기록했습니다.
Inter는 로컬에서 제공하므로 외부 폰트 CDN 연결이 필요하지 않습니다.
새 화면은 `src/styles/theme.css`의 의미별 Tailwind 토큰을 사용합니다.

## 로컬 실행

Node.js 24 이상과 pnpm 11.11.0을 사용합니다. 이 Mac의 검증 버전은 Node.js
24.19.0이며 `.node-version`에 기록했습니다.

```bash
cd /Users/doug/01_Work/fasxia-admin-poc
pnpm install --frozen-lockfile
pnpm dev
```

브라우저에서 <http://127.0.0.1:3001/>을 엽니다. `Ctrl+C`로 종료합니다.
포트는 `vite.config.ts`에서 3001로 고정했습니다. 다른 프로그램이 이미 사용하면
다른 포트로 넘어가지 않고 오류를 표시합니다.

현재 환경변수, API 키, DB 또는 별도 백엔드는 필요하지 않습니다.
앞으로 구현할 화면은 샘플 데이터와 브라우저 내 상태를 기본으로 사용합니다.

## 검증

```bash
pnpm lint
pnpm build
```

`pnpm build`에는 TypeScript 검사가 포함됩니다. 타입 검사만 실행하려면
`pnpm typecheck`를 사용합니다. 프로덕션 결과를 확인하려면 개발 서버를 종료한 뒤
`pnpm build`와 `pnpm preview`를 차례로 실행합니다.

## 팀원과 공유

이 프로젝트는 기존 홈페이지와 별도 Git 저장소입니다.

- 기존 홈페이지: `fasxia/fasxia-homepage`, 로컬 `fasxia-code/`
- 어드민 PoC: `fasxia/fasxia-admin-poc`, 로컬 `fasxia-admin-poc/`

이 저장소는 공개입니다. 코드 열람과 클론에는 GitHub 인증이 필요하지 않습니다.

```bash
git clone https://github.com/fasxia/fasxia-admin-poc.git
cd fasxia-admin-poc
pnpm install --frozen-lockfile
pnpm dev
```

Node.js와 pnpm이 없는 Mac에서는 먼저 설치합니다. Node.js 설치 후 pnpm을
`npm install --global pnpm@11.11.0`으로 설치할 수 있습니다.
직접 브랜치를 푸시할 팀원에게는 FASXIA 조직 관리자가 이 저장소의 팀 또는 협업자
Write 권한을 부여해야 합니다.

각자 기능 브랜치에서 수정한 뒤 PR로 합칩니다. 예를 들어:

```bash
git switch -c feature/admin-shell
# 화면 수정 후 검증
pnpm lint
pnpm build
git add .
git diff --cached
git commit -m "feat: add admin shell prototype"
git push -u origin feature/admin-shell
```

GitHub에서 `main`을 대상으로 PR을 만들고 팀원이 검토합니다.
`node_modules/`, `dist/`, `.env*` 같은 의존성·생성물·개인 설정은 커밋하지 않습니다.
의존성 목록과 `pnpm-lock.yaml`은 함께 커밋합니다.

`127.0.0.1:3001`은 실행한 사람의 Mac에서 보는 주소입니다. 팀원도 각자 실행할 수
있으며, 설치 없이 화면만 볼 공유 URL이 필요하면 별도 미리보기 배포를 구성합니다.

## Claude에서 로컬 수정 후 전달

1. Claude 앱의 **Code** 탭에서 실행 환경을 **Local**로 선택합니다.
2. **Open folder… / Select folder**에서 `/Users/doug/01_Work/fasxia-admin-poc`를 선택합니다.
3. **Worktree는 끄고** 현재 프로젝트 폴더에서 작업합니다. GitHub 연결은 필요하지 않습니다.
4. 현재 브랜치를 유지합니다. 디자인 기반이 적용된 브랜치는 `feat/admin-design-foundations`입니다.
5. Claude에는 구현과 로컬 검증을 맡기고, 완료 후 Codex에 변경 검토·커밋·푸시를 요청합니다.

Claude의 첫 요청 예시:

```text
README.md, AGENTS.md, DESIGN.md를 읽고 이 폴더에서 어드민 디자인 PoC를 구현해줘.
현재 브랜치와 기존 변경사항을 유지해줘.
GitHub 연결이나 Git 커밋·푸시는 하지 말고 로컬 파일만 수정해줘.
수정 후 pnpm lint와 pnpm build로 검증하고, 변경 파일과 결과를 알려줘.

구현할 화면: [화면 구상]
```

기존 `.git` 폴더와 remote는 유지합니다. Claude에 GitHub를 연결하지 않아도,
같은 Mac의 이 폴더에 저장된 파일 변경은 Codex가 검토하고 Git으로 반영할 수 있습니다.
작업 결과는 <http://127.0.0.1:3001/>에서 확인합니다.

공식 안내: [Claude 로컬 프로젝트 시작](https://code.claude.com/docs/en/desktop-quickstart),
[Worktree 설정](https://code.claude.com/docs/en/desktop#run-a-session-in-its-own-worktree).

## 코드 구조

- `src/App.tsx`: 시작 화면 및 앞으로 구현할 화면의 진입점
- `src/index.css`: Tailwind와 공통 스타일
- `src/main.tsx`: React 진입점
- `vite.config.ts`: React·Tailwind 플러그인과 개발 포트 설정
- `.oxlintrc.json`: Vite 템플릿의 린트 규칙
- `AGENTS.md`, `CLAUDE.md`: Codex·Claude 등 코딩 에이전트를 위한 프로젝트 지침

기존 홈페이지와 회사 문서는 각각 별도 폴더에 유지합니다. 회사 맥락은
`/Users/doug/01_Work/01_fasxia/README.md`를 통해 필요한 자료만 참고합니다.

설정 참고: [Vite](https://vite.dev/guide/),
[Tailwind Vite 플러그인](https://tailwindcss.com/docs/installation/using-vite).
