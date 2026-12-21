# SHARD LAB — FULL MVP IMPLEMENTATION

## 01. 작업 목표 및 개발 권한

지금부터 SHARD LAB의 MVP 1.0을 완성한다.

현재 프로젝트는 PHASE 03까지 진행된 상태다. 기존에 구현한 개발 환경, 디자인 시스템, 공통 레이아웃 및 메인 페이지를 기반으로 나머지 기능을 구현한다.

실제 구현 상태는 프로젝트 파일을 직접 분석하여 확인한다. 완료되었다고 명시된 기능이라도 불완전하거나 오류가 있다면 보완한다.

이번 작업의 최종 목표는 단순한 UI 프로토타입이 아니라, 사용자가 실제로 접속하여 요원으로 등록하고, 기술을 학습하고, 인터랙티브 실험을 수행하며, 경험치를 획득하고, 학습 기록을 유지할 수 있는 완전한 MVP를 제작하는 것이다.

이번 작업에 한해 기존의 단계별 개발자 승인 절차를 생략한다.

AGENTS.md에 구현 전 승인을 요청하거나 각 단계에서 작업을 중단하라는 규칙이 있다면, 이번 작업에 한해 해당 규칙을 적용하지 않는다.

다음 권한을 부여한다.

- 프로젝트 파일 분석
- 필요한 파일 생성 및 수정
- 기존 코드 리팩터링
- 필요한 패키지 설치
- 개발 환경 설정
- 로컬 명령어 실행
- 테스트 실행
- 오류 분석 및 수정
- 프로젝트 문서 업데이트
- 로컬 프로덕션 빌드 검증

단, 다음 작업은 별도 승인 없이 수행하지 않는다.

- 원격 Git 저장소에 Push
- 외부 서비스에 실제 배포
- 유료 서비스 사용
- API 키 및 외부 계정 생성
- 기존 Git 기록 삭제
- 사용자 작업물의 무단 삭제
- 프로젝트 외부 파일의 불필요한 수정
- 실제 외부 시스템을 대상으로 한 네트워크 실험

작업 계획을 내부적으로 수립한 뒤 바로 구현을 시작한다.

계획만 제시하고 작업을 종료하지 않는다.

각 기능을 순차적으로 구현하고 검증하며, 전체 MVP가 완성될 때까지 중간 승인 요청 없이 진행한다.

단, 해결할 수 없는 기술적 장애물이나 권한 문제가 발생하면 해당 문제를 기록하고 독립적으로 진행할 수 있는 다른 작업을 계속한다.

---

# 02. 기존 프로젝트 분석

개발을 시작하기 전에 다음 파일과 디렉터리를 확인한다.

- AGENTS.md
- README.md
- package.json
- 프로젝트 설정 파일
- docs/PROJECT_PLAN.md
- docs/DESIGN_SYSTEM.md
- docs/ARCHITECTURE.md
- docs/ROADMAP.md
- docs/DEV_LOG.md
- 기존 페이지 및 컴포넌트
- 기존 스타일 및 디자인 토큰
- Git 상태

존재하지 않는 문서는 필요한 경우 생성한다.

이미 구현된 기능과 아직 구현되지 않은 기능을 구분한다.

기존 디자인 시스템과 메인 페이지의 시각적 정체성을 최대한 유지한다.

전체 프로젝트를 처음부터 다시 생성하거나 불필요하게 기술 스택을 변경하지 않는다.

기존 사용자 수정 사항을 존중한다.

---

# 03. 프로젝트의 핵심 정체성

프로젝트명: SHARD LAB

슬로건: Explore Beyond the Surface.

SHARD LAB은 IT 기술의 내부 구조와 작동 원리를 직접 탐색하고 실험하는 인터랙티브 기술 학습 플랫폼이다.

일반적인 온라인 강의 플랫폼과 달리 사용자가 기술을 직접 조작하고, 결과를 관찰하고, 원리를 이해하는 경험을 제공한다.

대상 사용자는 IT 입문자, 컴퓨터공학 및 정보보호 전공 학생, 네트워크와 시스템에 관심 있는 일반 사용자다.

주요 언어는 한국어이며 핵심 기술 용어와 세계관 관련 명칭은 영어를 병기한다.

이 프로젝트는 실제 서비스 제작뿐만 아니라 개발자의 기술 학습과 포트폴리오 제작을 목적으로 한다.

핵심 개발 철학:

LEARN → BUILD → TEACH

개발자가 기술을 이해하고, 이를 인터랙티브 기능으로 구현하고, 다른 학습자에게 전달할 수 있는 구조를 만든다.

---

# 04. 세계관 및 스토리텔링

SHARD LAB은 디지털 세계의 내부 구조를 연구하는 비공개 기술 연구 조직이라는 가상의 세계관을 가진다.

조직은 네트워크, 운영체제, 인프라, 클라우드, 보안, 인공지능 등 현대 디지털 문명을 구성하는 기술을 분석한다.

사용자는 조직으로부터 비공개 연구 프로그램 참여 제안을 받은 후보자다.

연구 미션을 수행하고 기술적 역량을 증명하면서 조직 내부의 접근 등급을 높여 나간다.

세계관의 핵심은 비밀스러움, 탐구, 지적 호기심, 성장이다.

단순히 해커처럼 보이는 디자인이나 불법적인 활동을 강조하지 않는다.

조직은 공격적인 범죄 집단이 아니라 기술의 내부 구조를 탐구하는 독립적인 연구 기관으로 표현한다.

다음 문구를 적절하게 활용한다.

- You were not supposed to find this place.
- An invitation has been issued.
- Your access has been granted.
- Welcome to the Initiative.
- Knowledge is clearance.
- Every system leaves a trace.
- Begin your investigation.
- Explore Beyond the Surface.

세계관은 허구임을 ABOUT 페이지 등에서 명확히 안내한다.

