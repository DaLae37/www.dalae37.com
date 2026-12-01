export type ProjectRepository = {
  relationship: "owner" | "organization-contributor" | "individual-contributor";
  visibility: "public" | "private";
  topics: readonly string[];
};

export const projectRepositories = {
  "DaLae37/AmazingChecks_CPP": {
    relationship: "owner",
    visibility: "public",
    topics: ["chess", "cpp", "window-console"],
  },
  "DaLae37/AmazingChecks_Python": {
    relationship: "owner",
    visibility: "public",
    topics: ["chess-game", "pygame", "python"],
  },
  "DaLae37/AmazingPhoto": {
    relationship: "owner",
    visibility: "public",
    topics: ["cpp", "multimedia-applications", "qt5", "visualstudio2022"],
  },
  "DaLae37/DropOutSchool": {
    relationship: "owner",
    visibility: "public",
    topics: ["c-sharp", "game", "onetouch", "unity"],
  },
  "Team-Wally/ElementArithme": {
    relationship: "organization-contributor",
    visibility: "public",
    topics: ["unity"],
  },
  "DaLae37/HitABall": {
    relationship: "owner",
    visibility: "public",
    topics: ["game", "pygame", "python", "shooting-game"],
  },
  "DaLae37/NirnusMagicSchoolLife_Remake": {
    relationship: "owner",
    visibility: "public",
    topics: [],
  },
  "DaLae37/Pong": {
    relationship: "owner",
    visibility: "public",
    topics: ["cpp", "game", "tabletennis", "winapi"],
  },
  "DaLae37/PongGameServer": {
    relationship: "owner",
    visibility: "public",
    topics: ["cpp", "gameserver", "visualstudio2022", "winsocket"],
  },
  "Team-Wally/ReadMe_Android": {
    relationship: "organization-contributor",
    visibility: "public",
    topics: ["android-studio", "app", "kotlin", "text-reader"],
  },
  "DaLae37/DL-Engine-Console": {
    relationship: "owner",
    visibility: "public",
    topics: ["ascii-rendering", "clanguage", "framework", "game-engine", "windows-console"],
  },
  "DaLae37/DL-Engine": {
    relationship: "owner",
    visibility: "public",
    topics: ["framework", "game-engine"],
  },
  "DaLae37/DL-Engine-Direct2D": {
    relationship: "owner",
    visibility: "public",
    topics: ["cpp", "direct2d", "framework", "rendering-engine"],
  },
  "DaLae37/DL-Engine-DirectX11": {
    relationship: "owner",
    visibility: "public",
    topics: ["cpp", "directx11", "framework", "rendering-engine"],
  },
  "DaLae37/DL-Engine-WebGPU": {
    relationship: "owner",
    visibility: "public",
    topics: ["framework", "html-css-javascript", "rendering-engine", "webgpu"],
  },
  "W298/THE-CATS": {
    relationship: "individual-contributor",
    visibility: "public",
    topics: ["cats", "survival-game", "unreal-engine-4"],
  },
  "DaLae37/AmazingScreenSaver": {
    relationship: "owner",
    visibility: "public",
    topics: ["exe", "tool", "windows"],
  },
  "DaLae37/www.dalae37.com": {
    relationship: "owner",
    visibility: "public",
    topics: ["docker-image", "nextjs", "react", "typescript", "website"],
  },
  "DaLae37/AmazingSportCard": {
    relationship: "owner",
    visibility: "public",
    topics: [],
  },
  "DaLae37/tqqq.dalae37.com": {
    relationship: "owner",
    visibility: "public",
    topics: ["nextjs", "web"],
  },
  "DaLae37/PlusMinusGameServer": {
    relationship: "owner",
    visibility: "public",
    topics: ["flask", "gameserver", "loginserver", "nodejs", "python", "socketio"],
  },
  "oh-bba-ya/Plus_Minus_PM": {
    relationship: "individual-contributor",
    visibility: "public",
    topics: [],
  },
} satisfies Record<`${string}/${string}`, ProjectRepository>;

