<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# SHARD LAB 개발 규칙

IT 입문자가 기술의 동작을 직접 관찰하는 한국어 학습 플랫폼이다. 주요 기술 용어는 영어를 병기한다.

## 작업 순서

1. README.md와 docs/ROADMAP.md에서 현재 단계를 확인하고 관련 코드와 설정을 먼저 읽는다.
2. 한 번에 하나의 주요 기능만 다룬다. 목적, 범위, 구현 계획, 기술 선택 이유를 한국어로 설명하고 요청 범위 안의 통상적인 구현과 검증은 별도 승인 없이 진행한다. 승인받은 범위를 임의로 넓히지 않는다.
3. 색상, 폰트, 레이아웃은 제안 후 승인받아 확정한다. 기존 코드의 무관한 변경과 불필요한 의존성 추가를 피한다.
4. TypeScript strict를 유지한다. 콘텐츠와 페이지, 시뮬레이션 규칙과 시각화를 분리한다. 실험은 브라우저 내부에서만 수행한다. 개인정보 추적을 금지하며 학습 등급을 실제 권한 검사에 사용하지 않는다.
5. npm run typecheck와 npm run build를 실행하고 해당 기능의 정상 및 예외 경로를 확인한다. 실행하지 못한 검증과 실패한 검증을 명시한다.
6. 변경 파일과 이유, 실행 명령, 결과를 설명한다. 초보자가 입력부터 화면 갱신까지 따라갈 수 있게 관련 개념을 설명한다. 개발 기록과 영향받은 문서를 갱신한다.
7. 검증이 실패하면 원인을 해결하고 재검증한 뒤 다음 단계로 넘어간다. 승인된 작업의 로컬 브랜치와 커밋은 아래 기준에 따라 자율 관리한다.

## 문서 기준

- docs/PROJECT_PLAN.md는 최초 기획 원문이다. 16절은 최초 설계 요청의 기록이다. 후속 승인 사항은 로드맵과 개발 일지에 기록한다.
- docs/ARCHITECTURE.md에서 현재 구조와 향후 데이터 흐름을 구분한다.
- docs/ROADMAP.md는 단계와 완료 여부, docs/DEV_LOG.md는 결정과 검증 이력을 관리한다.
- README.md에는 재현 가능한 실행 절차와 현재 구현 범위를 기록한다.
- docs/DESIGN_SYSTEM.md는 승인된 시각 기준과 구현 범위를 관리한다. docs/MVP_SCOPE.md는 MVP 1.0 작업 지시 원문이다.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Git 작업 방식

- 시작 전에 git status -sb와 git branch -vv로 작업 트리와 기준 브랜치를 확인한다. 기존 사용자 변경은 요청 범위에 속할 때만 포함한다.
- main을 안정 기준으로 유지한다. 작업별로 feat/, fix/, docs/, chore/ 아래에 짧은 영문 이름을 붙인다. 진행 중인 작업을 이어갈 때는 같은 브랜치를 쓴다.
- 관련 파일이나 변경 부분만 스테이징하고 git diff --cached --check와 스테이징 내용을 확인한다. 비밀값과 빌드 산출물은 제외한다.
- 한 커밋에 한 가지 목적을 담고 feat(scope), fix(scope), test(scope), docs(scope) 등 Conventional Commits 형식으로 작성한다. 검증 결과, 브랜치와 커밋을 보고한다.
- 중요 기능 추가와 오류 수정마다 한국어로 커밋하고 GitHub 작업 브랜치에 푸시한다. origin은 https://github.com/yongjin-lab/shard-lab.git 이다.
- 최신 origin/main과 비교하고 다른 세션의 변경을 보존한다. 타입 검사, 린트, 테스트, 프로덕션 빌드 및 관련 사용자 흐름을 검증한 변경은 별도 승인 없이 main에 병합하고 푸시한다.
- Vercel Hobby 자동 배포의 커밋과 성공 상태를 확인하고 https://shard-lab.vercel.app 에서 변경된 기능을 재검증한다. 실패 또는 미확인 상태는 명시한다.
- 강제 푸시와 무조건적인 reset을 금지한다. 이력 재작성과 브랜치 삭제는 명시적으로 요청받았을 때만 진행한다. 유료 서비스와 불필요한 외부 API는 도입하지 않는다.
