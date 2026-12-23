# SHARD LAB

Explore Beyond the Surface.

가상 연구 조직에 참여해 TCP, DNS, ARP, HTTP를 직접 실험하는 한국어 학습 플랫폼이다. Next.js App Router, React, TypeScript, Tailwind CSS, SVG를 사용한다.

[개인 학습 커리큘럼](docs/CURRICULUM.md)에서 첫 수업과 15개 레벨의 학습 계획을 확인할 수 있다.

## 실행

Node.js 26.5.0과 npm 11.17.0에서 검증했다. 처음 설치할 때 프로젝트 루트에서 npm ci를 실행한다.

```sh
npm run dev -- --hostname 127.0.0.1
```

[홈](http://localhost:3000)에서 연구 프로그램 참여를 선택한다. 코드네임으로 등록하고 미션을 수락한 뒤 모든 실험 과제를 마치면 평가가 열린다. 기록 없이 체험하려면 [미션 목록](http://localhost:3000/missions)에서 학습 미리보기를 선택한다. [디자인 미리보기](http://localhost:3000/design-system)도 제공한다.

브라우저의 주소별 LocalStorage에 한 프로필을 저장한다. localhost와 127.0.0.1은 서로 다른 저장 공간을 사용한다. 브라우저 데이터 삭제 시 기록이 사라진다. 실제 인증이나 서버 동기화는 없다.

## 검증

| 명령 | 역할 |
| --- | --- |
| npm run typecheck | 경로 타입과 TypeScript 검사 |
| npm run lint | Biome으로 src 검사 |
| npm test | Node 내장 러너로 TCP와 진행 조건, 교육 모델 검사 |
| npm run test:browser | 3000번 개발 서버와 설치된 Chrome을 이용한 독립 세션 테스트 |
| npm run build | 프로덕션 빌드 |
| npm start | 빌드 후 서버 실행. 같은 포트의 개발 서버를 먼저 종료한다. |

[개발 규칙](AGENTS.md) · [최초 기획](docs/PROJECT_PLAN.md) · [MVP 요구사항](docs/MVP_SCOPE.md) · [디자인](docs/DESIGN_SYSTEM.md) · [구조](docs/ARCHITECTURE.md) · [로드맵](docs/ROADMAP.md) · [개발 일지](docs/DEV_LOG.md)

## 운영 배포

[GitHub](https://github.com/yongjin-lab/shard-lab)에서 검증된 변경을 main에 반영하면 Vercel Hobby가 [운영 사이트](https://shard-lab.vercel.app)를 자동 배포한다. 배포 커밋과 상태를 확인하고 운영 주소에서 등록, 미션 수락, 실험과 기록 복원을 확인한다. 브라우저별 학습 데이터는 배포로 이전되지 않는다.