export type ProjectClassification = {
  technology?: string;
  type: string;
};

export type Project = {
  slug: string;
  title: string;
  image: string | null;
  imageCaption?: string;
  compactPreview?: boolean;
  additionalImages?: readonly { image: string; caption: string }[];
  description?: string;
  classification: ProjectClassification;
  searchTerms?: readonly string[];
  repositories?: readonly (keyof typeof projectRepositories)[];
  publication: {
    web: boolean | null;
    pdf: boolean | null;
  };
};

export const projects: readonly Project[] = [
  {
    slug: "amazingchecks",
    title: "Amazing Checks",
    image: "/project/amazingchecks-1.webp",
    imageCaption: "C++ 콘솔판",
    additionalImages: [
      { image: "/project/amazingchecks-2.webp", caption: "Python판" },
    ],
    description: "CPP와 Python으로 구현한 체스 게임\nCPP판은 Pieces 클래스에 순수 가상함수를 선언하고, 각 기물 클래스에서 기능을 오버라이딩했습니다. Python 프로젝트는 DL-Engine-PyGame을 바탕으로 구현했습니다. Python 프로젝트에는 AI 모드를 추가했습니다. AI는 Minimax 알고리즘으로 깊이 3까지 탐색하도록 구현했습니다.",
    classification: { technology: "C++", type: "Game" },
    searchTerms: ["Windows Console", "Python", "Pygame", "Chess"],
    repositories: ["DaLae37/AmazingChecks_CPP", "DaLae37/AmazingChecks_Python"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "amazingphoto",
    title: "Amazing Photo",
    image: "/project/amazingphoto-1.webp",
    imageCaption: "사진 조회",
    additionalImages: [
      { image: "/project/amazingphoto-2.webp", caption: "동영상 재생" },
    ],
    description: "Qt(CPP)로 구현한 멀티미디어 관리 프로그램\nLinked List로 사진과 동영상을 관리하고, 사람, 장소, 사건별 ID 리스트를 조회해 자료를 검색하도록 구현했습니다. Qt로 사진을 표시하고 QMediaPlayer로 로컬 동영상을 재생했습니다.",
    classification: { technology: "C++", type: "Application" },
    searchTerms: ["Qt 5", "Multimedia"],
    repositories: ["DaLae37/AmazingPhoto"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "dllog",
    title: "DL Log",
    image: "/project/dllog.webp",
    classification: { type: "Application" },
    searchTerms: ["Data"],
    publication: { web: false, pdf: true },
  },
  {
    slug: "dropoutschool",
    title: "Dropout School",
    image: "/project/dropoutschool-1.webp",
    imageCaption: "등교 중 장애물을 피하는 화면",
    additionalImages: [
      { image: "/project/dropoutschool-2.webp", caption: "게임 일러스트" },
    ],
    description: "넷마블 게임 아카데미 2기에서 개발한 게임\n지각을 피하기 위한 학생의 등교 여정이라는 배경을 설정했습니다. 능력으로 장애물을 피하며 제한 시간 내에 학교에 도착하도록 기획했습니다. 좌, 우 스와이프로 회전을 할 수 있고 상하 스와이프로 시간을 되돌리는 능력을 사용할 수 있습니다.",
    classification: { technology: "Unity", type: "Game" },
    searchTerms: ["C#", "One-touch"],
    repositories: ["DaLae37/DropOutSchool"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "elementarithme",
    title: "Element Arithme",
    image: "/project/elementarithme-1.webp",
    imageCaption: "사칙연산 카드 전투",
    description: "Unity로 개발한 사칙 연산 Roguelike 게임\n2023 경희대학교 해커톤 프로젝트로 ‘교육’이라는 주제로 개발한 게임입니다. BattleController에서 Unity의 ExpressionEvaluator로 수식을 계산하고, 결과 조건에 따라 대미지를 적용했습니다.",
    classification: { technology: "Unity", type: "Game" },
    searchTerms: ["WebGL"],
    repositories: ["Team-Wally/ElementArithme"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "energia",
    title: "Energia",
    image: "/project/energia.webp",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "fireescapesimulation",
    title: "Fire Escape Simulation",
    image: "/project/fireescapesimulation.webp",
    classification: { type: "Simulation" },
    searchTerms: ["3D"],
    publication: { web: false, pdf: true },
  },
  {
    slug: "gotoschool",
    title: "Go To School",
    image: "/project/gotoschool.webp",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "hitaball",
    title: "Hit A Ball",
    image: "/project/hitaball-1.webp",
    imageCaption: "돌을 발사하는 게임 화면",
    description: "PyGame을 이용해 개발한 골프 게임\n돌을 타격해 땅에 떨어뜨리면 성공, 물에 떨어뜨리면 실패하며, 타격에 실패할 때까지 진행하는 게임을 기획했습니다. 삼각함수와 중력 항으로 돌의 포물선 운동을 계산했습니다. 스페이스바로 힘을 충전하고 마우스 클릭으로 발사각을 조절합니다.",
    classification: { technology: "Pygame", type: "Game" },
    searchTerms: ["Python", "Shooting"],
    repositories: ["DaLae37/HitABall"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "littleprince",
    title: "Little Prince",
    image: "/project/littleprince.webp",
    classification: { technology: "Unity", type: "Game" },
    searchTerms: ["WebGL"],
    publication: { web: false, pdf: true },
  },
  {
    slug: "mintandchoco",
    title: "Mint & Choco",
    image: "/project/mintandchoco.webp",
    classification: { technology: "Web", type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "nirnusmagicschoollife",
    title: "Nirnu's Magic School Life",
    image: "/project/nirnusmagicschoollife-1.webp",
    imageCaption: "2017년 원작의 플랫폼 구현 화면",
    additionalImages: [
      { image: "/project/nirnusmagicschoollife-2.webp", caption: "2017년 원작의 게임 화면" },
    ],
    description: "마법학교를 배경으로 퀘스트를 진행하는 RPG입니다. 공개 저장소는 C++ 리메이크이며, 포트폴리오의 두 화면은 DirectX9으로 개발한 2017년 원작입니다.",
    classification: { technology: "C++", type: "Game" },
    repositories: ["DaLae37/NirnusMagicSchoolLife_Remake"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "phoz",
    title: "PhoZ",
    image: "/project/phoz.webp",
    classification: { type: "Application" },
    searchTerms: ["Photo"],
    publication: { web: false, pdf: true },
  },
  {
    slug: "pong",
    title: "Pong",
    image: "/project/pong-1.webp",
    imageCaption: "클라이언트의 게임 결과",
    additionalImages: [
      { image: "/project/pong-2.webp", caption: "서버에 연결한 멀티플레이" },
    ],
    description: "Pong · WindowsAPI로 개발한 탁구 게임 클라이언트\nAtari의 Pong을 모티브로 제작했습니다. 공과 충돌체 사이의 벡터를 충돌체에 사영해 충돌을 판정하고, 충돌 방향에 따라 공이 튕기도록 구현했습니다. WinSocket으로 Pong Game Server와 통신해 멀티 플레이를 구현했습니다.\n\nPong Game Server · Pong Game 멀티플레이를 위해 개발한 서버\nSocket 통신으로 Pong 클라이언트 사이의 데이터를 중계하도록 구현했습니다. 대기 중인 소켓 두 개를 queue에서 꺼내 Room을 생성하고, 별도 Thread에서 게임 통신을 처리합니다.",
    classification: { technology: "C++", type: "Game" },
    searchTerms: ["WinAPI", "Winsock", "Table Tennis", "Game Server", "Network"],
    repositories: ["DaLae37/Pong", "DaLae37/PongGameServer"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "readme",
    title: "README",
    image: "/project/readme-1.webp",
    imageCaption: "촬영한 책 페이지를 읽는 앱 화면",
    description: "‘시각장애인을 위한 독서 도우미 어플’ 기획으로 구현한 안드로이드 앱\n촬영한 책 페이지를 BASE64로 인코딩해 서버로 전송합니다. 서버에서는 디코딩 한 사진을 Tesseract 라이브러리를 거쳐 텍스트를 추출합니다. 추출한 텍스트를 카카오 TTS API로 전송해 음성 데이터를 받아옵니다. 안드로이드 클라이언트에서 응답의 음성 데이터를 디코딩하고 MediaPlayer로 재생해 책을 읽어줍니다.",
    classification: { type: "Application" },
    repositories: ["Team-Wally/ReadMe_Android"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "rhythmicbaseballworld",
    title: "Rhythmic Baseball World",
    image: "/project/rhythmicbaseballworld.webp",
    classification: { type: "Game" },
    searchTerms: ["Rhythm"],
    publication: { web: false, pdf: true },
  },
  {
    slug: "riotofmincho",
    title: "Riot of Mincho",
    image: "/project/riotofmincho.webp",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "waveocean",
    title: "Wave Ocean",
    image: "/project/waveocean_rock.webp",
    classification: { type: "Simulation" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "apartment",
    title: "Apartment",
    image: "/project/apartment_logo.png",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "chickenatthezoo",
    title: "Chicken at the Zoo",
    image: "/project/chickenatthezoo.webp",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "chickenfrompoultryfarm",
    title: "Chicken from Poultry Farm",
    image: "/project/chickenfrompoultryfarm.webp",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "dl-engine",
    title: "DL Engine",
    image: "/project/dl-engine-1.webp",
    imageCaption: "DirectX 11 렌더링",
    additionalImages: [
      { image: "/project/dl-engine-2.webp", caption: "Direct2D 렌더링" },
      { image: "/project/dl-engine-3.webp", caption: "WebGPU 조명" },
      { image: "/project/dl-engine-4.webp", caption: "WebGPU 오브젝트 렌더링" },
      { image: "/project/dl-engine-console-1.webp", caption: "Windows 콘솔의 ASCII 렌더링" },
      { image: "/project/dl-engine-5.webp", caption: "PyGame 프레임워크" },
    ],
    description: "DirectX11 · WindowsAPI와 DirectX11, Direct2D를 이용하여 구현한 렌더링 프레임워크\nDirectX11과 Direct2D를 상호 운용해 3D는 DX11, 2D는 D2D로 렌더링했습니다. 3D 모델 로딩(ASSIMP 기반), Camera, Lighting, Texture Mapping, Object Transform 등의 기능을 구현하고 있습니다.\n\nDirect2D · WindowsAPI와 DirectX를 이용하여 구현한 렌더링 프레임워크\nWindows 환경에서 2D 게임을 개발하기 위한 가벼운 프레임워크를 만들었습니다. 사용자 입력, 텍스트 렌더링, XAudio2 사운드 재생과 Transform, Camera, Frame 애니메이션, AABB 충돌 처리 기능을 구현했습니다.\n\nWebGPU · WebGPU API를 이용하여 브라우저에서 구현한 3D 렌더링 프레임워크\nScene 기반으로 동작하며 OBJ 모델, Cube, Sphere와 2D 이미지를 렌더링합니다. Texture Mapping, 사용자 입력, Camera, Lighting 기능을 구현했습니다.\n\nC-Language Console · Windows Console을 기반으로 구현한 프레임워크\nC언어 학습자의 게임 개발 입문을 돕기 위해 개발했습니다. WinAPI로 Win32 콘솔을 생성하고, 콘솔 핸들로 창 크기, 제목, 커서 위치와 글자색을 제어했습니다.\n\nPyGame · PyGame 라이브러리를 효율적으로 사용하기 위해 기능을 정리한 프레임워크\nScene 기반으로 이미지와 애니메이션을 렌더링하고, pygame.mixer로 사운드를 재생합니다. Camera는 이동하는 오브젝트를 추적하도록 구현했습니다.",
    classification: { technology: "DirectX", type: "Game Engine" },
    searchTerms: ["C", "C++", "Python", "Pygame", "JavaScript", "WebGPU", "Rendering Framework", "Windows Console", "DL-Engine-Console", "ASCII"],
    repositories: [
      "DaLae37/DL-Engine",
      "DaLae37/DL-Engine-Console",
      "DaLae37/DL-Engine-Direct2D",
      "DaLae37/DL-Engine-DirectX11",
      "DaLae37/DL-Engine-WebGPU",
    ],
    publication: { web: true, pdf: true },
  },
  {
    slug: "findingyounghee",
    title: "Finding Younghee",
    image: "/project/findingyounghee_logo.png",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "imshopkeeper",
    title: "I'm Shopkeeper",
    image: "/project/imshopkeeper.webp",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "onthetop",
    title: "On the Top",
    image: "/project/onthetop_logo.png",
    classification: { type: "Game" },
    publication: { web: false, pdf: true },
  },
  {
    slug: "thecats",
    title: "The Cats",
    image: "/project/thecats-1.webp",
    imageCaption: "마을을 탐색하는 고양이",
    description: "Unreal Engine을 이용해 개발한 어드벤처 게임\n플레이어는 고양이를 3인칭 시점에서 조작해 마을을 돌아다니며 생존을 목표로 플레이합니다. 마을에 놓여있는 아이템을 습득해 주민들에게 선물을 주어 평판을 높이거나 먹어서 허기를 채울 수 있습니다. 엔딩 영상은 레벨 시퀀스를 이용해 시네마틱 영상으로 구현했습니다.",
    classification: { type: "Game" },
    repositories: ["W298/THE-CATS"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "zeroengine",
    title: "ZeroEngine",
    image: "/project/ZeroEngine.webp",
    classification: { type: "Game Engine" },
    publication: { web: false, pdf: false },
  },
  {
    slug: "sewermom",
    title: "Sewer Mom",
    image: "/webgame/sewermom.webp",
    classification: { technology: "Unity", type: "Game" },
    publication: { web: null, pdf: null },
  },
  {
    slug: "blindchildvr",
    title: "BlindChildVR",
    image: null,
    classification: { technology: "Unreal Engine", type: "VR Animation" },
    publication: { web: null, pdf: null },
  },
  {
    slug: "powerstationstory",
    title: "발전소 이야기",
    image: null,
    classification: { technology: "Unity", type: "Game" },
    publication: { web: null, pdf: null },
  },
  {
    slug: "dalae37-com",
    title: "dalae37.com",
    image: null,
    classification: { technology: "Web", type: "Website" },
    publication: { web: null, pdf: null },
  },
  {
    slug: "utf8",
    title: "UTF8",
    image: null,
    classification: { technology: "Web", type: "Game" },
    publication: { web: null, pdf: null },
  },
  {
    slug: "plusminusgameserver",
    title: "Plus Minus Game Server",
    image: "/project/plusminusgameserver-1.webp",
    imageCaption: "카드 매칭과 베팅 화면",
    additionalImages: [
      { image: "/project/plusminusgameserver-2.webp", caption: "게임 규칙 화면" },
    ],
    description: "2021 스마일게이트 인디게임 공모전 참가를 위해 개발했던 게임\nFlask로 회원 가입과 로그인을 처리했습니다. SQLite에 유저 정보를 저장했습니다. Node.js의 Socket.IO로 게임 플레이 중 실시간 통신을 구현했습니다. Room에서는 Broadcast를 이용해 배팅한 금액과 시간 제한, 유저의 순서를 전달합니다. 모든 순서가 끝나면 점수를 계산하여 승/패 결과를 각 플레이어에게 전달합니다.",
    classification: { technology: "Node.js", type: "Game Server" },
    searchTerms: ["Python", "Flask", "Socket.IO", "SQLite"],
    repositories: ["DaLae37/PlusMinusGameServer", "oh-bba-ya/Plus_Minus_PM"],
    publication: { web: true, pdf: null },
  },
  {
    slug: "amazingscreensaver",
    title: "Amazing Screensaver",
    image: "/project/amazingscreensaver-1.webp",
    imageCaption: "화면 보호 설정",
    compactPreview: true,
    description: "Windows의 절전과 화면 잠금을 방지하는 Win32 프로그램\n사용자 입력이 없는 동안 설정한 주기에 따라 마우스를 이동하도록 구현했습니다. 고정 이동과 무작위 이동을 지원하고, 사용자가 마우스를 움직이면 대기 시간을 초기화합니다. SetThreadExecutionState로 시스템과 화면의 절전 진입을 방지합니다. 트레이 메뉴에서 동작과 설정을 제어하고, Num Lock으로 일시 정지할 수 있도록 구현했습니다.",
    classification: { technology: "Win32", type: "Application" },
    searchTerms: ["CPP", "Win32 API", "Windows"],
    repositories: ["DaLae37/AmazingScreenSaver"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "www-dalae37-com",
    title: "www.dalae37.com",
    image: "/project/www-dalae37-com-1.webp",
    imageCaption: "개인 홈페이지의 프로젝트 목록",
    description: "Next.js와 TypeScript로 구현한 개인 홈페이지\n프로필과 프로젝트, 웹 게임 등을 제공하는 개인 홈페이지를 Next.js와 TypeScript로 구현했습니다. 프로젝트명과 기술, 저장소 주제로 검색하고, 상세 화면에서 이미지와 설명, 저장소 링크를 확인할 수 있도록 구현했습니다. GitHub Actions로 Docker 이미지를 빌드하고 GitHub Container Registry에 게시하도록 구성했습니다.",
    classification: { technology: "Next.js", type: "Website" },
    searchTerms: ["Next.js", "React", "TypeScript", "Docker", "GitHub Actions"],
    repositories: ["DaLae37/www.dalae37.com"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "amazingsportcard",
    title: "Amazing SportCard",
    image: "/project/amazingsportcard-1.webp",
    imageCaption: "삼성 라이온즈 카드",
    compactPreview: true,
    additionalImages: [
      { image: "/project/amazingsportcard-2.webp", caption: "FC서울 카드" },
    ],
    description: "개인 홈페이지에서 사용하는 구단 순위 및 경기 일정 카드\nAWS Lambda에서 구단 API를 조회하고, 홈페이지에 삽입할 HTML 카드를 생성합니다. 삼성 라이온즈와 FC서울의 현재 순위, 다음 경기 일정, 상대 팀과 홈·원정 정보를 표시합니다. 공통 카드 구조에 구단별 색상과 엠블럼을 적용하고, team 매개변수로 구단을 선택합니다.",
    classification: { technology: "AWS Lambda", type: "Web" },
    searchTerms: ["JavaScript", "Node.js", "AWS Lambda", "HTML/CSS"],
    repositories: ["DaLae37/AmazingSportCard"],
    publication: { web: true, pdf: true },
  },
  {
    slug: "tqqq-dalae37-com",
    title: "tqqq.dalae37.com",
    image: "/project/tqqq-dalae37-com-1.webp",
    imageCaption: "TQQQ 전략 대시보드",
    description: "TQQQ 자동매매 엔진의 운영 상태와 거래 내역을 조회하는 대시보드\n자동매매 엔진의 읽기 전용 API를 통해 전략 상태와 보유 자산, 주문 및 체결 내역을 조회합니다. QQQ SMA200 기반의 전략 신호와 TQQQ·SPYM의 주문 및 실제 체결 상태를 구분해 표시합니다. 거래 이력의 필터와 페이지네이션, 주문별 이벤트 조회를 구현했습니다. TradingView 공식 위젯으로 시세 차트를 표시하고, 엔진의 판단 정보는 별도 패널로 제공합니다.",
    classification: { technology: "Next.js", type: "Dashboard" },
    searchTerms: ["Next.js", "TypeScript", "TradingView", "Zod", "Docker"],
    repositories: ["DaLae37/tqqq.dalae37.com"],
    publication: { web: true, pdf: true },
  },
];
