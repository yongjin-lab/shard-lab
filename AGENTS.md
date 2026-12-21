<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# SHARD LAB 개발 규칙

IT 입문자가 기술의 동작을 직접 관찰하는 한국어 학습 플랫폼이다. 주요 기술 용어는 영어를 병기한다.

## 작업 순서

1. README.md와 docs/ROADMAP.md에서 현재 단계를 확인하고 관련 코드와 설정을 먼저 읽는다.
2. 한 번에 하나의 주요 기능만 다룬다. 목적, 범위, 구현 계획, 기술 선택 이유를 한국어로 설명하고 개발자의 승인을 받은 뒤 코드를 작성한다. 승인받은 범위를 임의로 넓히지 않는다.
3. 색상, 폰트, 레이아웃은 제안 후 승인받아 확정한다. 기존 코드의 무관한 변경과 불필요한 의존성 추가를 피한다.
4. TypeScript strict를 유지한다. 콘텐츠와 페이지, 시뮬레이션 규칙과 시각화를 분리한다. 실험은 브라우저 내부에서만 수행한다. 개인정보 추적을 금지하며 학습 등급을 실제 권한 검사에 사용하지 않는다.
5. npm run typecheck와 npm run build를 실행하고 해당 기능의 정상 및 예외 경로를 확인한다. 실행하지 못한 검증과 실패한 검증을 명시한다.
6. 변경 파일과 이유, 실행 명령, 결과를 설명한다. 초보자가 입력부터 화면 갱신까지 따라갈 수 있게 관련 개념을 설명한다. 개발 기록과 영향받은 문서를 갱신한다.
7. 개발자 확인 전에 다음 단계로 넘어가지 않는다. Git 커밋과 배포는 각각 별도 승인 후 진행한다.

## 문서 기준

- docs/PROJECT_PLAN.md는 최초 기획 원문이다. 16절은 최초 설계 요청의 기록이다. 후속 승인 사항은 로드맵과 개발 일지에 기록한다.
- docs/ARCHITECTURE.md에서 현재 구조와 향후 데이터 흐름을 구분한다.
- docs/ROADMAP.md는 단계와 완료 여부, docs/DEV_LOG.md는 결정과 검증 이력을 관리한다.
- README.md에는 재현 가능한 실행 절차와 현재 구현 범위를 기록한다.
- docs/DESIGN_SYSTEM.md는 디자인 단계에서 작성한다. 생성 전에는 디자인 제안을 확정값으로 취급하지 않는다.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
