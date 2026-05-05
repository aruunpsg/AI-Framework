// Build the AI Frameworks presentation: Pydantic, LangChain, LangGraph
const pptxgen = require("pptxgenjs");

// ---------- Theme ----------
const C = {
  navyDark:   "0B1437",   // deep midnight - title/section bg
  deepBlue:   "065A82",   // primary
  teal:       "1C7293",   // secondary
  cyan:       "20A4F3",   // accent
  cream:      "F7F4EE",   // light bg
  white:      "FFFFFF",
  ink:        "1B1F3A",   // body text
  muted:      "5B6478",
  card:       "FFFFFF",
  divider:    "E1E5EC",
  pyOrange:   "F6A04D",   // pydantic
  lcGreen:    "13A4A0",   // langchain
  lgPurple:   "7C5CFF",   // langgraph
};

function makeShadow() {
  return { type: "outer", color: "000000", blur: 8, offset: 2, angle: 90, opacity: 0.10 };
}

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5
pres.author = "AI Frameworks Session";
pres.title = "Pydantic, LangChain & LangGraph";
const W = 13.333, H = 7.5;

// ---------- Reusable bits ----------

function addFooter(slide, sectionLabel, pageNum) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: H - 0.35, w: W, h: 0.02,
    fill: { color: C.divider }, line: { color: C.divider, width: 0 }
  });
  slide.addText("AI Frameworks  /  " + sectionLabel, {
    x: 0.5, y: H - 0.32, w: 8, h: 0.3,
    fontSize: 9, color: C.muted, fontFace: "Calibri", margin: 0
  });
  slide.addText(String(pageNum), {
    x: W - 1, y: H - 0.32, w: 0.5, h: 0.3,
    fontSize: 9, color: C.muted, align: "right", fontFace: "Calibri", margin: 0
  });
}

function sectionTitle(slide, eyebrow, title, accentColor) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.55, w: 0.18, h: 0.45,
    fill: { color: accentColor }, line: { color: accentColor, width: 0 }
  });
  slide.addText(eyebrow.toUpperCase(), {
    x: 0.78, y: 0.5, w: 8, h: 0.3,
    fontSize: 11, color: accentColor, bold: true, fontFace: "Calibri", charSpacing: 4, margin: 0
  });
  slide.addText(title, {
    x: 0.5, y: 0.85, w: W - 1, h: 0.7,
    fontSize: 32, color: C.ink, bold: true, fontFace: "Georgia", margin: 0
  });
}

// Letter "badge" - colored circle with a single letter inside (replaces icons)
function letterBadge(slide, x, y, size, color, letter) {
  slide.addShape(pres.shapes.OVAL, {
    x, y, w: size, h: size,
    fill: { color }, line: { color, width: 0 }
  });
  slide.addText(letter, {
    x, y, w: size, h: size,
    fontSize: Math.round(size * 28),
    color: C.white, bold: true, align: "center", valign: "middle",
    fontFace: "Georgia", margin: 0
  });
}

// ---------- Build ----------
let pageCount = 0;
const next = () => ++pageCount;

// ============================================================
// SLIDE 1 — TITLE
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.navyDark };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.25, h: H,
    fill: { color: C.cyan }, line: { color: C.cyan, width: 0 }
  });

  s.addShape(pres.shapes.OVAL, {
    x: W - 3.0, y: -1.5, w: 4, h: 4,
    fill: { color: C.deepBlue, transparency: 60 },
    line: { color: C.deepBlue, width: 0 }
  });
  s.addShape(pres.shapes.OVAL, {
    x: W - 1.8, y: H - 2.2, w: 3.2, h: 3.2,
    fill: { color: C.teal, transparency: 70 },
    line: { color: C.teal, width: 0 }
  });

  s.addText("DEVELOPER SESSION  /  MAY 2026", {
    x: 0.7, y: 1.0, w: 8, h: 0.4,
    fontSize: 12, color: C.cyan, bold: true, fontFace: "Calibri",
    charSpacing: 6, margin: 0
  });

  s.addText("AI Frameworks", {
    x: 0.7, y: 1.6, w: 11, h: 1.2,
    fontSize: 64, color: C.white, bold: true, fontFace: "Georgia", margin: 0
  });

  s.addText("Pydantic  ·  LangChain  ·  LangGraph", {
    x: 0.7, y: 2.9, w: 11, h: 0.7,
    fontSize: 28, color: C.cream, italic: true, fontFace: "Georgia", margin: 0
  });

  // Three pillar blocks
  const pillarY = 4.6, pillarH = 1.4, pillarW = 3.6;
  const pillarStartX = 0.7;
  const gap = 0.3;
  const pillars = [
    { label: "DATA VALIDATION",   desc: "Pydantic",  color: C.pyOrange, letter: "P" },
    { label: "LLM ORCHESTRATION", desc: "LangChain", color: C.lcGreen,  letter: "L" },
    { label: "STATEFUL WORKFLOWS",desc: "LangGraph", color: C.lgPurple, letter: "G" },
  ];
  pillars.forEach((p, i) => {
    const x = pillarStartX + i * (pillarW + gap);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: pillarY, w: pillarW, h: pillarH,
      fill: { color: p.color }, line: { color: p.color, width: 0 }
    });
    // small white letter circle
    s.addShape(pres.shapes.OVAL, {
      x: x + 0.25, y: pillarY + 0.3, w: 0.8, h: 0.8,
      fill: { color: C.white, transparency: 80 }, line: { color: C.white, width: 0 }
    });
    s.addText(p.letter, {
      x: x + 0.25, y: pillarY + 0.3, w: 0.8, h: 0.8,
      fontSize: 32, color: C.white, bold: true, align: "center", valign: "middle",
      fontFace: "Georgia", margin: 0
    });
    s.addText(p.label, {
      x: x + 1.2, y: pillarY + 0.3, w: pillarW - 1.3, h: 0.3,
      fontSize: 10, color: C.white, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
    });
    s.addText(p.desc, {
      x: x + 1.2, y: pillarY + 0.6, w: pillarW - 1.3, h: 0.5,
      fontSize: 22, color: C.white, bold: true, fontFace: "Georgia", margin: 0
    });
  });

  s.addText("Presented by  ·  AI Engineering", {
    x: 0.7, y: H - 0.8, w: 8, h: 0.3,
    fontSize: 12, color: C.cream, fontFace: "Calibri", margin: 0
  });
}

