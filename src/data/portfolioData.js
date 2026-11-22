export const personalInfo = {
  name: "서민관",
  role: "풀스택 엔지니어 & 현장 문제 해결",
  subRole: "백석대학교 컴퓨터공학부 소프트웨어학 전공",
  headline: "문제를 발견하면 기술의 경계 없이 직접 만들어 검증하고 배포합니다.",
  bio: "현장의 불편함을 직시하고, React·Spring Boot 풀스택 아키텍처와 AI/하드웨어 연동을 통해 실질적인 솔루션을 만듭니다. 실제 근무 환경의 비효율을 해결한 '노란돼지' 근무관리 웹앱 현장 도입부터 엠씨네 실무 외주 개발까지, 기획·설계·구현·배포·운영 전 주기를 주도적으로 이끌어왔습니다.",
  email: "SMG05eoin@gmail.com",
  github: "https://github.com/SMG05oein",
  highlights: [
    { title: "현장 도입 & 서비스 운영", desc: "실제 매장 도입 및 PWA/리눅스 서버 운영 (노란돼지)" },
    { title: "실무 외주 & 비즈니스 로직", desc: "엠씨네 실무 외주 개발 및 현업 고객사 요구사항 반영" },
    { title: "기술 확장성 & 융합 역량", desc: "웹 풀스택, 엣지 AI(Jetson/YOLO), 임베디드 및 자동화 구현" }
  ]
};

export const skills = {
  frontend: [
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "React", level: 90 },
    { name: "Bootstrap / CSS3", level: 85 },
    { name: "TypeScript", level: 70 },
    { name: "jQuery", level: 80 }
  ],
  backend: [
    { name: "Spring Boot", level: 80 },
    { name: "Python (FastAPI / Flask)", level: 85 },
    { name: "Node.js / Express", level: 75 },
    { name: "PHP (CodeIgniter)", level: 75 }
  ],
  database: [
    { name: "MySQL / MariaDB", level: 85 },
    { name: "MsSQL", level: 80 },
    { name: "Redis / SSH Tunneling", level: 75 }
  ],
  ai_hardware: [
    { name: "LLM (Ollama / LangChain)", level: 70 },
    { name: "Computer Vision (OpenCV / TensorFlow)", level: 70 },
    { name: "Raspberry Pi / Arduino / C", level: 85 },
    { name: "Automation (DrissionPage / pywinauto)", level: 90 }
  ]
};

export const awards = [
  {
    title: "교내 2025 Smart It 창작물 경진대회",
    date: "2025.12.18",
    award: "장려상",
    projectId: 2
  },
  {
    title: "교내 C언어 경진대회",
    date: "2025.06.19",
    award: "대상",
    projectId: 9
  }
];

export const certifications = [
  {
    name: "AI Fundamentals 수료",
    issuer: "고용노동부 / 구글",
    date: "2026.05.30"
  },
  {
    name: "스프링 핵심 원리 (기본편) 수료",
    issuer: "인프런 (김영환)",
    date: "2025.08.28"
  },
  {
    name: "Google AI Essentials 전문 과정",
    issuer: "고용노동부 / 구글",
    date: "2025.08.18"
  }
];