실제 사용자의 개인정보를 추적하거나 감시하는 기능은 구현하지 않는다.

가상의 스카우트 메시지와 연출을 실제 보안 경고 또는 실제 개인정보 수집으로 오해하지 않도록 한다.

---

# 05. 전체 사용자 경험

다음 사용자 흐름을 완성한다.

첫 방문:

1. SHARD LAB 메인 페이지 접속
2. 비공개 연구 프로그램 발견
3. 연구 프로그램 참여 버튼 선택
4. 조직의 초대 메시지 확인
5. Codename 등록
6. Personnel ID 발급
7. 초기 접근 등급 부여
8. 연구 대시보드 진입
9. 첫 번째 미션 확인
10. 미션 수락
11. 기술 개념 학습
12. 인터랙티브 실험 수행
13. 이해도 평가 통과
14. 미션 완료
15. XP 획득
16. Level 및 Clearance 변화
17. 연구 기록 확인
18. 다음 미션 탐색

재방문:

1. 저장된 사용자 상태 확인
2. 기존 요원 프로필 복원
3. 이전 학습 기록 불러오기
4. 진행 중인 미션 이어서 학습
5. 새로운 미션 탐색

전체 흐름이 자연스럽게 연결되어야 한다.

버튼과 페이지가 서로 독립적으로 존재하는 단순한 UI 모음이 되어서는 안 된다.

---

# 06. 스카우트 및 온보딩 시스템

첫 방문자가 비밀 연구 조직에 초대받는 듯한 몰입감 있는 온보딩을 구현한다.

## 6.1 INITIAL TRANSMISSION

조직에서 전달하는 메시지를 보여준다.

예시:

INCOMING TRANSMISSION

SOURCE: SHARD LAB

CLASSIFICATION: RESTRICTED

디지털 세계의 표면 너머에는 아직 이해되지 않은 수많은 구조가 존재한다.

우리는 그 구조를 탐구할 새로운 연구원을 모집하고 있다.

이 메시지를 발견한 당신에게 연구 프로그램 참여 자격을 부여한다.

[ACCEPT INVITATION]

짧고 절제된 타이핑 애니메이션, 텍스트 등장 효과, 시스템 상태 표시 등을 활용할 수 있다.

애니메이션을 강제로 기다리게 하지 않는다.

건너뛰기 기능을 제공한다.

## 6.2 PERSONNEL REGISTRATION

사용자가 자신의 Codename을 설정할 수 있도록 한다.

요구사항:

- Codename 입력
- 공백 및 입력값 검증
- 최대 길이 제한
- Personnel ID 자동 생성
- 초기 등록 일시 저장
- 초기 XP 0
- 초기 Level 1
- 초기 Clearance C01
- 등록 완료 후 대시보드 이동

실제 이름, 이메일, 전화번호 등의 개인정보는 요구하지 않는다.

Personnel ID는 로컬에서 생성되는 가상 식별자다.

예시:

PERSONNEL ID: SH-7F29A1

CODENAME: UNKNOWN

CLEARANCE: C01

STATUS: ACTIVE

등록이 완료되면 짧은 ACCESS GRANTED 연출을 제공한다.

## 6.3 재방문 처리

LocalStorage에 등록된 요원 정보가 존재한다면 초기 온보딩을 반복하지 않는다.

메인 페이지의 주요 버튼은 사용자 상태에 따라 달라진다.

미등록 사용자:

- ACCEPT INVITATION
- 연구 프로그램 참여

등록 사용자:

- ENTER LAB
- 연구실 접속

저장된 데이터가 손상되었거나 사용할 수 없는 경우 안전한 초기 상태로 복구한다.

---

# 07. 사용자 대시보드

사용자가 SHARD LAB 내부 시스템에 접속했다는 느낌을 받을 수 있는 개인 연구 대시보드를 구현한다.

대시보드는 단순한 통계 카드의 나열이 아니라 사용자가 다음에 무엇을 학습해야 하는지 명확하게 알려주는 공간이어야 한다.

## 7.1 PERSONNEL STATUS

표시 정보:

- Codename
- Personnel ID
- Current Level
- Security Clearance
- XP Progress
- Completed Missions
- Completed Experiments
- Research Division
- Registration Date

실제 학습 기록을 기반으로 표시한다.

가상의 통계 수치나 존재하지 않는 학습 기록을 표시하지 않는다.

## 7.2 ACTIVE MISSION

현재 진행 중인 미션을 표시한다.

- 미션 제목
- 미션 번호
- 연구 분야
- 학습 목표
- 현재 진행률
- 예상 학습 시간
- XP 보상
- CONTINUE MISSION 버튼

진행 중인 미션이 없다면 현재 수행 가능한 추천 미션을 표시한다.

## 7.3 RESEARCH DIVISIONS

다음 연구 분야를 표시한다.

- NETWORK
- SYSTEM
- INFRASTRUCTURE
- CLOUD
- SECURITY
- AI
- DATA

각 분야의 연구 목적을 한국어로 간단히 설명한다.

초기 MVP에서 NETWORK만 실제 학습 가능한 분야로 구현한다.

다른 분야는 RESEARCH IN DEVELOPMENT 또는 연구 준비 중 상태로 표시한다.

구현되지 않은 기능을 정상적으로 작동하는 것처럼 표현하지 않는다.

## 7.4 ACTIVITY LOG

사용자의 실제 활동을 기반으로 기록을 표시한다.

예시:

[14:21] Personnel registration completed.

[14:24] Mission NET-001 accepted.

[14:32] TCP handshake experiment completed.

[14:35] +150 XP acquired.

[14:35] Clearance upgraded to C02.

기록이 없는 경우 자연스러운 빈 상태를 제공한다.

## 7.5 RECOMMENDED RESEARCH

사용자의 학습 진행도에 따라 다음 미션을 추천한다.

초기에는 규칙 기반 추천으로 충분하다.

