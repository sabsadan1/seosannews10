// 첫 화면 지도(images/map.svg, 1000×1000 좌표)의 누르는 영역.
// category: 사업 띠 → 마우스를 올리면 그 사업 풍선만 보이고, 누르면 목록을 그 사업으로 거름.
// (story: "village-1" 처럼 쓰면 그 자리를 눌러 기사를 열 수도 있음. 지금은 쓰지 않음)
// [x, y, 너비, 높이]는 지도 SVG 좌표. 지도를 바꾸면 이 숫자도 함께 맞출 것.
window.MAP_HOTSPOTS = [
  // 사업 이름 띠 [x, y, 너비, 높이] (지도 1000×1000 기준)
  { category: "village", box: [468, 176, 225, 67] },
  { category: "stars", box: [170, 334, 225, 67] },
  { category: "imagination", box: [678, 371, 225, 67] },
  { category: "teachers", box: [77, 653, 225, 67] },
  { category: "neighborhood", box: [717, 585, 225, 67] },
  { category: "schools", box: [250, 780, 225, 67] }
];

// 이야기마다 쓰는 칸:
//   title   기사 제목(목록·상세 화면)   short  퍼즐 조각에 들어갈 짧은 이름(비우면 title 사용)
//   summary 목록 요약   images 사진 파일   folder 사진 폴더(없으면 사업 폴더)
//   captions 사진 설명(images와 같은 순서; 비우면 파일 이름에서 만듦)
window.MAGAZINE = {
  issue: "2026 · Vol.10",
  title: "서산행복교육지구 소식지 도담도담",
  categories: [
    {
      id: "village",
      color: "#F9C900",
      ink: "#17180f",
      title: "행복마을학교",
      subtitle: "마을이 학교가 되고, 학교가 마을이 되는 이야기",
      folder: "001_행복마을학교/사진",
      // 사업 메인 그림(퍼즐 대신 보여 줌). pieces: 조각마다 누르는 영역 [x, y, 너비, 높이], 기관 순서대로
      main: { image: "images/main-village.svg", width: 3397, height: 1042,
        pieces: [[111, 505, 343, 365], [454, 505, 343, 365], [796, 505, 343, 365], [1139, 505, 343, 365], [1481, 505, 343, 365], [1824, 505, 343, 365], [2167, 505, 343, 365], [2509, 505, 343, 365], [2852, 505, 343, 365]] },
      source: "001_행복마을학교/행복마을학교.hwpx",
      // 기관 소개 페이지 틀(004_2026디자인/마을학교소개001·002.svg). 협력학교 칸이 한 줄이면 첫 틀, 두 줄이면 다음 틀.
      // 좌표는 SVG 단위: top 위 조각 높이, rows 정보표 세 줄 [위, 아래], bottom 파란 띠 시작, strip 아래 회색 띠 시작
      frames: [
        { src: "images/intro-village.svg", w: 1856.83, h: 1447.75, top: 343.25,
          rows: [[176, 226.41], [226.41, 283.6], [283.6, 343.25]], bottom: 841, strip: 1341.65, blueH: 483 },
        { src: "images/intro-village-2.svg", w: 1859.33, h: 2430.62, top: 380.74,
          rows: [[174.5, 225.89], [225.89, 283.08], [283.08, 380.74]], bottom: 1804.03, strip: 2324.53, blueH: 481.03 }
      ],
      stories: [
        { title: "꿈새움 마을교육공동체 서산행복마을학교", short: "꿈새움", summary: "목공 체험과 문화유산 탐방, 생활안전교육으로 아이들의 배움과 성장을 함께했습니다.", images: ["images/photos/village-1-1.jpg", "images/photos/village-1-2.jpg", "images/photos/village-1-3.jpg"], captions: ["목공 체험 수업", "문화유산 탐방", "생활안전교육"] },
        { title: "대산어울림행복마을학교", short: "대산 어울림", summary: "마을교사의 재능기부와 생태·환경 교육, 세대가 함께하는 마을 활동을 펼쳤습니다.", images: ["images/photos/village-2-1.jpg", "images/photos/village-2-2.jpg", "images/photos/village-2-3.jpg"], captions: ["그림책 체험 놀이", "여름방학 스포츠스태킹", "마을 체험학습"] },
        { title: "동문2동 꿈드림 행복마을학교", short: "동문2동 꿈드림", summary: "자존감 교실과 미래 탐험, 요리 활동으로 아이들이 꿈과 자신감을 키웠습니다.", images: ["images/photos/village-3-1.jpg", "images/photos/village-3-2.jpg", "images/photos/village-3-3.jpg"], captions: ["나는 소중해! 자존감 교실", "미래탐험대 활동", "요리 교실"] },
        { title: "부성드림 행복마을학교", short: "부성드림", summary: "역사문화 탐방과 농촌·어촌 체험으로 교실 밖 마을의 이야기를 배웠습니다.", images: ["images/photos/village-4-1.jpg", "images/photos/village-4-2.jpg", "images/photos/village-4-3.jpg"], captions: ["3학년 역사문화체험 – 진충사 탐방과 국궁 체험", "4학년 농촌체험 – 손모심기", "6학년 어촌체험 – 갯벌 체험"] },
        { title: "서산국화뜰", short: "서산국화뜰", summary: "걷기와 국화 심기, 오디 따기를 함께하며 자연 속에서 마을의 정을 나눴습니다.", images: ["images/photos/village-5-1.jpg", "images/photos/village-5-2.jpg", "images/gukhwa-odi.jpg"], captions: ["마을 걷기 대회", "국화를 심고 황토공원으로 떠난 소풍", "오디 따기"] },
        { title: "석남마을학교", short: "석남", summary: "아파트 커뮤니티 공간을 중심으로 아이들이 가까운 마을에서 안전하게 배우고 어울렸습니다.", images: ["images/photos/village-6-1.jpg", "images/photos/village-6-2.jpg", "images/photos/village-6-3.jpg"], captions: ["잠자리채를 들고 나선 자연 탐방", "석남마을학교 교실 활동", "함께하는 만들기 수업"] },
        { title: "인지행복마을학교", short: "인지", summary: "창작·놀이·요리·스포츠 교실과 마을 축제를 통해 함께 배우고 즐겼습니다.", images: ["images/photos/village-7-1.jpg", "images/photos/village-7-2.jpg", "images/photos/village-7-3.jpg"], captions: ["교실에서 함께하는 요리 활동", "색종이로 꾸미는 창작 교실", "반죽을 섞으며 배우는 요리 교실"] },
        { title: "팔봉 행복마을학교", short: "팔봉", summary: "여름방학 연합캠프와 마을오케스트라, 지역 탐방과 축제 활동을 이어갔습니다.", images: ["images/photos/village-8-1.jpg", "images/photos/village-8-2.jpg", "images/photos/village-8-3.jpg"], captions: ["팔봉감자축제 체험부스 운영 (팔봉중학교 연계)", "요리 교실 – 김밥 만들기", "태안꽃박람회 방문 (팔봉초등학교 연계)"] },
        { title: "인지이음플러스", short: "인지이음플러스", summary: "마을의 자원을 활용한 정기 프로그램과 지역 연계 프로젝트로 배움을 넓혔습니다.", images: ["images/photos/village-9-1.jpg", "images/photos/village-9-2.jpg", "images/photos/village-9-3.jpg"], captions: ["류방택천문기상과학관 방문", "마늘빵 만들기", "인지면 마을축제 합창"] }
      ]
    },
    {
      id: "neighborhood",
      color: "#F64776",
      ink: "#17180f",
      title: "우리동네 배움터",
      subtitle: "학교 담장 너머, 우리 동네에서 함께 배우고 자라는 아이들",
      folder: "002_우리동네 배움터",
      // 사업 메인 그림(004_2026디자인/우리동네배움터메인001.svg). 첫 조각은 빈 조각이라 누르는 영역 없음
      main: { image: "images/main-neighborhood.svg", width: 3410, height: 1042,
        pieces: [[1300, 467, 380, 366], [1680, 467, 380, 366], [2061, 467, 380, 366], [2442, 467, 380, 366], [2822, 467, 380, 366]] },
      source: "002_우리동네 배움터/2026_우리동네배움터_페이지원고.hwpx",
      // 메인 그림 아래 소개글(한 줄씩 두 줄). 원고 첫머리 소개 문단을 줄인 것
      intro: [
        "우리동네배움터는 작은도서관과 아파트, 동네 공방이 교실이 되고 이웃 어른들이 선생님이 되는 마을 배움 공간입니다.",
        "2026년에는 다섯 배움터가 책과 음악, 요리와 공예, 놀이와 가족 활동으로 서산의 아이들을 만났습니다."
      ],
      introBelow: true,
      noSide: true,   // 기관 페이지 왼쪽 "2026년 주요활동" 제목 없이 내용을 가로로 길게
      // 기관 소개 페이지 틀(우리동네배움터소개002·001.svg). 협력 칸이 한 줄이면 002, 두 줄이면 001(협력 칸이 높은 틀)
      frames: [
        { src: "images/intro-neighborhood-2.svg", w: 1860.41, h: 2259.4, top: 344.63,
          rows: [[176.8, 227.78], [227.78, 284.97], [284.97, 344.63]], bottom: 1502.01, strip: 2153.3, blueH: 628.02, bg: "#FFF5F9" },
        { src: "images/intro-neighborhood.svg", w: 1859.33, h: 1511.63, top: 383.05,
          rows: [[177, 228.2], [228.2, 285.39], [285.39, 383.05]], bottom: 906.13, strip: 1405.53, blueH: 482.36, bg: "#FFF5F9" }
      ],
      stories: [
        { title: "갈산무지개교실", short: "갈산무지개교실", summary: "요리·보드게임·디자인·3D펜부터 전래놀이와 동네 플로깅까지, 일곱 빛깔 배움이 열렸습니다.", images: ["images/photos/neighborhood-1-1.jpg", "images/photos/neighborhood-1-2.jpg", "images/photos/neighborhood-1-3.jpg", "images/galsan-walk.jpg"], captions: ["무지개교실에서 함께하는 만들기 수업", "직접 만들어 보는 요리 수업", "하얀 등에 그림을 그리는 공예 수업", "가을 들길을 함께 걷는 동네 나들이"] },
        { title: "갯마을작은도서관 꿈방", short: "꿈방", summary: "책과 다양한 체험을 바탕으로 팔봉 갯마을 아이들의 꿈과 상상력을 키웠습니다.", images: ["images/photos/neighborhood-2-1.jpg", "images/kumbang2-books.jpg", "images/kumbang3-2x2.jpg", "images/photos/neighborhood-2-4.jpg"], captions: ["작은도서관에서 함께 책 읽기", "만든 책을 들고 찍은 기념사진", "꽃밭에서 책 읽기", "도서관 행사에 모인 아이들과 가족"] },
        { title: "둥지마을학교", short: "둥지마을학교", summary: "작은도서관 둥지에서 책과 놀이, 이웃이 함께하는 배움을 이어갔습니다.", images: ["images/photos/neighborhood-3-1.jpg", "images/photos/neighborhood-3-2.jpg", "images/dungji3-walk.jpg", "images/photos/neighborhood-3-4.jpg"], captions: ["함께 차린 요리 시간", "화면을 보며 따라 하는 요리 활동", "도서관을 둘러보는 아이들", "아이들이 쓰고 그린 글 작품"] },
        { title: "옥동 우리동네배움터", short: "옥동", summary: "기타 선율과 가족 활동이 어우러지는 성연면의 배움터에서 이웃과 함께했습니다.", images: ["images/photos/neighborhood-4-1.jpg", "images/photos/neighborhood-4-2.jpg", "images/photos/neighborhood-4-3.jpg", "images/photos/neighborhood-4-4.jpg"], captions: ["옥동 기타교실", "아빠와 함께 건담 만들기", "완성한 건담을 들고 찍은 기념사진", "함께 연습하는 기타교실"] },
        { title: "컬러풀 빌리지", short: "컬러풀 빌리지", summary: "손끝으로 만드는 알록달록한 예술 체험을 통해 아이들의 표현과 창작을 응원했습니다.", images: ["images/photos/neighborhood-5-1.jpg", "images/photos/neighborhood-5-2.jpg", "images/photos/neighborhood-5-3.jpg", "images/photos/neighborhood-5-4.jpg"], captions: ["원예 체험 – 꽃 리스 만들기", "캘리그라피 체험", "베이킹 체험 – 오븐 속 빵 지켜보기", "라탄 공예 체험"] }
      ]
    },
    {
      id: "teachers",
      color: "#6B6B6B",
      ink: "#ffffff",
      title: "체험지원마을교사",
      subtitle: "아이들의 체험을 함께 만드는 마을교사 이야기",
      folder: "003_체험지원마을교사/사진",
      // 사업 메인 그림(004_2026디자인/체험지원마을교사메인001.svg). 퍼즐 조각 네 개 = 체험지원단 네 곳
      main: { image: "images/main-teachers.svg", width: 3429, height: 1042,
        pieces: [[1686, 468, 380, 380], [2066, 468, 380, 380], [2446, 468, 380, 380], [2826, 468, 380, 380]] },
      source: "003_체험지원마을교사/체험지원마을교사 원고.hwpx",
      // 기사형 기관 페이지(작년 마을교사소개001처럼): 리본 제목 + 기사 + 활동사진 틀
      // ribbon: 마을교사소개001.svg의 윗부분(리본)만 자른 것, photos: 마을교사소개_사진.svg(네 귀퉁이 + 가운데 칸)
      // 이야기마다 center: 가운데 세로 칸에 넣을 사진 번호(0부터). 세로로 긴 사진을 고름
      article: { ribbon: "images/teachers-ribbon.svg", photos: "images/teachers-photos.svg" },
      stories: [
        { title: "역사해설 체험지원단", short: "역사해설", center: 3, summary: "서산의 역사와 지명 유래를 배우고, 아이들에게 우리 고장의 이야기를 생생하게 전했습니다.", images: ["images/photos/teachers-1-1.jpg", "images/photos/teachers-1-2.jpg", "images/photos/teachers-1-3.jpg", "images/photos/teachers-1-4.jpg", "images/photos/teachers-1-5.jpg"], captions: ["문화유산 현장에서 듣는 역사해설", "문화유산 답사 중 역사해설", "교실로 찾아간 역사 수업", "진남문 모형과 함께한 역사해설 마을교사들", "온마을 축제의 진남문 키트 만들기 체험"] },
        { title: "전래놀이 체험지원단", short: "전래놀이", center: 1, summary: "함께 뛰고 웃으며 전래놀이를 즐기고, 친구와 어울리는 기쁨을 나눴습니다.", images: ["images/photos/teachers-2-1.jpg", "images/photos/teachers-2-2.jpg", "images/photos/teachers-2-3.jpg", "images/photos/teachers-2-4.jpg", "images/photos/teachers-2-5.jpg"], focus: { 4: "50% 25%" }, captions: ["8자 놀이", "고누 놀이", "꼬리 따기", "비석치기", "사방치기"] },
        { title: "환경통합 체험지원단 · 생태환경", short: "생태환경", center: 1, summary: "생태 수업과 자연 관찰을 통해 우리 주변의 환경과 생명의 소중함을 살펴봤습니다.", images: ["images/photos/teachers-3-1.jpg", "images/photos/teachers-3-2.jpg", "images/photos/teachers-3-3.jpg", "images/photos/teachers-3-4.jpg", "images/photos/teachers-3-5.jpg"], captions: ["학교숲 데크에 둘러앉은 생태 수업", "자연물 카드로 함께하는 생태 놀이", "비 오는 날 우산을 쓰고 나선 학교숲 관찰", "학교숲에서 찾은 가을 단풍", "자연물로 꾸민 지구 그림판"] },
        { title: "회복적 생활교육 체험지원단", short: "회복적 생활교육", center: 3, summary: "서로의 마음을 살피고 존중하는 관계와 회복의 가치를 아이들과 함께 나눴습니다.", images: ["images/photos/teachers-4-1.jpg", "images/photos/teachers-4-2.jpg", "images/photos/teachers-4-3.jpg", "images/photos/teachers-4-4.jpg", "images/photos/teachers-4-5.jpg"], captions: ["가운데 촛불을 두고 둘러앉은 회복 서클", "축제 부스에서 진행한 서클 활동", "교실 바닥에 둘러앉은 서클 수업", "회복적 생활교육 연수에 함께한 마을교사들", "의자를 둥글게 놓고 이야기 나누는 서클"] }
      ]
    },
    {
      id: "imagination",
      color: "#8CC63F",
      ink: "#17180f",
      title: "상상마을교실",
      subtitle: "상상이 현실이 되는 마을 속 교실",
      // 사업 메인 그림(004_2026디자인/상상마을교실메인001.svg). 첫 파란 조각은 빈 조각이라 누르는 영역 없음
      main: { image: "images/main-imagination.svg", width: 3424, height: 1042,
        pieces: [[1303, 468, 380, 380], [1683, 468, 380, 380], [2063, 468, 380, 380], [2443, 468, 380, 380], [2823, 468, 380, 380]] },
      // 기관 소개 페이지 틀(상상마을교실소개001.svg). 정보표 셋째 줄이 "참여 학생"이라 틀은 하나
      thirdInfo: "참여 학생",
      listOnly: true,   // 원고가 모두 항목이라 긴 줄도 점 목록으로
      frames: [
        { src: "images/intro-imagination.svg", w: 1860.08, h: 1977.41, top: 342.63,
          rows: [[175.07, 225.78], [225.78, 282.97], [282.97, 342.63]], bottom: 1371.91, strip: 1871.31, blueH: 482.36, bg: "#FCFFF8" }
      ],
      stories: [
        { title: "김도일목공방 목공교실", short: "김도일목공방", summary: "공구 사용법을 익히고 원목 생활용품과 가구를 만들며 목공 진로를 경험했습니다.", folder: "004_상상마을교실/상상마을교실_사진_김도일목공방", source: "004_상상마을교실/상상마을교실_원고_김도일목공방.hwpx", images: ["images/photos/imagination-1-1.jpg", "images/photos/imagination-1-2.jpg", "images/photos/imagination-1-3.jpg"], captions: ["원목 도마 만들기", "공구 사용법을 익히는 실습", "기부할 가구 만들기"] },
        { title: "로더 라 비 퍼퓸스튜디오 조향교실", short: "로더 라 비", summary: "향료와 향수의 구조를 배우고 나만의 향을 조합해 향수와 퍼퓸 제품을 만들었습니다.", folder: "004_상상마을교실/상상마을교실_사진_로더라비퍼퓸스튜디오", source: "004_상상마을교실/상상마을교실_원고_로더라비퍼퓸스튜디오.hwpx", images: ["images/photos/imagination-2-1.jpg", "images/photos/imagination-2-2.jpg", "images/photos/imagination-2-3.jpg"], captions: ["5회차 – 후각 훈련과 포뮬러 작성", "12회차 – 나만의 향수 만들기", "17회차 – 조향사 진로체험 수료식"], focus: { 2: "contain" } },
        { title: "뮤직M실용음악학원 보컬 & 드럼 교실", short: "뮤직M", summary: "보컬과 드럼을 배우고 무대에서 연주하며 자신감과 성취감을 키웠습니다.", folder: "004_상상마을교실/상상마을교실_사진_뮤직M실용음악학원", source: "004_상상마을교실/상상마을교실_원고_뮤직M실용음악학원.hwpx", images: ["images/photos/imagination-3-1.jpg", "images/photos/imagination-3-2.jpg", "images/photos/imagination-3-3.jpg"], focus: { 2: "50% 0%" }, captions: ["보컬 수업", "드럼 수업", "보컬 수업"] },
        { title: "서해미술관 나도 예술가", short: "서해미술관", summary: "주제를 탐색하고 작품을 창작한 뒤 전시와 도슨트 활동까지 경험했습니다.", folder: "004_상상마을교실/상상마을교실_사진_서해미술관", source: "004_상상마을교실/상상마을교실_원고_서해미술관.hwpx", images: ["images/photos/imagination-4-1.jpg", "images/photos/imagination-4-2.jpg", "images/photos/imagination-4-3.jpg"], captions: ["주제 탐색", "작품 창작", "작품 전시와 도슨트 활동"] },
        { title: "기타마인드", short: "기타마인드", summary: "일렉기타의 디자인부터 바디 랩핑까지 직접 참여해 나만의 악기를 완성했습니다.", folder: "004_상상마을교실/상상마을교실_사진_기타마인드", source: "004_상상마을교실/상상마을교실_원고_기타마인드.hwpx", images: ["images/photos/imagination-5-1.jpg", "images/photos/imagination-5-2.jpg", "images/photos/imagination-5-3.jpg"], captions: ["기타 바디 디자인", "완성한 나만의 일렉기타", "서산시 락페스타에서 체리필터에게 기타 증정"] }
      ]
    },
    {
      id: "schools",
      color: "#29ABE2",
      ink: "#17180f",
      title: "마을기반교육과정 자율학교",
      subtitle: "마을과 학교가 함께 만드는 배움",
      // 사업 메인 그림(004_2026디자인/마을기반메인001.svg). 첫 초록 조각은 빈 조각이라 누르는 영역 없음
      main: { image: "images/main-schools.svg", width: 3421, height: 1041,
        pieces: [[2060, 468, 380, 380], [2440, 468, 380, 380], [2820, 468, 380, 380]] },
      stories: [
        { title: "대산초등학교", short: "대산초", summary: "마을 연계 교육과정으로 게국지 만들기, 요리와 문화예술 활동 등 지역의 배움을 실천했습니다.", folder: "005_마을기반교육과정자율학교/마을기반교육과정자율학교_사진_대산초", source: "005_마을기반교육과정자율학교/마을기반교육과정자율학교_원고_대산초.hwpx", images: ["images/photos/schools-1-1.jpg", "images/photos/schools-1-2.jpg", "images/photos/schools-1-3.jpg", "images/photos/schools-1-4.jpg", "images/photos/schools-1-5.jpg", "images/photos/schools-1-6.jpg", "images/photos/schools-1-7.jpg", "images/photos/schools-1-8.jpg", "images/photos/schools-1-9.jpg", "images/photos/schools-1-10.jpg", "images/photos/schools-1-11.jpg", "images/photos/schools-1-12.jpg"], captions: ["과제1 · 게국지 만들기", "과제1 · 호박피자 만들기", "과제2 · 요리부(3~4학년)", "과제2 · 축구부", "과제2 · 컴퓨터부", "과제2 · 뉴스포츠부", "과제2 · 보드게임부", "과제2 · 영화감상부", "과제3 · 첼로 공연", "과제3 · 가야금 공연", "과제3 · 방송댄스 공연", "과제3 · 문화예술 공연"],
          // 잡지 기사형(팔봉중과 같은 틀). 제목 = 원고의 운영주제. 사진: 과제1·2·3 차례
          editorial: {
            headline: "마을 속에서 꿈을 키워가는 대산 교육",
            hero: 0,
            photos: [[1], [2, 3, 4, 5, 6, 7], [8, 9, 10, 11]],
            facts: [["학교", "대산초등학교"], ["운영주제", "마을 속에서 꿈을 키워가는 대산 교육"]],
            tocLabel: "추진 과제"
          } },
        { title: "부석중학교", short: "부석중", summary: "우리 마을을 탐구하고 작품으로 만들며, 환경·문화·진로를 연결한 교육과정을 운영했습니다.", folder: "005_마을기반교육과정자율학교/마을기반교육과정자율학교_사진_부석중", source: "005_마을기반교육과정자율학교/마을기반교육과정자율학교_원고_부석중.hwpx", images: ["images/photos/schools-2-1.jpg", "images/photos/schools-2-2.jpg", "images/photos/schools-2-3.jpg", "images/photos/schools-2-4.jpg", "images/photos/schools-2-5.jpg", "images/photos/schools-2-6.jpg"], captions: ["과제1 · 서산시 광역자원회수시설 탐방", "과제1 · 뜬돌 발표회", "과제2 · 도비산 줍깅 환경정화활동", "과제2 · 협동 작품 ‘금동이의 미소’ 부석사 기증", "과제3 · 금융 국가 ‘검냥국’ 화폐 디자인", "과제3 · 연합 성장 캠프 북극곰 키링 부스 운영"],
          // 잡지 기사형. 원고에 운영 주제가 없어 제목은 결과보고서(002_자료/마을기반교육과정자율학교)의 연구주제
          editorial: {
            headline: "내가 사는 세상,\n온(溫)마을 만들기",   // \n = 제목 줄바꿈 자리
            hero: 3,
            photos: [[0, 1], [2], [4, 5], []],
            facts: [["학교", "부석중학교"], ["연구주제", "내가 사는 세상, 온(溫)마을 만들기"], ["단계", "탐색(1학년) → 연결(2학년) → 확장(3학년)"]],
            tocLabel: "추진 과제"
          } },
        { title: "팔봉중학교", short: "팔봉중", summary: "우리마을 동화 만들기와 텃밭 수업, 마을오케스트라 등 삶과 배움을 잇는 활동을 이어갔습니다.", folder: "005_마을기반교육과정자율학교/마을기반교육과정자율학교_사진_팔봉중", source: "005_마을기반교육과정자율학교/마을기반교육과정자율학교_원고_팔봉중.hwpx", images: ["images/photos/schools-3-1.jpg", "images/photos/schools-3-2.jpg", "images/photos/schools-3-3.jpg", "images/photos/schools-3-4.jpg", "images/photos/schools-3-5.jpg", "images/photos/schools-3-6.jpg"], captions: ["가로림만 전문가와 함께한 현장조사", "꿈틀텃밭어울림 작물 심기", "팔봉마을오케스트라 합주", "감자축제 체험부스 운영", "환경교육 한마당 동화책 전시", "AI 크리에이터 마을 캠프"],
          // 잡지 기사형 시안(magazine.js openEditorial). hero 맨 위 대표 사진, photos 프로그램마다 넣을 사진(원고 순서),
          // small 작은 원본 사진(넓게 펼치면 흐려서 본문 옆에 작게), facts 왼쪽 정보 상자(원고 첫 문단에서)
          editorial: {
            headline: "배움과 삶(마을)을 연결하는 학년교육과정",
            hero: 2,
            photos: [[0], [1], [], [3, 4], [5]],
            small: [0, 4],
            facts: [["학교", "팔봉중학교"], ["창학이념", "경천애인 낙토건설"], ["함께 만드는 것", "마을학교공동체"]]
          } }
      ]
    },
    {
      id: "stars",
      layout: "feature",
      featureTitle: "별 따라 바다 따라 가유!",
      color: "#6F4C9B",
      ink: "#ffffff",
      title: "별따라 바다따라가유",
      subtitle: "서산의 하늘과 바다를 교실 삼아 떠나는 배움",
      // 사업 메인 그림(004_2026디자인/별따라바다따라메인001.svg). 첫 조각은 빈 조각, 나머지 = 사업소개·바다따라 가유·별따라 가유
      main: { image: "images/main-stars.svg", width: 3408, height: 1042,
        pieces: [[2048, 468, 380, 380], [2428, 468, 380, 380], [2808, 468, 380, 380]] },
      folder: "006_별따라마다따라가유",
      source: "006_별따라마다따라가유/2026별따라 바다따라가유 페이지원고.hwpx",
      stories: [
        { title: "교과서 밖 가장 가까운 교실, 서산의 하늘과 바다", short: "사업 소개", summary: "류방택천문기상과학관과 가로림만을 '지붕 없는 교실' 삼아, 마을교사들이 서산의 교실을 찾아갔습니다.", content: "stars-1", range: [0, 13], images: ["images/photos/stars-1-1.jpg"], captions: ["‘별따라 가유’ 수업에 함께한 아이들"] },
        { title: "세계자연유산이 된 우리 바다, 가로림만", short: "바다따라 가유", summary: "가로림만의 갯벌 생물과 세계자연유산의 가치를 탐구하고, 생태지도와 실천 다짐으로 배움을 이었습니다.", content: "stars-1", range: [13, 28], folder: "../별따라바다따라가유 (2／2)/가로림만 생태탐구", images: ["images/photos/stars-2-1.jpg", "images/photos/stars-2-2.jpg", "images/photos/stars-2-3.jpg", "images/photos/stars-2-4.jpg", "images/photos/stars-2-5.jpg"], captions: ["교실로 찾아간 ‘바다따라 가유’ 수업", "지도로 가로림만의 위치 알아보기", "가로림만 생태 활동지 풀기", "질문에 손을 드는 아이들", "실천 다짐을 들어 보이는 아이들"] },
        { title: "서산이 낳은 천문학자, 금헌 류방택 선생님", short: "별따라 가유", summary: "국보 《천상열차분야지도》의 천문 계산을 맡은 서산 출신 천문학자 류방택 선생님을 만났습니다.", content: "stars-1", range: [28, 41], images: ["images/photos/stars-3-1.jpg", "images/photos/stars-3-2.jpg", "images/photos/stars-3-3.jpg", "images/photos/stars-3-4.jpg"], captions: ["마애불 앞에서 진행한 현장 체험학습", "류방택 선생님 이야기를 듣는 교실 수업", "‘류방택과 천상열차분야지도’ 수업", "활동지를 들어 보이며 답하는 아이들"] }
      ]
    }
  ]
};
