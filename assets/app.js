(function () {
  "use strict";
  const P = window.PORTFOLIO, C = window.CONTENT, RR = C.rr;
  const $main = document.getElementById("main");

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const has = (v) => (Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim()));
  const RATING = { 1: "Outstanding", 2: "Superior", 3: "Recommended", 4: "Recommended, minor flaws", 5: "Marginal", 6: "Unacceptable" };
  const ratingPill = (r, label = true) => `<span class="rating r${r}"><span class="pill">${r}</span>${label ? esc(RATING[r]) : ""}</span>`;
  const dots = (r) => `<span class="dots r${r}" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= 7 - r ? "on" : ""}"></i>`).join("")}</span>`;
  const placeholder = (title, text, ico = "✎") => `<div class="placeholder"><span class="ico" aria-hidden="true">${ico}</span><div><strong>${esc(title)}</strong><p>${esc(text)}</p></div></div>`;
  const paras = (arr) => arr.map((p) => `<p>${esc(p)}</p>`).join("");
  function hash(str) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let s = seed || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296; }
  const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([t, href], i) => (href ? `<a href="${href}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`) + (i < items.length - 1 ? "<span aria-hidden='true'>/</span>" : "")).join("")}</nav>`;
  const pager = (prev, next) => `<nav class="pager" aria-label="Previous and next">${prev ? `<a class="prev" href="${prev.href}"><small>← Previous</small><span>${esc(prev.t)}</span></a>` : "<span></span>"}${next ? `<a class="next" href="${next.href}"><small>Next →</small><span>${esc(next.t)}</span></a>` : ""}</nav>`;

  /* ---------- sections (numbered per the Content Guidance) ---------- */
  const SECTIONS = [
    { n: 1, key: "", title: "Title Page", c: "#F3A712", desc: "Name, course, date of submission, and LDG group members." },
    { n: 2, key: "contents", title: "Table of Contents", c: "#E4572E", desc: "Every component of the portfolio, with links." },
    { n: 3, key: "novels", title: "Literature Discussions", c: "#2A9D8F", desc: "Notes and questions for every novel discussed in LDGs — each on its own page." },
    { n: 4, key: "optional", title: "Optional Materials", c: "#8E5572", desc: "Dated class notes, quizzes, and a library of every course reading." },
    { n: 5, key: "le", title: "Learning Experiences", c: "#3D5A98", desc: "Original Learning Experiences A–F, in alphabetical order, each on its own tab." },
    { n: 6, key: "reading-record", title: "Reading Record", c: "#6A994E", desc: "Reading records for all 30 picture books, starting with the numbered list." },
    { n: 7, key: "picture-book", title: "Picture Book", c: "#D9668C", desc: "My original picture book, Girls Can Ski!, with a page-turning reader." },
    { n: 8, key: "book-study", title: "Book Study Presentation", c: "#B08D3C", desc: "Book Study Group presentation slides and handout." }
  ];
  const secByKey = Object.fromEntries(SECTIONS.map((s) => [s.key, s]));

  /* ---------- Learning experiences ---------- */
  const LES = [
    { id: "a", title: "Awards for Children’s Literature", short: "Award Winners", due: "Due Sun, Sep 20", desc: "Reactions to Jason Chin’s 2022 Caldecott acceptance speech for Watercress and the 2022 Pura Belpré Honor Book Barefoot Dreams of Petra Luna.", done: true, c: "#E4572E" },
    { id: "b", title: "Reflection on One Book That Deepens Your Learning", short: "Books Galore", due: "Due date TBC", desc: "A reflection on how The Lorax by Dr. Seuss connects to what I’m learning in my Corporate Social Responsibility course.", done: has(P.leB.text), c: "#F3A712" },
    { id: "c", title: "Cognitively-Demanding Discussion", short: "A Different Pond", due: "Due Sun, Oct 11", desc: "A plan for a high-cognitive-demand story discussion of A Different Pond by Bao Phi for 3rd grade.", done: true, c: "#2A9D8F" },
    { id: "d", title: "Demonstration of a Poem", short: "Poem Performance", due: "Due Sun, Oct 18", desc: `A recorded performance of “${P.leD.poem}” by ${P.leD.poet}.`, done: true, c: "#8E5572" },
    { id: "e", title: "Expository Text Trailer", short: "Actual Size", due: "Due Sun, Nov 15", desc: "A book trailer for Actual Size by Steve Jenkins, paired with Over and Under the Snow by Kate Messner.", done: true, c: "#3D5A98" },
    { id: "f", title: "Folktales & Fairytales", short: "Cinderella Around the World", due: "Due Sun, Oct 25", desc: "A group study of cultural variation in Cinderella tales, with my grid entry and personal review of Mufaro’s Beautiful Daughters.", done: true, c: "#6A994E" }
  ];

  /* ---------- Covers & spines ---------- */
  const PALETTES = [
    ["#E4572E", "#FFF6EC", "#F3A712"], ["#2A9D8F", "#F2FBF8", "#E9C46A"], ["#3D5A98", "#F3F6FF", "#F4A261"], ["#8E5572", "#FFF2F7", "#F2C14E"],
    ["#F3A712", "#1F2A44", "#E4572E"], ["#6A994E", "#F6FFF0", "#F2E8CF"], ["#1F2A44", "#F7F1E3", "#F3A712"], ["#D9668C", "#FFF5F8", "#2A9D8F"],
    ["#264653", "#EAF4F4", "#E76F51"], ["#B5838D", "#FFF7F3", "#6D597A"], ["#F4A261", "#2B2D42", "#2A9D8F"], ["#5E60CE", "#F5F5FF", "#F9C74F"]
  ];
  const palFor = (b) => PALETTES[hash(b.title) % PALETTES.length];
  function coverArt(b) {
    const [bg, fg, ac] = palFor(b), r = rng(hash(b.title + b.author)), kind = hash(b.author) % 5;
    let s = "";
    if (kind === 0) s = `<circle cx="${60 + r() * 50}" cy="${120 + r() * 30}" r="${38 + r() * 22}" fill="${ac}" opacity=".9"/><circle cx="${30 + r() * 30}" cy="${150}" r="${18 + r() * 10}" fill="${fg}" opacity=".18"/>`;
    else if (kind === 1) for (let i = 0; i < 6; i++) s += `<rect x="0" y="${92 + i * 12}" width="120" height="5" fill="${i % 2 ? ac : fg}" opacity="${i % 2 ? 0.85 : 0.16}"/>`;
    else if (kind === 2) for (let i = 0; i < 4; i++) s += `<path d="M0 ${110 + i * 16} Q 30 ${96 + i * 16} 60 ${110 + i * 16} T 120 ${110 + i * 16} V160 H0Z" fill="${i % 2 ? ac : fg}" opacity="${0.12 + i * 0.12}"/>`;
    else if (kind === 3) for (let i = 0; i < 26; i++) s += `<circle cx="${r() * 120}" cy="${80 + r() * 80}" r="${1.5 + r() * 5}" fill="${r() > 0.5 ? ac : fg}" opacity="${0.35 + r() * 0.5}"/>`;
    else s = `<path d="M-10 160 L ${30 + r() * 20} ${90 + r() * 20} L ${70 + r() * 20} 160Z" fill="${ac}" opacity=".85"/><path d="M40 160 L ${85 + r() * 15} ${100 + r() * 15} L 135 160Z" fill="${fg}" opacity=".2"/>`;
    return `<svg class="art" viewBox="0 0 120 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  }
  const cover = (b) => { const [bg, fg] = palFor(b); return `<div class="cover" style="--c1:${bg};--fg:${fg}" role="img" aria-label="Cover art for ${esc(b.title)}">${coverArt(b)}<span class="no">No. ${b.n}</span><b>${esc(b.title)}</b><small>${esc(b.author)}${b.illustrator && b.illustrator !== b.author && !/Typography/.test(b.illustrator) ? `<br>illus. ${esc(b.illustrator)}` : ""}</small></div>`; };

  /* ---------- Hero illustration ---------- */
  const HERO_ART = `<svg class="hero-art" viewBox="0 0 420 300" aria-hidden="true">
    <g transform="translate(40 40)">
      <rect x="20" y="200" width="300" height="34" rx="5" fill="#2A9D8F"/><rect x="20" y="200" width="14" height="34" fill="#21867A"/>
      <rect x="44" y="166" width="262" height="34" rx="5" fill="#E4572E"/><rect x="44" y="166" width="14" height="34" fill="#C4461F"/>
      <rect x="30" y="132" width="250" height="34" rx="5" fill="#F3A712"/><rect x="30" y="132" width="14" height="34" fill="#D58F05"/>
      <rect x="62" y="98" width="230" height="34" rx="5" fill="#8E5572"/><rect x="62" y="98" width="14" height="34" fill="#74435C"/>
      <g fill="#FBF7EF" opacity=".85"><rect x="230" y="210" width="70" height="4" rx="2"/><rect x="230" y="218" width="50" height="4" rx="2"/><rect x="220" y="176" width="66" height="4" rx="2"/><rect x="200" y="142" width="60" height="4" rx="2"/><rect x="214" y="108" width="58" height="4" rx="2"/></g>
      <g transform="translate(150 98) rotate(-28)"><rect x="0" y="-12" width="120" height="24" rx="4" fill="#3D5A98"/><rect x="0" y="-12" width="22" height="24" fill="#FBF7EF"/><path d="M120 -12 L 150 0 L 120 12Z" fill="#3D5A98"/><path d="M140 -4 L150 0 L140 4Z" fill="#1F2A44"/></g>
      <g transform="translate(90 60)"><path d="M0 0 L 30 0 L 15 -26Z" fill="#F3A712"/><circle cx="15" cy="-8" r="3" fill="#1F2A44"/></g>
      <circle cx="300" cy="40" r="22" fill="#F3A712" opacity=".9"/><g stroke="#F3A712" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M300 6v-8M300 82v8M266 40h-8M342 40h8M276 16l-6-6M324 64l6 6M324 16l6-6M276 64l-6 6"/></g>
    </g></svg>`;

  /* ---------- Views ---------- */
  const avgOverall = (RR.reduce((a, b) => a + b.overall.rating, 0) / RR.length).toFixed(2);
  const outstanding = RR.filter((b) => b.overall.rating === 1).length;
  const sinceCount = RR.filter((b) => +b.year > 2010).length;

  function viewHome() {
    const group = has(P.ldgGroup) ? esc(P.ldgGroup.join(", ")) : `<span class="pending">To be added</span>`;
    return `<div class="page">
      <section class="hero">
        ${HERO_ART}
        <p class="eyebrow">${esc(P.courseNumber)} · ${esc(P.term)}</p>
        <h1>Resource <em>Portfolio</em></h1>
        <p class="who">${esc(P.student)}</p>
        <dl>
          <div><dt>Course</dt><dd>${esc(P.courseNumber)}: ${esc(P.course)}</dd></div>
          <div><dt>Instructor</dt><dd>${esc(P.instructor)}</dd></div>
          <div><dt>Date of submission</dt><dd>${has(P.submitted) ? esc(P.submitted) : `<span class="pending">To be added</span>`}</dd></div>
          <div><dt>LDG group members</dt><dd>${group}</dd></div>
          <div><dt>School</dt><dd>${esc(P.school)}</dd></div>
        </dl>
      </section>
      <div class="stats">
        <div class="stat" style="--c:#6A994E"><i></i><b>${RR.length}</b><span>picture books reviewed</span></div>
        <div class="stat" style="--c:#2A9D8F"><i></i><b>${P.novels.length}</b><span>novels discussed in LDGs</span></div>
        <div class="stat" style="--c:#3D5A98"><i></i><b>${LES.length}</b><span>learning experiences (A–F)</span></div>
        <div class="stat" style="--c:#E4572E"><i></i><b>${outstanding}</b><span>books rated “Outstanding”</span></div>
      </div>
      <section class="section">
        <p class="eyebrow">Explore the portfolio</p>
        <div class="tiles">${SECTIONS.slice(1).map((s) => `<a class="tile" href="#/${s.key}" style="--c:${s.c}"><span class="n">TAB ${s.n}</span><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></a>`).join("")}</div>
      </section>
      <blockquote class="quote">“Once you learn to read, you will be forever free.”<cite>Frederick Douglass</cite></blockquote>
    </div>`;
  }

  function viewContents() {
    const subs = {
      novels: P.novels.map((n) => [n.title.split(" · ")[0], `#/novels/${n.id}`]),
      le: LES.map((l) => [`${l.id.toUpperCase()} · ${l.short}`, `#/le/${l.id}`]),
      "reading-record": [["Numbered list of all 30 books", "#/reading-record"], ...RR.slice(0, 3).map((b) => [`${b.n}. ${b.title}`, `#/reading-record/${b.n}`]), ["…", "#/reading-record"]],
      optional: [["Quizzes", "#/optional"], ["Class notes", "#/optional"], ["Course readings library", "#/optional#readings"], ["Rating scale", "#/optional#scale"]]
    };
    return `<div class="page">
      <header class="page-head"><p class="eyebrow">Tab 2</p><h1>Table of Contents</h1><p class="lede">All eight components of the portfolio, numbered to match the course’s Resource Portfolio guidance. Select any component to open it.</p></header>
      <ol class="toc">${SECTIONS.map((s) => `<li style="--c:${s.c}"><a href="#/${s.key}"><span class="big">${String(s.n).padStart(2, "0")}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p>${subs[s.key] ? `<div class="subs">${subs[s.key].map(([t]) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : ""}</div><span class="tab">Tab ${s.n}</span></a></li>`).join("")}</ol>
    </div>`;
  }

  const NOVEL_COLORS = ["#2A9D8F", "#E4572E", "#3D5A98", "#6A994E", "#8E5572", "#F3A712", "#264653", "#D9668C", "#B5838D", "#5E60CE"];
  function viewNovels() {
    return `<div class="page">
      <header class="page-head"><p class="eyebrow">Tab 3</p><h1>Literature Discussions</h1><p class="lede">Ten Literature Discussion Group sessions, one novel each, read by the whole class. Each novel has its own page with my notes and discussion questions.</p>${has(P.ldgGroup) ? `<p class="muted" style="margin-top:10px">👥 My LDG group: ${esc(P.ldgGroup.join(", "))} and me</p>` : ""}</header>
      ${has(P.ldgPdf) ? `<div class="pdf-card"><span class="pdf-ico" aria-hidden="true">PDF</span><div><h3>My Complete Literature Discussion Notes</h3><p class="muted">All my LDG notes in one document, ${P.ldgPdfPages || ""} pages, newest first.</p></div><div class="pdf-actions"><a class="btn primary" href="${esc(P.ldgPdf)}" target="_blank" rel="noopener">Open PDF ↗</a><a class="btn" href="${esc(P.ldgPdf)}" download>⬇ Download</a></div></div>` : ""}
      <div class="novel-grid">${P.novels.map((n, i) => `<a class="novel" href="#/novels/${n.id}" style="--c:${NOVEL_COLORS[i % 10]}"><span class="spine">${i + 1}</span><div><h3>${esc(n.title)}</h3><p class="by">${esc(n.author)}</p><div class="meta"><span class="chip">${esc(n.date)}</span>${(C.ldgNotes || {})[n.id] ? `<span class="chip done">✓ ${C.ldgNotes[n.id].items.length} notes</span>` : ""}${n.questionsKey ? `<span class="chip done">My questions</span>` : ""}</div></div></a>`).join("")}</div>
    </div>`;
  }
  function viewNovel(id) {
    const i = P.novels.findIndex((n) => n.id === id); if (i < 0) return view404();
    const n = P.novels[i], c = NOVEL_COLORS[i % 10], qs = n.questionsKey ? C[n.questionsKey] : null;
    const prev = P.novels[i - 1], next = P.novels[i + 1];
    return `<div class="page" style="--c:${c}">
      ${crumbs([["Literature Discussions", "#/novels"], [n.title]])}
      <header class="page-head novel-hero">
        <div class="book3d"><small>LDG ${i + 1} of ${P.novels.length}</small><b>${esc(n.title)}</b><small>${esc(n.author)}</small></div>
        <div><p class="eyebrow">${esc(n.week)}</p><h1>${esc(n.title)}</h1><p class="lede">${esc(n.author)}</p>
          <div class="meta" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:14px"><span class="chip">📅 ${esc(n.date)}</span><span class="chip">${esc(n.theme)}</span></div></div>
      </header>
      ${notesSection(n, qs)}
      ${pager(prev && { href: `#/novels/${prev.id}`, t: prev.title }, next && { href: `#/novels/${next.id}`, t: next.title })}
    </div>`;
  }

  function notesSection(n, qs) {
    const nd = (C.ldgNotes || {})[n.id];
    if (nd) {
      const items = nd.items.map((it, k) => ({ num: it.n || k + 1, tag: qs && it.n ? it.h : "", q: qs && it.n && qs[it.n - 1] ? qs[it.n - 1] : it.h, a: it.a }));
      const intro = qs ? `The ${items.length} original discussion questions I wrote for our group, each with my notes from the discussion.`
        : nd.items.some((x) => !x.n) ? `My notes from our group’s discussion, organized by topic.` : `${items.length} discussion questions, with my notes from our group’s discussion.`;
      return `<section><h2>Discussion Questions &amp; My Notes</h2><p class="muted" style="margin:6px 0 20px">${esc(intro)}${has(P.ldgPdf) ? ` <a href="${esc(P.ldgPdf)}" target="_blank" rel="noopener">See the original notes (PDF) ↗</a>` : ""}</p>
        <ol class="notes">${items.map((it) => `<li><span class="nnum">${it.num}</span><div>${it.tag ? `<span class="ntag">${esc(it.tag)}</span>` : ""}<h3>${esc(it.q)}</h3><p class="nlabel">My notes</p><ul>${it.a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></li>`).join("")}</ol></section>`;
    }
    return `${qs ? `<section><h2>My LDG Discussion Questions</h2><ol class="qlist">${qs.map((q) => `<li><span>${esc(q)}</span></li>`).join("")}</ol></section>` : ""}
      <section class="section">${has(n.notes) ? `<div class="prose no-drop">${paras(n.notes)}</div>` : placeholder("Notes coming soon", `My notes from the ${n.date} discussion of ${n.title} will be added here.`)}</section>`;
  }

  const READINGS = [
    ["Week 1", ["Temple, C., Martinez, M., & Yokota, J. (2019). Children’s books in children’s hands (pp. 1–21). Pearson.", "Kiefer, B. Z., Tyson, C. A., Barger, B. P., Patrick, L., & Reilly-Sanders, E. (2019). Knowing children’s literature (pp. 1–26). In Charlotte Huck’s children’s literature: A brief guide. McGraw-Hill."]],
    ["Week 2", ["Derman-Sparks, L., & Edwards, J. O. (2019). Understanding anti-bias education. Young Children, 74(5), 6–12.", "Bishop, R. S. (1990). Children’s books and parallel cultures. Proceedings of the 14th Annual Reading Conference (pp. 11–20). CSU San Bernardino.", "Myers, C. (2014, March 16). The apartheid of children’s literature. The New York Times."]],
    ["Week 3", ["Bishop, R. S. (2017, June 26). 2017 CSK–Virginia Hamilton Award acceptance speech. The Horn Book.", "Hoffman, J., Teale, W., & Yokota, J. (2015). The book matters! Choosing complex literary text for literary discussion. Young Children, 70(4), 8–15.", "Appendix E – The history of children’s literature.", "Millner, D. (2018, March 10). Black kids don’t want to read about Harriet Tubman all the time. The New York Times.", "McNair, J. (2018, July 23). Reflections on Black children’s literature: A historical perspective. The Horn Book."]],
    ["Week 4", ["Quast, E., & Bazemore-Bertrand, S. (2019). Exploring economic diversity through picture books. The Reading Teacher, 73(2), 219–222."]],
    ["Week 5", ["Temple et al. (2019). Chapter 3 – Picturebooks.", "Lambert, M. D. (2015). Reading picture books with children. Charlesbridge.", "McNair, J., & Hoover, H. (2021). Design elements in picture books: What they are and why they are important. Young Children, 76(3), 14–22."]],
    ["Week 6", ["Collins, M. (2023). Beyond questions: A fellowship of opportunities for fostering preschoolers’ story comprehension. The Reading Teacher, 76(4), 400–411.", "Pantaleo, S. (2018). Learning about and through picturebook artwork. The Reading Teacher, 71(5), 557–567."]],
    ["Week 7", ["Temple et al. (2019). Chapter 6 – Poetry for children.", "Salas, L., & Wong, J. (2018). Empower your students with poetry. Journal of Children’s Literature, 44(1), 33–39."]],
    ["Week 8", ["Temple et al. (2019). Chapter 7 – Traditional literature.", "Baldwin, K. (2018). The power of using international picture books with young children. Young Children, 73(2), 74–80."]],
    ["Week 9", ["Temple et al. (2019). Chapter 8 – Modern fantasy & science fiction."]],
    ["Week 10", ["Temple et al. (2019). Literature representing diverse perspectives (pp. 84–118).", "Smith-D’Arezzo, W. (2018). Supporting adopted children and their families: Using picture books to tell the stories of adoption. Young Children.", "Meese, R. L. (2012). Modern family: Adoption and foster care in children’s literature. The Reading Teacher, 66(2), 129–137.", "Maton, R. M., et al. (2022). Far apart, close in heart: Exploring representations of familial incarceration in children’s picture books. Journal of Children’s Literature, 48(2), 19–32."]],
    ["Week 11", ["Temple et al. (2019). Chapter 11 – Nonfiction.", "Stewart, M., & Correia, M. (2021). Introducing 5 kinds of nonfiction books. In 5 Kinds of Nonfiction (pp. 10–21). Stenhouse.", "Young, T. A., Ricks, P. H., & MacKay, K. L. (2023). Engaging students with expository books through interactive read-alouds. The Reading Teacher, 77(1), 6–15.", "Collins, M. F., & Schickedanz, J. A. (2024). Sharing informational books with preschoolers. In So much more than the ABC’s (pp. 81–98). NAEYC."]],
    ["Week 12", ["Husband, T. (2019). Using multicultural picture books to promote racial justice in urban early childhood literacy classrooms. Urban Education, 54(8), 1058–1084.", "Temple et al. (2019). Chapter 10 – Historical fiction."]],
    ["Week 13", ["Libnoch, H. A., & Ridley, J. (2020). Using picture books about refugees. Young Children, 75(5), 28–35.", "Kwon, J., & Sun, W. (2021). Transnational lives of Asian immigrant children in multicultural picture books. Young Children, 76(3), 24–31."]],
    ["Week 15", ["Temple et al. (2019). Chapter 9 – Contemporary realistic fiction."]]
  ];
  function viewOptional() {
    return `<div class="page">
      <header class="page-head"><p class="eyebrow">Tab 4 · Optional</p><h1>Optional Materials</h1><p class="lede">Dated notes from in-class work, plus reference tools I’ll keep using after the course: a library of every course reading and the rating scale used in my Reading Record.</p></header>
      <section><h2>Class Notes &amp; Quizzes</h2><div class="grid g2" style="margin-top:18px">${P.optional.map((o) => `<div class="card"><p class="eyebrow">${esc(o.date)}</p><h3>${esc(o.title)}</h3>${has(o.text) ? `<p class="prose no-drop" style="font-size:16px;margin-top:10px">${esc(o.text)}</p>` : `<p class="muted" style="margin:10px 0 0;font-size:14.5px">Notes to be added.</p>`}${has(o.link) ? `<p style="margin:14px 0 0"><a class="btn" href="${esc(o.link)}" target="_blank" rel="noopener">Open ↗</a></p>` : ""}</div>`).join("")}</div></section>
      <section class="section" id="scale"><h2>Reading Record Rating Scale</h2><p class="muted" style="margin:6px 0 18px">Every picture book gets a 1–6 rating in four areas (content, writing style, illustrations, overall), based on The Horn Book’s scale.</p>
        <div class="scale">${[1, 2, 3, 4, 5, 6].map((r) => `<div class="r${r}"><b>${r}</b>${esc(RATING[r])}</div>`).join("")}</div></section>
      <section class="section" id="readings"><h2>Course Readings Library</h2><p class="muted" style="margin:6px 0 18px">Every assigned reading from the ENED 2200 syllabus, by week, so I can come back to them later.</p>
        <details class="card" open><summary>All readings (${READINGS.reduce((a, w) => a + w[1].length, 0)})</summary><div class="readings">${READINGS.map(([wk, items]) => `<div class="reading"><span class="wk">${wk}</span><div>${items.map((t) => `<p>${esc(t)}</p>`).join("")}</div></div>`).join("")}</div></details></section>
    </div>`;
  }

  function viewLEs() {
    return `<div class="page">
      <header class="page-head"><p class="eyebrow">Tab 5</p><h1>Learning Experiences</h1><p class="lede">My original Learning Experiences, in alphabetical order, each in its own section. Each one explores literature and literary activities that build on the course content.</p></header>
      <div class="le-grid">${LES.map((l) => `<a class="le-card" href="#/le/${l.id}" style="--c:${l.c}"><span class="le-letter">${l.id.toUpperCase()}</span><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p><div class="foot"><span class="chip">${esc(l.due)}</span>${l.done ? `<span class="chip done">✓ ${l.id === "b" ? "Complete" : "Submitted"}</span>` : ""}</div></a>`).join("")}</div>
    </div>`;
  }
  function leShell(id, inner) {
    const i = LES.findIndex((l) => l.id === id), l = LES[i], prev = LES[i - 1], next = LES[i + 1];
    return `<div class="page" style="--c:${l.c}">
      ${crumbs([["Learning Experiences", "#/le"], [`Learning Experience ${id.toUpperCase()}`]])}
      <header class="page-head le-head"><span class="le-letter">${id.toUpperCase()}</span><div><p class="eyebrow">Learning Experience ${id.toUpperCase()} <span class="chip">${esc(l.due)}</span></p><h1>${esc(l.title)}</h1></div></header>
      ${inner}
      ${pager(prev && { href: `#/le/${prev.id}`, t: `${prev.id.toUpperCase()} · ${prev.title}` }, next && { href: `#/le/${next.id}`, t: `${next.id.toUpperCase()} · ${next.title}` })}
    </div>`;
  }
  const LE_VIEWS = {
    a: () => leShell("a", `<p class="lede">Two award-winning works: the 2022 Caldecott Medal winner <em>Watercress</em> (seen through Jason Chin’s acceptance speech) and the 2022 Pura Belpré Honor Book <em>Barefoot Dreams of Petra Luna</em>.</p>
      ${C.leA.map((s, i) => `<article class="essay-block"><p class="eyebrow">Part ${i + 1}</p><h2>${esc(s.h)}</h2><p class="sub">${esc(s.book)}</p><div class="prose">${paras(s.paras)}</div></article>`).join("")}`),
    b: () => leShell("b", has(P.leB.text) ? `<p class="lede">Rereading a childhood favorite, <em>The Lorax</em>, through the lens of my Corporate Social Responsibility course.</p>
      <div class="table-wrap" style="margin:26px 0 6px"><table class="kv"><tr><th>Book</th><td><em>The Lorax</em> by Dr. Seuss</td></tr><tr><th>University course</th><td>Corporate Social Responsibility</td></tr><tr><th>Ideas explored</th><td>Externalities · sustainability · stakeholder advocates</td></tr></table></div>
      ${has(P.leB.pdf) ? `<p style="margin:16px 0 0"><a class="btn" href="${esc(P.leB.pdf)}" target="_blank" rel="noopener">📄 View original (PDF)</a></p>` : ""}
      <section class="section"><h2>My Slide</h2><p class="muted" style="margin:6px 0 18px">The informational slide I made to share this Learning Experience.</p>
        <div class="lorax-slide" role="img" aria-label="Slide: The Lorax and Corporate and Social Responsibility">
          <h3>The Lorax and Corporate and Social Responsibility</h3>
          <div class="ls-cols">
            <div><b>The Course:</b><ul><li>CSR: shows how businesses balance making money, environmental impact, and stakeholder interests</li><li>The challenge is evaluating trade offs beyond financial performance</li></ul></div>
            <div><b>The Lorax:</b><ul><li>Not just a silly Dr. Seuss Book!</li><li>The Once-ler builds a thriving business by harvesting Truffula Trees</li><li>He ignores the Lorax’s warnings about resource depletion</li></ul></div>
            <div><b>Deepening my Learning:</b><ul><li>Pollutants harm animals without appearing on a company’s balance sheet</li><li>Stakeholder theory: Lorax represents those who do not have a voice</li><li>Sustainability: Destroying the last tree ruins the business</li></ul></div>
            <img src="assets/docs/lorax-cover.jpg" alt="Cover of The Lorax by Dr. Seuss">
          </div>
          <p class="ls-take"><b>Key Takeaway:</b> Sustainability is not just ethical, but is key to long term business success!</p>
        </div>
        ${has(P.leB.slide) ? `<p style="margin:14px 0 0"><a class="btn" href="${esc(P.leB.slide)}" download>⬇ Download slide (PowerPoint)</a></p>` : ""}
      </section>
      <article class="essay-block">${has(P.leB.title) ? `<h2>${esc(P.leB.title)}</h2>` : ""}<div class="prose">${paras(P.leB.text.split(/\n\s*\n/))}</div></article>` : placeholder("Coming soon", "My reflection on one book that deepens my learning in a university course will go here once it’s complete (due date to be confirmed).")),
    c: () => { const d = C.leC; return leShell("c", `
      <div class="table-wrap" style="margin-bottom:30px"><table class="kv"><tr><th>Picture book</th><td><em>A Different Pond</em> by Bao Phi, illustrated by Thi Bui</td></tr><tr><th>Grade level</th><td>3rd Grade</td></tr><tr><th>Focus</th><td>Inferential thinking and high-cognitive-demand discussion language</td></tr></table></div>
      <section><p class="eyebrow">I. First reading</p><h2>Discussion Topic 1</h2><div class="callout" style="margin-top:16px"><span class="k">Big question</span>What do the small moments between the boy and his dad tell us about their relationship?</div><div class="prose no-drop" style="margin-top:20px"><p>${esc(d.topic1)}</p></div></section>
      <section class="section"><p class="eyebrow">II. The language of discussion</p><h2>Vignettes &amp; High-Demand Language</h2><p class="muted" style="margin:6px 0 10px">Exactly what I would say to model and draw out high-cognitive-demand thinking, page by page.</p>
        ${d.v.map((v) => `<div class="vignette"><div class="lbl"><b>${esc(v.label)}</b><span>${esc(v.pages)}</span></div><p>${esc(v.t)}</p></div>`).join("")}</section>
      <section class="section"><p class="eyebrow">III. Second reading</p><h2>Discussion Topic 2: Why “A Different Pond”?</h2><div class="prose no-drop" style="margin-top:16px"><p>${esc(d.topic2)}</p></div></section>`); },
    d: () => leShell("d", `
      <div class="grid g2" style="align-items:start">
        <div class="card"><p class="eyebrow">The poem</p><h2 style="font-style:italic">“${esc(P.leD.poem)}”</h2><p class="lede" style="margin-top:8px">by ${esc(P.leD.poet)}</p><p class="muted" style="margin-top:16px;font-size:14.5px">A humorous poem I performed and recorded for this Learning Experience. Press play to watch my performance. (The poem text isn’t reprinted here for copyright reasons.)</p></div>
        <div>${has(P.leD.video) ? videoEmbed(P.leD.video, `My performance of “${P.leD.poem}”`, P.leD.poster) : placeholder("Performance video", "A link to my recorded performance will be added here.", "▶")}</div>
      </div>`),
    e: () => leShell("e", `
      <p class="lede">An expository book trailer for <em>Actual Size</em> by Steve Jenkins. Below are my trailer slides, rebuilt for the web.</p>
      ${has(P.leE.video) ? `<div style="margin:24px 0">${videoEmbed(P.leE.video, "Expository text trailer")}</div>` : ""}
      <div class="slides" style="margin-top:26px">
        <div class="slide dark"><p class="eyebrow" style="color:#7FD1C1">Learning Experience E · An expository book trailer</p><span class="big">Actual Size</span><p class="note">Featured book by Steve Jenkins</p><p style="margin:18px 0 0;font-weight:600">${esc(P.student)}</p><span class="sn">1</span></div>
        <div class="slide"><p class="eyebrow">Opening line</p><h3>How big is a gorilla’s hand?</h3><p class="note">You could look up the number. But numbers are hard to picture. This book lets you see it.</p><span class="sn">2</span></div>
        <div class="slide"><h3>Meet <em>Actual Size</em></h3><div class="cols"><div><b>By Steve Jenkins</b>He both wrote the book and made the illustrations.</div><div><b>True size</b>Each page shows an animal, or part of one, at its real size.</div><div><b>Whole or in parts</b>Small animals fit whole. Big ones appear a piece at a time: a hand, an eye, a jaw.</div></div><span class="sn">3</span></div>
        <div class="slide"><h3>Three features, one system</h3><div class="cols"><div><b>Large illustrations</b>Cut-paper collage shows true size, with texture in every detail.</div><div><b>Captions</b>Short text beside each picture names the animal and its key facts.</div><div><b>Back pages</b>Each animal returns, drawn small, with weight, habitat, and behavior.</div></div><p class="note">The big pages give you the feeling of size. The back pages give you the facts.</p><span class="sn">4</span></div>
        <div class="slide dark"><h3>Why it works as an expository book</h3><p class="note" style="font-size:clamp(15px,2vw,21px)">It doesn’t just state a fact about size. It helps you compare.</p><p class="note">You learn by measuring yourself against the animal, using the tool you already have: your own hand.</p><span class="sn">5</span></div>
        <div class="slide"><h3>Taking the idea one step further</h3><div class="cols" style="--n:4"><div><b>1</b>Search an animal on a phone</div><div><b>2</b>Tap View in 3D</div><div><b>3</b>Tap View in your space</div><div><b>4</b>Film it next to you</div></div><p class="note">The book shows you part of the animal. Technology lets you see all of it. Not every animal has a 3D model, so try a few.</p><span class="sn">6</span></div>
        <div class="slide"><p class="eyebrow">The pairing: size and habitat</p><div class="cols" style="--n:2"><div><b>Featured · <em>Actual Size</em></b>Steve Jenkins<br>Teaches scale: how big animals really are</div><div><b>Paired · <em>Over and Under the Snow</em></b>Kate Messner<br>Narrative nonfiction on where animals live beneath the snow</div></div><p class="note">Actual Size shows how big animals are. Over and Under the Snow shows where they live and what they do beneath the snow.</p><span class="sn">7</span></div>
        <div class="slide dark"><h3>What I learned</h3><div class="cols" style="--n:2"><div><b>About the topic</b>Seeing size made the facts easier to remember than numbers alone.</div><div><b>About expository books</b>Design carries as much meaning as the words. Size, captions, and layout each teach.</div></div><span class="sn">8</span></div>
      </div>`),
    f: () => leShell("f", `
      <p class="lede">Our group compared five versions of <strong>Cinderella</strong> from different cultures and eras (Option 1: comparing and contrasting versions). Each member charted one version on the group grid and wrote an individual review.</p>
      <section class="section"><h2>Our Group’s Cinderella Collection</h2><p class="muted" style="margin:6px 0 16px">Group members: Mia, Caitlin, Grace, Caroline, Cata</p>
        <div class="grid g3">${[["Mufaro’s Beautiful Daughters: An African Tale", "John Steptoe · 1987", "Zimbabwe", "Mia", true], ["Confessions of an Ugly Stepsister", "Gregory Maguire · 1999", "Haarlem, Holland · 17th century", "Caitlin"], ["The Rough-Face Girl", "Rafe Martin · 1992", "Northeastern U.S. (Algonquin)", "Grace"], ["Ella Enchanted", "Gail Carson Levine · 1997", "United States", "Cata"], ["Just Ella", "Margaret Peterson Haddix · 1999", "United States", "Caroline"]].map(([t, a, o, w, me]) => `<div class="card" style="${me ? "border-color:#6A994E;box-shadow:0 0 0 3px rgba(106,153,78,.15)" : ""}"><p class="eyebrow">${esc(o)}</p><h3>${esc(t)}</h3><p class="muted" style="margin:6px 0 10px;font-size:14px">${esc(a)}</p><span class="chip ${me ? "done" : ""}">${me ? "★ My version" : "Charted by " + esc(w)}</span></div>`).join("")}</div></section>
      <section class="section"><h2>My Grid Entry: <em>Mufaro’s Beautiful Daughters</em></h2><div class="table-wrap" style="margin-top:16px"><table class="kv">
        <tr><th>Title, author &amp; year</th><td><em>Mufaro’s Beautiful Daughters: An African Tale</em>, John Steptoe, 1987</td></tr>
        <tr><th>Place of origin</th><td>Zimbabwe, Africa</td></tr>
        <tr><th>Openings &amp; closings</th><td><strong>Opening:</strong> The book doesn’t use “Once upon a time.” instead it begins by describing a village in Africa long ago where Mufaro lived with his two daughters.<br><strong>Closing:</strong> Nyasha marries the king, and Manyara becomes a servant in her sister’s household. There is no “happily ever after” phrase.</td></tr>
        <tr><th>Setting</th><td>A small village and the Great King’s city in Zimbabwe, long ago.</td></tr>
        <tr><th>Plot</th><td>The king seeks a wife. Manyara sneaks off at night to reach him first, and she is rude to a hungry boy and an old woman along the way. In the king’s chamber she sees a five-headed snake and flees. Nyasha travels the next day, is kind to the same strangers, and finds her garden snake friend Nyoka. Nyoka reveals he is the king and was every figure the sisters met. He chooses Nyasha.</td></tr>
        <tr><th>Characterization</th><td><ul><li><strong>Nyasha:</strong> kind, generous, humble, patient.</li><li><strong>Manyara:</strong> selfish, jealous, and proud. Cruel to her sister in secret.</li><li><strong>Mufaro:</strong> a proud loving father who doesn’t see how Manyara treated Nyasha.</li><li><strong>The King/Nyoka:</strong> a shapeshifter who tests the sisters’ character.</li></ul></td></tr>
        <tr><th>Motifs</th><td>A good sister and a bad sister. A test of character by a disguised figure, kindness rewarded and cruelty punished, a journey, a royal marriage, transformation and shapeshifting, an animal friend, and a missing mother.</td></tr>
        <tr><th>Themes</th><td>Inner goodness matters more than outer beauty. Kindness and generosity are rewarded, while pride and selfishness lead to downfall.</td></tr>
        <tr><th>Variation details</th><td><ul><li>The two sisters are biological, not step sisters, and there is no stepmother.</li><li>There is no fairy godmother, ball, or glass slipper.</li><li>The prince tests the girls himself in disguise.</li><li>Both sisters are beautiful, so the choice is based only on character.</li><li>The heroine isn’t a servant at the start of the story; the unkind sister becomes one at the end.</li><li>The story has an African setting, names, and culture.</li></ul></td></tr>
      </table></div></section>
      <article class="essay-block"><p class="eyebrow">Individual component</p><h2>My Personal Review</h2><p class="sub">Mufaro’s Beautiful Daughters by John Steptoe (1987)</p><div class="prose">${paras(splitReview(C.leF))}</div></article>`)
  };
  function splitReview(t) {
    const marks = ["The illustrations are another unique feature.", "Finally, the story raises"];
    marks.forEach((m) => { t = t.replace(" " + m, "\n\n" + m); });
    return t.split("\n\n");
  }
  function videoEmbed(url, title, poster) {
    const yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    const src = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : drive ? `https://drive.google.com/file/d/${drive[1]}/preview` : null;
    if (src) return `<div style="aspect-ratio:16/9;border-radius:14px;overflow:hidden;box-shadow:var(--shadow)"><iframe src="${esc(src)}" title="${esc(title)}" style="width:100%;height:100%;border:0" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
    if (/\.(mp4|webm|mov)$/i.test(url)) return `<video src="${esc(url)}"${poster ? ` poster="${esc(poster)}"` : ""} controls playsinline preload="metadata" aria-label="${esc(title)}" style="display:block;width:100%;max-width:360px;margin:0 auto;aspect-ratio:9/16;border-radius:16px;box-shadow:0 18px 40px rgba(31,42,68,.25);background:#000"></video>`;
    return `<a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">▶ Watch: ${esc(title)}</a>`;
  }

  /* ---------- Reading record ---------- */
  let rrState = { q: "", sort: "n", min: "all" };
  function viewRR() {
    const byCat = ["content", "style", "illus", "overall"].map((k) => ({ k, label: { content: "Content", style: "Writing style", illus: "Illustrations", overall: "Overall" }[k], counts: [1, 2, 3, 4, 5, 6].map((r) => RR.filter((b) => b[k].rating === r).length) }));
    const years = {}; RR.forEach((b) => (years[b.year] = (years[b.year] || 0) + 1));
    const ys = Object.keys(years).map(Number).sort(), ymin = ys[0], ymax = ys[ys.length - 1], maxY = Math.max(...Object.values(years));
    const allYears = []; for (let y = ymin; y <= ymax; y++) allYears.push(y);
    const usedRatings = [...new Set(RR.flatMap((b) => ["content", "style", "illus", "overall"].map((k) => b[k].rating)))].sort();
    return `<div class="page">
      <header class="page-head"><p class="eyebrow">Tab 6</p><h1>Reading Record</h1><p class="lede">Reviews of ${RR.length} picture books. Each book is rated 1–6 for content, writing style, illustrations, and overall, using a scale based on The Horn Book’s. The numbered list comes first, and every book has its own page.</p></header>
      <div class="stats" style="margin-top:0">
        <div class="stat" style="--c:#6A994E"><i></i><b>${RR.length}</b><span>picture books</span></div>
        <div class="stat" style="--c:#F3A712"><i></i><b>${sinceCount}</b><span>published after 2010</span></div>
        <div class="stat" style="--c:#2A9D8F"><i></i><b>${avgOverall}</b><span>average overall rating</span></div>
        <div class="stat" style="--c:#3D5A98"><i></i><b>${ymin}–${String(ymax).slice(2)}</b><span>publication years</span></div>
      </div>
      <section class="section">
        <div class="shelf-wrap"><div class="shelf" role="list" aria-label="Bookshelf of all ${RR.length} books">${RR.map((b) => { const [bg] = palFor(b), r = rng(hash(b.title)); const light = ["#F3A712", "#F4A261"].includes(bg); return `<a role="listitem" class="spine-b ${light ? "light" : ""}" href="#/reading-record/${b.n}" title="${b.n}. ${esc(b.title)}" style="--c:${bg};--h:${130 + Math.round(r() * 50)}px;--w:${26 + Math.round(r() * 12)}px">${esc(b.title)}</a>`; }).join("")}</div>
        <div class="shelf-cap"><span>Pick any spine to open its record</span><span>${RR.length} books</span></div></div>
      </section>
      <section class="section">
        <h2>Numbered List of Titles &amp; Authors</h2>
        <div class="rr-tools">
          <input type="search" id="rrQ" placeholder="Search titles, authors, illustrators…" value="${esc(rrState.q)}" aria-label="Search books">
          <select id="rrSort" aria-label="Sort"><option value="n">Sort: number</option><option value="title">Sort: title A–Z</option><option value="author">Sort: author A–Z</option><option value="year">Sort: newest first</option><option value="rating">Sort: overall rating</option></select>
          <select id="rrMin" aria-label="Filter by overall rating"><option value="all">All ratings</option>${[1, 2, 3, 4, 5, 6].filter((r) => RR.some((b) => b.overall.rating === r)).map((r) => `<option value="${r}">Overall ${r} · ${RATING[r]}</option>`).join("")}</select>
        </div>
        <div class="table-wrap"><table class="list"><thead><tr><th>No.</th><th>Title &amp; author / illustrator</th><th class="hide-sm">Year</th><th>Overall</th></tr></thead><tbody id="rrBody"></tbody></table></div>
        <p class="muted" id="rrCount" style="font-size:13px;margin-top:10px"></p>
      </section>
      <section class="section"><h2>Ratings at a Glance</h2>
        <div class="charts">
          <div class="card chart"><h3>Ratings by category</h3><p class="muted">How the ${RR.length} books scored in each of the four areas.</p>
            <div class="bars">${byCat.map((c) => `<div class="bar"><span>${c.label}</span><div class="track" role="img" aria-label="${c.label}: ${c.counts.map((n, i) => n ? `${n} rated ${i + 1}` : "").filter(Boolean).join(", ")}">${c.counts.map((n, i) => n ? `<span class="r${i + 1}" style="width:${(n / RR.length) * 100}%" title="${n} rated ${i + 1}"></span>` : "").join("")}</div><b>${(c.counts.reduce((a, n, i) => a + n * (i + 1), 0) / RR.length).toFixed(2)}</b></div>`).join("")}</div>
            <div class="legend">${usedRatings.map((r) => `<span class="r${r}">${r} · ${RATING[r]}</span>`).join("")}<span style="margin-left:auto">Right column = average</span></div></div>
          <div class="card chart"><h3>Books by publication year</h3><p class="muted">All ${RR.length} books were published after 2010.</p>
            <div class="years">${allYears.map((y) => `<div class="yc"><div class="yb" style="height:${((years[y] || 0) / maxY) * 100}%">${years[y] ? `<em>${years[y]}</em>` : ""}</div><small>${y}</small></div>`).join("")}</div></div>
        </div>
      </section>
    </div>`;
  }
  function bindRR() {
    const body = document.getElementById("rrBody"); if (!body) return;
    const q = document.getElementById("rrQ"), s = document.getElementById("rrSort"), m = document.getElementById("rrMin"), cnt = document.getElementById("rrCount");
    s.value = rrState.sort; m.value = rrState.min;
    const draw = () => {
      rrState = { q: q.value, sort: s.value, min: m.value };
      const needle = q.value.trim().toLowerCase();
      let rows = RR.filter((b) => (!needle || [b.title, b.author, b.illustrator, b.publisher].join(" ").toLowerCase().includes(needle)) && (m.value === "all" || b.overall.rating === +m.value));
      const cmp = { n: (a, b) => a.n - b.n, title: (a, b) => a.title.localeCompare(b.title), author: (a, b) => a.author.localeCompare(b.author), year: (a, b) => b.year - a.year || a.n - b.n, rating: (a, b) => a.overall.rating - b.overall.rating || a.n - b.n }[s.value];
      rows = rows.slice().sort(cmp);
      body.innerHTML = rows.map((b) => `<tr data-n="${b.n}"><td class="no">${b.n}</td><td class="t"><a href="#/reading-record/${b.n}">${esc(b.title)}</a><small>${esc(b.author)}${b.illustrator && b.illustrator !== b.author ? ` · illus. ${esc(b.illustrator)}` : ""}</small></td><td class="hide-sm">${esc(b.year)}</td><td>${ratingPill(b.overall.rating)}</td></tr>`).join("") || `<tr><td colspan="4" class="muted" style="padding:22px">No books match.</td></tr>`;
      cnt.textContent = `Showing ${rows.length} of ${RR.length} books`;
    };
    q.addEventListener("input", draw); s.addEventListener("change", draw); m.addEventListener("change", draw);
    body.addEventListener("click", (e) => { const tr = e.target.closest("tr[data-n]"); if (tr && !e.target.closest("a")) location.hash = `#/reading-record/${tr.dataset.n}`; });
    draw();
  }
  function viewRecord(n) {
    const b = RR.find((x) => x.n === +n); if (!b) return view404();
    const prev = RR.find((x) => x.n === b.n - 1), next = RR.find((x) => x.n === b.n + 1);
    const crit = [["content", "Content"], ["style", "Writing Style"], ["illus", "Illustrations"], ["overall", "Overall"]];
    return `<div class="page">
      ${crumbs([["Reading Record", "#/reading-record"], [`No. ${b.n}`]])}
      <div class="rr-page">
        <aside class="rr-side">${cover(b)}
          <dl class="facts"><div><dt>Author</dt><dd>${esc(b.author)}</dd></div><div><dt>Illustrator</dt><dd>${esc(b.illustrator)}</dd></div><div><dt>Published</dt><dd>${esc(b.year)}</dd></div><div><dt>Publisher</dt><dd>${esc(b.publisher)}</dd></div><div><dt>Overall</dt><dd>${ratingPill(b.overall.rating)}</dd></div></dl>
        </aside>
        <div>
          <p class="eyebrow">Reading Record · ${b.n} of ${RR.length}</p>
          <h1>${esc(b.title)}</h1>
          <p class="lede" style="margin-bottom:26px">${esc(b.author)}${b.illustrator && b.illustrator !== b.author ? `, illustrated by ${esc(b.illustrator)}` : ""} · ${esc(b.year)}</p>
          <div class="crit">${crit.map(([k, label]) => `<section class="r${b[k].rating} ${k === "overall" ? "overall" : ""}"><header><h3>${label}</h3><span style="display:flex;gap:12px;align-items:center">${dots(b[k].rating)}${ratingPill(b[k].rating)}</span></header><p>${esc(b[k].comment)}</p></section>`).join("")}</div>
          <p class="muted" style="font-size:12.5px;margin-top:16px">Tip: use <span class="kbd">←</span> <span class="kbd">→</span> to flip between records.</p>
        </div>
      </div>
      ${pager(prev && { href: `#/reading-record/${prev.n}`, t: `${prev.n}. ${prev.title}` }, next && { href: `#/reading-record/${next.n}`, t: `${next.n}. ${next.title}` })}
    </div>`;
  }

  function viewPictureBook() {
    const pb = P.pictureBook;
    if (pb.pages) {
      const src = (n) => `${pb.dir}page-${String(n).padStart(2, "0")}.jpg`;
      return `<div class="page">
      <header class="page-head pb-head">
        <img class="pb-cover" src="${src(1)}" alt="Cover of ${esc(pb.title)}">
        <div><p class="eyebrow">Tab 7 · My Picture Book</p><h1>${esc(pb.title)}</h1><p class="who-line">Written by ${esc(P.student)}</p><p class="lede">${esc(pb.blurb)}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px"><a class="btn primary" href="#/picture-book#flip">📖 Read the book</a>${has(pb.pdf) ? `<a class="btn" href="${esc(pb.pdf)}" download>⬇ Download PDF</a>` : ""}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:16px"><span class="chip">${pb.pages} pages</span>${has(pb.shared) ? `<span class="chip">Shared in class · ${esc(pb.shared)}</span>` : ""}</div></div>
      </header>
      <section class="flip" id="flip" aria-label="${esc(pb.title)} page viewer">
        <div class="flip-stage">
          <button class="flip-nav" id="flipPrev" aria-label="Previous page">‹</button>
          <div class="flip-book" id="flipBook" aria-live="polite"></div>
          <button class="flip-nav" id="flipNext" aria-label="Next page">›</button>
        </div>
        <div class="flip-bar"><span id="flipCount"></span><div class="flip-progress"><span id="flipProg"></span></div><button class="flip-full" id="flipFull" aria-label="Full screen">⤢</button></div>
        <div class="flip-thumbs" id="flipThumbs">${Array.from({ length: pb.pages }, (_, i) => `<button data-p="${i + 1}" aria-label="Go to page ${i + 1}"><img src="${pb.dir}thumbs/page-${String(i + 1).padStart(2, "0")}.jpg" alt="" loading="lazy"><span>${i === 0 ? "Cover" : i + 1}</span></button>`).join("")}</div>
      </section>
      <p class="muted" style="font-size:12.5px;margin-top:12px;text-align:center">Tip: use <span class="kbd">←</span> <span class="kbd">→</span> to turn pages.</p>
    </div>`;
    }
    return `<div class="page">
      <header class="page-head"><p class="eyebrow">Tab 7</p><h1>${has(pb.title) ? esc(pb.title) : "My Picture Book"}</h1><p class="lede">${has(pb.blurb) ? esc(pb.blurb) : "An original picture book I wrote for this course."}</p></header>
      ${has(pb.link) ? videoEmbed(pb.link, pb.title || "My picture book") : placeholder("Coming soon", "A digital copy of my picture book will be added here.", "📖")}
    </div>`;
  }
  let pbCur = 1;
  function pbSteps(n) {
    if (!window.matchMedia("(min-width: 1000px)").matches) return Array.from({ length: n }, (_, i) => [i + 1]);
    const s = [[1]]; for (let p = 2; p <= n; p += 2) s.push(p + 1 <= n ? [p, p + 1] : [p]); return s;
  }
  function bindPB() {
    const pb = P.pictureBook, book = document.getElementById("flipBook"); if (!book) return;
    const src = (n) => `${pb.dir}page-${String(n).padStart(2, "0")}.jpg`;
    const thumbs = [...document.querySelectorAll("#flipThumbs button")];
    let dir = 0;
    const draw = () => {
      const steps = pbSteps(pb.pages), i = steps.findIndex((s) => s.includes(pbCur)), step = steps[i];
      book.className = "flip-book " + (step.length === 2 ? "spread" : "single") + (dir ? (dir > 0 ? " fwd" : " back") : "");
      book.innerHTML = step.map((n, k) => `<div class="pg ${step.length === 2 ? (k ? "right" : "left") : ""}"><img src="${src(n)}" alt="Page ${n}: ${esc(pb.pageText[n - 1] || "")}"></div>`).join("");
      document.getElementById("flipCount").textContent = step.length === 2 ? `Pages ${step[0]}–${step[1]} of ${pb.pages}` : (step[0] === 1 ? `Cover · 1 of ${pb.pages}` : `Page ${step[0]} of ${pb.pages}`);
      document.getElementById("flipProg").style.width = `${(step[step.length - 1] / pb.pages) * 100}%`;
      document.getElementById("flipPrev").disabled = i === 0;
      document.getElementById("flipNext").disabled = i === steps.length - 1;
      thumbs.forEach((t) => t.classList.toggle("on", step.includes(+t.dataset.p)));
      const on = thumbs.find((t) => +t.dataset.p === step[0]); if (on) on.parentElement.scrollTo({ left: on.offsetLeft - on.parentElement.clientWidth / 2 + on.clientWidth, behavior: "smooth" });
      const nxt = steps[i + 1]; if (nxt) nxt.forEach((n) => { new Image().src = src(n); });
    };
    const go = (d) => { const steps = pbSteps(pb.pages), i = steps.findIndex((s) => s.includes(pbCur)), j = Math.min(steps.length - 1, Math.max(0, i + d)); if (j === i) return; dir = d; pbCur = steps[j][0]; draw(); };
    window.__pbGo = go;
    document.getElementById("flipPrev").onclick = () => go(-1);
    document.getElementById("flipNext").onclick = () => go(1);
    thumbs.forEach((t) => (t.onclick = () => { dir = +t.dataset.p >= pbCur ? 1 : -1; pbCur = +t.dataset.p; draw(); }));
    book.onclick = (e) => { const r = book.getBoundingClientRect(); go(e.clientX - r.left < r.width / 2 ? -1 : 1); };
    let x0 = null; book.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    book.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0 = null; });
    const flip = document.getElementById("flip");
    document.getElementById("flipFull").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : flip.requestFullscreen && flip.requestFullscreen());
    window.matchMedia("(min-width: 1000px)").onchange = () => { dir = 0; if (document.getElementById("flipBook")) draw(); };
    draw();
  }
  function viewBookStudy() {
    const bs = P.bookStudy, any = has(bs.topic) || has(bs.slides) || has(bs.handout) || has(bs.books);
    return `<div class="page">
      <header class="page-head"><p class="eyebrow">Tab 8</p><h1>Book Study Group Presentation</h1><p class="lede">${has(bs.topic) ? `Topic: <strong>${esc(bs.topic)}</strong>. ` : ""}An in-depth group study of 5–6 books on one topic, covering why we chose the topic, how we selected the books, and the course criteria we used.</p>
        ${has(bs.group) ? `<p class="muted" style="margin-top:10px">Group: ${esc(bs.group.join(", "))}</p>` : ""}</header>
      ${canvaEmbed(bs.slides)}
      ${any ? `<div class="grid g2">
          <div class="card"><p class="eyebrow">Slides</p><h3>Presentation</h3>${has(bs.slides) ? `<p style="margin:14px 0 0"><a class="btn primary" href="${esc(bs.slides)}" target="_blank" rel="noopener">Open slides in Canva ↗</a></p>` : `<p class="muted">To be added.</p>`}</div>
          <div class="card"><p class="eyebrow">Handout</p><h3>Handout</h3>${has(bs.handout) ? `<p style="margin:14px 0 0"><a class="btn" href="${esc(bs.handout)}" target="_blank" rel="noopener">Open handout ↗</a></p>` : `<p class="muted">To be added.</p>`}</div>
        </div>${has(bs.books) ? `<section class="section"><h2>Books in Our Study</h2><ol class="qlist" style="--c:#B08D3C">${bs.books.map((t) => `<li><span>${esc(t)}</span></li>`).join("")}</ol></section>` : ""}`
        : placeholder("Coming Monday, December 14", "We present on Dec 14. The slides and handout will be linked here once they’re finished.", "🎤")}
    </div>`;
  }
  function canvaEmbed(url) {
    const m = has(url) && url.match(/canva\.com\/design\/([\w-]+)\/([\w-]+)/);
    if (!m) return "";
    const src = `https://www.canva.com/design/${m[1]}/${m[2]}/view?embed`;
    return `<section style="margin-bottom:28px"><div style="position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;box-shadow:0 18px 40px rgba(31,42,68,.18);border:1px solid var(--rule);background:var(--paper-2)"><iframe src="${esc(src)}" title="Book Study presentation slides" loading="lazy" allowfullscreen allow="fullscreen" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div><p class="muted" style="font-size:13px;margin:10px 0 0">Use the arrows to flip through the slides, or open them full screen in Canva.</p></section>`;
  }
  const view404 = () => `<div class="page"><h1>Page not found</h1><p class="lede"><a href="#/">Back to the title page</a></p></div>`;

  /* ---------- Router ---------- */
  const tabsEl = document.getElementById("tabs");
  tabsEl.innerHTML = SECTIONS.map((s) => `<li><a href="#/${s.key}" data-key="${s.key}" style="--c:${s.c}"><span class="num">${s.n}</span>${esc(s.title)}</a></li>`).join("");
  const footer = () => `<footer class="site"><span>${esc(P.student)} · ${esc(P.courseNumber)} ${esc(P.course)} · ${esc(P.term)}</span>${has(P.aiNote) ? `<span>${esc(P.aiNote)}</span>` : ""}</footer>`;

  function route() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, anchor] = raw.split("#");
    const parts = path.split("/").filter(Boolean);
    const key = parts[0] || "";
    let html, title = "";
    switch (key) {
      case "": html = viewHome(); break;
      case "contents": html = viewContents(); title = "Table of Contents"; break;
      case "novels": html = parts[1] ? viewNovel(parts[1]) : viewNovels(); title = parts[1] ? (P.novels.find((n) => n.id === parts[1]) || {}).title : "Literature Discussions"; break;
      case "optional": html = viewOptional(); title = "Optional Materials"; break;
      case "le": html = parts[1] && LE_VIEWS[parts[1]] ? LE_VIEWS[parts[1]]() : viewLEs(); title = parts[1] ? `Learning Experience ${parts[1].toUpperCase()}` : "Learning Experiences"; break;
      case "reading-record": html = parts[1] ? viewRecord(parts[1]) : viewRR(); title = parts[1] ? (RR.find((b) => b.n === +parts[1]) || {}).title : "Reading Record"; break;
      case "picture-book": html = viewPictureBook(); title = "Picture Book"; break;
      case "book-study": html = viewBookStudy(); title = "Book Study Presentation"; break;
      default: html = view404();
    }
    $main.innerHTML = html + footer();
    document.title = (title ? `${title} · ` : "") + `Resource Portfolio · ${P.student}`;
    tabsEl.querySelectorAll("a").forEach((a) => (a.dataset.key === key ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    if (key === "reading-record" && !parts[1]) bindRR();
    if (key === "picture-book") bindPB();
    document.body.classList.remove("nav-open"); menuBtn.setAttribute("aria-expanded", "false");
    if (anchor) { const el = document.getElementById(anchor); if (el) { el.scrollIntoView(); return; } }
    window.scrollTo(0, 0);
  }

  const menuBtn = document.getElementById("menuBtn");
  menuBtn.addEventListener("click", () => { const open = document.body.classList.toggle("nav-open"); menuBtn.setAttribute("aria-expanded", String(open)); });
  document.getElementById("scrim").addEventListener("click", () => { document.body.classList.remove("nav-open"); menuBtn.setAttribute("aria-expanded", "false"); });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, select, textarea")) return;
    if (/^#\/picture-book/.test(location.hash) && window.__pbGo) { if (e.key === "ArrowRight") window.__pbGo(1); if (e.key === "ArrowLeft") window.__pbGo(-1); return; }
    const m = location.hash.match(/^#\/reading-record\/(\d+)/); if (!m) return;
    const n = +m[1];
    if (e.key === "ArrowRight" && n < RR.length) location.hash = `#/reading-record/${n + 1}`;
    if (e.key === "ArrowLeft" && n > 1) location.hash = `#/reading-record/${n - 1}`;
  });
  window.addEventListener("hashchange", route);
  route();
})();