AI 추천 시스템이나 외부 API는 도입하지 않는다.

---

# 08. 연구 분야 및 학습 경로

확장 가능한 연구 분야 및 학습 콘텐츠 시스템을 구현한다.

## 8.1 연구 분야 구조

각 연구 분야는 다음 데이터를 가진다.

- ID
- Slug
- Name
- Korean Name
- Description
- Icon
- Availability
- Learning Paths
- Mission IDs

초기에는 정적 TypeScript 데이터 또는 기존 프로젝트의 데이터 관리 방식을 활용한다.

## 8.2 NETWORK FUNDAMENTALS

첫 번째 학습 경로를 구현한다.

권장 학습 순서:

01. HOW THE INTERNET WORKS

02. IP ADDRESS

03. SUBNETTING

04. ARP

05. DNS

06. TCP / UDP

07. HTTP / HTTPS

08. ROUTING

09. TLS

각 주제에 대해 다음 정보를 표시한다.

- 기술 명칭
- 한국어 설명
- 학습 목표
- 난이도
- 예상 학습 시간
- 관련 미션
- 구현 상태
- 학습 완료 여부

학습 경로의 순서는 권장 순서이며, 사용자가 이미 알고 있는 기술을 반드시 다시 학습하도록 강제하지 않는다.

실제 미션이 구현되지 않은 주제는 연구 준비 중 상태로 표시한다.

## 8.3 장기적인 콘텐츠 확장

향후 다음 콘텐츠를 추가할 수 있도록 구조를 설계한다.

SYSTEM:

- Process
- Thread
- Memory
- Filesystem
- Linux Permissions

INFRASTRUCTURE:

- Virtualization
- Docker
- Server
- CI/CD

CLOUD:

- VPC
- IAM
- Load Balancer
- Auto Scaling
- Object Storage

SECURITY:

- Hash
- Symmetric Encryption
- Asymmetric Encryption
- Authentication
- Authorization
- Network Security

AI:

- Tokenization
- Transformer
- Attention
- RAG
- AI Agents

DATA:

- Database
- Index
- Storage
- Distributed Systems

초기에는 모든 분야의 실제 콘텐츠를 구현하지 않는다.

핵심 구조를 확장 가능하게 설계한다.

---

# 09. 콘텐츠 엔진

새로운 기술 콘텐츠를 쉽게 추가할 수 있는 데이터 중심의 콘텐츠 구조를 구현한다.

페이지마다 모든 콘텐츠를 직접 하드코딩하지 않는다.

공통 콘텐츠 렌더러와 재사용 가능한 컴포넌트를 활용한다.

다음 개념의 관계를 명확하게 정의한다.

- Division: 연구 분야
- LearningPath: 학습 경로
- Shard: 개별 기술 학습 콘텐츠
- Mission: 학습 목표와 완료 조건을 가진 임무
- Experiment: 인터랙티브 실험
- Assessment: 이해도 평가
- Progress: 사용자 학습 상태

각 개념에 적합한 TypeScript 타입을 정의한다.

콘텐츠 데이터, 학습 진행 상태, UI, 시뮬레이션 로직을 가능한 범위에서 분리한다.

과도한 추상화나 불필요한 클래스 구조는 피한다.

## 9.1 SHARD 콘텐츠 표준 구조

각 콘텐츠는 다음 요소를 포함할 수 있다.

MISSION BRIEFING

학습할 기술과 임무의 목적을 소개한다.

INTEL BRIEFING

기술의 핵심 개념을 설명한다.

SYSTEM SCAN

기술의 구조와 작동 과정을 시각화한다.

LAB EXPERIMENT

사용자가 직접 기술의 작동 조건을 조작한다.

INVESTIGATION

오류 또는 특정 상황의 원인을 분석한다.

ASSESSMENT

학습한 내용을 평가한다.

DEBRIEFING

실험 결과와 핵심 개념을 정리한다.

모든 콘텐츠에 모든 요소를 강제하지 않는다.

콘텐츠 특성에 맞게 구성한다.

## 9.2 교육 콘텐츠 작성 원칙

- 한국어를 기본으로 작성한다.
- 핵심 기술 용어는 영어를 병기한다.
- 기술을 처음 접하는 사람도 이해할 수 있어야 한다.
- 정의뿐만 아니라 존재 이유와 실제 작동 원리를 설명한다.
- 개념 간 관계를 보여준다.
- 불필요하게 긴 텍스트를 피한다.
- 기술적으로 잘못된 비유를 사용하지 않는다.
- 실제 프로토콜과 교육용 모델의 차이를 명시한다.
- 확인하지 않은 출처를 만들어 내지 않는다.

---

# 10. 미션 시스템

실제 기술 학습과 연동되는 미션 시스템을 구현한다.

미션은 단순히 버튼을 눌러 완료하는 형식이 아니라 명확한 학습 조건을 만족해야 완료할 수 있다.

## 10.1 미션 상태

다음 상태를 지원한다.

- AVAILABLE: 수행 가능
- IN_PROGRESS: 진행 중
- COMPLETED: 완료
- LOCKED: 해금 조건 미충족
- IN_DEVELOPMENT: 콘텐츠 제작 중

각 상태에 적합한 UI를 제공한다.

LOCKED와 IN_DEVELOPMENT를 명확하게 구분한다.

## 10.2 미션 데이터

각 미션은 다음 데이터를 포함한다.

- Mission ID
- Title
- Korean Title
- Division
- Difficulty
- Briefing
- Learning Objectives
- Required Tasks
- Experiment ID
- Assessment ID
- Completion Conditions
- XP Reward
- Prerequisites
- Estimated Duration

미션 정의와 사용자별 미션 진행 상태를 분리한다.

## 10.3 미션 상세 페이지

다음 요소를 제공한다.

