/* =========================================================
   생각PT — icons.js  v2  캐리커처 스타일
   실존 인물의 iconic 특징을 과장한 오리지널 캐릭터 일러스트
   얼굴 비율 크게 · 특징 과장 · 굵은 선 · 위인 테마 컬러
   ========================================================= */
function getMentorIcon(id) {
  const icons = {

/* ── 다빈치 · 연결력 · 보라 ──────────────────────────────
   긴 흰 수염 + 두꺼운 눈썹 + 르네상스 로브 칼라              */
davinci:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#EDE9FE"/>
<!-- 긴 머리카락 좌 -->
<path d="M37 48 C24 62 22 82 26 100 C30 112 38 118 46 118" fill="#7C3AED" stroke="none"/>
<!-- 긴 머리카락 우 -->
<path d="M83 48 C96 62 98 82 94 100 C90 112 82 118 74 118" fill="#7C3AED" stroke="none"/>
<!-- 머리 상단 -->
<ellipse cx="60" cy="42" rx="23" ry="18" fill="#7C3AED"/>
<!-- 얼굴 -->
<ellipse cx="60" cy="62" rx="23" ry="26" fill="#DDD6FE"/>
<!-- 눈썹 (두껍고 강인) -->
<path d="M43 50 Q48 45 55 48" stroke="#3B0764" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M65 48 Q72 45 77 50" stroke="#3B0764" stroke-width="4" fill="none" stroke-linecap="round"/>
<!-- 눈 -->
<ellipse cx="50" cy="57" rx="5" ry="4.5" fill="#3B0764"/>
<ellipse cx="70" cy="57" rx="5" ry="4.5" fill="#3B0764"/>
<circle cx="52" cy="55.5" r="1.5" fill="white"/>
<circle cx="72" cy="55.5" r="1.5" fill="white"/>
<!-- 코 (길고 오뚝) -->
<path d="M58 64 L56 73 Q60 76 64 73 L62 64" fill="#C4B5FD" stroke="#7C3AED" stroke-width="1"/>
<!-- 긴 수염 (핵심 과장 포인트) -->
<path d="M44 74 Q50 70 60 72 Q70 70 76 74" stroke="#E9D5FF" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M42 77 Q46 82 60 88 Q74 82 78 77 Q76 96 60 100 Q44 96 42 77Z" fill="#C4B5FD" opacity="0.9"/>
<!-- 수염 줄기 디테일 -->
<line x1="55" y1="88" x2="52" y2="100" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round"/>
<line x1="60" y1="90" x2="60" y2="102" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round"/>
<line x1="65" y1="88" x2="68" y2="100" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round"/>
<!-- 르네상스 로브 칼라 -->
<path d="M26 118 Q44 108 60 110 Q76 108 94 118" stroke="#6D28D9" stroke-width="12" fill="none" stroke-linecap="round"/>
<line x1="60" y1="110" x2="60" y2="120" stroke="#6D28D9" stroke-width="12" stroke-linecap="round"/>
</svg>`,

/* ── 에디슨 · 관찰력 · 청록 ──────────────────────────────
   거대한 전구 + 크게 뜬 눈 + 넥타이                          */
edison:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#CCFBF1"/>
<!-- 빛나는 전구 (핵심 과장 포인트) -->
<circle cx="60" cy="18" r="13" fill="#FEF08A" stroke="#0D9488" stroke-width="2.5"/>
<ellipse cx="60" cy="18" rx="9" ry="9" fill="#FDE047" opacity="0.6"/>
<circle cx="55" cy="14" r="3" fill="white" opacity="0.5"/>
<rect x="54.5" y="30" width="11" height="5" rx="1.5" fill="#0D9488"/>
<rect x="56" y="34" width="8" height="3" rx="1" fill="#065F46"/>
<!-- 짧은 포마드 머리 -->
<path d="M37 52 Q37 33 60 30 Q83 33 83 52 Q77 44 60 43 Q43 44 37 52Z" fill="#0D9488"/>
<!-- 앞머리 자연스럽게 -->
<path d="M37 52 Q42 40 55 42 Q62 43 70 40 Q77 38 83 47" fill="#0D9488"/>
<!-- 얼굴 -->
<ellipse cx="60" cy="66" rx="23" ry="25" fill="#99F6E4"/>
<!-- 큰 눈 (관찰력 강조) -->
<ellipse cx="49" cy="59" rx="7" ry="6.5" fill="white" stroke="#0D9488" stroke-width="2"/>
<circle cx="49" cy="59" r="4.5" fill="#064E3B"/>
<circle cx="51" cy="57.5" r="1.5" fill="white"/>
<ellipse cx="71" cy="59" rx="7" ry="6.5" fill="white" stroke="#0D9488" stroke-width="2"/>
<circle cx="71" cy="59" r="4.5" fill="#064E3B"/>
<circle cx="73" cy="57.5" r="1.5" fill="white"/>
<!-- 눈썹 -->
<path d="M42 52 Q47 49 56 51" stroke="#065F46" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M64 51 Q73 49 78 52" stroke="#065F46" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<!-- 코 -->
<ellipse cx="60" cy="68" rx="3.5" ry="2.5" fill="#5EEAD4" opacity="0.7"/>
<!-- 만족스러운 미소 -->
<path d="M49 77 Q60 86 71 77" stroke="#0D9488" stroke-width="3" fill="none" stroke-linecap="round"/>
<!-- 넥타이 + 정장 -->
<path d="M30 118 Q42 104 55 100 L60 106 L65 100 Q78 104 90 118" fill="#0D9488"/>
<path d="M57 100 L60 106 L63 100 L62 118 L58 118Z" fill="#FDE047"/>
</svg>`,

/* ── 잡스 · 단순화력 · 슬레이트 ─────────────────────────
   검은 터틀넥 + 거대한 원형 안경 + 단정한 표정               */
jobs:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#F1F5F9"/>
<!-- 짧고 단정한 머리 -->
<path d="M37 52 Q37 30 60 28 Q83 30 83 52 Q77 44 60 43 Q43 44 37 52Z" fill="#1E293B"/>
<!-- 얼굴 -->
<ellipse cx="60" cy="65" rx="23" ry="26" fill="#CBD5E1"/>
<!-- 원형 안경 (핵심 과장 포인트 — 얼굴 절반 크기) -->
<circle cx="48" cy="62" r="11" fill="rgba(255,255,255,0.35)" stroke="#0F172A" stroke-width="3"/>
<circle cx="72" cy="62" r="11" fill="rgba(255,255,255,0.35)" stroke="#0F172A" stroke-width="3"/>
<!-- 안경 렌즈 반사광 -->
<path d="M41 55 Q44 52 48 54" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7"/>
<path d="M65 55 Q68 52 72 54" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7"/>
<!-- 안경 연결 코 브릿지 -->
<line x1="59" y1="62" x2="61" y2="62" stroke="#0F172A" stroke-width="3"/>
<!-- 안경 다리 -->
<line x1="26" y1="61" x2="37" y2="62" stroke="#0F172A" stroke-width="2.5"/>
<line x1="83" y1="62" x2="94" y2="61" stroke="#0F172A" stroke-width="2.5"/>
<!-- 안경 뒤 눈 -->
<circle cx="48" cy="62" r="6" fill="#1E293B"/>
<circle cx="72" cy="62" r="6" fill="#1E293B"/>
<circle cx="50" cy="60" r="1.8" fill="white"/>
<circle cx="74" cy="60" r="1.8" fill="white"/>
<!-- 코 -->
<path d="M57 70 Q60 74 63 70" stroke="#64748B" stroke-width="2" fill="none" stroke-linecap="round"/>
<!-- 입 (굳은 표정) -->
<line x1="51" y1="79" x2="69" y2="79" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
<!-- 검은 터틀넥 (핵심 포인트) -->
<path d="M28 120 Q30 100 46 96 L50 94 Q54 92 60 92 Q66 92 70 94 L74 96 Q90 100 92 120Z" fill="#0F172A"/>
<!-- 터틀넥 목 부분 -->
<rect x="48" y="88" width="24" height="10" rx="6" fill="#0F172A"/>
</svg>`,

/* ── 다이슨 · 역발상력 · 핑크 ────────────────────────────
   호기심 넘치는 표정 + 거대한 물음표 + 청바지               */
dyson:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#FCE7F3"/>
<!-- 배경 물음표 (핵심 포인트) -->
<text x="82" y="42" font-size="36" fill="#F9A8D4" font-family="Georgia,serif" font-weight="900">?</text>
<!-- 앞머리 넘긴 머리 -->
<path d="M37 52 Q37 32 60 30 Q83 32 83 52 Q77 44 60 43 Q43 44 37 52Z" fill="#BE185D"/>
<path d="M37 52 Q40 36 58 40 Q65 41 72 36 Q79 32 83 42" fill="#BE185D"/>
<!-- 앞머리 한쪽으로 넘김 -->
<path d="M37 50 Q42 38 56 40 Q64 41 68 36" stroke="#9D174D" stroke-width="3" fill="none" stroke-linecap="round"/>
<!-- 얼굴 -->
<ellipse cx="60" cy="65" rx="23" ry="25" fill="#FBCFE8"/>
<!-- 눈썹 (한쪽 올라감 — 호기심) -->
<path d="M43 54 Q49 51 56 53" stroke="#9D174D" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M64 51 Q71 53 76 57" stroke="#9D174D" stroke-width="3" fill="none" stroke-linecap="round"/>
<!-- 눈 -->
<ellipse cx="49" cy="60" rx="6" ry="5.5" fill="white" stroke="#EC4899" stroke-width="1.5"/>
<circle cx="49" cy="60" r="4" fill="#831843"/>
<circle cx="50.5" cy="58.5" r="1.5" fill="white"/>
<ellipse cx="71" cy="60" rx="6" ry="5.5" fill="white" stroke="#EC4899" stroke-width="1.5"/>
<circle cx="71" cy="60" r="4" fill="#831843"/>
<circle cx="72.5" cy="58.5" r="1.5" fill="white"/>
<!-- 코 -->
<circle cx="60" cy="69" r="3" fill="#F9A8D4" opacity="0.8"/>
<!-- 활짝 웃는 표정 -->
<path d="M49 77 Q60 87 71 77" stroke="#BE185D" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M49 77 Q60 87 71 77" stroke="none" fill="#F9A8D4" opacity="0.3"/>
<!-- 청바지 + 캐주얼 상의 -->
<path d="M28 120 Q36 102 54 98 L60 103 L66 98 Q84 102 92 120Z" fill="#EC4899"/>
<path d="M54 98 L60 103 L66 98 L64 110 L56 110Z" fill="white"/>
<rect x="40" y="108" width="40" height="12" rx="2" fill="#1D4ED8"/>
<line x1="40" y1="112" x2="80" y2="112" stroke="#2563EB" stroke-width="1"/>
</svg>`,

/* ── 테슬라 · 시각화력 · 블루 ────────────────────────────
   얇고 날카로운 콧수염 + 정장 + 번개                         */
tesla:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#DBEAFE"/>
<!-- 번개 (배경 포인트) -->
<path d="M88 14 L79 36 L86 36 L74 60 L100 32 L92 32 Z" fill="#93C5FD"/>
<!-- 단정한 뒤로 넘긴 머리 -->
<path d="M37 52 Q37 30 60 28 Q83 30 83 52 Q77 44 60 43 Q43 44 37 52Z" fill="#1D4ED8"/>
<!-- 얼굴 (날카로운 인상) -->
<path d="M37 52 C35 68 38 80 42 86 Q50 96 60 96 Q70 96 78 86 C82 80 85 68 83 52 L60 50Z" fill="#BFDBFE"/>
<!-- 날카로운 눈썹 -->
<path d="M42 58 Q48 53 56 56" stroke="#1E3A8A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M64 56 Q72 53 78 58" stroke="#1E3A8A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<!-- 깊고 날카로운 눈 -->
<ellipse cx="49" cy="64" rx="6" ry="5" fill="#1E3A8A"/>
<ellipse cx="71" cy="64" rx="6" ry="5" fill="#1E3A8A"/>
<circle cx="51" cy="62.5" r="1.5" fill="white"/>
<circle cx="73" cy="62.5" r="1.5" fill="white"/>
<!-- 오뚝한 코 -->
<path d="M59 68 L57 77 Q60 80 63 77 L61 68" fill="#93C5FD" stroke="#3B82F6" stroke-width="1"/>
<!-- 얇고 날카로운 콧수염 (핵심 포인트) -->
<path d="M48 81 Q53 78 60 79.5 Q67 78 72 81" stroke="#1E3A8A" stroke-width="3" fill="none" stroke-linecap="round"/>
<!-- 굳게 다문 입 -->
<line x1="51" y1="86" x2="69" y2="86" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/>
<!-- 정장 + 타이 -->
<path d="M26 120 Q34 100 52 96 L60 102 L68 96 Q86 100 94 120Z" fill="#1D4ED8"/>
<path d="M57 96 L60 104 L63 96 L61.5 120 L58.5 120Z" fill="#EF4444"/>
<path d="M58.5 96 L57 96 L56 88 L60 92 L64 88 L63 96 L61.5 96" fill="white"/>
</svg>`,

/* ── 피카소 · 해체력 · 오렌지 ───────────────────────────
   강렬하고 큰 눈 + 팔레트 + 줄무늬 티셔츠                   */
picasso:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#FFF7ED"/>
<!-- 팔레트 (배경) -->
<ellipse cx="92" cy="28" rx="14" ry="12" fill="#FED7AA" stroke="#EA580C" stroke-width="2"/>
<circle cx="87" cy="22" r="3.5" fill="#EF4444"/>
<circle cx="93" cy="19" r="3.5" fill="#3B82F6"/>
<circle cx="98" cy="24" r="3.5" fill="#22C55E"/>
<circle cx="97" cy="32" r="3.5" fill="#F59E0B"/>
<circle cx="88" cy="32" r="4" fill="#A21CAF"/>
<!-- 짧고 굵은 머리 -->
<path d="M37 52 Q37 30 60 28 Q83 30 83 52 Q77 44 60 43 Q43 44 37 52Z" fill="#EA580C"/>
<!-- 얼굴 -->
<ellipse cx="60" cy="65" rx="23" ry="25" fill="#FED7AA"/>
<!-- 강렬한 눈썹 (모여드는) -->
<path d="M42 56 Q48 51 57 53" stroke="#7C2D12" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M63 53 Q72 51 78 56" stroke="#7C2D12" stroke-width="4" fill="none" stroke-linecap="round"/>
<!-- 크고 강렬한 눈 (핵심 포인트) -->
<ellipse cx="49" cy="62" rx="7.5" ry="7" fill="white" stroke="#EA580C" stroke-width="2"/>
<circle cx="49" cy="62" r="5" fill="#431407"/>
<circle cx="51" cy="60" r="1.8" fill="white"/>
<ellipse cx="71" cy="62" rx="7.5" ry="7" fill="white" stroke="#EA580C" stroke-width="2"/>
<circle cx="71" cy="62" r="5" fill="#431407"/>
<circle cx="73" cy="60" r="1.8" fill="white"/>
<!-- 삐딱한 코 (피카소 특유) -->
<path d="M57 68 L54 76 L58 74 L62 77 L65 72 L62 68" fill="#FDBA74" stroke="#EA580C" stroke-width="1.5" stroke-linejoin="round"/>
<!-- 굳은 입 -->
<path d="M50 83 Q55 80 60 82 Q65 80 70 83" stroke="#C2410C" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<!-- 줄무늬 티셔츠 -->
<path d="M28 120 Q38 100 55 96 L60 101 L65 96 Q82 100 92 120Z" fill="#F97316"/>
<line x1="28" y1="106" x2="92" y2="106" stroke="white" stroke-width="3.5"/>
<line x1="30" y1="113" x2="90" y2="113" stroke="white" stroke-width="3.5"/>
</svg>`,

/* ── 퀴리 · 집요력 · 에메랄드 ──────────────────────────
   단정한 업스타일 + 플라스크 + 실험복                        */
curie:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#D1FAE5"/>
<!-- 방사성 플라스크 (배경) -->
<path d="M84 18 L84 30 L91 44 Q97 52 92 60 Q87 68 80 68 Q73 68 68 60 Q63 52 69 44 L76 30 L76 18Z" fill="#A7F3D0" stroke="#059669" stroke-width="2.5"/>
<line x1="74" y1="22" x2="86" y2="22" stroke="#059669" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="80" cy="54" rx="7" ry="5" fill="#34D399" opacity="0.5"/>
<circle cx="80" cy="54" r="3" fill="#10B981"/>
<!-- 업스타일 머리 (핵심 포인트) -->
<ellipse cx="60" cy="33" rx="16" ry="11" fill="#065F46"/>
<ellipse cx="60" cy="36" rx="11" ry="8" fill="#059669"/>
<!-- 상단 쪽머리 번 -->
<circle cx="60" cy="26" r="8" fill="#065F46"/>
<!-- 머리핀 -->
<line x1="54" y1="26" x2="66" y2="26" stroke="#34D399" stroke-width="2.5" stroke-linecap="round"/>
<!-- 양 옆 머리 -->
<path d="M37 54 Q37 34 60 32 Q83 34 83 54 Q77 46 60 45 Q43 46 37 54Z" fill="#065F46"/>
<!-- 얼굴 -->
<ellipse cx="60" cy="68" rx="22" ry="25" fill="#A7F3D0"/>
<!-- 지적인 눈썹 -->
<path d="M44 57 Q50 54 57 56" stroke="#064E3B" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M63 56 Q70 54 76 57" stroke="#064E3B" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<!-- 집중하는 눈 -->
<ellipse cx="49" cy="63" rx="6.5" ry="6" fill="white" stroke="#059669" stroke-width="2"/>
<circle cx="49" cy="63" r="4" fill="#064E3B"/>
<circle cx="51" cy="61.5" r="1.3" fill="white"/>
<ellipse cx="71" cy="63" rx="6.5" ry="6" fill="white" stroke="#059669" stroke-width="2"/>
<circle cx="71" cy="63" r="4" fill="#064E3B"/>
<circle cx="73" cy="61.5" r="1.3" fill="white"/>
<!-- 코 -->
<path d="M57 70 Q60 74 63 70" stroke="#059669" stroke-width="2" fill="none" stroke-linecap="round"/>
<!-- 입 (집중한 표정) -->
<path d="M51 80 Q60 84 69 80" stroke="#059669" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<!-- 실험복 -->
<path d="M28 120 Q36 100 54 96 L60 101 L66 96 Q84 100 92 120Z" fill="#059669"/>
<path d="M54 96 L60 101 L66 96 L64 116 L56 116Z" fill="white"/>
<rect x="52" y="104" width="4" height="4" rx="1" fill="#34D399"/>
</svg>`,

/* ── 반 고흐 · 번역력 · 레드 ────────────────────────────
   밀짚모자 + 붕대 귀 + 빨간 수염 + 소용돌이 배경              */
gogh:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<circle cx="60" cy="60" r="58" fill="#FEE2E2"/>
<!-- 소용돌이 배경 -->
<path d="M10 38 Q16 26 28 32 Q18 42 26 50 Q36 36 48 44 Q38 56 46 62" fill="none" stroke="#FCA5A5" stroke-width="2.5" stroke-linecap="round"/>
<path d="M8 55 Q14 44 24 49 Q16 58 23 64" fill="none" stroke="#FCA5A5" stroke-width="2" stroke-linecap="round"/>
<!-- 밀짚모자 챙 (과장되게 크게) -->
<ellipse cx="60" cy="37" rx="34" ry="10" fill="#B45309"/>
<ellipse cx="60" cy="37" rx="32" ry="8" fill="#D97706"/>
<!-- 밀짚모자 상단 -->
<path d="M30 37 Q32 14 60 12 Q88 14 90 37Z" fill="#F59E0B"/>
<!-- 모자 리본 -->
<rect x="30" y="31" width="60" height="8" rx="2" fill="#92400E"/>
<line x1="30" y1="35" x2="90" y2="35" stroke="#78350F" stroke-width="1.5" opacity="0.6"/>
<!-- 얼굴 -->
<ellipse cx="60" cy="68" rx="22" ry="24" fill="#FECACA"/>
<!-- 붕대 감긴 오른쪽 귀 (핵심 포인트) -->
<ellipse cx="83" cy="66" rx="9" ry="11" fill="white" stroke="#DC2626" stroke-width="2"/>
<line x1="77" y1="59" x2="89" y2="59" stroke="#EF4444" stroke-width="2.5"/>
<line x1="76" y1="64" x2="89" y2="64" stroke="#EF4444" stroke-width="2.5"/>
<line x1="76" y1="69" x2="89" y2="69" stroke="#EF4444" stroke-width="2.5"/>
<line x1="77" y1="74" x2="89" y2="74" stroke="#EF4444" stroke-width="2.5"/>
<!-- 강렬한 눈썹 -->
<path d="M43 59 Q49 54 57 57" stroke="#7F1D1D" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M64 57 Q70 54 74 59" stroke="#7F1D1D" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<!-- 강렬하고 슬픈 눈 -->
<ellipse cx="49" cy="65" rx="6.5" ry="6" fill="white" stroke="#DC2626" stroke-width="1.5"/>
<circle cx="49" cy="65" r="4.5" fill="#450A0A"/>
<circle cx="51" cy="63.5" r="1.5" fill="white"/>
<ellipse cx="68" cy="65" rx="6.5" ry="6" fill="white" stroke="#DC2626" stroke-width="1.5"/>
<circle cx="68" cy="65" r="4.5" fill="#450A0A"/>
<circle cx="70" cy="63.5" r="1.5" fill="white"/>
<!-- 코 -->
<path d="M57 70 Q60 74 63 70" stroke="#DC2626" stroke-width="2" fill="none" stroke-linecap="round"/>
<!-- 빨간 수염 (핵심 과장 포인트) -->
<path d="M45 77 Q50 73 60 75 Q70 73 75 77" stroke="#EF4444" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M43 80 Q48 85 60 88 Q72 85 77 80 Q74 94 60 96 Q46 94 43 80Z" fill="#EF4444" opacity="0.85"/>
<!-- 구레나룻 -->
<path d="M37 61 C34 70 35 78 37 84" stroke="#EF4444" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.75"/>
<!-- 화가 블라우스 -->
<path d="M28 120 Q36 102 54 98 L60 103 L66 98 Q84 102 92 120Z" fill="#DC2626"/>
<path d="M54 98 L60 103 L66 98 L64 114 L56 114Z" fill="white"/>
</svg>`,

  }; // end icons
  return icons[id] || icons.jobs;
}
