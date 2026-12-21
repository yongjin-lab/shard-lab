# 아키텍처

## Phase 01 현재 구조

브라우저에서 / 요청 → Next.js App Router → src/app/layout.tsx의 children에 src/app/page.tsx를 배치 → HTML과 CSS 응답.

- layout.tsx는 한국어 문서와 메타데이터를 정의하고 globals.css를 불러온다. children은 하위 페이지를 전달받는 React prop이다.
- page.tsx는 실행을 확인할 문구만 렌더링하는 서버 컴포넌트다. 클라이언트 상태나 저장소를 사용하지 않는다.
- globals.css에서 Tailwind를 가져오고 next.config.ts의 Turbopack 로더가 CSS를 처리한다.
- tsconfig.json은 strict 검사를 활성화하고 @/ 경로를 src/에 연결한다. npm run typecheck는 먼저 Next.js의 경로 타입을 생성해 LayoutProps를 해석할 수 있게 한다.

## 예약한 폴더

| 경로 | 향후 역할 |
| --- | --- |
| public/ | URL로 직접 제공할 정적 파일 |
| src/components/ | 여러 화면에 공통인 UI |
| src/features/ | 기능별 로직, 전용 컴포넌트, 훅과 테스트 |
| src/content/ | 한국어 설명, 미션 정의, 평가 문항 |
| src/lib/ | 저장소 접근 등 공통 처리 |
| src/types/ | 여러 기능이 공유하는 타입 |

빈 폴더는 .gitkeep으로 유지한다. 기능 내부에서만 쓰는 타입은 해당 기능과 함께 관리한다.

## 이후 설계

사용자 입력 → React 훅 → 순수 TypeScript 상태 전이 함수 → React 상태 갱신 → SVG와 한국어 설명을 함께 갱신한다. TCP 양쪽 상태를 분리해 마지막 ACK 유실을 표현한다. 실험은 외부 요청 없이 진행한다.

실험 기록과 평가 결과 → 미션 완료 조건 검사 → 미션 ID별 최초 보상 기록 → 누적 XP와 레벨 계산. 승급은 학습 조건으로 별도 판정한다.

브라우저에서만 LocalStorage를 읽고 저장 형식과 버전을 검증한다. 로딩 중에는 최초 방문 여부를 단정하지 않는다. 가상 접근 등급은 인증이나 인가 수단으로 사용할 수 없다.