// ============================================================
// SLIDE 2 — AGENDA
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "Session overview", "What we will cover today", C.deepBlue);

  const items = [
    { n: "01", title: "Why these frameworks matter", desc: "The modern AI/LLM application stack" },
    { n: "02", title: "Pydantic",   desc: "Type-safe data models & validation" },
    { n: "03", title: "LangChain",  desc: "Composing prompts, models & tools into chains" },
    { n: "04", title: "LangGraph",  desc: "Building stateful, multi-step agent workflows" },
    { n: "05", title: "How they fit together", desc: "A combined mental model" },
    { n: "06", title: "Hands-on & resources", desc: "Code samples, setup and what to read next" },
  ];

  const startY = 1.85, rowH = 0.78, rowW = 12.3, x0 = 0.5;
  items.forEach((it, i) => {
    const y = startY + i * rowH;
    s.addShape(pres.shapes.RECTANGLE, {
      x: x0, y, w: rowW, h: rowH - 0.12,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: x0, y, w: 0.08, h: rowH - 0.12,
      fill: { color: C.cyan }, line: { color: C.cyan, width: 0 }
    });
    s.addText(it.n, {
      x: x0 + 0.3, y: y + 0.12, w: 0.9, h: 0.5,
      fontSize: 22, color: C.cyan, bold: true, fontFace: "Georgia", margin: 0
    });
    s.addText(it.title, {
      x: x0 + 1.3, y: y + 0.06, w: 5.5, h: 0.35,
      fontSize: 17, color: C.ink, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(it.desc, {
      x: x0 + 1.3, y: y + 0.36, w: 10.5, h: 0.3,
      fontSize: 12, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "Agenda", next());
}

// ============================================================
// SLIDE 3 — WHY THESE FRAMEWORKS
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "The bigger picture", "Why these three frameworks?", C.deepBlue);

  // Left column: pain points
  s.addText("BUILDING WITH LLMS IS HARD", {
    x: 0.5, y: 1.85, w: 6, h: 0.35,
    fontSize: 12, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });
  const pains = [
    "Models return free-form text that is hard to parse",
    "Apps need many steps: retrieve, prompt, call, validate",
    "Real workflows need state, retries and branching",
    "Data flowing in and out must be predictable",
  ];
  pains.forEach((p, i) => {
    const y = 2.3 + i * 0.62;
    s.addShape(pres.shapes.OVAL, {
      x: 0.55, y: y + 0.05, w: 0.18, h: 0.18,
      fill: { color: C.cyan }, line: { color: C.cyan, width: 0 }
    });
    s.addText(p, {
      x: 0.9, y, w: 5.6, h: 0.5,
      fontSize: 14, color: C.ink, fontFace: "Calibri", margin: 0
    });
  });

  // Right column: framework cards
  const cards = [
    { title: "Pydantic",  sub: "Validation",    desc: "Define shape of data with Python types - get parsing, errors and JSON for free.", color: C.pyOrange, letter: "P" },
    { title: "LangChain", sub: "Orchestration", desc: "Reusable building blocks: prompts, models, parsers, tools - composed into chains.",     color: C.lcGreen,  letter: "L" },
    { title: "LangGraph", sub: "Workflows",     desc: "A graph engine for state machines: agents, branching, loops and human-in-the-loop.",   color: C.lgPurple, letter: "G" },
  ];

  const cardX = 7, cardW = 5.8, cardH = 1.4, gapY = 0.2;
  cards.forEach((c, i) => {
    const y = 1.85 + i * (cardH + gapY);
    s.addShape(pres.shapes.RECTANGLE, {
      x: cardX, y, w: cardW, h: cardH,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: cardX, y, w: 0.1, h: cardH,
      fill: { color: c.color }, line: { color: c.color, width: 0 }
    });
    letterBadge(s, cardX + 0.3, y + 0.3, 0.8, c.color, c.letter);
    s.addText(c.title, {
      x: cardX + 1.25, y: y + 0.18, w: cardW - 1.4, h: 0.35,
      fontSize: 18, color: C.ink, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(c.sub.toUpperCase(), {
      x: cardX + 1.25, y: y + 0.5, w: cardW - 1.4, h: 0.25,
      fontSize: 9, color: c.color, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
    });
    s.addText(c.desc, {
      x: cardX + 1.25, y: y + 0.75, w: cardW - 1.4, h: 0.6,
      fontSize: 11, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "Why these frameworks", next());
}

// ============================================================
// SLIDE 4 — PYDANTIC: WHAT IT IS
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "Pydantic", "Type-safe data, the Python way", C.pyOrange);

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 7.5, h: 1.1,
    fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
    shadow: makeShadow()
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 0.1, h: 1.1,
    fill: { color: C.pyOrange }, line: { color: C.pyOrange, width: 0 }
  });
  s.addText("Define your data with regular Python type hints. Pydantic enforces the schema at runtime, raising clear errors when inputs do not match.", {
    x: 0.85, y: 1.95, w: 7.0, h: 0.95,
    fontSize: 14, color: C.ink, italic: true, fontFace: "Georgia", margin: 0
  });

  // Right: stats / quick facts
  const facts = [
    { k: "20M+", v: "downloads / month" },
    { k: "v2",   v: "Rust core, very fast" },
    { k: "JSON", v: "schema in one call" },
  ];
  facts.forEach((f, i) => {
    const x = 8.4 + i * 1.6;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.85, w: 1.5, h: 1.1,
      fill: { color: C.navyDark }, line: { color: C.navyDark, width: 0 }
    });
    s.addText(f.k, {
      x, y: 1.95, w: 1.5, h: 0.55,
      fontSize: 24, color: C.white, bold: true, align: "center", fontFace: "Georgia", margin: 0
    });
    s.addText(f.v, {
      x, y: 2.5, w: 1.5, h: 0.4,
      fontSize: 9, color: C.cyan, align: "center", fontFace: "Calibri", margin: 0
    });
  });

  // 3 feature columns
  const features = [
    { letter: "V", title: "Validation",   desc: "Reject bad inputs early with descriptive errors." },
    { letter: "S", title: "Serialization", desc: "Convert models to dicts and JSON instantly." },
    { letter: "T", title: "Editor support", desc: "Full type hints - autocomplete and mypy." },
  ];
  const fX = 0.5, fY = 3.3, fW = 4.1, fH = 3.4, fGap = 0.2;
  features.forEach((f, i) => {
    const x = fX + i * (fW + fGap);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: fY, w: fW, h: fH,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    letterBadge(s, x + (fW/2 - 0.5), fY + 0.5, 1.0, C.pyOrange, f.letter);
    s.addText(f.title, {
      x: x + 0.3, y: fY + 1.7, w: fW - 0.6, h: 0.4,
      fontSize: 18, color: C.ink, bold: true, align: "center", fontFace: "Calibri", margin: 0
    });
    s.addText(f.desc, {
      x: x + 0.3, y: fY + 2.15, w: fW - 0.6, h: 1.1,
      fontSize: 12, color: C.muted, align: "center", fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "Pydantic / Overview", next());
}

// ============================================================
// SLIDE 5 — PYDANTIC: CODE WALKTHROUGH
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "Pydantic in code", "A model in 6 lines", C.pyOrange);

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 7.5, h: 4.9,
    fill: { color: C.navyDark }, line: { color: C.navyDark, width: 0 }
  });
  s.addText("user.py", {
    x: 0.7, y: 1.95, w: 4, h: 0.3,
    fontSize: 10, color: C.cyan, fontFace: "Consolas", margin: 0
  });
  s.addText([
    { text: "from pydantic import BaseModel, EmailStr, Field\n", options: { color: "F8F8F2" } },
    { text: "\n" },
    { text: "class User(BaseModel):\n", options: { color: "8BE9FD" } },
    { text: "    id: int\n",                              options: { color: "F8F8F2" } },
    { text: "    name: str = Field(min_length=1)\n",       options: { color: "F8F8F2" } },
    { text: "    email: EmailStr\n",                       options: { color: "F8F8F2" } },
    { text: "    age: int | None = None\n",                options: { color: "F8F8F2" } },
    { text: "\n" },
    { text: "u = User(id=1, name=\"Ada\", email=\"a@x.io\")\n", options: { color: "FFB86C" } },
    { text: "print(u.model_dump_json())\n",                options: { color: "FFB86C" } },
  ], {
    x: 0.7, y: 2.3, w: 7.2, h: 4.4,
    fontSize: 14, fontFace: "Consolas", color: C.white, margin: 0,
    paraSpaceBefore: 0
  });

  s.addText("WHAT IS HAPPENING", {
    x: 8.3, y: 1.85, w: 4.5, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });
  const notes = [
    { t: "BaseModel", d: "Inherit from this to get validation for free." },
    { t: "Field(...)", d: "Adds extra rules like min_length, max, regex." },
    { t: "EmailStr",  d: "Built-in special types validate format for you." },
    { t: "Optional",  d: "Use union with None for fields that may be missing." },
    { t: "model_dump_json", d: "One call to serialize to JSON." },
  ];
  notes.forEach((n, i) => {
    const y = 2.25 + i * 0.85;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.3, y, w: 4.5, h: 0.75,
      fill: { color: C.white }, line: { color: C.divider, width: 0.5 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.3, y, w: 0.06, h: 0.75,
      fill: { color: C.pyOrange }, line: { color: C.pyOrange, width: 0 }
    });
    s.addText(n.t, {
      x: 8.5, y: y + 0.05, w: 4.2, h: 0.3,
      fontSize: 12, color: C.pyOrange, bold: true, fontFace: "Consolas", margin: 0
    });
    s.addText(n.d, {
      x: 8.5, y: y + 0.34, w: 4.2, h: 0.4,
      fontSize: 10, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "Pydantic / Code", next());
}

// ============================================================
// SLIDE 6 — PYDANTIC: WHEN TO USE
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "Pydantic", "When you reach for it", C.pyOrange);

  const items = [
    { letter: "A", title: "API request/response models",  desc: "FastAPI uses Pydantic to validate every endpoint." },
    { letter: "L", title: "LLM structured output",        desc: "Force the model to return a typed object you can trust." },
    { letter: "C", title: "Configuration & settings",     desc: "Read env vars and YAML into validated settings." },
    { letter: "D", title: "Data pipelines",               desc: "Validate rows of data before they enter your system." },
  ];

  const x0 = 0.5, y0 = 1.85, w = 6.15, h = 2.45, gx = 0.2, gy = 0.2;
  items.forEach((it, i) => {
    const col = i % 2, row = Math.floor(i/2);
    const x = x0 + col * (w + gx);
    const y = y0 + row * (h + gy);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w, h,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    letterBadge(s, x + 0.3, y + 0.3, 0.85, C.pyOrange, it.letter);
    s.addText(it.title, {
      x: x + 1.35, y: y + 0.3, w: w - 1.5, h: 0.5,
      fontSize: 17, color: C.ink, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(it.desc, {
      x: x + 1.35, y: y + 0.85, w: w - 1.5, h: 1.3,
      fontSize: 12, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "Pydantic / Use cases", next());
}

// ============================================================
// SLIDE 7 — LANGCHAIN: WHAT IT IS
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "LangChain", "Glue for LLM applications", C.lcGreen);

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 12.3, h: 1.0,
    fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
    shadow: makeShadow()
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 0.1, h: 1.0,
    fill: { color: C.lcGreen }, line: { color: C.lcGreen, width: 0 }
  });
  s.addText("LangChain provides reusable components for LLM apps and a simple way to compose them - chains of prompts, models, parsers and tools.", {
    x: 0.85, y: 1.95, w: 11.8, h: 0.85,
    fontSize: 15, color: C.ink, italic: true, fontFace: "Georgia", margin: 0
  });

  // Building blocks row (5 blocks)
  const blocks = [
    { name: "Prompts",     desc: "Templates with variables" },
    { name: "Models",      desc: "Chat & LLM clients" },
    { name: "Parsers",     desc: "Turn text into objects" },
    { name: "Tools",       desc: "Functions the LLM can call" },
    { name: "Memory",      desc: "Conversation history" },
  ];
  const bX0 = 0.5, bY = 3.2, bW = 2.4, bH = 1.5, bGap = 0.05;
  blocks.forEach((b, i) => {
    const x = bX0 + i * (bW + bGap);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: bY, w: bW, h: bH,
      fill: { color: C.lcGreen }, line: { color: C.lcGreen, width: 0 }
    });
    s.addText(b.name, {
      x: x + 0.15, y: bY + 0.3, w: bW - 0.3, h: 0.4,
      fontSize: 18, color: C.white, bold: true, align: "center", fontFace: "Calibri", margin: 0
    });
    s.addText(b.desc, {
      x: x + 0.15, y: bY + 0.75, w: bW - 0.3, h: 0.6,
      fontSize: 11, color: C.cream, align: "center", fontFace: "Calibri", margin: 0
    });
  });

  s.addText("Composed with the pipe operator:  prompt  |  model  |  parser", {
    x: 0.5, y: 5.0, w: 12.3, h: 0.4,
    fontSize: 13, color: C.muted, italic: true, align: "center", fontFace: "Calibri", margin: 0
  });

  // The chain visual
  const links = ["Prompt", "LLM", "Parser", "Output"];
  const lW = 2.2, lH = 0.85, lY = 5.6, lGap = 0.6;
  const totalW = lW * 4 + lGap * 3;
  const lX0 = (W - totalW) / 2;
  links.forEach((name, i) => {
    const x = lX0 + i * (lW + lGap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: lY, w: lW, h: lH,
      fill: { color: C.white }, line: { color: C.lcGreen, width: 1.5 },
      rectRadius: 0.12
    });
    s.addText(name, {
      x, y: lY + 0.2, w: lW, h: 0.5,
      fontSize: 16, color: C.lcGreen, bold: true, align: "center", fontFace: "Calibri", margin: 0
    });
    if (i < links.length - 1) {
      s.addShape(pres.shapes.LINE, {
        x: x + lW + 0.05, y: lY + lH/2, w: lGap - 0.1, h: 0,
        line: { color: C.lcGreen, width: 2, endArrowType: "triangle" }
      });
    }
  });

  addFooter(s, "LangChain / Overview", next());
}