- 기밀 문서 스타일의 미션 헤더
- 미션 번호
- 연구 분야
- 난이도
- 예상 학습 시간
- XP 보상
- 미션 브리핑
- 학습 목표
- 실험 과제
- 완료 조건
- 미션 수락 또는 이어서 진행 버튼

미션 수락 후 진행 상태가 업데이트되어야 한다.

완료한 미션은 다시 학습할 수 있어야 한다.

다시 학습하더라도 XP를 중복 지급하지 않는다.

---

# 11. 첫 번째 핵심 미션

MISSION NET-001

THE FIRST CONNECTION

한국어 제목: 최초의 연결

연구 분야: NETWORK

난이도: BEGINNER

권장 보상: 150 XP

## 11.1 미션 브리핑

디지털 세계의 모든 통신은 연결에서 시작된다.

그러나 두 시스템은 상대방의 존재를 어떻게 확인하고, 데이터를 교환할 준비가 되었음을 어떻게 판단하는가?

이번 연구 임무에서는 TCP 연결 수립 과정을 분석하고, Client와 Server 사이에서 발생하는 패킷 교환을 직접 실험한다.

## 11.2 학습 목표

사용자가 다음 내용을 이해할 수 있도록 한다.

- TCP의 존재 이유
- 연결 지향적 통신의 의미
- TCP와 IP의 역할 차이
- Client와 Server의 관계
- SYN의 의미
- SYN-ACK의 의미
- ACK의 의미
- Sequence Number
- Acknowledgment Number
- TCP 연결 상태
- 패킷 유실
- 재전송
- Timeout

입문자가 이해하기 어려운 개념은 단계적으로 설명한다.

## 11.3 콘텐츠 구성

1. TCP는 무엇인가?
2. 왜 연결을 먼저 수립하는가?
3. 3-way handshake는 어떻게 작동하는가?
4. 패킷에는 어떤 정보가 포함되는가?
5. 연결 과정에서 패킷이 유실되면 어떻게 되는가?
6. 인터랙티브 실험
7. 이해도 평가
8. 핵심 정리

---

# 12. TCP 시뮬레이션 엔진

SHARD LAB의 핵심 기술 기능이다.

시뮬레이터를 단순히 애니메이션이 재생되는 콘텐츠로 구현하지 않는다.

사용자의 입력과 조건에 따라 내부 상태가 실제로 변화하는 교육용 시뮬레이션 모델을 구현한다.

## 12.1 엔진 구조

TCP 시뮬레이션 로직을 UI와 분리한다.

가능한 범위에서 순수 TypeScript 함수 또는 명확한 상태 전이 모델을 사용한다.

다음 요소를 모델링한다.

- Client State
- Server State
- Packet
- TCP Flags
- Sequence Number
- Acknowledgment Number
- Simulation Event
- Packet Loss
- Retry Count
- Timeout
- Connection Result

상태 전이 규칙을 명확하게 정의한다.

## 12.2 TCP 연결 상태

최소한 다음 상태를 표현한다.

- CLOSED
- LISTEN
- SYN-SENT
- SYN-RECEIVED
- ESTABLISHED

실제 TCP 상태 전이를 참고한다.

Client와 Server가 항상 동시에 같은 상태가 되는 것처럼 잘못 표현하지 않는다.

정상 연결의 기본 흐름:

1. Server는 LISTEN 상태에서 연결 요청을 기다린다.
2. Client는 SYN을 전송하고 SYN-SENT 상태로 전환한다.
3. Server는 SYN을 수신하고 SYN-ACK를 전송한다.
4. Server는 SYN-RECEIVED 상태가 된다.
5. Client는 SYN-ACK를 수신하고 ACK를 전송하며 ESTABLISHED 상태가 된다.
6. Server는 최종 ACK를 수신하면 ESTABLISHED 상태가 된다.

## 12.3 Sequence Number

교육용 초기 Sequence Number를 설정한다.

예시:

Client ISN: 1000

Server ISN: 5000

정상 흐름:

SYN

SEQ = 1000

SYN-ACK

SEQ = 5000

ACK = 1001

ACK

SEQ = 1001

ACK = 5001

SYN이 Sequence Number 공간에서 하나를 소비한다는 점을 설명한다.

초기 Sequence Number가 실제 환경에서 항상 고정되어 있는 것은 아니라는 점을 안내한다.

## 12.4 시뮬레이션 시나리오

다음 시나리오를 구현한다.

SCENARIO 01 — NORMAL CONNECTION

정상적인 TCP 연결 수립.

SCENARIO 02 — SYN LOST

초기 SYN 패킷이 유실되는 상황.

SCENARIO 03 — SYN-ACK LOST

Server의 응답 패킷이 유실되는 상황.

SCENARIO 04 — ACK LOST

최종 ACK가 유실되는 상황.

SCENARIO 05 — CONNECTION TIMEOUT

재시도 한도를 초과하여 연결이 실패하는 교육용 상황.

패킷 유실과 재전송의 실제 원리를 가능한 범위에서 정확하게 반영한다.

특히 최종 ACK가 유실되는 경우 Client와 Server의 상태가 일시적으로 다를 수 있음을 표현한다.

재전송 횟수와 타이머는 교육용으로 단순화할 수 있다.

단순화한 부분은 문서와 UI에 명시한다.

## 12.5 실험 조건

사용자가 다음 조건을 변경할 수 있도록 한다.

- 패킷 유실 대상
- 유실 횟수
- 최대 재시도 횟수
- 시뮬레이션 속도
- 초기 Sequence Number

모든 조건이 실제 운영체제의 TCP 설정과 일치하는 것은 아니라는 점을 안내한다.

복잡한 실제 TCP 구현 전체를 재현하려고 하지 않는다.

---

# 13. TCP 인터랙티브 시각화

시뮬레이션 엔진을 기반으로 직관적인 실험 UI를 구현한다.

## 13.1 기본 화면

Client와 Server를 명확하게 구분한다.

