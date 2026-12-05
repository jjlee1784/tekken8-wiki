const CHARACTERS = [
  {
    id: "feng-wei",
    name: "펭 웨이 (Feng Wei)",
    image: "images/feng-wei.jpg",
    style: "중국권법",
    difficulty: "중급",
    tag: "회피 · 파해형 올라운더",
    summary: "강력한 근접 개싸움과 허보 회피, 다양한 하단 이지선다를 갖춘 올라운더",
    ready: true,
    moves: [
      { name: "연환충퇴 (원쓰리)", cmd: "LP, LK", hitLevel: "상단, 상단", startup: "10F", guard: "-1", hit: "+7", note: "10F 주력 딜레이 캐치 / 우수한 후상황" },
      { name: "박면장", cmd: "4LP", hitLevel: "상단", startup: "10F", guard: "-12", hit: "+1", note: "10F 빠른 카운터기 / 카운터 시 악촌고 확정" },
      { name: "측복퇴 (제기차기)", cmd: "4RK", hitLevel: "중단", startup: "12F", guard: "-10", hit: "+2", note: "12F 발동 근접 개싸움 밥줄 / 양횡 캐치" },
      { name: "악촌고", cmd: "4AP", hitLevel: "중단", startup: "13F", guard: "-19", hit: "다운", note: "히트 발동기 / 13F 고대미지 리치 긴 딜캐" },
      { name: "장파 (왼어퍼)", cmd: "3LP", hitLevel: "중단", startup: "14F", guard: "0", hit: "+6", note: "가드 시 0프레임 근접 개싸움 핵심기" },
      { name: "측척퇴", cmd: "3LK", hitLevel: "중단", startup: "18F", guard: "-9", hit: "토네이도", note: "가드 시 딜캐 없는 중단 0타 토네이도 시동기" },
      { name: "호포참조", cmd: "6AP", hitLevel: "상단", startup: "19F", guard: "-9", hit: "토네이도", note: "파워 크러시 + 호밍기 / 노멀 히트 콤보", homing: true },
      { name: "늑단괴수 (배꼬집기)", cmd: "9RP", hitLevel: "중단", startup: "16F", guard: "-10", hit: "+5", note: "시계 횡 회피 중단기 / 벽 카운터 시 콤보" },
      { name: "비천각 (컷킥)", cmd: "9RK", hitLevel: "중단", startup: "15F", guard: "-13", hit: "공중", note: "선자세 15F 점프 컷킥 시동기" },
      { name: "삽추", cmd: "66RP", hitLevel: "중단", startup: "17F", guard: "-9", hit: "다운", note: "히트 발동기 / 노딜 중거리 돌진기" },
      { name: "질채 (악마발)", cmd: "1LK", hitLevel: "하단", startup: "16F", guard: "-15", hit: "+4", note: "긴 리치 주력 하단 / 카운터 시 타격잡기 이행" },
      { name: "칠촌고 (하단박치기)", cmd: "236LP", hitLevel: "하단", startup: "18F", guard: "-14", hit: "+5", note: "흘리기 불가 어깨 하단 / 카운터 시 추가타" },
      { name: "타개 (횡양손)", cmd: "횡이동 중 AP", hitLevel: "중단", startup: "18F", guard: "+1", hit: "벽꽝", note: "가드 시 +1 이득 벽꽝기 / 벽 압박 주력" },
      { name: "천부추 (허보 하단)", cmd: "허보(4AK) 중 LP", hitLevel: "하단", startup: "22F", guard: "-13", hit: "+8", note: "허보 자세 핵심 하단 / 히트 시 +8 이득" },
      { name: "연비도각 (허보 컷킥)", cmd: "허보(4AK) 중 LK", hitLevel: "중단", startup: "18F", guard: "-14", hit: "토네이도", note: "허보 회피 후 0타 토네이도 띄우기" }
    ],
    defaultCombos: [
      { id: 1, starter: "비천각 (9RK) / 천궁퇴 (기상 LK)", route: "시동 - 3LP - 4RK, RP - 3RK, LK (토네이도) - 대시 용보승운(6LK, RK)", damage: 69, author: "관리자" },
      { id: 2, starter: "측척퇴 (3LK) / 호포참조 (6AP)", route: "시동(토네이도) - 대시 흉악쇄(4LK) - 3LP - 연환충퇴(LP, LK) - 악촌고(4AP)", damage: 67, author: "관리자" }
    ]
  },
  {
    id: "kazuya-mishima",
    name: "카즈야 미시마 (Kazuya Mishima)",
    image: "images/kazuya-mishima.jpg",
    style: "미시마류 가라테",
    difficulty: "상급",
    tag: "초풍신권 · 웨이브 이지선다",
    summary: "초풍신권과 나락선풍을 앞세운 폭발적인 기상 이지선다와 딜캐의 정점",
    ready: true,
    moves: [
      { name: "섬광열권 (원원투)", cmd: "LP, LP, RP", hitLevel: "상단, 상단, 중단", startup: "10F", guard: "-17", hit: "다운", note: "10F 히트 확인 주력 딜캐 / 압도적인 기상 심리" },
      { name: "속질호타", cmd: "4LP, RP", hitLevel: "상단, 중단", startup: "11F", guard: "-14", hit: "벽꽝", note: "긴 리치의 11F 고화력 딜레이 캐치" },
      { name: "굉추권 (쿠라에)", cmd: "1LP, RP", hitLevel: "중단, 중단, 중단", startup: "13F", guard: "-19", hit: "다운", note: "히트 발동기 / 13F 선자세 주력 딜캐" },
      { name: "최속풍신권 (초풍)", cmd: "6n23+RP", hitLevel: "상단", startup: "13F", guard: "+5", hit: "공중", note: "가드 +5 이득 주력 시동기 / 무족초 13F 가능" },
      { name: "기원권", cmd: "3RP", hitLevel: "중단", startup: "14F", guard: "-12", hit: "+5", note: "호밍기 / 카운터 시 무족초 콤보 시동", homing: true },
      { name: "육부 옥장권", cmd: "3LP, 3RP", hitLevel: "중단, 중단", startup: "15F", guard: "-8", hit: "토네이도", note: "노딜 중단 파생기 / 2타 카운터 시 콤보" },
      { name: "데빌 피스트 (통발)", cmd: "66RP", hitLevel: "중단", startup: "17F", guard: "-9", hit: "다운", note: "히트 발동기 / 노딜 중거리 주력 견제기" },
      { name: "마종루 (뻥발)", cmd: "66RK", hitLevel: "중단", startup: "18F", guard: "-9", hit: "+5", note: "다운 추가타 및 카운터 시 콤보 시동기" },
      { name: "오른 발꿈치 찍기 (우종)", cmd: "6RK", hitLevel: "중단", startup: "19F", guard: "+4", hit: "+7", note: "가드 시 +4 이득 중단 압박기" },
      { name: "왼 발꿈치 찍기 (좌종)", cmd: "66LK", hitLevel: "중단", startup: "21F", guard: "-3", hit: "공중", note: "가드 시 -3 안전 중단 콤보 시동기" },
      { name: "탈명권", cmd: "6n23AP", hitLevel: "중단", startup: "24F", guard: "+5", hit: "토네이도", note: "가드 시 +5 이득 중단 0타 토네이도기" },
      { name: "나락선풍", cmd: "6n23RK, LP", hitLevel: "하단, 중단", startup: "19F", guard: "-23", hit: "다운", note: "강력한 강제 다운 하단 이지선다 핵심기" },
      { name: "허벅지 부수기 (퇴쇄)", cmd: "1RK", hitLevel: "하단", startup: "20F", guard: "-12", hit: "+4", note: "시계 횡 잡는 주력 로우킥 견제기" },
      { name: "더블 어퍼", cmd: "기상 LP, RP", hitLevel: "중단, 중단", startup: "13F", guard: "-12", hit: "토네이도", note: "13F 빠른 기상 띄우기 / 막혀도 -12" },
      { name: "마신권", cmd: "기상 RP", hitLevel: "중단", startup: "18F", guard: "-18", hit: "공중", note: "호밍기 / 시계 횡 앉기 잡는 고화력 중단 시동기", homing: true }
    ],
    defaultCombos: [
      { id: 101, starter: "최속풍신권 (6n23+RP)", route: "초풍 - 초풍 - 3LP, RK - 관란열광 2타(LK, LP~3) - 탈명권(AP) - 대시 우종(6RK) - 마종루(66RK)", damage: 78, author: "관리자" },
      { id: 102, starter: "더블 어퍼 (기상 LP, RP)", route: "더블 어퍼(토네이도) - 대시 3RP - 3LP, RK - 관란열광 2타(LK, LP~3) - 66RP", damage: 68, author: "관리자" }
    ]
  },
  {
    id: "kunimitsu",
    name: "쿠니미츠 (Kunimitsu)",
    image: "images/kunimitsu.jpg",
    style: "만자 인술",
    difficulty: "중급",
    tag: "DLC · 고속 기동 닌자",
    summary: "빠른 기동성과 변칙적인 인술, 앉은자세·뒤자세 이지선다로 상대를 교란하는 스피드형 캐릭터",
    ready: true,
    moves: [
      { name: "현기증 찌르기 - 영조아 (원원투)", cmd: "LP, LP, RP", hitLevel: "상단, 중단, 중단", startup: "10F", guard: "-9", hit: "다운", note: "10F 딜캐 및 잽 심리 핵심 / 반시계 횡 주의" },
      { name: "선전참 (원투투)", cmd: "LP, RP, RP", hitLevel: "상단, 상단, 상단", startup: "10F", guard: "-12", hit: "+5", note: "10F 딜캐 / 막타 후 4 유지 시 뒤자세" },
      { name: "연보영상인 (투투)", cmd: "RP, RP, RP, RP, RP", hitLevel: "상, 중, 상, 상, 중", startup: "12F", guard: "-12", hit: "토네이도", note: "타수 압박 주력기 / 2타 후 AP로 화둔 파생" },
      { name: "월륜련각", cmd: "LK, RK", hitLevel: "상단, 상단", startup: "15F", guard: "-9", hit: "다운", note: "상단 호밍기 (2타 앉기 가능 주의)", homing: true },
      { name: "영무로 베기", cmd: "RK, RP", hitLevel: "상단, 중단", startup: "12F", guard: "+3", hit: "+8", note: "12F 딜캐 / 가드 후 +3 이득 강제 뒤자세" },
      { name: "황침", cmd: "6RP, LK", hitLevel: "상단, 상단", startup: "13F", guard: "-9", hit: "벽꽝", note: "13F 스탠딩 벽꽝 딜캐" },
      { name: "오두룡", cmd: "6AP", hitLevel: "중단", startup: "17F", guard: "-6", hit: "다운", note: "히트 발동기 / 긴 리치 및 반시계 횡 캐치" },
      { name: "운무참 - 흐린 염월", cmd: "3LP, RP, RP", hitLevel: "중단, 중단, 중단", startup: "13F", guard: "-14", hit: "다운", note: "1타 카운터 시 전타 확정 / 2타까지 -10" },
      { name: "상월참 (어퍼)", cmd: "3RP", hitLevel: "중단", startup: "15F", guard: "-14", hit: "공중", note: "앉은 자세도 띄우는 15F 주력 시동기" },
      { name: "잠영참 (아래양손)", cmd: "2AP", hitLevel: "하단", startup: "20F", guard: "-14", hit: "+2", note: "흘리기 불가 무기 하단 / 카운터 +15 / 후속 앉은자세" },
      { name: "백홍원 (뒤오손)", cmd: "4RP", hitLevel: "중단", startup: "17F", guard: "-9", hit: "+5", note: "노딜 중단 견제기 / 시계 횡 캐치 / 카운터 콤보" },
      { name: "폭염화", cmd: "4AP", hitLevel: "중단", startup: "15F", guard: "-7", hit: "다운", note: "긴 리치 타격잡기 이행 주력 중단기 (38 대미지)" },
      { name: "엮인 매 (컷킥)", cmd: "9LK", hitLevel: "중단, 중단", startup: "15F", guard: "-13", hit: "공중", note: "긴 리치 2연타 컷킥 시동기 (9F 점프 판정)" },
      { name: "천상회섬", cmd: "6n23RP", hitLevel: "중단", startup: "14F", guard: "-17", hit: "토네이도", note: "14F 고화력 딜캐 및 스크류 시동기" },
      { name: "야교아 (앉아 아래양손)", cmd: "앉아 AP", hitLevel: "하단, 특중", startup: "18F", guard: "-12", hit: "+5", note: "핵심 주력 하단 / 양횡 캐치 / 히트 후 +5 뒤자세" }
    ],
    defaultCombos: [
      { id: 201, starter: "엮인 매 (컷킥 9LK) / 상월참 (3RP)", route: "시동 - 3LP - 3RK, RP - 4RP (토네이도) - 대시 66RK, RP", damage: 68, author: "관리자" },
      { id: 202, starter: "야교아 (앉아 AP) 히트 후 심리", route: "앉아 AP 히트(+5) → 뒤자세 AP (인법 만사화) 프레임 트랩", damage: 42, author: "관리자" }
    ]
  },
  {
    id: "jin-kazama",
    name: "진 카자마 (Jin Kazama)",
    image: "images/jin-kazama.jpg",
    style: "가라테",
    difficulty: "중급",
    tag: "밸런스 · 전신 파해",
    summary: "완벽한 기본기 밸런스와 전심·파고들기 심리로 모든 거리를 지배하는 올라운더",
    ready: true,
    moves: [
      { name: "정권 - 상단 뒤 돌려차기 (투포)", cmd: "RP, RK", hitLevel: "상단, 상단", startup: "10F", guard: "-9", hit: "+11", note: "고화력 10F 딜캐 / 6 유지 시 전심 이행 +14" },
      { name: "역 찌르기 - 중단 앞 돌려차기 (투원포)", cmd: "RP, LP, RK", hitLevel: "상단, 중단, 중단", startup: "10F", guard: "-10", hit: "+4", note: "근접 개싸움 핵심 / 2타 카운터 시 3타 확정" },
      { name: "정중선 마구 찌르기", cmd: "AP", hitLevel: "중단, 중단, 중단", startup: "13F", guard: "-14", hit: "다운", note: "히트 발동기 / 13F 주력 딜레이 캐치" },
      { name: "오른 상단 앞 돌려차기 (하이킥)", cmd: "RK", hitLevel: "상단", startup: "13F", guard: "-9", hit: "+4", note: "호밍기 / 카운터 시 왼어퍼포·정중선 확정", homing: true },
      { name: "왼 중단 곧게 찌르기 - 포 (왼어퍼포)", cmd: "3LP, RK", hitLevel: "중단, 상단", startup: "13F", guard: "-9", hit: "+4", note: "근접 개싸움 주력 견제기 / 1타 히트 시 2타 확정" },
      { name: "마열조", cmd: "3RP", hitLevel: "중단", startup: "15F", guard: "-9", hit: "+4", note: "3 입력으로 특수 풍신 스텝(초오찌·초왼찌) 이행" },
      { name: "단전 이단 치기", cmd: "6LK, LP", hitLevel: "중단, 중단", startup: "14F", guard: "-12", hit: "다운", note: "히트 발동기 / 긴 리치의 14F 딜레이 캐치" },
      { name: "오른 중단 앞차기 (뻥발)", cmd: "6RK", hitLevel: "중단", startup: "16F", guard: "-9", hit: "+5", note: "중거리 주력 견제기 / 카운터 시 콤보 시동" },
      { name: "준마찰", cmd: "4RP, LP", hitLevel: "중단, 중단", startup: "15F", guard: "-9", hit: "+4", note: "낮은 타점의 중거리 견제 및 벽몰이 주력기" },
      { name: "피해 중단 찌르기 (진 배꼬집기)", cmd: "9RP", hitLevel: "중단", startup: "16F", guard: "-9", hit: "+4", note: "시계 횡 회피 중단기 / 카운터 시 벽꽝" },
      { name: "앞 차올리기 (컷킥)", cmd: "9RK", hitLevel: "중단", startup: "15F", guard: "-13", hit: "공중", note: "선자세 15F 점프 컷킥 시동기" },
      { name: "몸통 빼기 (통발)", cmd: "66RP", hitLevel: "중단", startup: "16F", guard: "-9", hit: "다운", note: "히트 발동기 / 긴 리치의 노딜 중거리 중단기" },
      { name: "오른 하단 뒤돌려차기 (하돌)", cmd: "2RK", hitLevel: "하단", startup: "16F", guard: "-12", hit: "-1", note: "상단 회피 탑재 주력 하단 갉아먹기" },
      { name: "최속 오른 돌려 찌르기 (초오찌)", cmd: "6n23+RP", hitLevel: "상단", startup: "14F", guard: "+5", hit: "토네이도", note: "가드 +5 이득 주력 0타 토네이도 시동기" },
      { name: "당죽차기", cmd: "기상 LK / 6n23LK", hitLevel: "중단", startup: "16F", guard: "-9", hit: "+5", note: "호밍기 / 웨이브 중 노딜 중단 호밍 견제", homing: true }
    ],
    defaultCombos: [
      { id: 301, starter: "앞 차올리기 (컷킥 9RK) / 추돌 (기상 RP)", route: "시동 - 4LK~6(전심) LP - 4LK~6(전심) LP - 6LK, LK~6(전심) 8LP(토네이도) - 대시 4LK, RP", damage: 70, author: "관리자" },
      { id: 302, starter: "최속 오른 돌려 찌르기 (초오찌 6n23+RP)", route: "초오찌(토네이도) - 대시 초왼찌(6n23+LP) - 4LK~6(전심) LP - 6LK, LK~6(전심) LP, RP", damage: 75, author: "관리자" }
    ]
  },
  {
    id: "paul-phoenix",
    name: "폴 피닉스 (Paul Phoenix)",
    image: "images/paul-phoenix.jpg",
    style: "유도 기반 종합격투기",
    difficulty: "초급",
    tag: "한방 화력 · 붕권 압박",
    summary: "붕권과 용왕벽력장의 한 방 파괴력으로 상대를 압도하는 파워형 인파이터",
    ready: true,
    moves: [
      { name: "쌍봉", cmd: "4LP, RP", hitLevel: "상단, 중단", startup: "12F", guard: "-14", hit: "토네이도", note: "긴 리치의 12F 고화력 딜캐 / 2타 토네이도" },
      { name: "철산고", cmd: "2AP", hitLevel: "중단", startup: "12F", guard: "-18", hit: "다운", note: "12F 주력 딜캐 및 상단 회피 중단기" },
      { name: "봉권우호각 (레츠고)", cmd: "6RP", hitLevel: "상단", startup: "13F", guard: "-9", hit: "다운", note: "히트 발동기 / 13F 타격잡기 이행 주력 딜캐" },
      { name: "구구", cmd: "6RK", hitLevel: "중단", startup: "18F", guard: "-9", hit: "+5", note: "히트 발동기 + 호밍기 / 중거리 주력 견제", homing: true },
      { name: "보디 스웨이 (왼어퍼)", cmd: "3LP~4", hitLevel: "중단", startup: "14F", guard: "-7", hit: "+9", note: "4 입력으로 부초(214) 이행 시 가드 +3 이득 심리" },
      { name: "다홍 (오른어퍼)", cmd: "3RP", hitLevel: "중단", startup: "15F", guard: "-8", hit: "공중", note: "가드 시 딜캐 없는 15F 주력 어퍼 시동기" },
      { name: "우호각", cmd: "3RK", hitLevel: "중단", startup: "15F", guard: "-2", hit: "+6", note: "노딜 중단 견제기 / 카운터 시 봉권우호각 확정" },
      { name: "기와깨기", cmd: "2LP", hitLevel: "중단", startup: "14F", guard: "-9", hit: "+3", note: "낮은 타점 + 횡 추적 우수한 주력 중단기" },
      { name: "용왕벽력장", cmd: "2RK, RP, AP", hitLevel: "하단, 중단, 중단", startup: "15F", guard: "-17", hit: "다운", note: "근접 클린히트 시 전타 확정 고대미지 하단" },
      { name: "빗장 끊기 (뒷무릎)", cmd: "4LK", hitLevel: "상단", startup: "14F", guard: "-9", hit: "공중", note: "반시계 횡 완벽 추적 / 노딜 14F 콤보 시동기" },
      { name: "다리 후리기", cmd: "4RK", hitLevel: "하단", startup: "20F", guard: "-12", hit: "+4", note: "양횡 추적 주력 하단 / 카운터 시 +17 이득" },
      { name: "라이징 토 킥 (컷킥)", cmd: "9RK", hitLevel: "중단", startup: "15F", guard: "-13", hit: "공중", note: "선자세 15F 점프 컷킥 시동기" },
      { name: "붕권", cmd: "236RP", hitLevel: "중단", startup: "15F", guard: "-17", hit: "다운", note: "히트 발동기 / 폴의 상징인 초고화력 단타 중단기" },
      { name: "표질 (짭붕)", cmd: "214RP", hitLevel: "중단", startup: "17F", guard: "-9", hit: "다운", note: "히트 발동기 / 부초(스웨이) 주력 노딜 중단기" },
      { name: "와구", cmd: "214RK", hitLevel: "상단", startup: "16F", guard: "+1", hit: "+8", note: "호밍기 / 가드 +1 이득 및 카운터 콤보 시동", homing: true }
    ],
    defaultCombos: [
      { id: 401, starter: "다홍 (3RP) / 라이징 토 킥 (9RK)", route: "시동 - RK - 3RK - RP - 대시 진군(LK, RP~4~3) - 강풍란격(3RP, LP 토네이도) - 236~3~3LP - 질풍 떨구기(666RP)", damage: 75, author: "관리자" },
      { id: 402, starter: "와구 (214RK) 카운터 / 월륜 (1RP) 카운터", route: "카운터 - 이질풍(236LP) - 3RK - RP - 대시 진군(LK, RP~4~3) - 강풍란격(3RP, LP) - 666RP", damage: 80, author: "관리자" }
    ]
  },
  {
    id: "yoshimitsu",
    name: "요시미츠 (Yoshimitsu)",
    image: "images/yoshimitsu.jpg",
    style: "만자 인술",
    difficulty: "상급",
    tag: "변칙 트릭스터 · 6F 섬광",
    summary: "6~8F 발동의 요블레이드와 4종 특수자세, 가불기로 상대를 농락하는 변칙 트릭스터",
    ready: true,
    moves: [
      { name: "요시미츠 블레이드 (요블)", cmd: "LP+RK", hitLevel: "중단", startup: "6F", guard: "-20", hit: "+14", note: "발도 6F(봉마 확정) / 납도·히트 8F 콤보 시동기" },
      { name: "식찬 (투투)", cmd: "RP, RP", hitLevel: "상단, 상단", startup: "11F", guard: "-1", hit: "토네이도", note: "11F 딜캐 / AP 입력으로 금타 자세 이행" },
      { name: "염마봉화 (요시 진군)", cmd: "LK, LP", hitLevel: "중단, 상단", startup: "15F", guard: "+7", hit: "+18", note: "히트 발동기 / 가드 +7 이득 + 강제 만잠자리 자세" },
      { name: "날뛰는 우시와카 (송아지)", cmd: "LK~RK", hitLevel: "중단, 중단", startup: "17F", guard: "-6", hit: "+3", note: "노딜 중거리 견제기 / 8 입력으로 만잠자리 이행" },
      { name: "봉마 못질 (봉봉)", cmd: "4RP, RP", hitLevel: "중단, 상단", startup: "14F", guard: "-9", hit: "다운", note: "히트 발동기 / 14F 딜레이 캐치 및 시계 횡 견제" },
      { name: "구두룡", cmd: "6AP", hitLevel: "중단", startup: "20F", guard: "-12", hit: "다운", note: "히트 발동기 / 납도·히트 시 가드 -9 노딜 벽꽝기" },
      { name: "스텝 인 어퍼", cmd: "3RP", hitLevel: "중단", startup: "15F", guard: "-7", hit: "공중", note: "전진성 최상급의 15F 노딜 오른어퍼 시동기" },
      { name: "헤시키리 정벌 (송곳 토네)", cmd: "2RP, RP, RP", hitLevel: "중단, 중단, 중단", startup: "16F", guard: "-13", hit: "토네이도", note: "주력 콤보 토네이도 파츠 및 벽콤 화엄 셋업" },
      { name: "신뢰검", cmd: "6n23RP", hitLevel: "중단", startup: "14F", guard: "-13", hit: "+6", note: "상단 회피 + 양횡 추적 카운터 콤보 시동기" },
      { name: "외법섬", cmd: "6n23LP", hitLevel: "중단", startup: "17F", guard: "-17", hit: "공중", note: "초장거리 윕퍼니시 콤보 시동기 / AP로 금타 이행" },
      { name: "하야부사 (컷니)", cmd: "9LK", hitLevel: "중단", startup: "15F", guard: "-13", hit: "공중", note: "무릎 판정 15F 점프 컷킥 시동기" },
      { name: "만리도차기", cmd: "9RK", hitLevel: "중단", startup: "20F", guard: "-9", hit: "다운", note: "호밍기 + 노딜 + 벽꽝 + 점프 판정 중단기", homing: true },
      { name: "황천 달리기", cmd: "66RP, RP", hitLevel: "중단", startup: "15F", guard: "-9", hit: "다운", note: "노딜 돌진기 / 타격잡기 이행 및 체력 회복" },
      { name: "이슬 치우기", cmd: "앉아 3RK", hitLevel: "하단", startup: "18F", guard: "-26", hit: "+4", note: "호밍기 / 카운터 콤보 시동 및 2AK 만자앉기 이행", homing: true },
      { name: "화엄", cmd: "앉아 4LP", hitLevel: "하단", startup: "26F", guard: "가불", hit: "토네이도", note: "발도 전용 하단 가드불능 0타 토네이도 시동기" }
    ],
    defaultCombos: [
      { id: 501, starter: "스텝 인 어퍼 (3RP) / 하야부사 (9LK)", route: "시동 - 염마봉화(LK, LP) - 고획조(만잠자리 RP, RK 토네이도) - 대시 납도 요블(LP+RK) - 돌충(6AK)", damage: 69, author: "관리자" },
      { id: 502, starter: "화엄 (앉아 4LP) / 납도 요블 (LP+RK)", route: "시동(토네이도) - 대시 3LP - 열전화검(3LP, RP, LP) - 대시 송곳 2타(2RP, RP)", damage: 66, author: "관리자" }
    ]
  }
];