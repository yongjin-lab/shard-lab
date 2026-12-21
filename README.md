# SHARD LAB

> Explore Beyond the Surface.

IT 입문자가 기술의 내부 동작을 한국어로 탐색하고 실험하는 학습 플랫폼을 목표로 한다.

## 현재 상태

Phase 01 Foundation. 루트 경로에는 **SHARD LAB · 개발 환경 확인**만 표시한다. 홈 디자인, 프로필, 미션, XP, TCP 실험은 이후 단계에서 개발한다.

## 로컬 실행

검증 환경은 macOS arm64, Node.js 26.5.0, npm 11.17.0이다. 프로젝트 루트에서 실행한다.

새로 복사한 환경에 node_modules가 없을 때만 먼저 `npm ci`로 잠금 파일에 기록된 의존성을 설치한다.

```sh
npm run dev -- --hostname 127.0.0.1
```

[로컬 페이지](http://127.0.0.1:3000)를 연다. 다른 포트가 표시되면 터미널의 Local 주소를 사용한다. Ctrl+C로 종료한다.

| 명령 | 역할 |
| --- | --- |
| npm run typecheck | 경로 타입 생성 및 TypeScript 검사 |
| npm run build | 프로덕션 빌드 및 정적 페이지 생성 |
| npm start | 빌드 결과를 로컬에서 실행 |

## 기술과 문서

Next.js App Router, React, TypeScript, Tailwind CSS와 Turbopack을 사용한다. 정확한 설치 버전은 package-lock.json에서 확인한다.

- [개발 규칙](AGENTS.md)
- [기획서 원문](docs/PROJECT_PLAN.md)
- [구조와 데이터 흐름](docs/ARCHITECTURE.md)
- [단계별 계획](docs/ROADMAP.md)
- [개발 일지](docs/DEV_LOG.md)
