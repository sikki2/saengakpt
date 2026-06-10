/* =========================================================
   생각PT — data.js
   마스터 데이터: 위인 / 진단 문항 / 훈련 5단 질문
   ⚠️ 이 파일은 단순 데이터 정의만. 로직 없음.
   ========================================================= */

/* ---------- 위인 메타 (MVP 8인) ---------- */
const MENTORS = {
  davinci: {
    id: "davinci",
    name: "다빈치",
    style: "connect",
    styleName: "연결력",
    colorVar: "--color-connect",
    slogan: "전혀 다른 두 분야를 합치면 무엇이 보일까?",
    intro:
      "해부학과 회화, 공학과 예술을 넘나든 사고. 관계없어 보이는 것들을 연결할 때 새로운 것이 탄생합니다.",
  },
  edison: {
    id: "edison",
    name: "에디슨",
    style: "observe",
    styleName: "관찰력",
    colorVar: "--color-observe",
    slogan: "작은 차이를 끝까지 파보면 무엇이 나올까?",
    intro:
      "전구 한 개를 위해 6,000번을 실험한 사고. 작은 차이에 집착하고 끝까지 파고드는 힘입니다.",
  },
  jobs: {
    id: "jobs",
    name: "잡스",
    style: "simplify",
    styleName: "단순화력",
    colorVar: "--color-simplify",
    slogan: "뺐을 때 더 강해지는 건 무엇인가?",
    intro:
      "초기 아이팟에 버튼을 하나만 남긴 사고. 빼는 것이 아니라 본질을 찾는 일입니다.",
  },
  dyson: {
    id: "dyson",
    name: "다이슨",
    style: "reverse",
    styleName: "역발상력",
    colorVar: "--color-reverse",
    slogan: "당연하다고 여긴 가정을 뒤집으면?",
    intro:
      "'왜 청소기에 먼지봉투가 있어야 하지?'에서 출발한 사고. 당연한 것을 의심하는 데서 시작됩니다.",
  },
  tesla: {
    id: "tesla",
    name: "테슬라",
    style: "visualize",
    styleName: "시각화력",
    colorVar: "--color-visualize",
    slogan: "머릿속에서 완성하면 현실에서 무너지지 않는다",
    intro:
      "테슬라는 물리적 실험 없이 머릿속에서 모터를 돌리고 부품이 닳는 것까지 봤습니다. 떠올리는 것과 만드는 것 사이의 간격을 줄이는 힘입니다.",
  },
  picasso: {
    id: "picasso",
    name: "피카소",
    style: "deconstruct",
    styleName: "해체력",
    colorVar: "--color-deconstruct",
    slogan: "한 번 부수지 않으면 새로 만들 수 없다",
    intro:
      "피카소는 얼굴을 정면과 측면으로 동시에 그렸습니다. 당연한 구조를 해체하고 조각을 다시 배치할 때 기존에 없던 것이 나타납니다.",
  },
  curie: {
    id: "curie",
    name: "퀴리",
    style: "persist",
    styleName: "집요력",
    colorVar: "--color-persist",
    slogan: "포기하지 않고 계속 보는 것 자체가 발견이다",
    intro:
      "퀴리는 남들이 무시한 방사선 현상을 4년간 파고들어 두 번의 노벨상을 받았습니다. 아무도 끝까지 들여다보지 않은 곳을 끝까지 보는 것, 그게 집요력입니다.",
  },
  gogh: {
    id: "gogh",
    name: "반 고흐",
    style: "translate",
    styleName: "번역력",
    colorVar: "--color-translate",
    slogan: "느끼는 것을 형태로 만들 때 창작이 시작된다",
    intro:
      "반 고흐는 밀밭의 불안을 소용돌이치는 붓질로, 방 안의 외로움을 빛바랜 색으로 번역했습니다. 감각과 감정을 언어·형태·구조로 바꾸는 것, 그게 번역력입니다.",
  },
};