// ============================================================
// SLIDE 8 — LANGCHAIN: CODE WALKTHROUGH
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "LangChain in code", "A summarizer in 8 lines", C.lcGreen);

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 7.5, h: 4.9,
    fill: { color: C.navyDark }, line: { color: C.navyDark, width: 0 }
  });
  s.addText("summarize.py", {
    x: 0.7, y: 1.95, w: 4, h: 0.3,
    fontSize: 10, color: C.cyan, fontFace: "Consolas", margin: 0
  });
  s.addText([
    { text: "from langchain_openai import ChatOpenAI\n",          options: { color: "F8F8F2" } },
    { text: "from langchain_core.prompts import ChatPromptTemplate\n", options: { color: "F8F8F2" } },
    { text: "from langchain_core.output_parsers import StrOutputParser\n\n", options: { color: "F8F8F2" } },
    { text: "prompt = ChatPromptTemplate.from_messages([\n",      options: { color: "8BE9FD" } },
    { text: "    (\"system\", \"You are a concise tech writer.\"),\n", options: { color: "F8F8F2" } },
    { text: "    (\"user\", \"Summarize:\\n\\n{text}\"),\n",       options: { color: "F8F8F2" } },
    { text: "])\n\n",                                               options: { color: "F8F8F2" } },
    { text: "model = ChatOpenAI(model=\"gpt-4o-mini\")\n",         options: { color: "F8F8F2" } },
    { text: "chain = prompt | model | StrOutputParser()\n\n",     options: { color: "FFB86C" } },
    { text: "print(chain.invoke({\"text\": article}))\n",         options: { color: "FFB86C" } },
  ], {
    x: 0.7, y: 2.3, w: 7.2, h: 4.4,
    fontSize: 12, fontFace: "Consolas", color: C.white, margin: 0
  });

  s.addText("WHAT IS HAPPENING", {
    x: 8.3, y: 1.85, w: 4.5, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });
  const notes = [
    { t: "ChatPromptTemplate", d: "Reusable prompt with placeholders like {text}." },
    { t: "ChatOpenAI",         d: "A chat model client; swap providers without rewriting the chain." },
    { t: "prompt | model | parser", d: "The 'pipe' composes runnables into one chain." },
    { t: "StrOutputParser",    d: "Pulls plain text out of the model response." },
    { t: ".invoke(...)",       d: "Run once. Also has .stream() and .batch()." },
  ];
  notes.forEach((n, i) => {
    const y = 2.25 + i * 0.85;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.3, y, w: 4.5, h: 0.75,
      fill: { color: C.white }, line: { color: C.divider, width: 0.5 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.3, y, w: 0.06, h: 0.75,
      fill: { color: C.lcGreen }, line: { color: C.lcGreen, width: 0 }
    });
    s.addText(n.t, {
      x: 8.5, y: y + 0.05, w: 4.2, h: 0.3,
      fontSize: 11, color: C.lcGreen, bold: true, fontFace: "Consolas", margin: 0
    });
    s.addText(n.d, {
      x: 8.5, y: y + 0.34, w: 4.2, h: 0.4,
      fontSize: 10, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "LangChain / Code", next());
}

// ============================================================
// SLIDE 9 — LANGCHAIN: WHEN TO USE
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "LangChain", "Common use cases", C.lcGreen);

  const items = [
    { letter: "Q", title: "Q&A over documents (RAG)",     desc: "Combine retrieval + LLM with a few primitives." },
    { letter: "S", title: "Summarization & extraction",   desc: "Turn long text into short answers or structured data." },
    { letter: "A", title: "Agents calling tools",         desc: "Let the model use functions and APIs you define." },
    { letter: "P", title: "Multi-step pipelines",         desc: "Chain prompts, parse outputs, route by content." },
  ];

  const x0 = 0.5, y0 = 1.85, w = 6.15, h = 2.45, gx = 0.2, gy = 0.2;
  items.forEach((it, i) => {
    const col = i % 2, row = Math.floor(i/2);
    const x = x0 + col * (w + gx);
    const y = y0 + row * (h + gy);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w, h,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    letterBadge(s, x + 0.3, y + 0.3, 0.85, C.lcGreen, it.letter);
    s.addText(it.title, {
      x: x + 1.35, y: y + 0.3, w: w - 1.5, h: 0.5,
      fontSize: 17, color: C.ink, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(it.desc, {
      x: x + 1.35, y: y + 0.85, w: w - 1.5, h: 1.3,
      fontSize: 12, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "LangChain / Use cases", next());
}

// ============================================================
// SLIDE 10 — LANGGRAPH: WHAT IT IS
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "LangGraph", "When you need a real workflow", C.lgPurple);

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 12.3, h: 1.0,
    fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
    shadow: makeShadow()
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 0.1, h: 1.0,
    fill: { color: C.lgPurple }, line: { color: C.lgPurple, width: 0 }
  });
  s.addText("LangGraph models your app as a graph of nodes that share state. Perfect for agents, branching logic, retries, loops and human-in-the-loop steps.", {
    x: 0.85, y: 1.95, w: 11.8, h: 0.85,
    fontSize: 15, color: C.ink, italic: true, fontFace: "Georgia", margin: 0
  });

  // Left: Concepts
  s.addText("CORE CONCEPTS", {
    x: 0.5, y: 3.2, w: 5, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });
  const concepts = [
    { t: "State",  d: "A typed dict that flows through the graph." },
    { t: "Nodes",  d: "Plain functions that read and update state." },
    { t: "Edges",  d: "Connect nodes - fixed or conditional." },
    { t: "Graph",  d: "Compile and run with .invoke() or .stream()." },
  ];
  concepts.forEach((c, i) => {
    const y = 3.55 + i * 0.7;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y, w: 6, h: 0.6,
      fill: { color: C.white }, line: { color: C.divider, width: 0.5 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y, w: 0.08, h: 0.6,
      fill: { color: C.lgPurple }, line: { color: C.lgPurple, width: 0 }
    });
    s.addText(c.t, {
      x: 0.7, y: y + 0.05, w: 1.2, h: 0.5,
      fontSize: 14, color: C.lgPurple, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(c.d, {
      x: 1.95, y: y + 0.1, w: 4.5, h: 0.45,
      fontSize: 12, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  // Right: Mini graph diagram
  s.addText("A SIMPLE GRAPH", {
    x: 7.2, y: 3.2, w: 5, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });

  // Vertical layout so arrows never cross box text
  const nodeW = 1.6, nodeH = 0.5;
  const colLeft = 8.0, colRight = 11.2, colCenter = 9.6;
  const nodes = [
    { name: "START",    x: colCenter, y: 3.65, color: C.muted },
    { name: "classify", x: colCenter, y: 4.40, color: C.lgPurple },
    { name: "answer",   x: colLeft,   y: 5.30, color: C.lgPurple },
    { name: "ask_user", x: colRight,  y: 5.30, color: C.lgPurple },
    { name: "END",      x: colCenter, y: 6.30, color: C.muted },
  ];
  nodes.forEach(n => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: n.x, y: n.y, w: nodeW, h: nodeH,
      fill: { color: C.white }, line: { color: n.color, width: 1.5 },
      rectRadius: 0.08
    });
    s.addText(n.name, {
      x: n.x, y: n.y + 0.06, w: nodeW, h: nodeH - 0.1,
      fontSize: 11, color: n.color, bold: true, align: "center", valign: "middle",
      fontFace: "Consolas", margin: 0
    });
  });
  // Edge helper: anchor on box borders, not centers
  function drawEdge(a, b) {
    const aCx = a.x + nodeW/2, aCy = a.y + nodeH/2;
    const bCx = b.x + nodeW/2, bCy = b.y + nodeH/2;
    let sx, sy, ex, ey;
    if (Math.abs(bCy - aCy) >= Math.abs(bCx - aCx)) {
      sx = aCx;
      sy = bCy > aCy ? a.y + nodeH : a.y;
      ex = bCx;
      ey = bCy > aCy ? b.y : b.y + nodeH;
    } else {
      sx = bCx > aCx ? a.x + nodeW : a.x;
      sy = aCy;
      ex = bCx > aCx ? b.x : b.x + nodeW;
      ey = bCy;
    }
    s.addShape(pres.shapes.LINE, {
      x: sx, y: sy, w: ex - sx, h: ey - sy,
      line: { color: C.muted, width: 1.25, endArrowType: "triangle" }
    });
  }
  const edges = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 3, to: 4 },
  ];
  edges.forEach(e => drawEdge(nodes[e.from], nodes[e.to]));

  addFooter(s, "LangGraph / Overview", next());
}

