export type Assessment = {
	pass: number;
	questions: [string, string, string, number, string][];
};
export type Experiment = { id: string; tasks: string[] };
export type Shard = { slug: string; intel: string[]; summary: string };
export type Mission = Shard & {
	id: string;
	title: string;
	ko: string;
	division: string;
	difficulty: string;
	minutes: number;
	xp: number;
	goal: string;
	experiment: Experiment;
	assessment: Assessment;
	requires: string[];
	ready: boolean;
};
function define(
	n: number,
	slug: string,
	title: string,
	ko: string,
	goal: string,
	intel: string[],
	tasks: string[],
	questions: Assessment["questions"],
	summary: string,
): Mission {
	return {
		id: `NET-00${n}`,
		slug,
		title,
		ko,
		division: "NETWORK",
		difficulty: "입문",
		minutes: n === 1 ? 15 : 10,
		xp: n === 3 ? 100 : 150,
		goal,
		intel,
		experiment: { id: slug, tasks },
		assessment: { pass: 80, questions },
		summary,
		requires: [],
		ready: true,
	};
}
export const missions = [
	define(
		1,
		"tcp",
		"The First Connection",
		"최초의 연결",
		"양쪽의 연결 상태를 비교하고 유실 후 복구 과정을 설명한다.",
		[
			"웹 브라우저(Client)가 웹 서버(Server)에 데이터를 보냅니다. IP는 목적지 주소를 바탕으로 패킷을 전달하지만 도착과 순서를 보장하지 않습니다. TCP는 번호로 바이트 순서를 맞추고 빠진 데이터를 다시 보내 신뢰성 있는 스트림을 제공합니다.",
			"연결 지향(Connection-oriented)이란 데이터를 주고받기 전에 양쪽이 통신 상태를 만든다는 뜻입니다. 서버가 LISTEN 상태로 기다리면 클라이언트가 SYN을 보냅니다. 서버는 SYN-ACK으로 요청을 확인하면서 자신의 시작 번호를 알리고 클라이언트가 ACK으로 확인합니다.",
			"패킷에는 순서 번호(SEQ)와 다음에 받길 기대하는 번호(ACK)가 들어갑니다. SYN도 번호 하나를 소비하므로 SEQ 1000에 대한 응답은 ACK 1001입니다. 실제 초기 번호(ISN)는 고정되지 않습니다.",
			"기다리던 확인이 오지 않으면 타이머 만료(Timeout) 후 재전송합니다. 마지막 ACK이 사라지면 서버만 확인을 기다립니다. 서버가 SYN-ACK을 다시 보내면 클라이언트는 다시 ACK할 수 있습니다.",
		],
		["정상 연결 성공", "유실 시나리오를 끝까지 관찰"],
		[
			[
				"정상적인 연결 순서는?",
				"SYN → SYN-ACK → ACK",
				"ACK → SYN → SYN-ACK",
				0,
				"요청, 양방향 확인, 최종 확인 순입니다.",
			],
			[
				"SYN-ACK에는 무엇이 담길까요?",
				"연결 종료",
				"요청 확인과 서버 시작 번호",
				1,
				"두 플래그를 함께 사용합니다.",
			],
			[
				"마지막 ACK이 유실되면?",
				"양쪽 모두 CLOSED",
				"서버는 SYN-RECEIVED로 기다릴 수 있다",
				1,
				"클라이언트는 이미 연결됐다고 판단합니다.",
			],
			[
				"유실된 바이트의 재전송을 관리하는 쪽은?",
				"TCP",
				"IP",
				0,
				"IP 자체는 전달 성공을 보장하지 않습니다.",
			],
			[
				"데이터 없는 SYN의 SEQ가 1000이면 응답 ACK은?",
				"1000",
				"1001",
				1,
				"SYN은 번호 하나를 소비합니다.",
			],
		],
		"세 번의 교환으로 양쪽 시작 번호를 확인합니다. 패킷 하나가 유실돼도 재전송으로 복구할 수 있습니다.",
	),
	define(
		2,
		"dns",
		"The Name Resolver",
		"이름을 해석하는 시스템",
		"도메인 이름에서 IP를 찾으며 캐시가 줄이는 단계를 확인한다.",
		[
			"도메인 이름(Domain Name)은 사람이 읽는 이름입니다. 브라우저는 접속할 IP를 얻기 위해 DNS에 주소 레코드를 묻습니다.",
			"클라이언트는 보통 재귀 확인자(Resolver)에 최종 답을 요청합니다. 확인자는 필요한 경우 루트, 최상위 도메인(TLD), 권한 서버(Authoritative)를 순서대로 찾아가는 반복 조회로 답을 구합니다.",
			"루트와 TLD는 다음에 물어볼 서버를 안내합니다. 확인자는 TTL 동안 결과를 캐시에 보관할 수 있습니다. 위임 정보가 남아 있으면 루트부터 시작할 필요가 없습니다.",
		],
		["캐시 없이 주소 조회", "캐시 적중 확인", "없는 이름 조회"],
		[
			[
				"TTL이 남은 주소가 있으면?",
				"캐시에서 바로 응답 가능",
				"반드시 루트부터 조회",
				0,
				"캐시가 반복 요청을 줄입니다.",
			],
			[
				"NXDOMAIN의 뜻은?",
				"느린 응답",
				"요청한 이름이 없음",
				1,
				"이름은 있지만 해당 타입만 없는 응답과 다릅니다.",
			],
			[
				"영역의 원본 레코드를 제공하는 곳은?",
				"권한 서버",
				"브라우저 화면",
				0,
				"권한 서버는 담당 영역의 데이터를 제공합니다.",
			],
		],
		"재귀 확인자는 남아 있는 캐시와 위임 정보를 활용해 조회를 줄입니다.",
	),
	define(
		3,
		"arp",
		"Address Unknown",
		"목적지의 주소를 찾아서",
		"목적지에 따라 다음 홉의 MAC 주소가 어떻게 달라지는지 확인한다.",
		[
			"IPv4는 네트워크 사이에서 목적지를 식별합니다. 이더넷 프레임을 같은 링크의 다음 장치에 전달하려면 로컬 인터페이스의 MAC 주소가 필요합니다.",
			"ARP 캐시에 항목이 없으면 요청(Request)을 브로드캐스트합니다. 해당 IP의 장치가 일반적으로 유니캐스트로 응답(Reply)하면 IP와 MAC의 대응을 저장합니다.",
			"원격 목적지는 기본 게이트웨이(Gateway)를 거칩니다. 최종 IP는 유지하고 프레임은 게이트웨이에 보냅니다. IPv6는 ARP 대신 이웃 탐색(NDP)을 사용합니다.",
		],
		["로컬 장치 탐색", "캐시 재사용", "외부 목적지의 게이트웨이 확인"],
		[
			[
				"로컬 IPv4에서 ARP로 찾는 정보는?",
				"도메인",
				"MAC 주소",
				1,
				"같은 링크의 다음 홉을 찾습니다.",
			],
			[
				"원격 IP로 갈 때 이 모델의 첫 프레임 목적지는?",
				"게이트웨이 MAC",
				"원격 서버 MAC",
				0,
				"라우터를 통해 다른 링크로 이동합니다.",
			],
			[
				"IPv6에서 이웃 주소 탐색에 사용하는 것은?",
				"ARP",
				"NDP",
				1,
				"IPv6에서는 ICMPv6 기반 NDP를 씁니다.",
			],
		],
		"로컬 링크에서 프레임의 목적지는 다음 홉입니다. 최종 IP와 구분하세요.",
	),
	define(
		4,
		"http",
		"The Web Request",
		"웹 요청의 여정",
		"요청 방식과 경로에 따라 응답 코드와 본문이 달라지는 이유를 파악한다.",
		[
			"클라이언트가 요청(Request)을 보내면 서버가 응답(Response)을 돌려줍니다. 메서드(Method)는 의도를, 경로는 대상을 나타냅니다. GET은 조회를 요청하고 POST는 데이터를 전달해 처리를 요청합니다.",
			"헤더(Header)는 본문 형식 같은 정보를 전달합니다. 본문(Body)은 실제 데이터입니다. 상태 코드(Status Code)는 처리 결과를 요약합니다.",
			"200은 성공, 201은 자원 생성, 400은 잘못된 요청, 403은 접근 거부, 404는 자원을 찾지 못함, 500은 서버 내부 오류입니다.",
		],
		["GET 성공", "POST 생성 성공", "오류 응답 비교"],
		[
			[
				"목록을 조회할 때 적합한 방식은?",
				"GET",
				"POST",
				0,
				"GET은 표현을 가져옵니다.",
			],
			[
				"새 자원이 만들어졌다는 코드는?",
				"400",
				"201",
				1,
				"201 Created는 생성 성공을 알립니다.",
			],
			[
				"500을 받았다면 우선 확인할 곳은?",
				"서버 내부 처리",
				"MAC 주소",
				0,
				"서버에서 오류 응답까지 반환했습니다.",
			],
		],
		"메서드는 요청 의도를, 상태 코드는 결과를 나타냅니다. 응답 헤더와 본문도 함께 확인하세요.",
	),
];
export type LearningPath = {
	name: string;
	topics: [string, string, string, string?][];
};
export const path: LearningPath = {
	name: "Network Fundamentals",
	topics: [
		["How the Internet Works", "인터넷의 구성", "네트워크 사이의 연결 이해"],
		["IP Address", "논리 주소", "호스트 주소 구분"],
		["Subnetting", "주소 범위 분할", "네트워크 경계 계산"],
		["ARP", "링크 주소 탐색", missions[2].goal, "arp"],
		["DNS", "이름 해석", missions[1].goal, "dns"],
		["TCP / UDP", "전송 계층 · TCP 실습", missions[0].goal, "tcp"],
		["HTTP / HTTPS", "웹 통신 · HTTP 실습", missions[3].goal, "http"],
		["Routing", "경로 결정", "다음 홉 선택 이해"],
		["TLS", "통신 보호", "암호화와 인증의 역할 구분"],
	],
};
export type Division = {
	id: number;
	slug: string;
	name: string;
	ko: string;
	description: string;
	icon: string;
	available: boolean;
	paths: LearningPath[];
	missionIds: string[];
};
export const divisions: Division[] = [
	["Network", "네트워크", "데이터 전달과 연결 원리를 실험합니다.", "◎"],
	["System", "시스템", "운영체제의 프로세스와 메모리를 분석합니다.", "▤"],
	["Infrastructure", "인프라", "서버와 가상화 환경을 구성합니다.", "▥"],
	["Cloud", "클라우드", "분산 자원과 권한을 관리합니다.", "◌"],
	["Security", "정보보호", "데이터 보호와 위협 탐지를 연구합니다.", "◇"],
	["AI", "인공지능", "모델이 토큰을 처리하는 과정을 분석합니다.", "✧"],
	["Data", "데이터", "저장과 검색 구조를 탐색합니다.", "▱"],
].map(([name, ko, description, icon], i) => ({
	id: i + 1,
	name,
	ko,
	description,
	icon,
	slug: name.toLowerCase(),
	available: !i,
	paths: i ? [] : [path],
	missionIds: i ? [] : missions.map((m) => m.id),
}));
export const terms = [
	["Packet", "전송을 위해 제어 정보와 데이터를 묶은 단위"],
	["Protocol", "장치 간 메시지 형식과 처리 순서를 정한 규칙"],
	["IP Address", "네트워크에서 인터페이스를 식별하는 논리 주소", "arp"],
	["MAC Address", "로컬 링크에서 프레임 전달에 쓰는 주소", "arp"],
	["Port", "전송 계층에서 서비스를 구분하는 번호"],
	["Client", "서비스를 요청하는 쪽", "http"],
	["Server", "요청을 처리하고 응답하는 쪽", "http"],
	["TCP", "순서와 재전송을 관리하는 연결 지향 프로토콜"],
	[
		"UDP",
		"연결 수립 없이 데이터그램을 보내며 전달 순서를 보장하지 않는 프로토콜",
	],
	["DNS", "이름으로 주소 등 레코드를 찾는 분산 시스템", "dns"],
	["ARP", "로컬 IPv4 주소에 대응하는 링크 주소를 찾는 프로토콜", "arp"],
	["HTTP", "웹 자원을 요청하고 응답하는 프로토콜", "http"],
	["TLS", "통신의 기밀성과 무결성, 상대 인증을 제공하는 프로토콜", "journey"],
	["Router", "네트워크 간 패킷을 전달하는 장치", "arp"],
	["Gateway", "다른 네트워크로 나가는 관문", "arp"],
	["Latency", "데이터 전달에 걸리는 지연 시간"],
	["Bandwidth", "단위 시간에 전송 가능한 데이터 용량"],
];