export const projects = [
  {
    id: 10,
    category: "extracurricular",
    title: "노란돼지: 출퇴근·근무·급여 관리 시스템",
    period: "2026.07 ~",
    description: "구글 폼·엑셀·파일로 흩어져 있던 출퇴근과 근태를 대체하기 위해, 아르바이트 현장에서 직접 만들어 도입한 근무관리 웹앱입니다. 직원은 자신의 근무 기록을 바로 확인하고, 관리자는 주간 배치·급여·근무지를 한곳에서 다룹니다.",
    image: "/images/noran_attendance.png",
    technologies: ["React 19", "Vite", "Zustand", "Bootstrap", "Spring Boot", "Java 21", "Spring Security / JWT", "MySQL", "PWA", "OCI", "Linux"],
    badge: "현장 도입",
    badgeType: "secondary",
    role: "풀스택 개발 (기획·프론트엔드·백엔드)",
    links: [
      { name: "서비스", url: "https://dwaeji.xyz" }
    ],
    detailedAnalysis: {
      background: "노란돼지의 출퇴근과 근태는 구글 폼, 엑셀, 파일 시스템에 나뉘어 관리되고 있었습니다. 아르바이트로 일하면서 근무를 기록해도 구글 폼 설문 결과에는 접근할 수 없어, 내가 기록을 남겼는지조차 확인할 수 없었습니다. 그 불편에서 직원이 자신의 근무를 직접 조회하고 신청부터 기록까지 한곳에서 이어지는 시스템을 만들어야겠다고 생각했습니다. 도입을 위해 팀장님과 상의한 뒤, 직원 화면만이 아니라 주간 배치·직원·근무 기록·급여·근무지를 다루는 관리자 기능까지 함께 넣었습니다.",
      architecture: "프론트엔드는 React 19, Vite, Zustand, Axios로 구성했습니다. 초기에는 Netlify 등 외부 호스팅을 검토·사용했으나, 이후 Oracle Cloud(OCI)로 이전하여 현재는 동일 OCI 서버에 프론트엔드·Spring Boot 4 / Java 21 API·MySQL을 함께 운영합니다. JWT 무상태 인증으로 직원과 관리자 권한을 나눕니다. 직원은 월간 캘린더·근무 기록·근무 신청·마이페이지를, 관리자는 주간 배치·직원·기록·급여·근무지 화면을 사용합니다. 홈 화면에 추가할 수 있는 PWA로도 동작합니다.",
      techDetails: "계좌번호(user_account_number)는 AES로 암호화하여 저장하고(전화번호·생년월일·이메일은 평문 관리), Apache POI를 통해 근무 기록과 급여 엑셀 대조 및 다운로드를 자동화했습니다. 인증은 보안을 위해 JWT Access 토큰 유효시간을 20분으로 제한하고 Refresh Rotation을 적용했으며, API 429(요청 과다) 발생 시 자동 로그아웃되지 않도록 예외 처리하여 네트워크 불안정 시의 사용자 경험을 보호했습니다. 또한 매장 운영 룰을 반영해 피크타임(16:00~20:00) 기준 오픈/마감조 자동 판별 로직을 설계했습니다. 운영용 개발자 대시보드에서는 IP 허용 목록, 메일 OTP, 트래픽 조회, 점검 모드, 테스트 서버 배포(deploy-test.sh)를 다루며, 운영 배포·재기동은 OCI 서버 SSH에서 직접 수행합니다."
    }
  },
  {
    id: 1,
    category: "extracurricular",
    title: "꿀비: 엣지 CCTV 이상행동 탐지 시스템",
    period: "2026.04 ~ 2026.07.31",
    description: "Jetson Orin Nano 엣지 디바이스에서 동작하는 실시간 이상행동(폭력, 낙상, 밀집, 배회, 화재) 탐지 시스템입니다. 영상 원본을 서버로 전송하지 않고 엣지 단에서 경량화된 모델로 즉시 분석을 수행합니다.",
    image: "/images/ai_security_cam.png",
    technologies: ["PyTorch", "Jetson Orin Nano", "YOLOv8", "ST-GCN", "Python", "REST API"],
    badge: "외주 개발",
    badgeType: "secondary",
    role: "엣지 딥러닝 모델 통합 및 실시간 파이프라인 구축",
    links: [
      { name: "GitHub", url: "https://github.com/azure-B/ST-GCN-Multi" }
    ],
    detailedAnalysis: {
      background: "기존 CCTV 관제 시스템의 중앙 서버 부하 문제와 사생활 침해 우려를 해결하기 위해, 엣지 환경에서 모든 영상 분석을 완결 짓고 확정된 위험 알림(JSON)만 서버로 전송하는 시스템을 기획했습니다.",
      architecture: "관절 스켈레톤 기반 경량 ST-GCN(파라미터 24만 개) 모델을 통한 폭력·낙상 감지, YOLOv8 및 트래킹 알고리즘 기반의 밀집·배회·화재 감지 파이프라인을 병렬로 구성하여 한 프레임 내에서 5종 상황을 동시 판정합니다.",
      techDetails: "제한된 엣지 환경(Jetson Orin Nano 8GB)에서 원활한 동작을 위해 전처리 및 추론을 최적화하여 5종 동시 구동 시 프레임당 7.2ms 지연, 메모리 1.9GB 점유율을 달성했습니다."
    }
  },
  {
    id: 2,
    category: "in-school",
    title: "멍멍케어 (반려견 AI 수의사 플랫폼)",
    period: "2025.11 ~ 2025.12.05",
    description: "반려견을 위한 AI 건강 케어 및 정보 공유 플랫폼. EXAONE 3.5 모델 기반의 AI 수의사 상담, 음성 인터페이스(STT/TTS), 커뮤니티 및 병원 검색 기능을 제공합니다.",
    image: "/images/pet_care_app.png",
    technologies: ["React", "Node.js", "FastAPI", "MySQL", "Ollama (EXAONE 3.5)", "Whisper STT", "Docker"],
    badge: "장려상 (팀 서사이)",
    badgeType: "accent",
    role: "백엔드 개발 총괄 및 프론트엔드 서포트",
    links: [
      { name: "GitHub", url: "https://github.com/SMG05oein/smart_it" },
      { name: "수상 명단", url: "https://community.bu.ac.kr/info/1793/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaW5mbyUyRjkwMiUyRjU0MTA4JTJGYXJ0Y2xWaWV3LmRvJTNGcGFnZSUzRDElMjZzcmNoQ29sdW1uJTNEJTI2c3JjaFdyZCUzRCUyNmJic0NsU2VxJTNEJTI2YmJzT3BlbldyZFNlcSUzRCUyNnJnc0JnbmRlU3RyJTNEJTI2cmdzRW5kZGVTdHIlM0QlMjZpc1ZpZXdNaW5lJTNEZmFsc2UlMjZwYXNzd29yZCUzRCUyNg%3D%3D" }
    ],
    detailedAnalysis: {
      background: "반려동물 가구의 급격한 증가에 대응하여, 전문 수의사 상담 전 1차적인 건강 가이드를 제공하고 보호자 간의 정보를 공유하는 통합 케어 솔루션을 목표로 했습니다.",
      architecture: "Node.js(Express) 서버가 전체 서비스의 중심 역할을 하며, MySQL 데이터베이스를 통해 사용자 정보, 반려견 일지, 커뮤니티 데이터를 관리합니다. 외부 AI 서버(FastAPI)와의 API 통신을 통해 AI 상담 기능을 프론트엔드에 전달하는 구조입니다.",
      techDetails: "백엔드 주개발자로서 Node.js와 MySQL을 활용해 전체 서비스 아키텍처를 설계하고 구축했습니다. 특히 반려견의 일상 기록을 위한 '반려견 일지' 기능과 사용자 간 정보 공유를 위한 '커뮤니티 게시판'의 DB 스키마 및 API를 전담하여 개발했습니다. 또한, AI 서버에서 처리된 분석 결과가 사용자에게 지연 없이 전달될 수 있도록 비동기 통신 파이프라인을 구성했습니다. 프론트엔드 개발에서는 React 컴포넌트 구조 설계 및 상태 관리 로직을 지원하여 프로젝트의 완성도를 높이는 데 기여했습니다."
    }
  },
  {
    id: 3,
    category: "extracurricular",
    title: "잉글리쉬앤 쿠키어학원 통합 관리 플랫폼 리뉴얼",
    period: "2024.11 ~ 2025.03",
    description: "엠씨네 실무 외주 프로젝트. 기존 .NET(ASP, ASPX) 기반의 노후 시스템을 PHP/jQuery 환경으로 성공적으로 마이그레이션하고, 네이버 스마트 에디터 연동 및 관리자 기능을 전면 개편했습니다.",
    image: "/images/academy_dashboard.png",
    technologies: ["PHP", "ASP/ASPX (Legacy)", "jQuery", "MsSQL", "Naver Smart Editor", "SMTP"],
    badge: "외주 개발",
    badgeType: "secondary",
    role: "풀스택 리뉴얼 및 시스템 마이그레이션 전담",
    links: [
      { name: "쿠키어학원", url: "https://cookie.english.co.kr/index/index.php" },
    ],
    detailedAnalysis: {
      background: "기존 .NET 기반의 ASP, ASPX 페이지들이 노후화되어 유지보수가 어렵고 UI가 낙후된 상태였습니다. 이를 현대적인 웹 환경으로 리뉴얼하여 운영 효율성을 높이고, 콘텐츠 관리의 편의성을 확보하는 것이 핵심 과제였습니다.",
      architecture: "기존 .NET 환경의 비즈니스 로직을 분석하여 PHP 환경으로 재구축하는 마이그레이션을 수행했습니다. 특히 프론트엔드는 jQuery AJAX를 활용해 비동기 데이터 통신을 강화하여 사용자 경험을 현대화했습니다.",
      techDetails: "네이버 스마트 에디터를 도입하여 관리자가 게시물 및 공지사항을 편리하게 관리할 수 있도록 구현했습니다. 특히 사용자 계정 보안을 위해 SMTP 기반의 자동 메일 발송 시스템과 외부 API 연동을 통한 SMS 인증 모듈을 구축하여, 비밀번호 찾기 등 본인 확인이 필요한 민감한 프로세스에서의 사용자 인증 기능을 성공적으로 통합했습니다."
    }
  },
  {
    id: 4,
    category: "extracurricular",
    title: "대한농구협회 조회 및 연계 시스템 매크로",
    period: "2026.04",
    description: "엠씨네에서 실무 외주 프로젝트로 수행. python의 psutil, pywinauto, ctypes 라이브러리를 활용해 협회 데이터베이스 조회 및 시스템 제어 매크로를 개발했습니다.",
    image: "/images/data_macro_tool.png",
    technologies: ["Python", "pywinauto", "psutil", "MySQL"],
    badge: "외주 개발",
    badgeType: "secondary",
    role: "Python 매크로 개발",
    detailedAnalysis: {
      background: "대한농구협회의 방대한 데이터를 수작업으로 조회 및 연계하는 반복적이고 비효율적인 프로세스를 자동화할 필요가 있었습니다.",
      architecture: "Python을 기반으로 OS 레벨의 윈도우 애플리케이션 제어 로직을 구성했습니다.",
      techDetails: "pywinauto 라이브러리를 활용해 데스크탑 GUI를 자동 조작하고, psutil 및 ctypes를 이용해 시스템 프로세스 자원 및 메모리를 실시간으로 모니터링하여 오류 없는 안정적인 매크로 시스템을 구축했습니다. logging 라이브러리로 에러 추적 및 경고 시스템(warnings)을 체계화했습니다."
    }
  },
  {
    id: 5,
    category: "extracurricular",
    title: "(주) 쿠첸 네이버 카페 크롤러 및 관리 GUI 툴 개발",
    period: "2026.03 ~ 2026.04",
    description: "엠씨네 실무 외주 프로젝트. 타겟 카페 데이터 추출 및 분석을 위한 고성능 파이썬 크롤러와 비개발자를 위한 관리자용 GUI 대시보드 개발. (추후 배포 웹사이트 개설 예정)",
    image: "/images/web_crawler_tool.png",
    technologies: ["Python", "DrissionPage", "CustomTkinter", "MySQL", "SSH Tunneling"],
    badge: "외주 개발",
    badgeType: "secondary",
    role: "크롤러 봇 및 GUI 솔루션 전담 개발",
    detailedAnalysis: {
      background: "마케팅 전략 수립을 위해 네이버 카페 데이터 수집과 데이터랩(DataLab) 기반의 키워드 분석이 필요했으며, 실무자가 직접 조작할 수 있는 직관적인 관리자용 툴이 요구되었습니다.",
      architecture: "일반적인 Selenium 대신 DrissionPage와 pywinauto를 도입해 탐지 우회 능력과 속도를 극대화했습니다. 또한 CustomTkinter를 활용하여 관리자 로그인 및 데이터 대시보드를 포함한 완성도 높은 GUI 환경을 구축했습니다.",
      techDetails: "SSH 터널링을 적용하여 DB 통신 보안을 강화하고, 안티 크롤링(Anti-crawling) 정책 우회를 위한 세션/딜레이 최적화를 수행했습니다. 유지보수 편의성을 위해 자동 업데이트 기능과 버전 관리 시스템까지 통합 구현했습니다."
    }
  },
  {
    id: 6,
    category: "extracurricular",
    title: "카카오 구름톤: 충남권 소상공인 지도 서비스",
    period: "2025.07.28 ~ 2025.07.29",
    description: "제1회 충남권 연합 해커톤 참가작. 천안 지역 소상공인 상권 활성화를 위한 위치 기반 지도 서비스. 토스페이먼츠 SDK 연동을 통한 결제 기능과 QR 스캔 기능을 제공합니다.",
    image: "/images/local_map_app.png",
    technologies: ["React", "TanStack Query", "Toss Payments SDK", "React Kakao Map API", "Netlify Functions"],
    badge: "해커톤",
    badgeType: "primary",
    role: "프론트엔드 총괄 및 아키텍처 설계",
    links: [
      { name: "GitHub", url: "https://github.com/2025Chungnamthon/2025_CHUNGNAM_TEAM_6_FE" },
    ],
    detailedAnalysis: {
      background: "지역 경제 활성화를 목표로 '천안사랑카드' 가맹점 정보를 직관적으로 제공하고, 현장에서 즉시 결제까지 이어지는 원스톱 로컬 커머스 환경을 기획했습니다.",
      architecture: "React 환경에서 TanStack Query를 도입해 지도 데이터의 캐싱 및 동기화를 최적화했습니다. 백엔드 서버의 CORS 이슈를 해결하기 위해 Netlify Functions를 이용한 서버리스 프록시 계층을 구축하여 안정적인 데이터 통신을 확보했습니다.",
      techDetails: "토스페이먼츠(Toss Payments) SDK를 연동하여 가맹점별 간편 결제 시스템을 구축했으며, html5-qrcode를 활용해 매장 내 비치된 QR 코드를 즉시 스캔하여 정보를 조회하는 기능을 구현했습니다. Swiper 라이브러리를 사용해 모바일 최적화된 UX를 제공하고, 가맹점 카테고리별 필터링 시스템을 구축하여 탐색 효율성을 극대화했습니다."
    }
  },
  {
    id: 7,
    category: "extracurricular",
    title: "카카오 구름톤: 세대간 단어 갭 줄이기 카드 게임",
    period: "2025.11.22 ~ 2025.11.23",
    description: "전남/충남 연합 해커톤 참가작. 세대 간 언어 격차(MZ vs Older)를 해소하기 위한 퀴즈 기반 카드 게임. 실시간 세대별 정답률 통계와 포인트 시스템을 제공하는 백엔드 솔루션입니다.",
    image: "/images/card_game_app.png",
    technologies: ["Spring Boot 3", "Java 21", "MySQL (JPA)", "Spring Security & JWT", "Swagger"],
    badge: "해커톤",
    badgeType: "primary",
    role: "백엔드 시스템 설계 및 인프라 구축",
    links: [
      { name: "GitHub", url: "https://github.com/9oormthonUNIV-HOSEO-AISW-HACKATHON/2025_AISW_HOSEOTHON_TEAM_06_BE" },
    ],
    detailedAnalysis: {
      background: "급격한 언어 변화로 발생하는 세대 간 소통 단절을 '게임'이라는 매개체로 해결하고자 했으며, 정답 데이터를 분석하여 세대별 인식 차이를 가시화하는 것에 중점을 두었습니다.",
      architecture: "Spring Boot 3와 Java 21 기반의 견고한 REST API를 설계했습니다. 세대별 통계 데이터를 효율적으로 집계하기 위해 QueryDSL 대신 JPA 엔티티 내 집계 로직을 최적화했으며, JWT 기반의 무상태 인증 체계를 도입해 보안성을 확보했습니다.",
      techDetails: "사용자의 세대 정보(MZ 여부)를 기반으로 퀴즈 정답률을 실시간으로 집계하는 알고리즘을 구현했습니다. 특히 검색 빈도가 높은 'Top 3 단어' 랭킹 시스템을 구축하여 실시간 트렌드를 반영했습니다. 인프라 측면에서는 MS Azure 환경에서 데이터베이스를 운용하고, 개발 과정에서의 CORS 이슈를 Spring Security 설정을 통해 유연하게 대응하여 Vercel에 배포된 프론트엔드와의 완벽한 협업 환경을 조성했습니다."
    }
  },
  {
    id: 8,
    category: "in-school",
    title: "2024 ICT 창작물 경진대회: 골목길 안전 경보 장치",
    period: "2024.06 ~ 2024.12",
    description: "골목길 안전을 위해 초음파 센서로 과속 물체를 감지하고 빛으로 주의를 끄는 아두이노 기반 하드웨어 장치를 개발했습니다.",
    image: "/images/arduino_safety_device.png",
    technologies: ["Arduino", "C/C++", "Ultrasonic Sensor", "Hardware"],
    badge: "교내 경진대회",
    badgeType: "secondary",
    role: "하드웨어 및 펌웨어 개발",
    detailedAnalysis: {
      background: "주택이 밀집된 좁은 골목길에서 갑자기 튀어나오는 차량이나 자전거로 인한 사고를 예방하고자 기획했습니다. 골목길 거주민의 소음 피해를 막기 위해 소리(경보음)가 아닌 빛(LED)을 이용해 시각적으로 주의를 끄는 방식을 채택했습니다.",
      architecture: "두 개의 초음파 센서를 A지점과 B지점에 일정 간격으로 거치한 뒤, 물체가 두 지점을 통과하는 시간을 측정하여 이동 속도를 계산하는 아두이노 기반 펌웨어 로직을 설계했습니다.",
      techDetails: "학생 수준의 예산 한계로 인해 카메라 대신 저렴한 초음파 센서를 활용했습니다. 이로 인해 A지점과 B지점을 지나는 사물이 동일한 사물인지 완벽히 판단할 수 없는 물리적 한계에 부딪혔습니다. 이를 기술적으로 완벽히 해결하지는 못했으나, '해당 골목길을 일정 시간 내에 연속으로 지나는 물체는 동일한 물체일 확률이 높다'는 합리적인 가정을 세운 후 일정 속도 이상일 때만 LED가 점멸하도록 펌웨어 로직을 구현하여 프로젝트를 마무리했습니다. 비록 완벽하지는 않았지만, 실제 하드웨어의 제약을 논리적인 시나리오로 풀어가며 유연하게 대처하는 경험을 얻었습니다."
    }
  },
  {
    id: 9,
    category: "in-school",
    title: "교내 C언어 경진대회 대상",
    period: "2025.06.19",
    description: "C언어의 핵심 메커니즘인 포인터와 동적 메모리 설계를 활용하여 복잡한 알고리즘 문제를 해결하고, 최적화된 코드 구현 능력을 검증받아 대상을 수상했습니다.",
    image: "/images/c_lang_contest.png",
    technologies: ["C Language", "Data Structures", "Memory Management", "Algorithm"],
    badge: "대상",
    badgeType: "accent",
    role: "개인 참가 (전체 1위)",
    links: [
      { name: "수상 명단", url: "https://community.bu.ac.kr/info/1794/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaW5mbyUyRjkwMyUyRjQ5Njg5JTJGYXJ0Y2xWaWV3LmRvJTNG" }
    ],
    detailedAnalysis: {
      background: "컴퓨터 구조에 대한 깊은 이해를 바탕으로, 가장 로우 레벨 언어인 C언어를 통해 효율적인 알고리즘 설계 역량을 증명하고자 참가했습니다.",
      architecture: "복잡한 데이터 연산 시 발생하는 메모리 병목 현상을 최소화하기 위해 사용자 정의 구조체와 효율적인 인덱싱 알고리즘을 결합한 최적화 아키텍처를 적용했습니다.",
      techDetails: "경진대회는 C언어의 기초부터 심화 문법, 포인터 연산, 비트 연산, 동적 할당, 구조체 등 핵심 개념을 심도 있게 다루었습니다. 특히 복잡한 포인터 체인과 비트 단위 조작을 활용한 '출력값 예측 문제'와 malloc/free를 활용한 '동적 할당 및 구조체 기반 알고리즘 문제'를 해결하며 코드의 안정성과 메모리 최적화 능력을 검증받았습니다."
    }
  }
];