// ============================================================
// SLIDE 11 — LANGGRAPH: CODE WALKTHROUGH
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "LangGraph in code", "Two nodes and an edge", C.lgPurple);

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.85, w: 7.8, h: 4.9,
    fill: { color: C.navyDark }, line: { color: C.navyDark, width: 0 }
  });
  s.addText("graph.py", {
    x: 0.7, y: 1.95, w: 4, h: 0.3,
    fontSize: 10, color: C.cyan, fontFace: "Consolas", margin: 0
  });
  s.addText([
    { text: "from typing import TypedDict\n",                  options: { color: "F8F8F2" } },
    { text: "from langgraph.graph import StateGraph, START, END\n\n", options: { color: "F8F8F2" } },
    { text: "class State(TypedDict):\n",                      options: { color: "8BE9FD" } },
    { text: "    text: str\n",                                  options: { color: "F8F8F2" } },
    { text: "    summary: str\n\n",                             options: { color: "F8F8F2" } },
    { text: "def shorten(s: State) -> State:\n",               options: { color: "FFB86C" } },
    { text: "    return {\"summary\": s[\"text\"][:80]}\n\n",  options: { color: "F8F8F2" } },
    { text: "def upper(s: State) -> State:\n",                 options: { color: "FFB86C" } },
    { text: "    return {\"summary\": s[\"summary\"].upper()}\n\n", options: { color: "F8F8F2" } },
    { text: "g = StateGraph(State)\n",                          options: { color: "F8F8F2" } },
    { text: "g.add_node(\"shorten\", shorten)\n",              options: { color: "F8F8F2" } },
    { text: "g.add_node(\"upper\",   upper)\n",                options: { color: "F8F8F2" } },
    { text: "g.add_edge(START, \"shorten\")\n",                options: { color: "F8F8F2" } },
    { text: "g.add_edge(\"shorten\", \"upper\")\n",            options: { color: "F8F8F2" } },
    { text: "g.add_edge(\"upper\", END)\n",                    options: { color: "F8F8F2" } },
    { text: "app = g.compile()\n",                              options: { color: "FFB86C" } },
  ], {
    x: 0.7, y: 2.3, w: 7.5, h: 4.4,
    fontSize: 11, fontFace: "Consolas", color: C.white, margin: 0
  });

  s.addText("WHAT IS HAPPENING", {
    x: 8.6, y: 1.85, w: 4.3, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });
  const notes = [
    { t: "State",      d: "A TypedDict that defines what flows between nodes." },
    { t: "Nodes",      d: "Pure functions that take state and return updates." },
    { t: "add_edge",   d: "Connect nodes; START/END are special markers." },
    { t: "compile()",  d: "Returns a runnable: app.invoke({\"text\": \"...\"})." },
    { t: "Bonus",      d: "add_conditional_edges lets you branch based on state." },
  ];
  notes.forEach((n, i) => {
    const y = 2.25 + i * 0.85;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.6, y, w: 4.3, h: 0.75,
      fill: { color: C.white }, line: { color: C.divider, width: 0.5 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.6, y, w: 0.06, h: 0.75,
      fill: { color: C.lgPurple }, line: { color: C.lgPurple, width: 0 }
    });
    s.addText(n.t, {
      x: 8.8, y: y + 0.05, w: 4.0, h: 0.3,
      fontSize: 11, color: C.lgPurple, bold: true, fontFace: "Consolas", margin: 0
    });
    s.addText(n.d, {
      x: 8.8, y: y + 0.34, w: 4.0, h: 0.4,
      fontSize: 10, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "LangGraph / Code", next());
}

// ============================================================
// SLIDE 12 — LANGGRAPH: WHEN TO USE
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "LangGraph", "Reach for it when...", C.lgPurple);

  const items = [
    { letter: "B", title: "Branching workflows",        desc: "Different next steps based on the model's decision." },
    { letter: "T", title: "Agents with tools & loops",   desc: "Plan, call tool, observe, repeat until done." },
    { letter: "M", title: "Multi-agent systems",         desc: "Specialist nodes hand off work to each other." },
    { letter: "H", title: "Human-in-the-loop",           desc: "Pause for approval, then resume from saved state." },
  ];

  const x0 = 0.5, y0 = 1.85, w = 6.15, h = 2.45, gx = 0.2, gy = 0.2;
  items.forEach((it, i) => {
    const col = i % 2, row = Math.floor(i/2);
    const x = x0 + col * (w + gx);
    const y = y0 + row * (h + gy);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w, h,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    letterBadge(s, x + 0.3, y + 0.3, 0.85, C.lgPurple, it.letter);
    s.addText(it.title, {
      x: x + 1.35, y: y + 0.3, w: w - 1.5, h: 0.5,
      fontSize: 17, color: C.ink, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(it.desc, {
      x: x + 1.35, y: y + 0.85, w: w - 1.5, h: 1.3,
      fontSize: 12, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "LangGraph / Use cases", next());
}

// ============================================================
// SLIDE 13 — HOW THEY FIT TOGETHER
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "Putting it together", "How the three frameworks work as a stack", C.deepBlue);

  const layers = [
    { name: "LangGraph", sub: "Workflow & state",       color: C.lgPurple, desc: "The conductor: decides what runs next, keeps state across steps." },
    { name: "LangChain", sub: "LLM building blocks",    color: C.lcGreen,  desc: "The instruments: prompts, model clients, parsers, tools, retrievers." },
    { name: "Pydantic",  sub: "Data contracts",         color: C.pyOrange, desc: "The sheet music: defines the exact shape of inputs and outputs." },
  ];

  const layerY0 = 2.0, layerH = 1.1, layerGap = 0.15, layerX = 0.5, layerW = 7.5;
  layers.forEach((l, i) => {
    const y = layerY0 + i * (layerH + layerGap);
    s.addShape(pres.shapes.RECTANGLE, {
      x: layerX, y, w: layerW, h: layerH,
      fill: { color: l.color }, line: { color: l.color, width: 0 }
    });
    s.addText(l.name, {
      x: layerX + 0.3, y: y + 0.18, w: 3, h: 0.45,
      fontSize: 22, color: C.white, bold: true, fontFace: "Georgia", margin: 0
    });
    s.addText(l.sub.toUpperCase(), {
      x: layerX + 0.3, y: y + 0.62, w: 3, h: 0.3,
      fontSize: 10, color: C.white, charSpacing: 4, fontFace: "Calibri", margin: 0
    });
    s.addText(l.desc, {
      x: layerX + 3.5, y: y + 0.3, w: layerW - 3.8, h: 0.7,
      fontSize: 12, color: C.white, fontFace: "Calibri", margin: 0
    });
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 8.4, y: 2.0, w: 4.4, h: 4.7,
    fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
    shadow: makeShadow()
  });
  s.addText("EXAMPLE: SUPPORT BOT", {
    x: 8.6, y: 2.15, w: 4.0, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });

  const steps = [
    { c: C.lgPurple, t: "LangGraph", d: "Routes a ticket through classify, answer, escalate." },
    { c: C.lcGreen,  t: "LangChain", d: "Each node uses a chain to call the LLM with tools." },
    { c: C.pyOrange, t: "Pydantic",  d: "Ticket and Reply models guarantee clean data in/out." },
  ];
  steps.forEach((st, i) => {
    const y = 2.55 + i * 1.35;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.6, y, w: 4.0, h: 1.2,
      fill: { color: C.cream }, line: { color: C.divider, width: 0.5 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 8.6, y, w: 0.08, h: 1.2,
      fill: { color: st.c }, line: { color: st.c, width: 0 }
    });
    s.addText(st.t, {
      x: 8.8, y: y + 0.1, w: 3.7, h: 0.35,
      fontSize: 14, color: st.c, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(st.d, {
      x: 8.8, y: y + 0.45, w: 3.7, h: 0.7,
      fontSize: 11, color: C.muted, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "How they fit together", next());
}

// ============================================================
// SLIDE 14 — SETUP / INSTALL
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "Hands-on", "Setting up your environment", C.deepBlue);

  const steps = [
    { n: "1", t: "Create a virtual environment",   c: "python -m venv .venv && source .venv/bin/activate" },
    { n: "2", t: "Install the three frameworks",   c: "pip install pydantic langchain langchain-openai langgraph" },
    { n: "3", t: "Set your API key",               c: "export OPENAI_API_KEY=sk-..." },
    { n: "4", t: "Run the example scripts",        c: "python code/pydantic/example.py" },
  ];

  const sx = 0.5, sy = 1.95, sw = 12.3, sh = 1.05, sgap = 0.15;
  steps.forEach((st, i) => {
    const y = sy + i * (sh + sgap);
    s.addShape(pres.shapes.RECTANGLE, {
      x: sx, y, w: sw, h: sh,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    s.addShape(pres.shapes.OVAL, {
      x: sx + 0.25, y: y + 0.25, w: 0.55, h: 0.55,
      fill: { color: C.deepBlue }, line: { color: C.deepBlue, width: 0 }
    });
    s.addText(st.n, {
      x: sx + 0.25, y: y + 0.27, w: 0.55, h: 0.5,
      fontSize: 18, color: C.white, bold: true, align: "center", fontFace: "Calibri", margin: 0
    });
    s.addText(st.t, {
      x: sx + 1.05, y: y + 0.18, w: 5.5, h: 0.35,
      fontSize: 14, color: C.ink, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: sx + 1.05, y: y + 0.5, w: sw - 1.3, h: 0.45,
      fill: { color: C.navyDark }, line: { color: C.navyDark, width: 0 }
    });
    s.addText(st.c, {
      x: sx + 1.2, y: y + 0.55, w: sw - 1.5, h: 0.4,
      fontSize: 12, color: C.cyan, fontFace: "Consolas", margin: 0
    });
  });

  addFooter(s, "Setup", next());
}

// ============================================================
// SLIDE 15 — RESOURCES & NEXT STEPS
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.cream };
  sectionTitle(s, "Keep learning", "Resources & next steps", C.deepBlue);

  s.addText("OFFICIAL DOCS", {
    x: 0.5, y: 1.9, w: 6, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });
  const docs = [
    { name: "Pydantic",  url: "docs.pydantic.dev",        color: C.pyOrange },
    { name: "LangChain", url: "python.langchain.com",     color: C.lcGreen },
    { name: "LangGraph", url: "langchain-ai.github.io/langgraph", color: C.lgPurple },
  ];
  docs.forEach((d, i) => {
    const y = 2.3 + i * 1.0;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y, w: 6.2, h: 0.85,
      fill: { color: C.white }, line: { color: C.divider, width: 0.75 },
      shadow: makeShadow()
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y, w: 0.1, h: 0.85,
      fill: { color: d.color }, line: { color: d.color, width: 0 }
    });
    s.addText(d.name, {
      x: 0.8, y: y + 0.1, w: 5.5, h: 0.35,
      fontSize: 17, color: C.ink, bold: true, fontFace: "Calibri", margin: 0
    });
    s.addText(d.url, {
      x: 0.8, y: y + 0.45, w: 5.5, h: 0.35,
      fontSize: 13, color: d.color, fontFace: "Consolas", margin: 0
    });
  });

  s.addText("PRACTICE IDEAS", {
    x: 7.0, y: 1.9, w: 6, h: 0.3,
    fontSize: 11, color: C.muted, bold: true, charSpacing: 4, fontFace: "Calibri", margin: 0
  });
  const ideas = [
    { t: "Build a Pydantic schema for your favourite API and validate sample data." },
    { t: "Write a 3-step LangChain chain: prompt, model, JSON parser." },
    { t: "Turn that chain into a LangGraph with one conditional edge." },
    { t: "Add a tool the agent can call - like a calculator or web search." },
  ];
  ideas.forEach((it, i) => {
    const y = 2.3 + i * 0.78;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 7.0, y, w: 5.8, h: 0.65,
      fill: { color: C.white }, line: { color: C.divider, width: 0.5 }
    });
    s.addText(String(i + 1), {
      x: 7.1, y: y + 0.13, w: 0.4, h: 0.4,
      fontSize: 16, color: C.cyan, bold: true, align: "center", fontFace: "Georgia", margin: 0
    });
    s.addText(it.t, {
      x: 7.6, y: y + 0.1, w: 5.1, h: 0.5,
      fontSize: 12, color: C.ink, fontFace: "Calibri", margin: 0
    });
  });

  addFooter(s, "Resources", next());
}

