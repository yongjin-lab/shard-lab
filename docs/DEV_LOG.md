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

## 2026-12-21 · MVP 1.0 로컬 구현

첨부한 일괄 개발 승인으로 이번 작업의 단계별 중단을 생략했다. 실제 시작 상태는 Phase 01이었다. 홈, 디자인 시스템, 네트워크 학습과 성취 기능을 추가했다. 기획 원문과 이번 범위를 각각 보존했다.

- 패키지에 Space Grotesk, IBM Plex Mono, Pretendard를 추가했다. Biome과 playwright-core는 개발 전용이다.
- DNS 화면을 빌드할 때 IP가 아닌 값도 ARP 계산에 전달되던 문제를 고쳤다.
- 개발 서버에서 동적 경로 값 접근 경고가 발생해 Cache Components와 부분 프리페치 설정을 제거하고 정적 경로 생성을 사용했다.
- 반복 보상 문제는 XP를 직접 증가시키지 않고 완료한 미션의 보상을 합산해 방지했다. 과제와 평가의 원본 상태에서 등급과 업적도 계산한다.
- npm run typecheck, npm run lint, npm test, npm run build, npm run test:browser 통과. Chrome 독립 프로필에서 등록, 미션 네 개, 일시 정지와 재시작, 오답 후 재응시, 새로고침, 550 XP와 C03, 초기화를 확인했다. 홈은 1440, 1024, 768, 390, 320px에서 확인했다. 다른 브라우저와 실제 기기 검증은 남아 있다.
- Git 커밋, 외부 배포 및 원격 푸시는 진행하지 않았다.

## 2026-12-21 · 로컬 Git 이력 정리

기존 main의 초기 스냅샷 0b50cd4를 기준으로 feat/network-mvp에서 남은 변경을 학습 로직, 화면, 브라우저 검증, 문서로 나눴다. AGENTS.md에 작업별 브랜치와 로컬 커밋 관리 기준을 기록했다. 원격 저장소는 변경하지 않았다.

## 2026-12-21 · 개인 학습 커리큘럼 설계

기초부터 IT 전반을 학습하는 개인용 설계서 작성 범위를 승인받았다. [커리큘럼](CURRICULUM.md)에 15개 레벨의 선수 관계, 실험, 평가, 예상 시간과 기존 미션 연결을 정리했다. 학습 지도와 신규 실험은 구현하지 않았다.

- 문서 검사에서 187개 ID의 유일성, 선수의 선행 배치, 역방향 연결, 필수 칸과 총 18,510분을 확인했다.
- npm run typecheck 통과. npm run build는 샌드박스에서 컴파일이 정체되어 해당 작업만 중단하고 외부에서 재실행해 22개 페이지 생성에 성공했다. 새 수업의 실제 소요 시간과 학습 효과는 아직 측정하지 않았다.

## 개인 학습 화면 검토안 01

기존 docs/curriculum의 683feb3을 origin에 푸시했다. 별도 docs/learning-design에서 전체 탐색 구조와 독립 HTML 시안을 작성했다. 앱·인증·저장 방식은 변경하지 않았다.

npm run typecheck와 npm run build 통과. 로컬 브라우저에서 첫 실험, 0과 5의 피드백, 재시도, 일지와 지도 이동을 확인했다. 문서 폴더만 제공한 환경에서 확인해 프로젝트 폰트 적용과 모바일 실기기 검증은 남아 있다.

## 개인 학습 화면 검토안 02

정보량과 조작 피드백 개선 요청에 따라 독립 시안과 설계서를 수정했다. 187개 주제의 학습 목표·실험·확인 문제를 검색할 수 있게 하고 00-01에 단계별 시각화와 두 지우기 방식 비교, 일지 작성 예시를 추가했다. 브라우저에서 오답, 표시 지우기와 전체 초기화, TCP 검색과 결과 없음 경로를 확인했다. npm run typecheck와 npm run build 통과. 실제 앱은 변경하지 않았다.

## 2026-12-23 · 운영 브랜치 복구

- 초기 스냅샷에서 갈라진 main의 폰트 수정(a6c9411)과 docs/curriculum의 네트워크 MVP(683feb3)를 병합했다. 로컬 f25a219의 학습 시안은 문서로 유지했다.
- Space Grotesk는 패키지 기본 진입점을 사용한다. 등록과 실험 결과는 브라우저 상태와 LocalStorage에 저장하고 대시보드가 진행도와 XP를 다시 계산한다.
- 타입 검사, 린트, 단위 테스트와 Webpack 프로덕션 빌드(22개 생성) 통과. 생성 HTML의 링크 198개에서 경로와 앵커 누락 없음. 로컬 기본 빌드는 컴파일 정체, Chrome 자동 실행은 시작 실패로 별도 운영 검증이 필요하다.
- 중요 변경을 한국어로 기록하고 검증 후 main에 반영해 자동 배포하는 규칙을 추가했다.
