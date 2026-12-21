# SHARD LAB — MASTER DEVELOPMENT PROMPT

## 1. 프로젝트 개요

프로젝트명: SHARD LAB

슬로건: Explore Beyond the Surface.

SHARD LAB은 IT 기술의 내부 구조와 작동 원리를 시각화하고, 사용자가 직접 조작하고 실험하면서 학습할 수 있는 인터랙티브 기술 학습 플랫폼이다.

일반적인 텍스트 및 영상 중심의 교육 플랫폼과 달리, 기술이 작동하는 과정을 직접 경험하고 이해하는 것을 핵심 가치로 삼는다.

프로젝트의 목적은 다음과 같다.

- IT 입문자를 위한 인터랙티브 기술 교육 플랫폼 제작
- 개발자 본인의 컴퓨터공학 및 정보보호 지식 향상
- 웹 개발 및 시스템 설계 역량 향상
- 장기적으로 확장 가능한 개인 개발 프로젝트 구축
- 취업 및 진로를 위한 기술 포트폴리오 제작

주요 사용자는 IT 입문자이며, 콘텐츠는 한국어를 기본으로 한다. 주요 기술 용어는 영어를 병기한다.

## 2. 브랜드 및 세계관

SHARD LAB은 디지털 세계의 내부 구조를 연구하는 비공개 기술 연구 조직이라는 가상의 세계관을 가진다.

사용자는 조직에 스카우트되어 제한된 접근 권한을 부여받은 후보자로 시작한다.

다양한 기술 연구와 실험, 분석 임무를 수행하면서 경험치를 획득하고 조직 내 접근 등급을 높여 나간다.

세계관의 핵심 문구:

- You were not supposed to find this place.
- Your access has been granted.
- Begin your investigation.
- Explore Beyond the Surface.

첫 방문 시 비밀 연구 조직으로부터 초대받은 듯한 경험을 제공한다.

다만 실제 개인정보를 추적하거나 사용자를 감시하는 기능은 구현하지 않는다. 모든 조직 설정은 허구이며 교육적 몰입을 위한 장치다.

SHARD LAB은 게임 자체가 아니라 게임의 세계관과 성취 시스템을 활용한 기술 학습 플랫폼이다.

## 3. 핵심 사용자 경험

사용자는 다음과 같은 흐름으로 서비스를 이용한다.

1. SHARD LAB 접속
2. 비공개 연구 프로그램 초대 메시지 확인
3. 자신의 Codename 등록
4. Personnel ID 및 초기 접근 등급 부여
5. 개인 연구 대시보드 접속
6. 연구 분야 선택
7. 미션 수락
8. 기술 개념 학습
9. 인터랙티브 실험 수행
10. 학습 평가 및 미션 완료
11. XP 획득
12. 레벨 및 접근 등급 상승
13. 새로운 연구 미션 탐색

재방문 시에는 초기 초대 과정을 반복하지 않고 기존 학습 기록을 불러온다.

## 4. 학습 경험

학습 콘텐츠는 네 가지 유형으로 구성한다.

EXPLORE: 기술의 구조와 개념을 탐색한다.

SIMULATE: 조건을 조작하고 기술의 작동 과정을 실험한다.

INVESTIGATE: 로그, 패킷, 오류 등을 분석하고 원인을 추론한다.

BUILD: 실제 기술을 활용하여 시스템을 구축한다.

초기 MVP는 EXPLORE와 SIMULATE에 집중한다.

세계관에 맞춰 다음 명칭을 활용한다.

- INTEL BRIEFING: 개념 설명
- SYSTEM SCAN: 구조 시각화
- LAB EXPERIMENT: 인터랙티브 실험
- INVESTIGATION: 문제 분석
- FIELD OPERATION: 실습 프로젝트
- CLASSIFIED DOSSIER: 연구 자료
- MISSION: 학습 과제
- PERSONNEL RECORD: 개인 학습 기록

영어 명칭만으로 사용자가 기능을 이해하기 어려운 경우 한국어 설명을 함께 표시한다.