/* ---------- 스타일 ↔ 위인 매핑 ---------- */
const STYLE_TO_MENTOR = {
  connect:     "davinci",
  observe:     "edison",
  simplify:    "jobs",
  reverse:     "dyson",
  visualize:   "tesla",
  deconstruct: "picasso",
  persist:     "curie",
  translate:   "gogh",
};

/* 교차 매핑 — 진단 4스타일 × 2명씩 = 8명 싱크로율 계산용
   1번 위인(기본) × 1.0 / 2번 위인(파생) × 0.85                */
const STYLE_TO_MENTORS = {
  connect:  ["davinci",  "picasso"],  /* 연결력  → 다빈치, 피카소 */
  observe:  ["edison",   "curie"],    /* 관찰력  → 에디슨, 퀴리   */
  simplify: ["jobs",     "tesla"],    /* 단순화력→ 잡스,   테슬라 */
  reverse:  ["dyson",    "gogh"],     /* 역발상력→ 다이슨, 반 고흐*/
};

const STYLE_LABELS = {
  connect:     "연결력",
  observe:     "관찰력",
  simplify:    "단순화력",
  reverse:     "역발상력",
  visualize:   "시각화력",
  deconstruct: "해체력",
  persist:     "집요력",
  translate:   "번역력",
  stable:      "안정지향",
};

const STYLE_ORDER = ["connect", "observe", "simplify", "reverse", "visualize", "deconstruct", "persist", "translate"];

