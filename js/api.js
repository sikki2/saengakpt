/* =========================================================
   생각PT — api.js
   LLM 호출 (Claude Haiku 4.5) + 규칙 기반 폴백 (B3 양방향)

   ⚠️ 의존: window.CONFIG (js/config.js — 사용자 직접 생성)
        CONFIG.ANTHROPIC_API_KEY 없거나 빈 문자열이면 자동으로 폴백 경로
   ⚠️ data.js (MENTORS, TRAINING_QUESTIONS) 이후에 로드되어야 함
   ========================================================= */

/* ---------- 한국어 불용어 (간이판) ---------- */
const SAENGAK_STOPWORDS = new Set([
  "은","는","이","가","을","를","의","도","만","에","에서","에게","와","과",
  "랑","으로","로","보다","처럼","같이","마저","조차","부터","까지",
  "그리고","그래서","하지만","그러나","또한","또는","그런","어떤","이런","저런",
  "이것","그것","저것","여기","거기","저기","이","그","저","내","나는","나의","내가",
  "너","너의","우리","우리의","것","수","거","듯","등","및",
  "있다","없다","되다","하다","이다","아니다",
]);

/* ---------- 토크나이저 (공통) ---------- */
function _tokenize(text) {
  if (!text) return [];
  return text
    .toString()
    .split(/[\s.,!?·;:\-—()「」『』『』"'\[\]{}<>·…/\\]+/)
    .map(t => t.replace(/[은는이가을를의도만에과와로은]+$/, "")) // 조사 꼬리 약하게 제거
    .filter(t => t.length > 1 && !SAENGAK_STOPWORDS.has(t));
}

/* ---------- 1~5 클램프 ---------- */
function _clamp1to5(n) {
  const v = Math.round(Number(n));
  if (!Number.isFinite(v)) return 3;
  if (v < 1) return 1;
  if (v > 5) return 5;
  return v;
}

/* ---------- JSON 응답 안전 파싱 ---------- */
function _extractJSON(text) {
  if (!text) return null;
  // ```json ... ``` 펜스가 있으면 안쪽만
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const cand = fence ? fence[1] : text;
  const s = cand.indexOf("{");
  const e = cand.lastIndexOf("}");
  if (s === -1 || e === -1 || e < s) return null;
  try {
    return JSON.parse(cand.slice(s, e + 1));
  } catch (err) {
    return null;
  }
}

/* ---------- CONFIG 접근 (const / window 양쪽 지원) ----------
   브라우저에서 top-level `const`는 window 객체에 안 붙는다.
   따라서 인계문서 §9-6의 `const CONFIG = {...}` 형태와
   README의 `window.CONFIG = {...}` 형태 둘 다 받아준다. */
function _getCfg() {
  if (typeof window !== "undefined" && window.CONFIG) return window.CONFIG;
  try {
    if (typeof CONFIG !== "undefined" && CONFIG) return CONFIG;
  } catch (e) { /* ReferenceError 무시 */ }
  return null;
}

/* ---------- Haiku 4.5 호출 (공통) ---------- */
async function _callHaiku(prompt, maxTokens) {
  const cfg = _getCfg();
  const apiKey = (cfg && cfg.ANTHROPIC_API_KEY) || "";
  if (!apiKey) throw new Error("NO_API_KEY");

  const model = (cfg && cfg.ANTHROPIC_MODEL) || "claude-haiku-4-5-20251001";

  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), 10000); // 10s 타임아웃

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      throw new Error(`HTTP_${res.status}: ${t.slice(0, 200)}`);
    }
    const data = await res.json();
    const text = data && data.content && data.content[0] && data.content[0].text;
    if (!text) throw new Error("EMPTY_RESPONSE");
    return text;
  } finally {
    clearTimeout(tid);
  }
}

/* =========================================================
   SaengakAPI — 외부 노출
   ========================================================= */