## 5. 연구 분야

장기적으로 다음 분야를 제공한다.

NETWORK
- Internet Fundamentals
- IP Address
- Subnetting
- ARP
- DNS
- TCP / UDP
- HTTP / HTTPS
- Routing
- TLS / VPN

SYSTEM
- Operating System
- Linux
- Windows
- Process
- Memory
- Filesystem

INFRASTRUCTURE
- Server
- Virtualization
- Docker
- DevOps
- CI/CD

CLOUD
- Cloud Computing
- AWS
- VPC
- IAM
- Kubernetes

SECURITY
- Cryptography
- Network Security
- Web Security
- Digital Forensics
- Threat Detection

AI
- LLM
- Transformer
- RAG
- AI Agents
- AI Security

DATA
- Database
- Storage
- Distributed Systems

초기에는 NETWORK 분야만 실제 학습 콘텐츠를 제공한다.

나머지 분야는 향후 연구 예정 상태로 표시할 수 있지만, 존재하지 않는 기능이 작동하는 것처럼 표현하지 않는다.

## 6. 학습 성취 시스템

사용자 프로필은 다음 데이터를 가진다.

- Personnel ID
- Codename
- XP
- Level
- Security Clearance
- Completed Missions
- Completed Experiments
- Achievements

XP는 학습 활동을 통해 획득하는 경험치다.

Level은 누적 XP를 기반으로 계산하는 학습 진행도다.

Security Clearance는 특정 학습 목표와 평가를 통과하여 획득하는 조직 내 접근 등급이다.

Level과 Security Clearance는 서로 다른 개념으로 설계한다.

접근 등급 체계:

- C01 — CANDIDATE
- C02 — PROBATIONER
- C03 — OPERATIVE
- C04 — SPECIALIST
- C05 — SENIOR ANALYST
- C06 — ARCHITECT

초기 MVP에서는 CANDIDATE와 PROBATIONER를 중심으로 실제 승급 기능을 구현한다.

나머지 등급은 향후 확장 가능한 구조로 설계한다.

단순 페이지 방문으로 XP를 지급하지 않는다.

실험 완료 및 학습 평가 통과 등 명확한 조건을 충족해야 XP를 지급한다.

동일한 미션을 반복 완료하여 XP를 중복 획득할 수 없도록 한다.

기초 학습 콘텐츠를 접근 등급으로 과도하게 제한하지 않는다.

## 7. 미션 시스템

학습 콘텐츠를 연구 조직에서 부여하는 임무로 구성한다.

각 미션은 다음 정보를 가진다.

- Mission ID
- Title
- Division
- Difficulty
- Briefing
- Learning Objectives
- Required Tasks
- Completion Conditions
- XP Reward
- Status

미션 상태는 다음과 같이 관리한다.

- AVAILABLE
- IN_PROGRESS
- COMPLETED
- LOCKED

실제 학습 조건과 연결되지 않은 형식적인 완료 버튼은 지양한다.

## 8. 첫 번째 학습 경로

NETWORK FUNDAMENTALS

01. HOW THE INTERNET WORKS
02. IP ADDRESS
03. SUBNETTING
04. ARP
05. DNS
06. TCP / UDP
07. HTTP / HTTPS
08. ROUTING

장기적인 첫 번째 통합 콘텐츠는 다음과 같다.

SHARD 001 — WHAT HAPPENS WHEN YOU VISIT A WEBSITE?

브라우저에 웹사이트 주소를 입력하면 발생하는 전체 통신 과정을 학습한다.

- URL
- DNS
- IP
- Routing
- TCP
- TLS
- HTTP
- Browser Rendering

다만 첫 번째 실제 인터랙티브 기능은 TCP 3-way handshake 시뮬레이터로 범위를 제한한다.

## 9. 첫 번째 인터랙티브 미션

MISSION 001 — THE FIRST CONNECTION

학습 목표:

- TCP의 역할 이해
- SYN, SYN-ACK, ACK의 의미 이해
- TCP 연결 수립 과정 이해
- 연결 실패 상황 분석

시뮬레이터 요구사항:

- Client와 Server를 시각적으로 표현
- 패킷 이동 방향 표시
- SYN, SYN-ACK, ACK 단계별 실행
- 현재 연결 상태 표시
- 패킷 유실 상황 실험
- 연결 성공 및 실패 결과 표시
- 각 단계에 대한 한국어 설명
- 실험 초기화 기능
- 간단한 이해도 평가
- 미션 완료 조건과 XP 지급 연동

시뮬레이션은 실제 외부 네트워크 요청이 아닌 브라우저 내부의 교육용 모델로 구현한다.

TCP의 실제 동작과 교육용으로 단순화한 부분을 명확하게 구분한다.

시뮬레이션 로직과 시각화 UI를 분리한다.

## 10. 주요 페이지

HOME

- 브랜드 소개
- 연구 조직 초대 연출
- 학습 시작 버튼
- 연구 분야 소개

ONBOARDING

- 비밀 연구 프로그램 초대
- Codename 입력
- Personnel ID 발급
- 초기 접근 등급 부여

DASHBOARD

- 요원 프로필
- 현재 Level 및 XP
- Security Clearance
- 진행 중인 미션
- 학습 진행도
- 연구 분야
- 최근 활동 기록

EXPLORE

- 연구 분야 탐색
- 학습 경로
- 콘텐츠 목록

MISSIONS

- 미션 목록
- 미션 상태
- 학습 목표
- 난이도 및 보상

SHARD DETAIL

- 학습 목표
- 개념 설명
- 기술 시각화
- 인터랙티브 실험
- 학습 평가
- 핵심 정리

PERSONNEL RECORD

- 사용자 프로필
- 학습 기록
- 경험치
- 접근 등급
- 업적

ABOUT

- 프로젝트 목적
- 학습 철학
- 개발 및 운영 정보

## 11. 디자인 방향

미래의 비공개 기술 연구소, 디지털 아카이브, 정보 분석 시스템을 연상시키는 인터페이스를 제작한다.

디자인 키워드:

- Classified
- Intelligence
- Technical
- Minimal
- Cyberpunk-inspired
- Research Laboratory
- Digital Archive

디자인 원칙:

- 어두운 배경
- 절제된 색상
- 명확한 타이포그래피
- 기술적 메타데이터에 Monospace 폰트 활용
- 얇은 경계선
- 정교한 그리드
- 제한적인 애니메이션
- 높은 가독성
- 반응형 레이아웃

과도한 네온, 글리치 효과, 장식적인 그래픽, 반복적인 카드 배치, 불필요한 그라데이션을 지양한다.

흔한 AI 생성 랜딩 페이지나 일반적인 SaaS 템플릿처럼 보이지 않도록 한다.

세계관은 강렬하지만 실제 학습 화면은 직관적이고 편안해야 한다.

구체적인 색상, 폰트, 레이아웃은 개발자에게 제안하고 승인받은 뒤 확정한다.

## 12. 기술 스택

기본 기술 스택:

- Next.js
- React
- TypeScript
- Tailwind CSS
- SVG
- Git
- GitHub
- Vercel

초기 콘텐츠 데이터는 TypeScript 또는 JSON으로 관리한다.

초기 사용자 학습 기록은 LocalStorage로 관리한다.

복잡한 상태 관리 라이브러리는 실제 필요성이 확인될 때 도입한다.

시뮬레이터의 비즈니스 로직과 UI 컴포넌트를 분리한다.

콘텐츠 데이터와 페이지 구현을 분리한다.

실제 계정, 데이터베이스, 서버 기반 인증 및 인가는 이후 개발 단계에서 도입한다.

LocalStorage 기반 접근 등급은 게임적 학습 상태이며 실제 보안 권한이 아님을 명확히 구분한다.

## 13. MVP 범위

초기 구현:

- 메인 페이지
- 스카우트 및 온보딩 경험
- 가상 요원 프로필
- 개인 대시보드
- NETWORK 학습 경로
- 미션 시스템
- TCP 시뮬레이터
- XP 및 Level
- 초기 접근 등급
- 학습 기록 저장
- 반응형 UI

초기 제외:

- 실제 회원가입 및 로그인
- 데이터베이스
- 결제
- 커뮤니티
- 사용자 랭킹
- AI 튜터
- 실시간 멀티플레이
- 실제 외부 서버 대상 실습
- 복잡한 게임 시스템

## 14. 개발 원칙

이 프로젝트는 개발자가 직접 기술을 이해하면서 제작하는 학습 및 포트폴리오 프로젝트다.

AI가 모든 기능을 한 번에 구현해서는 안 된다.

다음 원칙을 준수한다.

1. 구현 전에 기존 프로젝트 구조를 분석한다.
2. 현재 작업의 목적과 범위를 명확히 정의한다.
3. 구현 계획과 기술적 선택의 이유를 한국어로 설명한다.
4. 개발자의 승인 이후 코드를 작성한다.
5. 한 번에 하나의 주요 기능만 구현한다.
6. 요청하지 않은 기능을 임의로 추가하지 않는다.
7. 기존 코드를 불필요하게 변경하지 않는다.
8. 과도한 추상화와 라이브러리 사용을 피한다.
9. TypeScript 타입 안정성을 유지한다.
10. 주요 기능의 작동 원리를 설명한다.
11. 구현 후 테스트 및 검증을 수행한다.
12. 실행하지 않은 테스트를 실행했다고 주장하지 않는다.
13. 변경된 파일과 변경 이유를 설명한다.
14. 개발 기록과 프로젝트 문서를 최신 상태로 유지한다.
15. Git Commit 및 배포는 개발자의 승인 이후 진행한다.

개발자는 초보자이므로 핵심 로직과 데이터 흐름을 이해할 수 있도록 설명한다.

모든 CSS 코드나 반복적인 UI 코드를 상세하게 설명할 필요는 없다.

다음 기술적 요소는 특히 자세히 설명한다.

- React Component
- Props
- State
- Hooks
- TypeScript
- Routing
- Data Flow
- LocalStorage
- State Machine
- Network Protocol
- Authentication
- Authorization

## 15. 프로젝트 문서 관리

다음 문서를 프로젝트 내부에서 관리한다.

AGENTS.md
- AI 개발 에이전트가 준수해야 하는 규칙
- 개발 방식 및 코드 작성 원칙
- 프로젝트 문서 참조 경로

README.md
- 프로젝트 소개
- 실행 방법
- 기술 스택
- 구현 기능

docs/PROJECT_PLAN.md
- 전체 서비스 기획서

docs/DESIGN_SYSTEM.md
- 디자인 토큰 및 UI 규칙

docs/ARCHITECTURE.md
- 프로젝트 구조 및 데이터 흐름

docs/ROADMAP.md
- 개발 단계 및 완료 여부

docs/DEV_LOG.md
- 개발 과정
- 기술적 결정
- 문제 해결 기록
- 개발자가 학습한 내용

각 문서는 실제 구현 상태와 일치해야 한다.

## 16. 첫 번째 작업 지시

지금은 실제 서비스 기능을 구현하지 않는다.

먼저 다음 작업을 진행한다.

1. 현재 프로젝트 디렉터리와 개발 환경을 확인한다.
2. 위 기획서를 분석한다.
3. 프로젝트의 MVP 범위를 검토한다.
4. 적절한 기술 아키텍처를 제안한다.
5. 폴더 구조를 제안한다.
6. 단계별 개발 로드맵을 제안한다.
7. AGENTS.md 및 프로젝트 문서의 구성을 제안한다.
8. 기획상 모순되거나 추가 결정이 필요한 부분을 알려준다.

프로젝트 설계 결과를 한국어로 설명하고 개발자의 승인을 기다린다.

승인 이전에는 프로젝트 파일을 생성하거나 수정하지 않는다.