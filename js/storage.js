/* =========================================================
   생각PT — storage.js
   localStorage 헬퍼 + 진단 채점 로직
   ⚠️ data.js 다음에 로드되어야 함 (STYLE_TO_MENTOR 의존)
   ========================================================= */

const SaengakStorage = {
  KEYS: {
    DIAG: "saengakpt_diag",
    SESSIONS: "saengakpt_sessions",
  },

  /* ---------- 진단 결과 ---------- */
  saveDiagnosis(payload) {
    try {
      const data = { ...payload, date: Date.now() };
      localStorage.setItem(this.KEYS.DIAG, JSON.stringify(data));
      return data;
    } catch (e) {
      console.error("[storage] saveDiagnosis fail", e);
      return null;
    }
  },

  getDiagnosis() {
    try {
      const raw = localStorage.getItem(this.KEYS.DIAG);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error("[storage] getDiagnosis fail", e);
      return null;
    }
  },

  hasDiagnosis() {
    return !!this.getDiagnosis();
  },

  /* ---------- 훈련 세션 (배열) ---------- */
  saveSession(session) {
    try {
      const list = this.getSessions();
      const item = {
        id: `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        date: Date.now(),
        ...session,
      };
      list.unshift(item); // 최신순
      localStorage.setItem(this.KEYS.SESSIONS, JSON.stringify(list));
      return item;
    } catch (e) {
      console.error("[storage] saveSession fail", e);
      return null;
    }
  },

  getSessions() {
    try {
      const raw = localStorage.getItem(this.KEYS.SESSIONS);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("[storage] getSessions fail", e);
      return [];
    }
  },

  /* ---------- 초기화 (디버깅용) ---------- */
  clearAll() {
    localStorage.removeItem(this.KEYS.DIAG);
    localStorage.removeItem(this.KEYS.SESSIONS);
  },
};

/* =========================================================
   진단 채점 로직
   - 입력: answers { Q1: 'b', Q2: 'd', ... }
   - 출력: { scores, topStyle, topMentor, ranking }
   ========================================================= */
const SaengakScoring = {
  /**
   * 진단 답변을 점수로 환산
   * @param {Object} answers  - { Q1: 'a', Q2: 'b', ... }  (displayId 기준)
   * @param {Array}  pickedQs - pickDiagnosisQuestions()가 반환한 문항 배열
   * @returns {Object} 채점 결과
   */
  score(answers, pickedQs) {
    const scores = { connect: 0, observe: 0, simplify: 0, reverse: 0, stable: 0 };

    pickedQs.forEach((q) => {
      const picked = answers[q.displayId];
      if (!picked) return;
      const option = q.options.find((o) => o.id === picked);
      if (!option || !option.style) return;
      scores[option.style] += 1;
    });

    // 창의적 스타일 4개만 비교해 topStyle 결정 (stable 제외)
    const creativeStyles = ["connect", "observe", "simplify", "reverse"];
    const ranking = STYLE_ORDER
      .filter(s => creativeStyles.includes(s))
      .slice()
      .sort((a, b) => {
        const diff = scores[b] - scores[a];
        if (diff !== 0) return diff;
        return creativeStyles.indexOf(a) - creativeStyles.indexOf(b);
      });

    const topStyle  = ranking[0];
    const topMentor = STYLE_TO_MENTOR[topStyle];

    // 안정지향 비율 (10문항 기준)
    const totalAnswered = pickedQs.filter(q => answers[q.displayId]).length;
    const stableRatio   = totalAnswered > 0 ? scores.stable / totalAnswered : 0;

    // 안정지향 플래그: 40% 이상이면 훈련 필요 신호
    const isStableDominant = stableRatio >= 0.4;

    return { scores, topStyle, topMentor, ranking, stableRatio, isStableDominant };
  },
};