const SaengakAPI = {
  /**
   * 깊이 채점 (1~5 정수 4지표)
   * @param {Object} p
   * @param {string} p.mentorId
   * @param {Object} p.answers  { 1:'...', 2:'...', ..., 5:'...' }
   * @returns {Promise<{freshness, concreteness, connection, execution, mode}>}
   *   mode: 'llm' | 'fallback'
   */
  async scoreDepth({ mentorId, answers }) {
    // 1) API 키 없으면 즉시 폴백
    const cfg = _getCfg();
    if (!cfg || !cfg.ANTHROPIC_API_KEY) {
      return { ...this._fallbackScoreDepth({ mentorId, answers }), mode: "fallback" };
    }

    // 2) LLM 시도
    try {
      const mentor = MENTORS[mentorId];
      const qs = (TRAINING_QUESTIONS[mentorId] || {}).steps || [];
      const qaText = qs
        .map(
          (s) =>
            `Q${s.n}. ${s.label}\nA: ${(answers[s.n] || "(미입력)").toString().trim()}`
        )
        .join("\n\n");

      const prompt =
`당신은 창작 사고 훈련의 채점 전문가입니다.
사용자가 "${mentor.name}(${mentor.styleName})" 렌즈로 5단 질문에 답한 내용을 4지표로 채점합니다.

## 채점 기준 (각 1~5 정수)

**freshness (신선도)**
1 = AI가 바로 출력할 법한 일반적 답 / 클리셰
2 = 약간 개인적이나 여전히 흔한 시각
3 = 나름의 관점이 보이지만 특별하진 않음
4 = 눈에 띄는 시각 전환, 예상 밖 연결
5 = 독창적이고 해당 렌즈(${mentor.styleName})의 핵심을 정확히 드러냄

**concreteness (구체도)**
1 = 추상적 선언만 ("좋게 만들겠다")
2 = 방향은 있으나 숫자·이름·방법 없음
3 = 하나 이상의 구체적 요소 포함
4 = 수치·사례·단계적 방법 중 2개 이상
5 = 즉시 실행 가능한 수준의 구체성

**connection (연결도)**
1 = 주어진 영역 안에서만 사고
2 = 유사 분야 참고
3 = 다른 분야 사례 1개 이상 언급
4 = 2개 이상 영역을 의미 있게 연결
5 = 전혀 다른 영역들을 창의적으로 합성

**execution (실행도)**
1 = 아이디어 단계, 실행 언급 없음
2 = 실행 의지는 보이나 방법 불명
3 = 실행 방향 명시
4 = 오늘~이번주 안에 할 수 있는 첫 단계 명시
5 = 30분 내 시작 가능한 최소 단위 행동 명시

## Few-shot 예시

### 예시 A (다빈치·연결력 렌즈, 점수: freshness=4, concreteness=3, connection=5, execution=2)
Q1: 캠페인
Q2: 해양생물학, 재즈, 건축공학
Q3: 대위법(선율이 독립적으로 움직이며 합쳐진다), 장력과 압축, 생태계 먹이사슬
Q4: 각 팀원이 독립적 리듬을 유지하면서 전체 메시지가 하모니를 이루는 캠페인
Q5: 콘텐츠 5개가 각각 다른 감각(시각/청각/촉각/후각/감성)을 담당하지만, 소비자가 모두 경험하면 완전한 브랜드 스토리가 조립되는 구조
→ connection=5(해양·재즈·건축 3영역 합성), freshness=4(대위법 적용 신선), concreteness=3(방향은 있으나 실행 단계 미흡), execution=2(즉시 실행 방법 없음)

### 예시 B (잡스·단순화력 렌즈, 점수: freshness=2, concreteness=5, connection=2, execution=5)
Q1: 뉴스레터, 소개글, 이미지, CTA, 헤더
Q2: 소개글, 이미지, CTA
Q3: 헤더. 처음 3초 안에 구독자를 잡아야 하기 때문
Q4: 헤더 한 줄만 남기고 나머지는 '더 보기' 링크로 숨김
Q5: "당신의 3초를 삽니다"
→ concreteness=5(즉시 적용 가능 수준), execution=5(오늘 바로 실행 가능), freshness=2(단순화는 명확하지만 시각은 일반적), connection=2(외부 영역 연결 없음)

## 채점 대상

위인 렌즈: ${mentor.name}(${mentor.styleName})

${qaText}

## 출력 규칙
- JSON 한 줄만 출력. 다른 텍스트, 마크다운 펜스, 설명 절대 금지.
- 모든 값은 1 이상 5 이하의 정수.
- 형식: {"freshness":정수,"concreteness":정수,"connection":정수,"execution":정수}`;


      const text = await _callHaiku(prompt, 60);  // JSON 한 줄이므로 60으로 충분
      const parsed = _extractJSON(text);
      if (!parsed) throw new Error("PARSE_FAIL");

      return {
        freshness: _clamp1to5(parsed.freshness),
        concreteness: _clamp1to5(parsed.concreteness),
        connection: _clamp1to5(parsed.connection),
        execution: _clamp1to5(parsed.execution),
        mode: "llm",
      };
    } catch (e) {
      console.warn("[api.js] scoreDepth → 폴백 전환:", e.message);
      return { ...this._fallbackScoreDepth({ mentorId, answers }), mode: "fallback" };
    }
  },

  /**
   * AI 초안 vs 내 답변 1~2문장 비교 요약
   * @param {Object} p
   * @param {string} p.aiDraft
   * @param {string} p.userAnswer
   * @param {string} p.mentorId
   * @returns {Promise<{text: string|null, mode: 'llm'|'fallback'|'skip'}>}
   *   aiDraft 없으면 { text: null, mode: 'skip' }
   */
  async summarizeDiff({ aiDraft, userAnswer, mentorId }) {
    // 1) AI 초안 없으면 요약 생략 (result ④ 잠금 유지)
    if (!aiDraft || !aiDraft.trim()) {
      return { text: null, mode: "skip" };
    }

    // 2) API 키 없으면 폴백
    const cfg = _getCfg();
    if (!cfg || !cfg.ANTHROPIC_API_KEY) {
      return {
        text: this._fallbackSummarize({ aiDraft, userAnswer, mentorId }),
        mode: "fallback",
      };
    }

    // 3) LLM 시도
    try {
      const mentor = MENTORS[mentorId];

      // 위인 렌즈별 비교 포인트 힌트 (LLM이 차별점을 올바른 방향으로 포착하도록)
      const MENTOR_DIFF_HINT = {
        davinci:  "두 답의 '연결 범위'에 주목하세요. 얼마나 다른 분야를 끌어왔는가가 핵심 차이입니다.",
        edison:   "두 답의 '관찰 깊이'에 주목하세요. 어느 쪽이 디테일·사례를 더 파고들었는가가 핵심 차이입니다.",
        jobs:     "두 답의 '압축 수준'에 주목하세요. 어느 쪽이 더 많이 빼고 본질에 집중했는가가 핵심 차이입니다.",
        dyson:    "두 답의 '가정 전복 여부'에 주목하세요. 사용자 답이 얼마나 당연한 전제를 뒤집었는가가 핵심 차이입니다.",
        tesla:    "두 답의 '장면 선명도'에 주목하세요. 사용자 답이 얼마나 완성 장면을 구체적으로 그려냈는가가 핵심 차이입니다.",
        picasso:  "두 답의 '구조 해체 여부'에 주목하세요. 사용자 답이 기존 구조를 얼마나 분해하고 재배치했는가가 핵심 차이입니다.",
        curie:    "두 답의 '집요함'에 주목하세요. 사용자 답이 얼마나 문제의 근원을 끝까지 파고들었는가가 핵심 차이입니다.",
        gogh:     "두 답의 '감각 번역 여부'에 주목하세요. 사용자 답이 감각·감정을 얼마나 구체적 형태로 바꿨는가가 핵심 차이입니다.",
      };
      const hint = MENTOR_DIFF_HINT[mentorId] || MENTOR_DIFF_HINT.davinci;

      const prompt =
`당신은 창작 사고 훈련의 피드백 전문가입니다.
같은 주제에 대한 AI 초안과 사용자 답변의 차이를 한국어 1~2문장으로 요약합니다.

## 비교 포인트
${hint}

## Few-shot 예시 (형식 참고)

### 예시 1
AI 초안: "SNS 콘텐츠 전략을 다각도로 수립하고 타겟을 분석해 인게이지먼트를 높인다."
사용자 답: "퇴근길 지하철 5분 안에 끝낼 수 있는 '오늘의 한 컷' 시리즈. 매일 같은 시각 동일 위치 인증을 유도해 일상 루틴 안에 브랜드를 끼워넣는다."
요약: AI 초안은 방향만 제시했지만, 사용자의 답은 '5분·매일·같은 위치'라는 루틴 구조로 구체화해 행동 유도 메커니즘이 명확히 다릅니다.

### 예시 2
AI 초안: "사용자 경험을 개선하고 직관적인 인터페이스를 설계한다."
사용자 답: "로그인 화면의 비밀번호 입력란을 없애고 이메일 링크 하나로만 들어오게 만든다. 불필요한 단계는 제거한다."
요약: AI 초안이 방향성에 머문 반면, 사용자의 답은 '비밀번호 삭제'라는 단 하나의 해체 결정으로 핵심을 압축했습니다.

### 예시 3
AI 초안: "차별화된 브랜드 아이덴티티를 구축하고 일관된 메시지를 전달한다."
사용자 답: "우리 브랜드가 전달하려는 감각은 '첫 출근날 아침 냄새'. 모든 카피와 색상, 사진 톤을 그 감각에서 역산한다."
요약: AI 초안의 '일관성'이 추상적 원칙에 그쳤다면, 사용자의 답은 '첫 출근날 아침 냄새'라는 감각 언어를 축으로 모든 결정을 역산하는 구조를 만들었습니다.

## 비교 대상

위인 렌즈: ${mentor.name}(${mentor.styleName})

[AI 초안]
${aiDraft.trim()}

[사용자 답]
${userAnswer.trim()}

## 출력 규칙
- 한국어 1~2문장만 출력. 따옴표, 마크다운, 번호 없이 본문만.
- "AI 초안은 ~에 머물렀지만, 사용자의 답은 ~" 구조를 기본으로, 실제 내용을 구체적으로 담아 작성.
- 위인 렌즈(${mentor.styleName})의 관점에서 차이를 포착할 것.`;

      const text = await _callHaiku(prompt, 180);
      const cleaned = text.trim().replace(/^["'`]+|["'`]+$/g, "");
      if (!cleaned) throw new Error("EMPTY");
      return { text: cleaned, mode: "llm" };
    } catch (e) {
      console.warn("[api.js] summarizeDiff → 폴백 전환:", e.message);
      return {
        text: this._fallbackSummarize({ aiDraft, userAnswer, mentorId }),
        mode: "fallback",
      };
    }
  },

  /* ========== 규칙 기반 폴백 ========== */

  /**
   * 깊이 채점 폴백
   *  freshness   : 어휘 다양성 × 길이 보너스
   *  concreteness: 숫자·동사·고유명사 추정 + 길이 인수
   *  connection  : Q2/Q3의 \n으로 split된 항목 수 합산
   *  execution   : Q5의 실행 동사·시점 키워드 매칭
   */
  _fallbackScoreDepth({ mentorId, answers }) {
    const a = answers || {};
    const fullText = [1, 2, 3, 4, 5].map((n) => (a[n] || "").toString()).join(" ");
    const q5 = (a[5] || "").toString();

    // ① freshness
    const tokens = _tokenize(fullText);
    const uniq = new Set(tokens).size;
    const diversity = tokens.length > 0 ? uniq / tokens.length : 0;
    const lenBonus = Math.min(1, tokens.length / 30);
    const freshnessRaw = diversity * 4 + lenBonus + 0.5; // 0.5 ~ 5.5

    // ② concreteness
    const numbers = (fullText.match(/\d+/g) || []).length;
    const engCaps = (fullText.match(/[A-Z][A-Za-z]+/g) || []).length;
    const verbEndings = (fullText.match(
      /(한다|할 것|해야|하자|만든|만들|적용|시도|구체|개선|줄이|늘리|바꾸|넣어|뺐)/g
    ) || []).length;
    const lengthFactor = Math.min(1.5, fullText.length / 200);
    const concretenessRaw =
      1 + numbers * 0.5 + engCaps * 0.4 + verbEndings * 0.3 + lengthFactor;

    // ③ connection — Q2/Q3 항목 수 (list3/list5 입력은 \n으로 join되어 저장된다고 가정)
    const q2Lines = ((a[2] || "").toString().split(/\n+/).filter((s) => s.trim()).length);
    const q3Lines = ((a[3] || "").toString().split(/\n+/).filter((s) => s.trim()).length);
    // 잡스는 Q1이 list5 — 단순화 스타일이라 connection 기대치는 낮음 → 보정
    const isJobs = mentorId === "jobs";
    const distinctAreas = q2Lines + q3Lines;
    const connectionRaw = isJobs
      ? 1 + distinctAreas * 0.5
      : 1 + distinctAreas * 0.8;

    // ④ execution
    const actionHits = (q5.match(
      /(한다|할 것|할게|해보|해야|하겠|만들|시도|적용|실행|시작|돌입|진행|런칭|배포|올린다|올릴|찍어|쓰겠)/g
    ) || []).length;
    const timeHits = (q5.match(/(오늘|내일|이번주|다음주|월요일|화요일|수요일|첫|먼저|바로|즉시|당장|이번 달)/g) || []).length;
    const executionRaw = 1 + actionHits * 0.5 + timeHits * 0.7 + Math.min(1, q5.length / 100);

    return {
      freshness: _clamp1to5(freshnessRaw),
      concreteness: _clamp1to5(concretenessRaw),
      connection: _clamp1to5(connectionRaw),
      execution: _clamp1to5(executionRaw),
    };
  },

  /**
   * diff 요약 폴백 — 3단계 규칙
   *  1) userAnswer에만 있는 2글자+ 토큰 상위 2개 추출 → 있으면 그걸로 문장
   *  2) 길이만 차이나면 "더 구체적입니다"
   *  3) 둘 다 약하면 위인별 고정 문구
   */
  _fallbackSummarize({ aiDraft, userAnswer, mentorId }) {
    const userTokens = _tokenize(userAnswer);
    const aiTokenSet = new Set(_tokenize(aiDraft));

    // userAnswer에만 등장하는 토큰, 빈도순 (중복 제거)
    const onlyInUser = {};
    userTokens.forEach((t) => {
      if (!aiTokenSet.has(t) && t.length >= 2) {
        onlyInUser[t] = (onlyInUser[t] || 0) + 1;
      }
    });
    const ranked = Object.keys(onlyInUser)
      .sort((x, y) => onlyInUser[y] - onlyInUser[x])
      .slice(0, 2);

    const lenRatio = aiDraft.length > 0 ? userAnswer.length / aiDraft.length : 2;

    if (ranked.length >= 2 && lenRatio > 1.2) {
      return `AI 초안보다 답이 구체적이고, 특히 ‘${ranked[0]}’·‘${ranked[1]}’의 시각이 추가되어 결이 다릅니다.`;
    }
    if (ranked.length >= 2) {
      return `당신의 답에는 ‘${ranked[0]}’, ‘${ranked[1]}’처럼 AI 초안에 없는 시각이 들어 있습니다.`;
    }
    if (ranked.length === 1) {
      return `당신의 답에는 ‘${ranked[0]}’라는 시각이 AI 초안에 없이 새로 추가되어 있습니다.`;
    }
    if (lenRatio > 1.3) {
      return `AI 초안은 일반적인 수준에 머물렀지만, 당신의 답은 더 길고 구체적입니다.`;
    }

    const lensByMentor = {
      davinci:  "당신의 답에는 서로 다른 영역을 잇는 시도가 보입니다. AI 초안이 단일 영역에 머문 것과 달리, 연결의 범위가 확장되어 있습니다.",
      edison:   "당신의 답에는 디테일을 끝까지 파고든 흔적이 보입니다. AI 초안이 방향만 제시한 것에 비해, 구체적인 관찰 지점이 담겨 있습니다.",
      jobs:     "당신의 답에는 본질만 남기려는 압축의 시도가 보입니다. AI 초안이 여러 요소를 나열한 것과 달리, 하나의 핵심으로 좁혀진 구조입니다.",
      dyson:    "당신의 답에는 당연한 가정을 뒤집은 시각이 들어 있습니다. AI 초안이 기존 방식을 따른 것과 달리, 전제 자체를 의심하는 접근이 보입니다.",
      tesla:    "당신의 답에는 완성된 장면을 구체적으로 그려낸 흔적이 보입니다. AI 초안이 추상적 목표에 머문 것과 달리, 결과 장면이 선명하게 묘사되어 있습니다.",
      picasso:  "당신의 답에는 기존 구조를 해체하고 다시 배치한 시도가 보입니다. AI 초안이 관례적 순서를 따른 것과 달리, 구성 자체가 재조합되어 있습니다.",
      curie:    "당신의 답에는 문제의 근원을 끝까지 파고든 집요함이 보입니다. AI 초안이 표면적 해결안을 제시한 것과 달리, 원인 추적의 깊이가 다릅니다.",
      gogh:     "당신의 답에는 감각과 감정을 구체적 형태로 번역한 시도가 보입니다. AI 초안이 일반적 표현에 머문 것과 달리, 감각 언어로 치환된 결과물이 담겨 있습니다.",
    };
    return lensByMentor[mentorId] || lensByMentor.davinci;
  },
};