// ============================================================
// SLIDE 16 — Q&A / THANK YOU
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.navyDark };

  s.addShape(pres.shapes.OVAL, {
    x: -2, y: -2, w: 6, h: 6,
    fill: { color: C.deepBlue, transparency: 70 },
    line: { color: C.deepBlue, width: 0 }
  });
  s.addShape(pres.shapes.OVAL, {
    x: W - 4, y: H - 4, w: 6, h: 6,
    fill: { color: C.teal, transparency: 70 },
    line: { color: C.teal, width: 0 }
  });

  s.addText("THANK YOU", {
    x: 0, y: 2.5, w: W, h: 1.0,
    fontSize: 12, color: C.cyan, bold: true, align: "center",
    charSpacing: 12, fontFace: "Calibri", margin: 0
  });
  s.addText("Questions?", {
    x: 0, y: 3.0, w: W, h: 1.4,
    fontSize: 76, color: C.white, bold: true, align: "center",
    fontFace: "Georgia", margin: 0
  });
  s.addText("Code & slides:  github.com/aruunpsg/AI-Framework", {
    x: 0, y: 4.7, w: W, h: 0.5,
    fontSize: 16, color: C.cream, italic: true, align: "center",
    fontFace: "Georgia", margin: 0
  });
}

pres.writeFile({ fileName: "AI_Frameworks_Session.pptx" })
  .then(() => console.log("Wrote AI_Frameworks_Session.pptx"));
