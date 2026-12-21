# 개발 일지

## 2026-12-21 · Phase 01 Foundation

### 범위와 결정

빈 디렉터리에서 기존 Node.js 26.5.0과 npm 11.17.0을 재사용했다. 화면 디자인과 기능 구현을 제외하기 위해 빈 App Router 템플릿을 선택했다. Git 초기화, 커밋, 배포는 수행하지 않았다.

### 초기화 기록

```sh
npx --yes --prefer-offline create-next-app@16.4.3 . --ts --tailwind --app --src-dir --use-npm --empty --disable-git --no-linter --import-alias '@/*' --skip-install --yes
npm install --prefer-offline --no-audit --no-fund
npm pkg set 'scripts.typecheck=next typegen && tsc --noEmit'
npm install --save-exact next@16.5.3 --no-fund
npm run typecheck
npm run build
npm run dev -- --hostname 127.0.0.1
```

위 명령은 작업 이력이다. 초기화는 반복하지 않는다. 이후 실행은 README.md를 따른다.

### 문제 해결과 검증

- 최초 빌드에서 Turbopack의 포트 바인딩이 차단됐다. 로컬 포트 사용이 가능한 환경에서 재검증했다.
- 초기 Next.js 16.4.3에서 보안 경고로 개발 서버가 종료됐다. npm 레지스트리 조회 후 16.5.3으로 갱신했다. 설치 시 npm 감사 결과는 취약점 0건이었다.
- 타입 검사와 프로덕션 빌드에 성공했다. 루트 페이지는 정적으로 생성됐다.
- Node.js fetch로 루트 문서와 연결된 CSS의 HTTP 200 응답을 확인했다. 한국어 lang 속성과 확인 문구를 검사하고 개발 및 프로덕션 CSS에서 Tailwind 테마 변수를 확인했다.
- cmp로 docs/PROJECT_PLAN.md와 첨부 원문이 동일함을 확인했다.

### 학습 포인트와 다음 작업

App Router에서 layout.tsx는 하위 페이지를 children으로 받는다. 경로 타입을 먼저 생성하면 새 환경에서도 LayoutProps를 검사할 수 있다. 개발 서버 시작 로그만으로 정상 동작을 판단하기 어려워 실제 응답과 프로덕션 빌드를 각각 확인했다.

개발자 확인 후 Phase 02 디자인 시스템 제안을 검토한다.
