// 8단계(A1.1~B2.2) 글 난이도 재기 + 프롬프트 만들기
// 지수소스/분석/cefr.py · remeasure8.py(new2) · check8.py 를 그대로 옮김. 숫자가 같아야 함(test-level8.js로 검사).
const L8 = (() => {
  const D = L8D;
  const VOC = new Map();
  Object.entries(D.voc).forEach(([g, ws]) => ws.split(" ").forEach(w => VOC.set(w, +g)));
  const EXC = new Set(D.exc), KEEP = new Set(D.keep);
  const IRR = {};
  if (typeof IRR_TXT !== "undefined") IRR_TXT.split("|").forEach(p => {
    const k = p.indexOf(":"); if (k < 0) return;
    const b = p.slice(k + 1).trim(); p.slice(0, k).split(",").forEach(x => IRR[x.trim()] = b);
  });
  const BASIC = new Set("can't won't shan't am is are was were be been being has had having did does done doing me him her us them my your his its our their mine yours hers ours theirs this that these those an cannot n't 'm 're 've 'll 'd 's can could will would shall should may might must i he she it we they you who whom whose which what".split(" "));
  const NUM = /^(january|february|march|april|may|june|july|august|september|october|november|december|(mon|tues|wednes|thurs|fri|satur|sun)day|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(thir|four|fif|six|seven|eigh|nine)teen|(twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|thousand|million|billion)(s|th)?$/;
  const SUF = [["ies", ["y"]], ["ied", ["y"]], ["ier", ["y"]], ["iest", ["y"]], ["ing", ["", "e"]], ["ed", ["", "e"]], ["es", ["", "e"]], ["s", [""]], ["er", ["", "e"]], ["est", ["", "e"]]];
  const DER = [["ily", ["y"]], ["ly", ["", "le"]], ["ness", [""]], ["er", ["", "e"]], ["or", ["e", ""]], ["ment", [""]], ["ful", [""]], ["less", [""]], ["able", ["", "e"]], ["al", ["", "e"]], ["ity", ["", "e"]], ["ion", ["", "e"]]];
  const PRE = ["un", "in", "im", "dis", "re", "non", "over", "under", "mis"];
  const has = w => VOC.has(w);
  function levOld(w) {
    w = w.toLowerCase().replace(/’/g, "'");
    if (has(w)) {
      const c = [VOC.get(w)];
      if (IRR[w] !== undefined && has(IRR[w])) c.push(VOC.get(IRR[w]));
      if (w.endsWith("s") && w.length > 4 && !w.endsWith("ss") && has(w.slice(0, -1))) c.push(VOC.get(w.slice(0, -1)));
      return Math.min(...c);
    }
    if (BASIC.has(w) || NUM.test(w)) return 1;
    w = w.replace(/('s|'re|'ve|'ll|'d|'m|n't|s'|')$/, "");
    if (has(w)) return VOC.get(w);
    if (BASIC.has(w) || w.length < 2) return 1;
    if (IRR[w] !== undefined && has(IRR[w])) return VOC.get(IRR[w]);
    const c = [];
    for (const [s, ad] of SUF) {
      if (w.endsWith(s) && w.length - s.length >= 2) {
        const b = w.slice(0, -s.length);
        const alts = ad.slice(); if (!(b.length < 2 || b[b.length - 1] !== b[b.length - 2])) alts.push(null);
        for (const a of alts) { const x = a === null ? b.slice(0, -1) : b + a; if (has(x)) c.push(VOC.get(x)); }
      }
    }
    if (c.length) return Math.min(...c);
    if (w.includes("-")) { const p = w.split("-").filter(Boolean).map(lev); return p.length ? Math.max(...p) : 5; }
    for (const [s, ad] of DER) {
      if (w.endsWith(s) && w.length - s.length >= 3) for (const a of ad) { const x = w.slice(0, -s.length) + a; if (has(x)) c.push(Math.min(5, VOC.get(x) + 1)); }
    }
    for (const p of PRE) if (w.startsWith(p) && has(w.slice(p.length))) c.push(Math.min(5, VOC.get(w.slice(p.length)) + 1));
    return c.length ? Math.min(...c) : 5;
  }
  // -ing/-ed 형태가 따로 실린 단어(moving 등)는 원형 동사 등급과 비교해 쉬운 쪽
  function lev(w0) {
    if (KEEP.has(w0.toLowerCase())) return levOld(w0);
    let r = levOld(w0); const w = w0.toLowerCase();
    if (has(w) && !EXC.has(w)) for (const s of ["ing", "ed"]) {
      if (w.endsWith(s) && w.length > s.length + 2) {
        const b = w.slice(0, -s.length);
        for (const x of [b, b + "e", b[b.length - 1] === b[b.length - 2] ? b.slice(0, -1) : b]) if (has(x)) r = Math.min(r, VOC.get(x));
      }
    }
    return r;
  }
  const words = s => String(s).match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || [];
  const syl = w => Math.max(1, (w.toLowerCase().replace(/(?<=[^laeiouy])es$|(?<=[^dt])ed$|(?<=[^l])e$/, "").match(/[aeiouy]+/g) || []).length);
  function levels(s) {
    const out = [];
    words(s).forEach((w, i) => { const l = lev(w); if (l === 5 && /^[A-Z]/.test(w) && (i > 0 || w.length < 12)) return; out.push(l); });
    return out.length ? out : [1];
  }
  const cnt = (L, re) => (L.match(re) || []).length;
  function feat(s) {
    const W = words(s), n = Math.max(1, W.length), L = String(s).toLowerCase(), v = levels(s), m = v.length;
    const top = v.slice().sort((a, b) => a - b).slice(-2);
    return [Math.log(n),
      Math.sqrt(cnt(L, /\b(because|although|though|while|when|whenever|if|unless|until|since|whether|whereas|that|who|whom|whose|which|what|how|why|where|whoever|whatever)\b/g)),
      Math.sqrt(cnt(L, /\b\w{3,}(?:tion|sion|ment|ness|ity|ance|ence|ship|ism|acy)s?\b/g)),
      Math.sqrt(cnt(L, /\b(of|in|on|at|by|for|with|from|into|through|between|among|under|over|against|within|without|about)\b/g)),
      Math.sqrt(cnt(L, /\b(?:is|are|was|were|be|been|being)\b(?: \w+ly)? \w+(?:ed|en|wn)\b/g)),
      Math.sqrt(cnt(L, /\bto (?!the\b|a\b|an\b|my\b|your\b|his\b|her\b|our\b|their\b|this\b|that\b|it\b|you\b|us\b)[a-z]+/g)),
      Math.sqrt(cnt(L, /(?:^|[,;] ?)\w+ing\b/g) + cnt(L, /\b[a-z]+s? (?:[a-z]+ing|[a-z]+ed) (?:by|with|from|in|of)\b/g)),
      Math.sqrt(cnt(L, /\b(?:and|or)\b/g) + cnt(L, /[,;:—―]/g)),
      W.filter(w => syl(w) >= 3).length / n,
      ...[2, 3, 4, 5].map(k => v.filter(x => x === k).length / m),
      top.reduce((a, b) => a + b, 0) / top.length, v.reduce((a, b) => a + b, 0) / m];
  }
  const pred = s => feat(s).reduce((a, f, i) => a + (f - D.mu[i]) / D.sd[i] * D.b[i + 1], D.b[0]);
  const band = name => D.bands.find(b => b.name === name);
  function bandOf(x) {
    if (x < D.bands[0].lo) return D.bands[0].name;
    const b = D.bands.find(b => b.lo <= x && x < b.hi);
    return b ? b.name : "B2.2+";
  }
  function forms(w) {
    const c = new Set([w, IRR[w] !== undefined ? IRR[w] : w]);
    for (const [s, ad] of SUF) if (w.endsWith(s)) {
      const r = w.slice(0, -s.length); ad.forEach(a => c.add(r + a));
      if (r.length > 2 && r[r.length - 1] === r[r.length - 2]) c.add(r.slice(0, -1));
    }
    return c;
  }
  // 글 재기: sents = 영어 문장 배열, lv = 목표 단계, list = 프롬프트에 준 단어(없으면 그 등급 단어 전체)
  function measure(sents, lv, list) {
    const B = band(lv), S = sents.map(s => String(s).trim()).filter(Boolean);
    const per = S.map((s, i) => { const n = words(s).length, p = B.plan[i]; return { s, n, p: pred(s), plan: p || null, ok: !!p && p[0] <= n && n <= p[1] }; });
    const x = per.reduce((a, r) => a + r.p, 0) / Math.max(1, per.length);
    const W = S.flatMap(s => words(s).map(w => w.toLowerCase()));
    const WF = new Set(); W.forEach(w => forms(w).forEach(f => WF.add(f)));
    const L = list && list.length ? list : (D.pool[B.g] || "").split(" ").filter(Boolean);
    const used = L.filter(w => WF.has(w));
    const hard = [...new Set(S.flatMap(s => words(s).filter((w, i) => lev(w) > B.g && !(/^[A-Z]/.test(w) && i > 0)).map(w => w.toLowerCase())))];
    const got = bandOf(x), names = D.bands.map(b => b.name);
    const diff = got === "B2.2+" ? names.length - names.indexOf(lv) : names.indexOf(got) - names.indexOf(lv);
    return { x, got, diff, ok: diff === 0, per, used, unused: L.filter(w => !WF.has(w)), need: B.need, hard, up: B.up, nOk: per.filter(r => r.ok).length, N: B.n, nSent: S.length };
  }
  function sample(a, k) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k); }
  // 새 지문 계획: 단어·구문 위치는 매번 무작위
  function plan(lv) {
    const B = band(lv), N = B.n;
    const pool = B.g > 1 ? (D.pool[B.g] || "").split(" ") : [];
    const ws = B.g > 1 ? sample(pool, Math.max(30, B.need * 4)).sort() : [];
    const slots = sample([...Array(N - 2).keys()].map(i => i + 1), B.str.length).sort((a, b) => a - b);
    const slot = {}; slots.forEach((s, i) => slot[s] = B.str[i]);
    return { lv, words: ws, slot };
  }
  function passagePart(P, topic) {
    const B = band(P.lv), N = B.n, lvl = P.lv.slice(0, 2);
    const S = B.plan.map(([a, c], i) => `S${i + 1} | ${a}-${c} words | ${D.role[N === 8 || i < 6 ? i : 7]}` + (P.slot[i] ? ` | must contain: ${P.slot[i]}` : "")).join("\n");
    const style = P.lv[0] === "A" ? "middle school textbook" : lvl === "B1" ? "high school textbook" : "college entrance reading test";
    const vocab = B.g === 1 ? "Use simple, everyday words only." :
      `Use AT LEAST ${B.need} of these ${lvl} words. Choose only words that fit the topic naturally; never bend the topic to fit a word. You may change their form:\n${P.words.join(", ")}`;
    return `Write ONE new, original English reading passage in the style of a ${style}. The difficulty must be CEFR ${lvl} (${P.lv.endsWith(".1") ? "lower" : "upper"} half). Do NOT make it easier or harder.

[TOPIC] ${topic}
Choose your own specific, interesting angle.

[SENTENCE PLAN] Exactly ${N} sentences in this order.
Count the words of every sentence. A sentence shorter than its range is as wrong as one that is too long.
${S}
Sentences without a required structure are free. Never force a structure that sounds unnatural.

[VOCABULARY]
${vocab}
At most ${B.up} words in the passage may be harder than ${lvl}.

[LOGIC] One main idea. Each sentence must follow from the one before it. Do not invent studies, numbers, or experts.

[SELF-CHECK] Before answering, silently count the words of each sentence and check every condition. Rewrite until all hold.`;
  }
  // 수정 프롬프트: 길이가 틀린 문장이 있으면 길이부터, 길이가 맞으면 가장 쉬운(어려운) 문장의 단어를 바꾸게
  // spec = 답 형식(JSON). 새 대화에서도 고칠 수 있게 글 전체를 넣음
  function fixPrompt(m, lv, spec) {
    const B = band(lv), lvl = lv.slice(0, 2), easy = m.diff < 0, half = lv.endsWith(".1") ? "lower" : "upper";
    const head = `A program measured the passage below. It is too ${easy ? "EASY" : "DIFFICULT"} for CEFR ${lvl} (${half} half).`;
    const tail = `After revising, use the revised passage (its sentences in order) as "sentences" and build every other field from it.\n\n${spec || "Reply with the revised passage only, one sentence per line."}`;
    const keepW = m.used.length ? `\nDo NOT remove these words: ${m.used.join(", ")}.` : "";
    const lenBad = m.per.some(r => !r.ok) || m.nSent !== m.N;
    if (lenBad) {
      const lines = m.per.map((r, i) => {
        let q = "OK. Change it only if you must.";
        if (!r.plan) q = `Extra sentence: the passage must have exactly ${m.N} sentences. Merge it into another sentence.`;
        else if (r.n < r.plan[0]) q = `has ${r.n} words; must have ${r.plan[0]}-${r.plan[1]}. Add ${r.plan[0] - r.n + 1} to ${r.plan[1] - r.n} words of concrete detail.`;
        else if (r.n > r.plan[1]) q = `has ${r.n} words; must have ${r.plan[0]}-${r.plan[1]}. Cut ${r.n - r.plan[1]} to ${r.n - r.plan[0]} words.`;
        return `S${i + 1} | ${r.s}\n   -> ${q}`;
      }).join("\n") + (m.nSent < m.N ? `\nThe passage has only ${m.nSent} sentences; it must have exactly ${m.N}. Add the missing sentences in the right places.` : "");
      let voc = "";
      if (easy && m.used.length < m.need && m.unused.length) voc = `\n[VOCABULARY]\nAlso bring in AT LEAST ${m.need - m.used.length} more of these ${lvl} words where they fit the meaning (you may replace a simpler word):\n${m.unused.join(", ")}\n`;
      if (!easy && m.hard.length > m.up) voc = `\n[VOCABULARY]\nReplace most of these words with simpler ${lvl} words: ${m.hard.join(", ")}\n`;
      return `${head} Revise it so that every problem is fixed.

[PASSAGE AND PROBLEMS]
${lines}
${voc}
[RULES]
Keep the same topic and the same main idea. Keep the grammar structures that are already there.${keepW}
${easy ? "Make sentences longer with new, specific information, not with empty words or repetition." : "Make sentences shorter by removing less important details, not by cutting the main ideas."}
Each sentence must follow naturally from the one before it. Do not invent studies, numbers, or experts.
Count the words of every sentence again before answering.

${tail}`;
    }
    const pick = m.per.map((r, i) => ({ i, p: r.p })).sort((a, b) => easy ? a.p - b.p : b.p - a.p).slice(0, 4).map(o => o.i).sort((a, b) => a - b);
    const names = pick.map(i => "S" + (i + 1)).join(", ");
    const keep = m.per.map((_, i) => i).filter(i => !pick.includes(i)).map(i => "S" + (i + 1)).join(", ");
    const ex = (m.unused.length ? m.unused : (D.pool[B.g] || "").split(" ")).slice(0, 15).join(", ");
    return `${head} The length of each sentence is already correct. The ${easy ? "easiest" : "hardest"} sentences are ${names}.

[PASSAGE]
${m.per.map((r, i) => `S${i + 1} | ${r.s}`).join("\n")}

Revise ONLY these ${pick.length} sentences:
${easy ? `- Replace two or three everyday words in each with more precise ${lvl}-level words or phrases (for example: ${ex}, or any other ${lvl} word that fits).` : `- Replace the hardest words in each with simpler, more common ${lvl}-level words, and make any very complex grammar a little simpler.`}
- Keep each sentence's word count within 2 words of its current length.
- Keep the meaning, the logic, and the grammar structures already there.${keepW}
Copy ${keep} exactly as they are.
${easy ? "Do not use rare or academic words that a strong high school student would not know." : ""}

${tail}`;
  }
  return { D, lev, levels, feat, pred, words, band, bandOf, measure, plan, passagePart, fixPrompt, names: D.bands.map(b => b.name) };
})();