/* ---------- 진단 문항 풀뱅크 20문항 (랜덤 10개 추출) ----------
   각 선택지의 style 필드:
     - 'connect'  = 연결력  +1
     - 'observe'  = 관찰력  +1
     - 'simplify' = 단순화력 +1
     - 'reverse'  = 역발상력 +1
     - 'stable'   = 안정지향 +1  ← 높을수록 훈련 필요 신호
   ⚠️ style 라벨은 사용자에게 절대 노출 금지 (편향 방지)
   출처: KAI 기반 창의성 시나리오 (IRI-PT / QCAE / CFC / A-DMC 참고)
*/
const DIAGNOSIS_QUESTION_BANK = [
  {
    id: "Q1",
    scenario: "학생들의 학습 습관을 개선하는 새로운 서비스를 기획해야 한다.",
    question: "가장 먼저 할 행동은?",
    options: [
      { id: "a", label: "게임·운동·독서 등 다른 분야 사례를 찾아 공통점을 연결한다.", style: "connect" },
      { id: "b", label: "학생들이 실제로 공부하는 모습을 관찰하며 행동 패턴을 기록한다.", style: "observe" },
      { id: "c", label: "서비스의 핵심 기능 1~2개만 남기고 나머지는 제거한다.", style: "simplify" },
      { id: "d", label: "'공부 습관을 개선해야 한다'는 전제를 다시 검토한다.", style: "reverse" },
      { id: "e", label: "기존에 검증된 학습 서비스 사례를 분석해 개선점을 찾는다.", style: "stable" },
    ],
  },
  {
    id: "Q2",
    scenario: "팀 회의에서 새로운 아이디어가 더 이상 나오지 않는다.",
    question: "이 상황을 어떻게 돌파하겠습니까?",
    options: [
      { id: "a", label: "전혀 다른 산업의 사례를 가져와 연결한다.", style: "connect" },
      { id: "b", label: "사람들이 반복적으로 언급한 내용을 분석한다.", style: "observe" },
      { id: "c", label: "문제를 한 문장으로 다시 정의한다.", style: "simplify" },
      { id: "d", label: "회의 주제 자체가 잘못되었을 가능성을 제기한다.", style: "reverse" },
      { id: "e", label: "기존 아이디어를 조합해 현실적인 대안을 만든다.", style: "stable" },
    ],
  },
  {
    id: "Q3",
    scenario: "AI가 매우 그럴듯한 해결책을 제안했다.",
    question: "당신은 어떻게 하겠습니까?",
    options: [
      { id: "a", label: "다른 분야 아이디어와 결합해 본다.", style: "connect" },
      { id: "b", label: "답변 속 사소한 차이와 허점을 살펴본다.", style: "observe" },
      { id: "c", label: "핵심만 추려 가장 단순한 해결안으로 정리한다.", style: "simplify" },
      { id: "d", label: "질문 자체가 잘못되었을 수 있다고 생각한다.", style: "reverse" },
      { id: "e", label: "검증된 부분만 활용하여 안전하게 적용한다.", style: "stable" },
    ],
  },
  {
    id: "Q4",
    scenario: "새로운 텀블러를 개발해야 한다.",
    question: "어떤 방식으로 접근하겠습니까?",
    options: [
      { id: "a", label: "전혀 다른 제품군과 결합할 방법을 찾는다.", style: "connect" },
      { id: "b", label: "사용자의 실제 사용 장면을 관찰한다.", style: "observe" },
      { id: "c", label: "가장 중요한 기능 하나만 남긴다.", style: "simplify" },
      { id: "d", label: "텀블러가 꼭 필요한지부터 다시 생각한다.", style: "reverse" },
      { id: "e", label: "기존 베스트셀러 제품을 분석하여 개선한다.", style: "stable" },
    ],
  },
  {
    id: "Q5",
    scenario: "지역 상권 침체 문제를 해결해야 한다.",
    question: "어떤 방향으로 접근하겠습니까?",
    options: [
      { id: "a", label: "문화·예술·관광 등 다른 영역과 연결한다.", style: "connect" },
      { id: "b", label: "주민과 상인의 행동을 직접 관찰한다.", style: "observe" },
      { id: "c", label: "가장 핵심 원인 하나에 집중한다.", style: "simplify" },
      { id: "d", label: "상권 활성화가 아닌 다른 목표를 설정해 본다.", style: "reverse" },
      { id: "e", label: "이미 성공한 지역 사례를 벤치마킹한다.", style: "stable" },
    ],
  },
  {
    id: "Q6",
    scenario: "개인 프로젝트를 시작하려고 한다.",
    question: "첫 번째 행동으로 무엇을 하겠습니까?",
    options: [
      { id: "a", label: "관심 있는 여러 분야를 조합한다.", style: "connect" },
      { id: "b", label: "사람들이 어떤 문제를 겪는지 관찰한다.", style: "observe" },
      { id: "c", label: "꼭 필요한 목표만 남긴다.", style: "simplify" },
      { id: "d", label: "모두가 당연하게 여기는 가정을 의심한다.", style: "reverse" },
      { id: "e", label: "익숙한 방식으로 실행 가능한 계획부터 세운다.", style: "stable" },
    ],
  },
  {
    id: "Q7",
    scenario: "지역 박물관 방문객이 크게 줄었다.",
    question: "이 문제를 어떻게 해결하겠습니까?",
    options: [
      { id: "a", label: "전시와 게임·공연을 결합한다.", style: "connect" },
      { id: "b", label: "관람객 동선을 직접 분석한다.", style: "observe" },
      { id: "c", label: "핵심 전시만 남기고 구조를 단순화한다.", style: "simplify" },
      { id: "d", label: "박물관이 꼭 건물이어야 하는지 의심한다.", style: "reverse" },
      { id: "e", label: "성공한 박물관 운영 사례를 참고한다.", style: "stable" },
    ],
  },
  {
    id: "Q8",
    scenario: "운영 중인 유튜브 채널 조회수가 정체되었다.",
    question: "어떻게 돌파하겠습니까?",
    options: [
      { id: "a", label: "다른 분야 크리에이터와 협업한다.", style: "connect" },
      { id: "b", label: "시청자의 이탈 구간을 분석한다.", style: "observe" },
      { id: "c", label: "콘텐츠 포맷을 단순화한다.", style: "simplify" },
      { id: "d", label: "유튜브가 아닌 플랫폼으로 전환을 고민한다.", style: "reverse" },
      { id: "e", label: "기존 인기 콘텐츠를 개선한다.", style: "stable" },
    ],
  },
  {
    id: "Q9",
    scenario: "교내 축제가 매년 비슷하다는 평가를 받는다.",
    question: "어떻게 변화를 만들겠습니까?",
    options: [
      { id: "a", label: "전혀 다른 산업의 행사 방식과 결합한다.", style: "connect" },
      { id: "b", label: "학생들의 행동 패턴과 선호를 조사한다.", style: "observe" },
      { id: "c", label: "행사 수를 줄이고 하나에 집중한다.", style: "simplify" },
      { id: "d", label: "축제라는 형식 자체를 바꾼다.", style: "reverse" },
      { id: "e", label: "인기 있었던 프로그램을 보완한다.", style: "stable" },
    ],
  },
  {
    id: "Q10",
    scenario: "새로운 식당을 창업하려고 한다.",
    question: "차별화 전략으로 무엇을 선택하겠습니까?",
    options: [
      { id: "a", label: "다른 업종과 결합한 독특한 콘셉트를 만든다.", style: "connect" },
      { id: "b", label: "손님의 행동과 반응을 꼼꼼히 관찰한다.", style: "observe" },
      { id: "c", label: "메뉴를 최소화하고 한 가지에 집중한다.", style: "simplify" },
      { id: "d", label: "식당이 아닌 다른 서비스 형태를 고민한다.", style: "reverse" },
      { id: "e", label: "검증된 프랜차이즈 모델을 참고한다.", style: "stable" },
    ],
  },
  {
    id: "Q11",
    scenario: "운영 중인 앱의 사용률이 감소하고 있다.",
    question: "어떻게 대응하겠습니까?",
    options: [
      { id: "a", label: "다른 앱의 장점을 가져와 결합한다.", style: "connect" },
      { id: "b", label: "사용자 로그와 패턴을 분석한다.", style: "observe" },
      { id: "c", label: "기능 수를 줄이고 핵심에 집중한다.", style: "simplify" },
      { id: "d", label: "앱 자체가 필요한지 다시 생각한다.", style: "reverse" },
      { id: "e", label: "기존 기능을 개선한다.", style: "stable" },
    ],
  },
  {
    id: "Q12",
    scenario: "취업을 준비 중이다.",
    question: "가장 효과적인 접근 방식은 무엇이라고 생각합니까?",
    options: [
      { id: "a", label: "관심 분야를 융합한 독특한 포트폴리오를 만든다.", style: "connect" },
      { id: "b", label: "채용 공고와 합격 사례를 세밀하게 분석한다.", style: "observe" },
      { id: "c", label: "핵심 역량 하나에만 집중한다.", style: "simplify" },
      { id: "d", label: "취업 대신 다른 경력 경로를 고민한다.", style: "reverse" },
      { id: "e", label: "검증된 취업 전략을 따른다.", style: "stable" },
    ],
  },
  {
    id: "Q13",
    scenario: "환경 문제를 해결하는 프로젝트를 맡았다.",
    question: "어떤 방식으로 접근하겠습니까?",
    options: [
      { id: "a", label: "환경 문제를 문화·콘텐츠와 연결한다.", style: "connect" },
      { id: "b", label: "실제 생활 데이터를 수집해 관찰한다.", style: "observe" },
      { id: "c", label: "핵심 원인 하나를 집중 해결한다.", style: "simplify" },
      { id: "d", label: "문제 정의 자체를 바꾼다.", style: "reverse" },
      { id: "e", label: "성공한 해외 환경 프로젝트를 벤치마킹한다.", style: "stable" },
    ],
  },
  {
    id: "Q14",
    scenario: "AI 기반 서비스를 새로 개발해야 한다.",
    question: "어떤 방향으로 기획하겠습니까?",
    options: [
      { id: "a", label: "다른 산업과 AI를 결합한 새로운 형태를 모색한다.", style: "connect" },
      { id: "b", label: "사용자의 실제 사용 장면을 분석한다.", style: "observe" },
      { id: "c", label: "기능을 최소화해 핵심만 남긴다.", style: "simplify" },
      { id: "d", label: "AI 없이 해결 가능한지 먼저 고민한다.", style: "reverse" },
      { id: "e", label: "기존 서비스 개선부터 시작한다.", style: "stable" },
    ],
  },
  {
    id: "Q15",
    scenario: "출판 시장이 침체되어 있다.",
    question: "새로운 돌파구를 어떻게 찾겠습니까?",
    options: [
      { id: "a", label: "책과 다른 콘텐츠 형식을 결합한다.", style: "connect" },
      { id: "b", label: "독자의 읽기 행동과 패턴을 관찰한다.", style: "observe" },
      { id: "c", label: "핵심 콘텐츠만 남기고 구조를 단순화한다.", style: "simplify" },
      { id: "d", label: "책이라는 형식 자체를 뒤집는다.", style: "reverse" },
      { id: "e", label: "기존 성공 출판 사례를 연구한다.", style: "stable" },
    ],
  },
  {
    id: "Q16",
    scenario: "새로운 여행 상품을 개발해야 한다.",
    question: "어떤 방향으로 기획하겠습니까?",
    options: [
      { id: "a", label: "여행과 교육·게임을 결합한 새로운 형식을 만든다.", style: "connect" },
      { id: "b", label: "여행객의 행동과 불편함을 직접 관찰한다.", style: "observe" },
      { id: "c", label: "일정 구조를 단순화한다.", style: "simplify" },
      { id: "d", label: "여행의 정의 자체를 새롭게 바꾼다.", style: "reverse" },
      { id: "e", label: "검증된 패키지 여행 모델을 개선한다.", style: "stable" },
    ],
  },
  {
    id: "Q17",
    scenario: "학교 수업 방식을 개선해야 한다.",
    question: "어떤 접근이 효과적이라고 생각합니까?",
    options: [
      { id: "a", label: "다른 교육 방식을 연결해 새로운 수업 모델을 만든다.", style: "connect" },
      { id: "b", label: "학생 반응과 참여 패턴을 관찰한다.", style: "observe" },
      { id: "c", label: "핵심 개념만 남기고 불필요한 요소를 제거한다.", style: "simplify" },
      { id: "d", label: "수업 자체가 필요 없는 상황을 상상해본다.", style: "reverse" },
      { id: "e", label: "기존 교육 모델의 강점을 유지하며 보완한다.", style: "stable" },
    ],
  },
  {
    id: "Q18",
    scenario: "브랜드를 새롭게 리뉴얼해야 한다.",
    question: "어떤 방식으로 접근하겠습니까?",
    options: [
      { id: "a", label: "전혀 다른 분야의 브랜드와 접목한다.", style: "connect" },
      { id: "b", label: "소비자 반응과 인식을 세밀하게 분석한다.", style: "observe" },
      { id: "c", label: "브랜드 메시지를 핵심 한 줄로 압축한다.", style: "simplify" },
      { id: "d", label: "브랜드 정체성 자체를 재정의한다.", style: "reverse" },
      { id: "e", label: "기존 브랜드 강점을 유지하며 점진적으로 개선한다.", style: "stable" },
    ],
  },
  {
    id: "Q19",
    scenario: "카페 공간을 새롭게 설계해야 한다.",
    question: "어떤 방향으로 기획하겠습니까?",
    options: [
      { id: "a", label: "다른 공간 개념(도서관·작업실 등)을 접목한다.", style: "connect" },
      { id: "b", label: "손님 동선과 체류 패턴을 관찰한다.", style: "observe" },
      { id: "c", label: "요소를 최소화하고 핵심 경험에 집중한다.", style: "simplify" },
      { id: "d", label: "카페의 역할 자체를 재정의한다.", style: "reverse" },
      { id: "e", label: "인기 카페 공간 구조를 참고해 적용한다.", style: "stable" },
    ],
  },
  {
    id: "Q20",
    scenario: "팀 전체의 생산성이 떨어지고 있다.",
    question: "어떻게 개선하겠습니까?",
    options: [
      { id: "a", label: "다른 조직의 성공 사례를 가져와 접목한다.", style: "connect" },
      { id: "b", label: "업무 흐름과 병목 지점을 분석한다.", style: "observe" },
      { id: "c", label: "불필요한 절차를 줄이고 핵심만 남긴다.", style: "simplify" },
      { id: "d", label: "기존 조직 구조를 뒤집어 생각한다.", style: "reverse" },
      { id: "e", label: "기존 프로세스를 점진적으로 개선한다.", style: "stable" },
    ],
  },
];

