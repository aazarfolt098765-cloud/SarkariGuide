import React, { useState, useEffect, useMemo, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  Search,
  MapPin,
  Bookmark,
  Compass,
  MessageCircle,
  ShieldCheck,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Circle,
  ExternalLink,
  IdCard,
  Plane,
  GraduationCap,
  HandHeart,
  House,
  BriefcaseBusiness,
  MessageSquareText,
  BookOpen,
  Baby,
  UsersRound,
  ScrollText,
  CarFront,
  WalletCards,
  Globe2,
  Mic,
  Send,
  FileCheck2,
  FolderOpen,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Info,
  ClipboardList,
  ListFilter,
  Landmark,
  FileText,
  Download,
  Trash2,
  CircleHelp,
  Clock,
  Check,
  PanelLeftClose,
  Menu as MenuIcon,
  RefreshCw,
  Lightbulb,
  Languages,
} from "lucide-react";
import {
  categories,
  services,
  provinces,
  journeys,
  getService,
} from "./data.js";
import "./style.css";
const icons = {
  IdCard,
  Plane,
  GraduationCap,
  HandHeart,
  House,
  BriefcaseBusiness,
  MessageSquareText,
  BookOpen,
  Baby,
  UsersRound,
  ScrollText,
  CarFront,
  WalletCards,
  MapPin,
};
const Icon = ({ name, size = 22, ...props }) => {
  const C = icons[name] || FileText;
  return <C size={size} {...props} />;
};
const storage = (k, def) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? def;
  } catch {
    return def;
  }
};
function useLocal(k, d) {
  const [v, set] = useState(() => storage(k, d));
  useEffect(() => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  }, [k, v]);
  return [v, set];
}
import { details, regions } from "./ur";
import { LayoutGrid, Volume2, BookMarked, MessagesSquare } from "lucide-react";
const pages = [
  "home",
  "services",
  "pathways",
  "assistant",
  "resources",
  "saved",
];
const titles = [
  "Home",
  "Services",
  "Life journeys",
  "Smart guide",
  "Official links",
  "Saved",
];
const ut = [
  "صفحہ اول",
  "خدمات",
  "زندگی کے مراحل",
  "سمارٹ رہنما",
  "سرکاری روابط",
  "محفوظ",
];
const cats = [
  "Identity & documents",
  "Travel & transport",
  "Education & career",
  "Social support",
  "Local services",
  "Tax & business",
  "Public complaints",
  "All services",
];
const popular = [
  "cnic",
  "passport",
  "domicile",
  "scholarship",
  "driving",
  "crc",
];
const types = [...categories, { id: "all", ur: "تمام خدمات" }];
const byRegion = (s, r) => s.regional?.[r] || s;
const path = () => pages.find((p) => location.hash === "#" + p) || "home";
function matches(q) {
  let words = q
    .toLowerCase()
    .replace(/[؟?.,!]/g, " ")
    .split(/\s+/)
    .filter(
      (x) =>
        x.length > 1 &&
        !"how can get the for what need want apply mujhe mera meri hai karna kaise mein please help about from my do ہے مجھے کا کی کے میں لیے"
          .split(" ")
          .includes(x),
    )
    .map((w) =>
      w === "scholarships" ? "scholarship" : w === "renew" ? "renewal" : w,
    );
  if (!words.length && q.trim()) words = [q.trim().toLowerCase()];
  return services
    .map((s) => {
      let title = (s.name + " " + s.ur).toLowerCase(),
        body = (
          s.keywords +
          " " +
          s.agency +
          " " +
          s.desc +
          " " +
          s.urdu
        ).toLowerCase();
      return {
        s,
        n: words.reduce(
          (a, w) => a + (title.includes(w) ? 5 : body.includes(w) ? 2 : 0),
          0,
        ),
      };
    })
    .filter((a) => a.n || !q.trim())
    .sort((a, b) => b.n - a.n)
    .map((a) => a.s);
}
function App() {
  const [page, P] = useState(path),
    [region, R] = useLocal("sg.region", "All Pakistan"),
    [u, U] = useLocal("sg.urdu", false),
    [saved, S] = useLocal("sg.saved", []),
    [checks, C] = useLocal("sg.checks", {}),
    [q, Q] = useState(""),
    [cat, K] = useState("all"),
    [menu, M] = useState(false),
    [sel, O] = useState(null),
    [plan, J] = useState(0),
    [ask, A] = useState(""),
    [history, H] = useState([]),
    [notice, N] = useState(""),
    [draft, D] = useState(""),
    [busy, B] = useState(false);
  const dialog = useRef(),
    end = useRef(),
    timer = useRef(),
    search = useRef();
  const t = (en, ur) => (u ? ur : en),
    title = (p) => (u ? ut : titles)[pages.indexOf(p)],
    name = (s) => t(s.name, s.ur),
    place = t(region, regions[provinces.indexOf(region)]);
  const flash = (m) => {
    clearTimeout(timer.current);
    N(m);
    timer.current = setTimeout(() => N(""), 4000);
  };
  const move = (p) => {
    P(p);
    M(false);
    window.scrollTo(0, 0);
  };
  const go = (p, c = "all", query = "") => {
    K(c);
    Q(query);
    location.hash = p;
    move(p);
  };
  useEffect(() => {
    const change = () => move(path());
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.documentElement.lang = u ? "ur" : "en";
    document.documentElement.dir = u ? "rtl" : "ltr";
    document.title = title(page) + " · SarkariGuide";
  }, [page, u]);
  useEffect(() => {
    if (sel) {
      dialog.current.showModal();
      document.body.style.overflow = "hidden";
      D("");
    }
    return () => {
      document.body.style.overflow = "";
      window.speechSynthesis?.cancel();
    };
  }, [sel]);
  useEffect(() => {
    if (history.length) end.current?.scrollIntoView({ block: "nearest" });
  }, [history]);
  const save = (id) => {
    S(saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id]);
    flash(
      saved.includes(id)
        ? t("Removed from saved guides", "فہرست سے ہٹا دیا")
        : t("Guide saved on this device", "رہنما اس آلے پر محفوظ ہوا"),
    );
  };
  const mic = () => {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition,
      fail = () => {
        B(false);
        flash(
          t(
            "Voice input unavailable. Type your question instead.",
            "آواز دستیاب نہیں۔ اپنا سوال لکھیں۔",
          ),
        );
      };
    if (!Speech) return fail();
    try {
      let r = new Speech();
      r.lang = u ? "ur-PK" : "en-PK";
      r.onstart = () => B(true);
      r.onend = () => B(false);
      r.onerror = fail;
      r.onresult = (e) => {
        const v = e.results[0][0].transcript;
        page === "assistant" ? A(v) : go("services", "all", v);
      };
      r.start();
    } catch {
      fail();
    }
  };
  const buttonMic = (
    <button
      type="button"
      disabled={busy}
      aria-label={t("Voice search", "آواز سے تلاش")}
      onClick={mic}
    >
      <Mic size={21} />
    </button>
  );
  const find = (
    <form
      className="search"
      onSubmit={(e) => {
        e.preventDefault();
        go("services", page === "services" ? cat : "all", q);
      }}
    >
      <Search />
      <input
        ref={search}
        value={q}
        type="search"
        onChange={(e) => Q(e.target.value)}
        placeholder={t("Search services…", "خدمات تلاش کریں")}
        aria-label={t("Search services", "خدمات تلاش کریں")}
      />
      {buttonMic}
      <button className="primary">{t("Search", "تلاش")}</button>
    </form>
  );
  const regionPicker = (
    <label className="region">
      <MapPin size={17} />
      {place}
      <ChevronDown size={15} />
      <select
        aria-label={t("Your region", "اپنا علاقہ")}
        value={region}
        onChange={(e) => R(e.target.value)}
      >
        {provinces.map((p, i) => (
          <option key={p} value={p}>
            {t(p, regions[i])}
          </option>
        ))}
      </select>
    </label>
  );
  const saveBtn = (s) => (
    <button
      className="save"
      aria-pressed={saved.includes(s.id)}
      aria-label={t("Save ", "محفوظ کریں ") + name(s)}
      onClick={() => save(s.id)}
    >
      <Bookmark
        size={19}
        fill={saved.includes(s.id) ? "currentColor" : "none"}
      />
    </button>
  );
  const list = (items, mode = "") => (
    <div className={"list " + mode}>
      {items.map((s) => {
        let src = byRegion(s, region),
          n = checks[s.id]?.length || 0,
          link = mode === "links";
        return (
          <article key={s.id}>
            <Icon name={s.icon} size={24} />
            <div className="grow">
              <button className="rowTitle" onClick={() => O(s)}>
                {name(s)}
              </button>
              <small>
                {link ? (
                  <bdi dir="ltr">{new URL(src.url).hostname}</bdi>
                ) : mode === "work" ? (
                  n + " / " + s.docs.length + t(" ready", " تیار")
                ) : (
                  t(src.agency, s.urdu)
                )}
              </small>
              {mode === "work" && <progress value={n} max={s.docs.length} />}{" "}
              {link && s.scope === "Regional" && src === s && (
                <small>{t("Regional example only", "صرف علاقائی مثال")}</small>
              )}
            </div>
            {link ? (
              <a
                href={src.url}
                target="_blank"
                rel="noreferrer"
                aria-label={name(s) + " " + title("resources")}
              >
                <ExternalLink size={20} />
              </a>
            ) : (
              saveBtn(s)
            )}
          </article>
        );
      })}
    </div>
  );
  const results = matches(q).filter((s) => cat === "all" || s.cat === cat);
  const current = journeys[plan];
  const send = (v) => {
    if (v.trim()) {
      H([...history, v]);
      A("");
    }
  };
  const heading = (h, p) => (
    <div className="heading">
      <h2>{h}</h2>
      {p && (
        <button className="more" onClick={() => go(p)}>
          {t("View all services", "تمام خدمات دیکھیں")}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
  const plans = (
    <div className="plans">
      {journeys.map((j, i) => (
        <button
          key={j.id}
          aria-pressed={page === "pathways" && plan === i}
          onClick={() => {
            J(i);
            if (page !== "pathways") go("pathways");
          }}
        >
          <Icon name={j.icon} />
          {t(j.title, j.ur)}
          <ChevronRight size={17} />
        </button>
      ))}
    </div>
  );
  const src = sel && byRegion(sel, region),
    ur = sel && details[services.indexOf(sel)],
    steps = sel && t(sel.steps, ur[2].split("|")),
    docs = sel && t(sel.docs, ur[1].split("|")),
    ready = checks[sel?.id] || [];
  const read = () => {
    if (!window.speechSynthesis)
      return flash(t("Audio unavailable", "آواز دستیاب نہیں"));
    speechSynthesis.cancel();
    let a = new SpeechSynthesisUtterance(
      [name(sel), ...steps, ...docs].join(". "),
    );
    a.lang = u ? "ur-PK" : "en-PK";
    a.onerror = () => flash(t("Voice unavailable", "آواز دستیاب نہیں"));
    speechSynthesis.speak(a);
  };
  return (
    <>
      <header>
        <div className="wrap bar">
          <button className="brand" dir="ltr" onClick={() => go("home")}>
            <svg width="38" height="40" viewBox="0 0 40 40" aria-hidden="true">
              <path
                fill="#006047"
                d="M2 12Q2 9 6 7L20 0 34 7Q38 9 38 12V36L20 32 2 36Z"
              />
              <path
                fill="#fff"
                d="M21 7a11 11 0 1 0 10 14A10 10 0 0 1 21 7M27 8l1 4 4 1-4 1-1 4-2-4-4-1 4-1Z"
              />
            </svg>
            Sarkari<span>Guide</span>
          </button>
          <nav className={menu ? "open" : ""}>
            {pages.slice(0, 5).map((p) => (
              <button
                key={p}
                aria-current={page === p ? "page" : undefined}
                onClick={() => go(p)}
              >
                {title(p)}
              </button>
            ))}
          </nav>
          <div className="tools">
            <button
              className="lang"
              onClick={() => {
                U(!u);
                M(false);
              }}
            >
              <Globe2 size={18} />
              {u ? "English" : "اردو"}
            </button>
            <button
              className="book"
              aria-label={title("saved")}
              aria-current={page === "saved" ? "page" : undefined}
              onClick={() => go("saved")}
            >
              <Bookmark size={18} />
              <span>{title("saved")}</span>
              {!!saved.length && saved.length}
            </button>
            <button
              className="mobile"
              aria-label={t("Menu", "مینو")}
              aria-expanded={menu}
              onClick={() => M(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main key={page}>
        {page === "home" ? (
          <>
            <section className="hero">
              <div className="wrap">
                <div className="intro">
                  <div className="ind">
                    <ShieldCheck size={18} />
                    {t(
                      "Independent guide to public services in Pakistan",
                      "پاکستان میں سرکاری خدمات کے لیے آزاد رہنما",
                    )}
                  </div>
                  <h1>
                    {t("Government services,", "سرکاری خدمات،")}
                    <br />
                    <em>{t("made simple.", "اب آسان۔")}</em>
                  </h1>
                  {find}
                  <div className="popular">
                    {t("Popular", "مقبول")}
                    {popular.slice(0, 4).map((id, i) => (
                      <button key={id} onClick={() => O(getService(id))}>
                        {
                          (u
                            ? ["شناختی کارڈ", "پاسپورٹ", "ڈومیسائل", "وظائف"]
                            : ["CNIC", "Passport", "Domicile", "Scholarships"])[
                            i
                          ]
                        }
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <div className="wrap">
              <div className="heading">
                <h2>{t("Browse by category", "زمرے کے مطابق تلاش کریں")}</h2>
                {regionPicker}
              </div>
              <div className="cats">
                {types.map((c, i) => (
                  <button key={c.id} onClick={() => go("services", c.id)}>
                    <span className="tile">
                      {i === 7 ? (
                        <LayoutGrid />
                      ) : (
                        <Icon name={c.icon} size={24} />
                      )}
                    </span>
                    <span>{t(cats[i], c.ur)}</span>
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
              {heading(t("Popular services", "مقبول خدمات"), "services")}
              {list(popular.map(getService), "double")}
              {heading(title("pathways"))}
              {plans}
            </div>
          </>
        ) : (
          <div className="wrap inner">
            <div className="heading">
              <h1>{title(page)}</h1>
              {regionPicker}
            </div>
            {page === "services" && (
              <>
                {find}
                <div className="filters">
                  {[types[7], ...categories].map((c) => (
                    <button
                      key={c.id}
                      aria-pressed={cat === c.id}
                      onClick={() => K(c.id)}
                    >
                      {t(cats[types.indexOf(c)], c.ur)}
                    </button>
                  ))}
                </div>
                {results.length ? (
                  list(results)
                ) : (
                  <div className="empty">
                    <Search />
                    <h2>{t("No matching services", "کوئی خدمت نہیں ملی")}</h2>
                    <button className="primary" onClick={() => go("services")}>
                      {t("Clear search and filters", "دوبارہ تلاش کریں")}
                    </button>
                  </div>
                )}
              </>
            )}
            {page === "pathways" && (
              <>
                {plans}
                <div className="heading">
                  <h2>{t(current.title, current.ur)}</h2>
                  <button
                    className="primary"
                    onClick={() => {
                      S([...new Set([...saved, ...current.ids])]);
                      flash(t("Plan saved", "منصوبہ محفوظ ہوا"));
                    }}
                  >
                    {t("Save plan", "محفوظ کریں")}
                  </button>
                </div>
                <p>
                  {t(
                    current.desc + " Choose the guides that apply to you.",
                    "اپنی ضرورت کے مطابق رہنما منتخب کریں۔",
                  )}
                </p>
                {list(current.ids.map(getService))}
              </>
            )}
            {page === "resources" && (
              <>
                <p>
                  {t(
                    "Check the official website for current fees and rules. Keep passwords and verification codes private.",
                    "تازہ فیس اور شرائط سرکاری ویب سائٹ پر دیکھیں۔ پاس ورڈ اور تصدیقی کوڈ خفیہ رکھیں۔",
                  )}
                </p>
                {list(services, "links")}
              </>
            )}
            {page === "saved" &&
              (saved.length ? (
                <>
                  <p>
                    {t(
                      "Checklist progress on this device",
                      "اس آلے پر تیاری کی پیش رفت",
                    )}{" "}
                    ·{" "}
                    {saved.reduce((n, id) => n + (checks[id]?.length || 0), 0)}{" "}
                    /{" "}
                    {saved.reduce((n, id) => n + getService(id).docs.length, 0)}
                  </p>
                  {list(saved.map(getService), "work")}
                </>
              ) : (
                <div className="empty">
                  <Bookmark />
                  <h2>
                    {t("No saved guides yet", "ابھی کوئی رہنما محفوظ نہیں")}
                  </h2>
                  <p>
                    {t(
                      "Use the bookmark beside a guide to keep it here on this device.",
                      "رہنما محفوظ کرنے کے لیے بک مارک دبائیں۔",
                    )}
                  </p>
                  <button className="primary" onClick={() => go("services")}>
                    {title("services")}
                  </button>
                </div>
              ))}
            {page === "assistant" && (
              <div className="chat">
                <p>
                  {t(
                    "Describe what you need. We match keywords to our guides. Leave out ID numbers and passwords.",
                    "اپنی ضرورت لکھیں۔ ہم الفاظ کی مدد سے رہنما تلاش کرتے ہیں۔ شناختی نمبر اور پاس ورڈ نہ لکھیں۔",
                  )}
                </p>
                {history.map((v, i) => {
                  let m = matches(v).slice(0, 3);
                  return (
                    <section key={i}>
                      <b dir="auto">{v}</b>
                      {m.length ? (
                        list(m)
                      ) : (
                        <p>
                          {t(
                            "Try a service name like CNIC or passport.",
                            "شناختی کارڈ یا پاسپورٹ جیسے الفاظ لکھیں۔",
                          )}
                        </p>
                      )}
                    </section>
                  );
                })}
                <div ref={end} />
                <form
                  className="search"
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(ask);
                  }}
                >
                  <input
                    value={ask}
                    onChange={(e) => A(e.target.value)}
                    aria-label={title(page)}
                    placeholder={t(
                      "Ask about a service…",
                      "آپ کو کس مدد کی ضرورت ہے؟",
                    )}
                  />
                  {buttonMic}
                  <button
                    className="primary"
                    disabled={!ask.trim()}
                    aria-label={t("Send", "بھیجیں")}
                  >
                    <Send size={18} />
                  </button>
                </form>
                <div className="filters">
                  {history.length ? (
                    <button
                      onClick={() => {
                        H([]);
                        A("");
                      }}
                    >
                      {t("Clear conversation", "گفتگو ختم کریں")}
                    </button>
                  ) : (
                    [
                      "How do I renew my CNIC?",
                      "Mujhe domicile chahiye",
                      "مجھے پاسپورٹ بنوانا ہے",
                    ].map((v) => (
                      <button dir="auto" key={v} onClick={() => send(v)}>
                        {v}
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      <footer className="wrap">
        <span>
          {t(
            "SarkariGuide is independent and has no government affiliation.",
            "سرکاری گائیڈ ایک آزاد پلیٹ فارم ہے۔ اس کا حکومت سے کوئی تعلق نہیں۔",
          )}
        </span>
        <button onClick={() => go("resources")}>{title("resources")}</button>
      </footer>
      {sel && (
        <dialog
          ref={dialog}
          onClose={() => O(null)}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
          aria-labelledby="guide"
        >
          <div className="paper">
            <div className="dialogtop">
              <h2 id="guide">{name(sel)}</h2>
              {saveBtn(sel)}
              <button
                aria-label={t("Close", "بند کریں")}
                onClick={() => dialog.current.close()}
              >
                <X />
              </button>
            </div>
            <div className="line">
              <b>{src.agency}</b>
              <button className="more" onClick={read}>
                <Volume2 size={18} />
                {t("Read aloud", "سنیں")}
              </button>
            </div>
            <p>{t(sel.eligibility, ur[0])}</p>
            {sel.scope === "Regional" && (
              <div className="line">
                {regionPicker}
                {src === sel && (
                  <small>
                    {t(
                      "Example only. Check your local office.",
                      "صرف مثال۔ مقامی دفتر سے تصدیق کریں۔",
                    )}
                  </small>
                )}
              </div>
            )}
            <h3>{t("How to apply", "درخواست کا طریقہ")}</h3>
            <ol>
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="line">
              <h3>{t("Preparation checklist", "تیاری کی فہرست")}</h3>
              {ready.length} / {docs.length}
            </div>
            <progress value={ready.length} max={docs.length} />
            {docs.map((d, i) => (
              <label key={i}>
                <input
                  type="checkbox"
                  checked={ready.includes(i)}
                  onChange={() =>
                    C({
                      ...checks,
                      [sel.id]: ready.includes(i)
                        ? ready.filter((x) => x !== i)
                        : [...ready, i],
                    })
                  }
                />
                {d}
              </label>
            ))}
            {sel.id === "complaint" && (
              <details>
                <summary>
                  {t("Draft a complaint", "شکایت کا مسودہ بنائیں")}
                </summary>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    let [issue, loc, dept, fix] = Array.from(
                      new FormData(e.target).values(),
                    );
                    D(
                      t(
                        "To " +
                          (dept || "the concerned authority") +
                          "\n\nI am reporting the following issue in " +
                          loc +
                          "\n" +
                          issue +
                          "\n\nRequested action\n" +
                          fix +
                          "\n\nPlease confirm the next steps. Thank you.",
                        "بخدمت " +
                          (dept || "متعلقہ ادارہ") +
                          "\nمقام " +
                          loc +
                          "\nمسئلہ " +
                          issue +
                          "\nدرخواست " +
                          fix +
                          "\nبراہ کرم اگلے مرحلے سے آگاہ کریں۔ شکریہ",
                      ),
                    );
                  }}
                >
                  {(u
                    ? ["مسئلہ", "جگہ", "محکمہ (اختیاری)", "مطلوبہ حل"]
                    : [
                        "Issue",
                        "Location",
                        "Department (optional)",
                        "Requested action",
                      ]
                  ).map((v, i) => (
                    <label key={i}>
                      {v}
                      <textarea name={"a" + i} required={i !== 2} />
                    </label>
                  ))}
                  <button className="primary">
                    {t("Create draft", "مسودہ بنائیں")}
                  </button>
                </form>
                {draft && (
                  <>
                    <textarea
                      aria-label={t("Draft", "مسودہ")}
                      rows="8"
                      value={draft}
                      onChange={(e) => D(e.target.value)}
                    />
                    <a
                      download="complaint.txt"
                      href={
                        "data:text/plain;charset=utf-8," +
                        encodeURIComponent(draft)
                      }
                    >
                      {t("Download draft", "ڈاؤن لوڈ کریں")}
                    </a>
                  </>
                )}
              </details>
            )}
            <p className="note">
              {t(src.note, ur[3])}{" "}
              {t(
                "Confirm fees and documents with the department.",
                "فیس اور دستاویزات کی ادارے سے تصدیق کریں۔",
              )}
            </p>
            <a
              className="primary"
              href={src.url}
              target="_blank"
              rel="noreferrer"
            >
              {t("Official source", "سرکاری ذریعہ")} ·{" "}
              <bdi dir="ltr">{new URL(src.url).hostname}</bdi>
              <ExternalLink size={16} />
            </a>
            {notice && <p role="status">{notice}</p>}
          </div>
        </dialog>
      )}
      {!sel && (notice || busy) && (
        <div role="status" className="toast">
          {busy ? t("Listening…", "سن رہے ہیں…") : notice}
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