두 시스템 사이에서 패킷이 이동하는 과정을 표현한다.

예시 구조:

CLIENT                           SERVER

CLOSED                           LISTEN

       SYN ───────────────────▶

       ◀──────────────── SYN-ACK

       ACK ───────────────────▶

ESTABLISHED                  ESTABLISHED

실제 UI는 기존 디자인 시스템에 맞춰 SVG 또는 React 기반 시각화로 구현한다.

## 13.2 시뮬레이션 컨트롤

다음 기능을 제공한다.

- START
- NEXT STEP
- AUTO PLAY
- PAUSE
- RESET
- 시뮬레이션 속도 변경
- 시나리오 선택

실행 중 상태 변경으로 인한 오류를 방지한다.

자동 재생과 수동 실행이 충돌하지 않도록 한다.

페이지를 벗어났을 때 타이머와 이벤트를 적절히 정리한다.

## 13.3 패킷 상세 정보

패킷을 선택하거나 현재 패킷을 확인할 때 다음 정보를 제공한다.

- Source
- Destination
- TCP Flags
- Sequence Number
- Acknowledgment Number
- Packet Status
- 해당 패킷의 역할

패킷이 유실되면 시각적으로 구분한다.

색상만으로 상태를 구분하지 않고 텍스트 또는 아이콘을 함께 제공한다.

## 13.4 EVENT LOG

실험 중 발생한 이벤트를 시간 순서대로 표시한다.

예시:

[01] Server entered LISTEN state.

[02] Client transmitted SYN.

[03] Server received SYN.

[04] Server transmitted SYN-ACK.

[05] Client transmitted ACK.

[06] Connection established.

각 이벤트에 한국어 설명을 제공하거나 사용자가 상세 설명을 확인할 수 있도록 한다.

## 13.5 CONNECTION STATUS

현재 연결 상태를 표시한다.

- Client State
- Server State
- Current Step
- Packets Sent
- Packets Lost
- Retry Count
- Connection Result

## 13.6 실험 완료

정상 연결 실험을 완료하면 해당 학습 과제의 완료 상태를 기록한다.

패킷 유실 실험도 별도의 과제로 기록한다.

단순히 START 버튼을 누르는 것만으로 실험 완료 상태가 되지 않도록 한다.

---

# 14. 추가 인터랙티브 콘텐츠

첫 번째 TCP 미션의 구현과 테스트가 완료된 이후 다음 입문용 콘텐츠를 추가한다.

TCP 시뮬레이터의 완성도를 희생하면서 추가 콘텐츠를 무리하게 제작하지 않는다.

## 14.1 MISSION NET-002

THE NAME RESOLVER

한국어 제목: 이름을 해석하는 시스템

주제: DNS

권장 보상: 150 XP

학습 내용:

- Domain Name
- IP Address
- DNS Resolver
- Root DNS
- TLD DNS
- Authoritative DNS
- DNS Cache
- TTL

인터랙티브 실험:

- 예시 도메인 선택
- DNS 캐시 존재 여부 변경
- Resolver의 조회 과정 시각화
- Root, TLD, Authoritative 서버의 역할 확인
- 캐시 사용 시 조회 과정 비교
- 존재하지 않는 도메인에 대한 NXDOMAIN 응답 확인

실제 외부 DNS 조회가 아닌 브라우저 내부의 교육용 시뮬레이션으로 구현한다.

일반적인 재귀 조회 및 반복 조회의 관계를 정확하게 설명한다.

실제 DNS 조회 과정이 항상 Root 서버부터 시작하는 것은 아니라는 점을 안내한다.

## 14.2 MISSION NET-003

ADDRESS UNKNOWN

한국어 제목: 목적지의 주소를 찾아서

주제: ARP

권장 보상: 100 XP

학습 내용:

- IPv4 Address
- MAC Address
- Local Network
- ARP Request
- ARP Reply
- ARP Cache
- Default Gateway

인터랙티브 실험:

- 같은 로컬 네트워크에 여러 장치 배치
- 목적지 IP 선택
- ARP Request 브로드캐스트
- 대상 장치의 ARP Reply
- ARP Cache 갱신
- 캐시 존재 여부에 따른 통신 비교
- 외부 네트워크 통신 시 Gateway의 MAC 주소 확인

ARP가 일반적으로 IPv4 로컬 링크에서 사용되는 프로토콜임을 명시한다.

IPv6의 주소 해석 방식과 혼동하지 않는다.

## 14.3 MISSION NET-004

THE WEB REQUEST

한국어 제목: 웹 요청의 여정

주제: HTTP

권장 보상: 150 XP

학습 내용:

- HTTP Request
- HTTP Response
- Method
- Header
- Body
- Status Code
- Client
- Server

인터랙티브 실험:

- GET과 POST 요청 비교
- 요청 경로 선택
- 요청 헤더 확인
- 응답 헤더 확인
- 응답 본문 확인
- 200, 201, 400, 403, 404, 500 등의 상태 코드 비교

실제 서버에 임의의 요청을 보내는 기능이 아니라 미리 정의된 교육용 서버 모델을 사용한다.

## 14.4 통합 콘텐츠

SHARD — THE JOURNEY OF A REQUEST

한국어 제목: 웹사이트에 접속하면 일어나는 일

DNS, TCP, TLS, HTTP, 브라우저 렌더링이 어떻게 연결되는지 설명하는 통합 시각화 콘텐츠를 제작한다.

전통적인 HTTPS over TCP 연결을 기본 예시로 사용한다.

HTTP/3는 QUIC을 사용하므로 모든 웹사이트 연결이 TCP 3-way handshake를 사용하는 것은 아니라는 점을 명시한다.

실제 네트워크에서는 캐시, 기존 연결 재사용, 프로토콜 버전 등에 따라 과정이 달라질 수 있음을 안내한다.

개별 시뮬레이터와 통합 콘텐츠는 서로 연결되도록 구성한다.