/* ---------- 진단 실행 시 랜덤 10문항 추출 ---------- */
function pickDiagnosisQuestions(n = 10) {
  const pool = [...DIAGNOSIS_QUESTION_BANK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n).map((q, i) => ({ ...q, displayId: `Q${i + 1}` }));
}

const DIAGNOSIS_Q6 = {
  id: "Q6",
  question: "최근 만들었거나 만들려는 결과물을 한 문장으로 적어주세요.",
  hint: "훈련 첫 세션의 입력값으로 자동 연결됩니다. (선택 사항)",
  placeholder:
    "예) 친환경 브랜드의 인스타그램 캠페인 콘텐츠를 만들고 싶다",
};

/* ---------- 위인 5단 질문 (훈련용, 총 20문항) ----------
   train.html에서 사용. 여기 미리 정의해두면 페이지 간 이동 부담 ↓
   인계문서 §6 그대로 옮김.
*/
const TRAINING_QUESTIONS = {
  davinci: {
    mentorId: "davinci",
    intro:
      "다빈치는 해부학과 회화, 공학과 예술을 넘나들었습니다. 서로 관계없어 보이는 것들을 연결하는 순간, 완전히 새로운 것이 탄생합니다.",
    steps: [
      { n: 1, type: "short", label: "지금 만들고 싶은 결과물을 한 단어로 표현하면?", placeholder: "예) 캠페인" },
      { n: 2, type: "list3", label: "그것과 가장 관계없어 보이는 분야를 3개 써보세요.", placeholder: "예) 천체물리학" },
      { n: 3, type: "list3", label: "3개 중 하나를 선택하고, 그 분야의 핵심 규칙·언어 3가지를 써보세요.", placeholder: "예) 중력은 거리의 제곱에 반비례한다" },
      { n: 4, type: "long",  label: "그 규칙을 내 결과물에 적용하면 어떤 아이디어가 생기나요?", placeholder: "구체적으로 적어보세요" },
      { n: 5, type: "long",  label: "연결에서 새로 떠오른 아이디어를 한 가지만 써보세요.", placeholder: "한 가지로 좁혀서 적어보세요" },
    ],
  },
  edison: {
    mentorId: "edison",
    intro:
      "에디슨은 전구를 만들기 위해 6,000번 이상 실험했습니다. 작은 차이에 집착하고 끝까지 파고드는 것, 그게 관찰력입니다.",
    steps: [
      { n: 1, type: "long",  label: "지금 결과물에서 가장 마음에 걸리는 부분 1개는?", placeholder: "구체적으로 적어보세요" },
      { n: 2, type: "list3", label: "그 부분을 더 잘 해결한 사람·서비스·사례를 3개 찾아보세요.", placeholder: "예) 토스의 송금 UX" },
      { n: 3, type: "long",  label: "3개 중 하나를 골라, 구체적으로 무엇을 다르게 했는지 써보세요.", placeholder: "디테일까지 묘사" },
      { n: 4, type: "long",  label: "그 차이를 내 결과물에 적용하면 어떻게 바꿀 수 있나요?", placeholder: "변경 전·후로 적어보세요" },
      { n: 5, type: "long",  label: "관찰을 통해 발견한 가장 중요한 인사이트 한 가지를 써보세요.", placeholder: "한 문장으로 압축" },
    ],
  },
  jobs: {
    mentorId: "jobs",
    intro:
      "잡스는 초기 아이팟에서 버튼을 하나만 남겼습니다. 단순화는 빼는 것이 아니라 본질을 찾는 것입니다.",
    steps: [
      { n: 1, type: "list5", label: "지금 결과물에 들어있는 요소를 모두 나열해보세요. (5개 이상)", placeholder: "한 줄에 하나씩" },
      { n: 2, type: "list3", label: "그 중 없애도 핵심 가치가 유지되는 것을 3개 골라보세요.", placeholder: "줄여도 되는 것" },
      { n: 3, type: "long",  label: "나머지 중 진짜 핵심 1개는? 왜 그것이 핵심인가요?", placeholder: "이유까지 적어보세요" },
      { n: 4, type: "long",  label: "그 핵심 하나로만 결과물을 다시 설명한다면?", placeholder: "다시 정의해보세요" },
      { n: 5, type: "short", label: "단 한 줄로 이 결과물의 가치를 표현한다면?", placeholder: "한 문장 슬로건" },
    ],
  },
  dyson: {
    mentorId: "dyson",
    intro:
      "다이슨은 '왜 진공청소기에 먼지봉투가 있어야 하지?'로 사이클론 청소기를 만들었습니다. 당연한 것을 의심하는 것이 시작입니다.",
    steps: [
      { n: 1, type: "list3", label: "지금 결과물에서 당연하다고 여기는 가정 3개를 써보세요.", placeholder: "예) 콘텐츠는 길어야 한다" },
      { n: 2, type: "long",  label: "그 중 하나를 골라 '이것이 없다면?' 또는 '반대라면?'으로 뒤집어보세요.", placeholder: "구체적으로 뒤집어 적어보세요" },
      { n: 3, type: "list3", label: "뒤집었을 때 생기는 가능성 또는 새로운 문제 3가지를 써보세요.", placeholder: "장점·단점 모두" },
      { n: 4, type: "long",  label: "3가지 중 실제로 해볼 수 있는 것 1개는? 왜 그것인가요?", placeholder: "실행 가능성 기준으로" },
      { n: 5, type: "long",  label: "뒤집힌 가정을 적용한 새로운 아이디어를 한 가지 써보세요.", placeholder: "결론 아이디어" },
    ],
  },
  tesla: {
    mentorId: "tesla",
    intro:
      "테슬라는 물리적 실험 없이 머릿속에서 모터를 돌리고 부품이 닳는 것까지 봤습니다. 상상과 현실 사이의 간격을 줄이는 힘입니다.",
    steps: [
      { n: 1, type: "short", label: "지금 만들고 싶은 결과물의 완성된 상태를 한 단어로 표현하면?", placeholder: "예) 공감" },
      { n: 2, type: "long",  label: "완성된 결과물 앞에 사용자가 서 있습니다. 그 사람의 표정·말·행동을 구체적으로 묘사해보세요.", placeholder: "마치 영화 장면처럼 묘사" },
      { n: 3, type: "long",  label: "그 결과물이 존재하지 않았을 때와 비교해 무엇이 달라졌나요?", placeholder: "전·후 차이를 구체적으로" },
      { n: 4, type: "list3", label: "그 장면이 실제로 일어나려면 지금 없는 것 3가지는?", placeholder: "예) 배포 채널" },
      { n: 5, type: "short", label: "3가지 중 오늘 당장 만들 수 있는 첫 번째 조각은?", placeholder: "가장 작은 한 가지" },
    ],
  },
  picasso: {
    mentorId: "picasso",
    intro:
      "피카소는 얼굴을 정면과 측면으로 동시에 그렸습니다. 당연한 구조를 해체하고 조각을 다시 배치할 때 기존에 없던 것이 나타납니다.",
    steps: [
      { n: 1, type: "list3", label: "지금 결과물의 구조를 3가지 요소로 분해해보세요.", placeholder: "예) 제목, 본문, CTA" },
      { n: 2, type: "long",  label: "3가지 중 하나를 골라 완전히 다른 방식으로 표현해보세요. (형식·순서·방향 바꾸기)", placeholder: "뒤집거나 늘리거나 압축" },
      { n: 3, type: "long",  label: "분해된 조각을 다시 이을 때 기존과 전혀 다른 조합 방식은?", placeholder: "재조합 아이디어" },
      { n: 4, type: "list3", label: "해체해서 다시 붙인 결과물이 기존과 다른 점 3가지는?", placeholder: "달라지는 것들" },
      { n: 5, type: "short", label: "해체 전과 후, 결과물의 핵심이 어떻게 바뀌었나요? 한 줄로.", placeholder: "한 문장으로 압축" },
    ],
  },
  curie: {
    mentorId: "curie",
    intro:
      "퀴리는 남들이 무시한 방사선 현상을 4년간 파고들어 두 번의 노벨상을 받았습니다. 아무도 끝까지 들여다보지 않은 곳을 끝까지 보는 것, 그게 집요력입니다.",
    steps: [
      { n: 1, type: "long",  label: "지금 결과물에서 가장 이해가 안 되거나 해결이 안 된 부분 1개는?", placeholder: "구체적으로 적어보세요" },
      { n: 2, type: "list3", label: "그 문제가 해결되지 않는 이유 3가지를 써보세요.", placeholder: "솔직하게" },
      { n: 3, type: "long",  label: "3가지 이유 중 하나를 골라, 지금까지 시도해보지 않은 방법을 써보세요.", placeholder: "아직 해보지 않은 것" },
      { n: 4, type: "long",  label: "그 방법을 실제로 작게 시도해본다면 오늘 할 수 있는 가장 작은 실험은?", placeholder: "30분 안에 할 수 있는 것" },
      { n: 5, type: "short", label: "이 실험을 통해 알고 싶은 것을 한 문장으로 적어보세요.", placeholder: "가설 한 줄" },
    ],
  },
  gogh: {
    mentorId: "gogh",
    intro:
      "반 고흐는 밀밭의 불안을 소용돌이치는 붓질로, 방 안의 외로움을 빛바랜 색으로 번역했습니다. 감각과 감정을 언어·형태·구조로 바꾸는 것, 그게 번역력입니다.",
    steps: [
      { n: 1, type: "long",  label: "지금 결과물로 사람들이 무엇을 느끼길 바라나요? 감각·감정을 구체적으로 써보세요.", placeholder: "예) 안도감, 설렘, 강렬한 호기심" },
      { n: 2, type: "list3", label: "그 감각을 전달하는 데 지금 쓰인 요소(색·언어·구조·소리 등) 3가지는?", placeholder: "지금 쓰는 수단들" },
      { n: 3, type: "long",  label: "그 중 가장 약한 요소는? 어떻게 강화하면 감각이 더 잘 전달될까요?", placeholder: "약점과 개선 방향" },
      { n: 4, type: "long",  label: "다른 감각(시각→청각, 감정→구조 등)으로 번역하면 어떤 형태가 되나요?", placeholder: "감각 전환 실험" },
      { n: 5, type: "short", label: "이 결과물이 전달하는 감각을 단 한 단어로 표현한다면?", placeholder: "예) 온기" },
    ],
  },
};

/* ---------- 마인드 인바디 4지표 (결과 화면용) ---------- */
const MINDBODY_AXES = [
  { key: "connect",  label: "연결력",   description: "관계없는 분야를 잇는 힘" },
  { key: "observe",  label: "관찰력",   description: "작은 차이를 발견하는 힘" },
  { key: "simplify", label: "단순화력", description: "본질만 남기는 힘" },
  { key: "reverse",  label: "역발상력", description: "당연함을 뒤집는 힘" },
];

/* ---------- 생각 깊이 4지표 (LLM 채점) ---------- */
const DEPTH_AXES = [
  { key: "freshness",   label: "신선도", description: "흔하지 않은 시각인가" },
  { key: "concreteness", label: "구체도", description: "실행 가능한 수준까지 구체적인가" },
  { key: "connection",  label: "연결도", description: "다른 영역과 얼마나 연결되는가" },
  { key: "execution",   label: "실행도", description: "지금 바로 시도 가능한가" },
];