추가 콘텐츠가 완성되지 않았다면 연구 준비 중 상태로 남긴다.

미완성 콘텐츠를 완료된 기능으로 표시하지 않는다.

---

# 15. 학습 평가 시스템

각 미션에 간단한 이해도 평가를 제공한다.

평가는 단순 암기보다 기술의 작동 원리를 이해했는지 확인하는 방향으로 설계한다.

TCP 미션의 예시 질문:

- TCP 3-way handshake의 올바른 순서는 무엇인가?
- SYN-ACK 패킷의 역할은 무엇인가?
- Server가 최종 ACK를 받지 못하면 어떤 일이 발생할 수 있는가?
- IP와 TCP의 역할은 어떻게 다른가?
- SYN의 Sequence Number가 1000이라면 이에 대한 Acknowledgment Number는 무엇인가?

다음 기능을 제공한다.

- 객관식 질문
- 정답 선택
- 정답 및 오답 피드백
- 기술적 해설
- 평가 점수
- 통과 여부
- 재응시

권장 통과 기준은 80%로 설정한다.

콘텐츠마다 통과 기준을 변경할 수 있도록 데이터 구조를 설계한다.

오답에 대한 해설을 제공한다.

실패했다고 XP를 차감하지 않는다.

재응시에 불필요한 제한을 두지 않는다.

---

# 16. XP 및 Level 시스템

학습 동기를 제공하는 경험치 시스템을 구현한다.

XP는 사용자가 실제 학습 활동을 완료했을 때 지급한다.

다음 행위만으로는 XP를 지급하지 않는다.

- 페이지 방문
- 미션 수락
- 단순 버튼 클릭
- 이미 완료한 미션 반복
- 완료 상태를 확인하지 않은 임의의 이벤트

## 16.1 XP 보상

초기 보상 기준:

- TCP 미션 완료: 150 XP
- DNS 미션 완료: 150 XP
- ARP 미션 완료: 100 XP
- HTTP 미션 완료: 150 XP

각 미션의 XP 보상은 콘텐츠 데이터에서 관리한다.

실험과 평가가 미션 완료 조건에 포함되어 있다면 개별 과제에서 중복 XP를 지급하지 않는다.

## 16.2 Level 계산

초기 Level 계산 방식은 단순하고 이해하기 쉽게 구현한다.

권장 기준:

Level = floor(Total XP / 100) + 1

예시:

- 0 XP: Level 1
- 100 XP: Level 2
- 200 XP: Level 3
- 300 XP: Level 4
- 500 XP: Level 6

레벨은 XP에서 계산되는 파생 데이터로 관리한다.

XP와 Level을 독립적으로 수정하여 불일치가 발생하지 않도록 한다.

향후 경험치 곡선을 변경할 수 있도록 계산 로직을 분리한다.

## 16.3 XP 획득 연출

미션 완료 시 짧은 성취 연출을 제공한다.

MISSION COMPLETED

RESEARCH OBJECTIVES VERIFIED

+150 XP

LEVEL UP

필요한 경우 이전 레벨과 새로운 레벨을 표시한다.

과도한 애니메이션이나 사운드 효과는 사용하지 않는다.

사용자가 학습 결과를 확인하는 데 방해가 되지 않아야 한다.

---

# 17. SECURITY CLEARANCE 시스템

Security Clearance는 단순한 XP 레벨과 별개의 조직 내 연구 자격 등급이다.

다음 등급 체계를 구현한다.

C01 — CANDIDATE

조직에 등록된 연구 후보자.

C02 — PROBATIONER

기초 연구 능력을 검증받은 후보 연구원.

C03 — OPERATIVE

기초 기술 분석 임무를 수행할 수 있는 연구원.

C04 — SPECIALIST

특정 기술 분야의 전문 연구원.

C05 — SENIOR ANALYST

복합적인 기술 문제를 분석하는 고급 연구원.

C06 — ARCHITECT

시스템의 전체 구조를 이해하고 설계하는 연구원.

## 17.1 초기 승급 조건

C01:

요원 등록 완료.

C02:

TCP 미션 완료 및 이해도 평가 통과.

C03:

TCP, DNS, ARP, HTTP 기초 미션을 모두 완료.

C04 이상:

향후 고급 학습 경로와 전문 분야 평가를 기반으로 해금할 수 있도록 설계한다.

현재 MVP에 실제 승급 조건이 없다면 해당 등급은 향후 연구 과정으로 표시한다.

XP가 높다는 이유만으로 자동으로 높은 Clearance를 부여하지 않는다.

## 17.2 승급 연출

접근 등급이 상승하면 다음 정보를 표시한다.

CLEARANCE UPGRADED

PREVIOUS: C01 — CANDIDATE

CURRENT: C02 — PROBATIONER

새롭게 부여된 연구 자격에 대한 설명을 제공한다.

## 17.3 접근 제한

기초 학습 콘텐츠는 과도하게 잠그지 않는다.

고급 콘텐츠의 경우 필요한 학습 조건을 명확하게 표시한다.

중요:

LocalStorage 기반 Clearance는 가상의 학습 성취 시스템이다.

실제 인증 또는 인가 시스템으로 취급하지 않는다.

민감한 정보나 실제 보안 권한을 보호하는 수단으로 사용하지 않는다.

---

# 18. 업적 시스템

학습자가 기술적 성취를 기록할 수 있는 Achievement 시스템을 구현한다.

초기 업적:

FIRST CONTACT

첫 번째 미션 완료.

CONNECTION ESTABLISHED

TCP 정상 연결 실험 완료.

PACKET INVESTIGATOR

TCP 패킷 유실 실험 완료.

NAME RESOLVER

DNS 미션 완료.

ADDRESS DISCOVERED

ARP 미션 완료.

WEB EXPLORER

HTTP 미션 완료.

CLEARANCE GRANTED

첫 번째 Clearance 승급.

NETWORK INITIATE

초기 NETWORK 기초 미션 전체 완료.

PERFECT ANALYSIS

이해도 평가에서 100% 획득.

각 업적은 명확한 조건을 기반으로 획득한다.

구현되지 않은 콘텐츠의 업적을 획득할 수 없도록 한다.

업적 데이터와 해금 조건을 확장 가능한 형태로 관리한다.

업적 획득 시 작은 알림을 제공한다.

동일 업적을 중복 획득하지 않도록 한다.

---

# 19. PERSONNEL RECORD

사용자의 학습 기록을 확인할 수 있는 개인 연구 기록 페이지를 구현한다.

기밀 인사 파일 또는 연구원 기록 문서의 분위기를 활용한다.

표시 항목:

- Personnel ID
- Codename
- Registration Date
- Level
- Total XP
- Security Clearance
- Completed Missions
- Completed Experiments
- Assessment Results
- Research Achievements
- Activity History

사용자가 Codename을 변경할 수 있도록 한다.

사용자가 자신의 학습 기록을 초기화할 수 있도록 한다.

초기화는 명확한 확인 절차를 거쳐 수행한다.

선택적으로 JSON 기반 학습 기록 내보내기 및 가져오기 기능을 제공할 수 있다.

가져오기 기능을 구현하는 경우 데이터 구조와 버전을 검증한다.

잘못된 데이터로 기존 학습 기록이 손상되지 않도록 한다.

---

# 20. 학습 기록 저장

초기 MVP에서는 별도의 서버 및 데이터베이스를 도입하지 않는다.

LocalStorage를 사용하여 사용자별 학습 상태를 저장한다.

저장 데이터 예시:

- Schema Version
- Personnel ID
- Codename
- Created At
- Total XP
- Completed Mission IDs
- Mission Progress
- Completed Experiment IDs
- Assessment Results
- Achievement IDs
- Activity Log

다음 사항을 고려한다.

- 최초 접속 시 기본 상태 생성
- 새로고침 후 상태 복원
- 브라우저 종료 후 기록 유지
- 저장 데이터 구조 검증
- 손상된 JSON 처리
- 데이터 버전 관리
- 향후 스키마 변경
- 중복 XP 지급 방지
- 중복 업적 획득 방지
- 브라우저 저장소 사용 불가 상황 처리

Next.js의 서버 렌더링 환경에서 LocalStorage에 직접 접근하여 발생하는 오류를 방지한다.

Hydration 오류를 방지한다.

사용자 상태를 불러오기 전까지 잘못된 초기 프로필이 잠시 표시되지 않도록 한다.

사용자 진행 상태와 콘텐츠 정의를 분리한다.

향후 실제 데이터베이스 및 인증 시스템으로 전환할 때 모든 UI를 다시 작성하지 않아도 되는 구조를 고려한다.

단, 미래 확장을 이유로 불필요하게 복잡한 아키텍처를 만들지 않는다.

---

# 21. ARCHIVE 시스템

연구 자료를 탐색할 수 있는 기술 아카이브 페이지를 구현한다.

CLASSIFIED ARCHIVE

다음 유형의 자료를 표시할 수 있다.

- 기술 개념 설명
- 프로토콜 연구 자료
- 용어 사전
- 실험 기록
- 관련 학습 콘텐츠
- 기술 문서

초기에는 실제로 구현한 학습 콘텐츠와 관련된 자료를 제공한다.

권장 초기 용어:

- Packet
- Protocol
- IP Address
- MAC Address
- Port
- Client
- Server
- TCP
- UDP
- DNS
- ARP
- HTTP
- TLS
- Router
- Gateway
- Latency
- Bandwidth

각 용어는 한국어 설명과 관련 학습 콘텐츠를 포함한다.

가능한 경우 검색 및 연구 분야 필터를 제공한다.

검색 기능은 초기 정적 데이터에 대한 클라이언트 검색으로 충분하다.

외부 검색 API는 도입하지 않는다.

---

# 22. 디자인 및 사용자 경험

기존 디자인 시스템을 존중한다.

SHARD LAB의 독자적인 브랜드 정체성을 유지하면서 전체 페이지에 일관된 디자인을 적용한다.

## 22.1 시각적 방향

- 비공개 연구 조직
- 기밀 문서
- 기술 분석 시스템
- 미래형 연구실
- 디지털 아카이브
- 절제된 사이버펑크 분위기

어두운 배경, 정교한 그리드, 얇은 경계선, 기술적인 타이포그래피를 활용한다.

기존에 확정한 컬러 팔레트와 디자인 토큰을 우선 사용한다.

## 22.2 피해야 할 디자인

- 일반적인 AI 생성 SaaS 템플릿
- 모든 정보를 동일한 카드로 배치하는 디자인
- 과도한 둥근 모서리
- 불필요한 그라데이션
- 과도한 네온 효과
- 무의미한 글리치 효과
- 의미 없는 가상 통계
- 지나치게 작은 텍스트
- 영어만 사용하여 입문자가 이해하기 어려운 인터페이스
- 기능이 없는 장식용 버튼
- 실제로 작동하지 않는 검색창

## 22.3 화면별 분위기

HOME:

브랜드와 세계관 중심.

ONBOARDING:

비공개 초대 및 요원 등록 경험 중심.

DASHBOARD:

연구 진행 상태와 다음 행동 중심.

MISSIONS:

기밀 연구 임무 및 학습 목표 중심.

SHARD DETAIL:

교육 콘텐츠와 인터랙티브 실험 중심.

PERSONNEL RECORD:

개인 연구 성취와 기록 중심.

ARCHIVE:

기술 문서와 지식 탐색 중심.

## 22.4 인터랙션

다음 인터랙션을 필요한 곳에 적용한다.

- 버튼 상태 변화
- 미션 수락 피드백
- 패킷 이동 애니메이션
- XP 획득 알림
- Level Up
- Clearance Upgrade
- Achievement Unlock
- 진행률 변화
- 페이지 전환
- 짧은 시스템 메시지

모든 인터랙션은 기능적 의미를 가져야 한다.

사용자가 동작을 이해하는 데 도움이 되지 않는 애니메이션은 최소화한다.

## 22.5 반응형 디자인

다음 화면 크기에서 정상적으로 작동해야 한다.

- Desktop
- Laptop
- Tablet
- Mobile

특히 인터랙티브 시뮬레이터는 모바일에서도 사용할 수 있도록 한다.

작은 화면에서 컨트롤이 겹치거나 가로 스크롤이 불필요하게 발생하지 않도록 한다.

## 22.6 접근성

- 키보드 탐색
- 명확한 Focus 상태
- 적절한 색상 대비
- 버튼 및 입력 요소의 접근 가능한 이름
- Semantic HTML
- Reduced Motion 지원
- 색상 외의 상태 구분
- 읽기 쉬운 한국어 본문

---

# 23. 전체 페이지 및 라우팅

기존 Next.js 라우팅 구조를 분석한 뒤 일관된 경로를 구성한다.

권장 구조:

/

메인 페이지.

/onboarding

요원 등록.

/dashboard

개인 연구 대시보드.

/explore

연구 분야 탐색.

/explore/network

NETWORK 연구 분야.

/missions

전체 미션 목록.

/missions/[slug]

개별 미션.

/shards/[slug]

개별 기술 학습 콘텐츠.

/personnel

개인 연구 기록.

/archive

기술 아카이브.

/about

프로젝트 소개.

기존 경로가 있다면 불필요하게 변경하지 않는다.

존재하지 않는 콘텐츠에 접근했을 때 적절한 Not Found 상태를 제공한다.

등록되지 않은 사용자가 개인 대시보드에 접근하면 자연스럽게 등록 과정을 안내한다.

이러한 로컬 상태 기반 페이지 제어를 실제 보안 인증으로 설명하지 않는다.

학습 콘텐츠 자체는 가능한 범위에서 자유롭게 탐색할 수 있도록 한다.

---

# 24. 기술 아키텍처

기존 기술 스택을 우선 유지한다.

기본 기술:

- Next.js
- React
- TypeScript
- Tailwind CSS
- SVG
- LocalStorage

프로젝트 규모에 적합한 단순하고 명확한 구조를 사용한다.

다음 책임을 분리한다.

PRESENTATION

페이지, 레이아웃, UI 컴포넌트.

CONTENT

연구 분야, 학습 경로, 기술 콘텐츠, 미션 데이터.

SIMULATION

TCP, DNS, ARP, HTTP 등의 교육용 시뮬레이션 로직.

PROGRESSION

미션 완료, XP 계산, Level 계산, Clearance, Achievement.

PERSISTENCE

사용자 데이터 저장 및 복원.

VALIDATION

입력값과 저장 데이터 검증.

TESTING

핵심 비즈니스 로직 및 시뮬레이션 검증.

프로젝트의 기존 구조에 맞춰 디렉터리를 구성한다.

불필요한 디자인 패턴, 복잡한 의존성 주입, 과도한 클래스 계층을 사용하지 않는다.

작은 프로젝트에 적합한 함수와 모듈 중심의 구조를 우선한다.

---

# 25. 보안 및 안정성

SHARD LAB은 정보보호 및 기술 학습 프로젝트이므로 기본적인 보안 원칙을 준수한다.

- 실제 외부 시스템에 대한 공격 기능을 구현하지 않는다.
- 사용자 입력을 검증한다.
- 불필요한 HTML 직접 삽입을 피한다.
- 민감한 정보를 LocalStorage에 저장하지 않는다.
- API Key를 코드에 하드코딩하지 않는다.
- 사용자 입력을 시스템 명령으로 실행하지 않는다.
- 외부 URL에 대한 임의 요청 기능을 제공하지 않는다.
- 의존성을 불필요하게 추가하지 않는다.
- 실제 인증과 가상의 학습 권한을 구분한다.
- 교육용 시뮬레이션을 실제 네트워크 통신으로 오인하지 않도록 한다.

외부 API 없이 브라우저 내부에서 동작하는 안전한 학습 환경을 구축한다.

오류가 발생하더라도 전체 페이지가 사용 불가능한 상태가 되지 않도록 한다.

---

# 26. 테스트 및 검증

구현이 완료되면 실제 테스트를 수행한다.

테스트 도구가 기존에 존재한다면 이를 활용한다.

필요한 경우 프로젝트 규모에 적합한 최소한의 테스트 환경을 구성한다.

## 26.1 사용자 흐름 테스트

- 신규 사용자 등록
- Codename 입력값 검증
- Personnel ID 생성
- 대시보드 이동
- 미션 수락
- 학습 콘텐츠 접근
- 시뮬레이션 실행
- 평가 통과 및 실패
- 미션 완료
- XP 지급
- Level 상승
- Clearance 승급
- 업적 획득
- 재방문 시 학습 기록 복원
- 학습 기록 초기화

## 26.2 TCP 시뮬레이션 테스트

- 정상적인 3-way handshake
- 올바른 상태 전이
- Sequence Number 계산
- Acknowledgment Number 계산
- SYN 유실
- SYN-ACK 유실
- 최종 ACK 유실
- 재전송
- Timeout
- 실험 초기화
- 자동 재생 중 정지
- 반복 실험

## 26.3 진행 상태 테스트

- XP 중복 지급 방지
- 미션 완료 조건 검증
- 평가 실패 시 미션 완료 방지
- 동일 업적 중복 획득 방지
- XP 기반 Level 계산
- 조건 기반 Clearance 계산
- 미완성 미션 완료 방지
- 잘못된 저장 데이터 복구

## 26.4 기술 검증

- TypeScript 검사
- Lint