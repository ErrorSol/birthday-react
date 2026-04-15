import { useEffect, useMemo, useRef, useState } from "react";
import "./birthday.css";

const BOOK_PAGE_COUNT = 25;

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function makeMemories() {
  const lines = [
    "A moment I want to keep forever.",
    "The kind of day that feels like a warm hug.",
    "A tiny snapshot of us—soft, silly, and perfect.",
    "You made everything brighter just by being there.",
    "One more reason I’m grateful for you.",
  ];
  return Array.from({ length: BOOK_PAGE_COUNT }, (_, i) => {
    const msg = lines[i % lines.length];
    return {
      kicker: "A little memory",
      title: `Page ${i + 1}`,
      msg: `${msg} If I could, I’d press pause right here and replay this feeling whenever you need it.`,
    };
  });
}

function BalloonsLayer({ density = 14 }) {
  const balloons = useMemo(() => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1200;
    return Array.from({ length: density }, (_, i) => {
      const hue = 320 + Math.round(Math.random() * 80);
      const left = Math.random() * 100;
      const size = 42 + Math.random() * 28;
      const dur = 10 + Math.random() * 12;
      const delay = -Math.random() * dur;
      const drift = (Math.random() * 2 - 1) * Math.min(140, w * 0.08);
      const c1 = `hsla(${hue}, 92%, 70%, 0.98)`;
      const c2 = `hsla(${(hue + 14) % 360}, 92%, 55%, 0.98)`;
      const gradient = `radial-gradient(24px 20px at 28% 20%, rgba(255,255,255,0.75), transparent 60%),
        radial-gradient(70px 90px at 50% 70%, ${c1}, ${c2})`;
      return {
        key: `b${i}`,
        left: `${left}%`,
        w: `${size}px`,
        h: `${Math.round(size * 1.28)}px`,
        bg: gradient,
        dur: `${dur}s`,
        delay: `${delay}s`,
        drift: `${drift}px`,
        knot: `hsla(${hue}, 92%, 55%, 0.92)`,
        opacity: String(0.7 + Math.random() * 0.28),
      };
    });
  }, [density]);

  return (
    <div className="balloonsLayer" aria-hidden="true">
      {balloons.map((b) => (
        <div
          key={b.key}
          className="balloon"
          style={{
            left: b.left,
            width: b.w,
            height: b.h,
            background: b.bg,
            animationDuration: b.dur,
            animationDelay: b.delay,
            ["--drift"]: b.drift,
            opacity: b.opacity,
          }}
        >
          <div className="balloonKnot" style={{ background: b.knot }} />
        </div>
      ))}
    </div>
  );
}

function CelebrationLayer({ burstKey }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!burstKey) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const partyColors = ["#ff4fa6", "#ff73c4", "#a98bff", "#ffd1e8", "#ff6bb2", "#b7a7ff"];
    const sparkColors = ["#fff2c6", "#ffd1e8", "#ffe6f4", "#e9ddff"];
    const count = Math.min(120, Math.max(60, Math.round(w / 11)));

    const out = [];
    for (let i = 0; i < count; i++) {
      const kind = Math.random() < 0.36 ? "petal" : "confetti";
      const fromLeft = i % 2 === 0;
      const c = partyColors[(Math.random() * partyColors.length) | 0];
      const x0 = fromLeft ? -30 : w + 30;
      const y0 = h * (0.35 + Math.random() * 0.25);
      const xMid = w * (0.25 + Math.random() * 0.5);
      const yEnd = h * (0.55 + Math.random() * 0.45);
      const x1 = xMid + (Math.random() * 140 - 70);
      const y1 = yEnd + (Math.random() * 120 - 60);
      const r0 = `${Math.round(Math.random() * 180 - 90)}deg`;
      const r1 = `${Math.round(540 + Math.random() * 900) * (fromLeft ? 1 : -1)}deg`;
      const dur = 1400 + Math.random() * 900;
      const s = kind === "petal" ? 0.85 + Math.random() * 0.9 : 0.7 + Math.random() * 1.1;
      out.push({
        id: `p${i}`,
        cls: `particle ${kind}`,
        style: {
          ["--c"]: c,
          ["--x0"]: `${x0}px`,
          ["--y0"]: `${y0}px`,
          ["--x1"]: `${x1}px`,
          ["--y1"]: `${y1}px`,
          ["--r0"]: r0,
          ["--r1"]: r1,
          ["--dur"]: `${dur}ms`,
          left: "0px",
          top: "0px",
          transform: `translate3d(0,0,0) scale(${s})`,
        },
      });
    }

    const sparkBursts = 2;
    const sparksPerBurst = Math.min(24, Math.max(14, Math.round(w / 75)));
    for (let b = 0; b < sparkBursts; b++) {
      for (const fromLeft of [true, false]) {
        const baseX = fromLeft ? 10 : w - 10;
        const baseY = h * (0.34 + Math.random() * 0.28);
        for (let i = 0; i < sparksPerBurst; i++) {
          const c = sparkColors[(Math.random() * sparkColors.length) | 0];
          const dist = 180 + Math.random() * 220;
          const dx = (fromLeft ? 1 : -1) * (dist * (0.75 + Math.random() * 0.55));
          const dy = (Math.random() * 2 - 1) * 160 - 40;
          const x0 = baseX + (Math.random() * 12 - 6);
          const y0 = baseY + (Math.random() * 12 - 6);
          const x1 = x0 + dx;
          const y1 = y0 + dy;
          const r0 = `${Math.round(Math.random() * 30 - 15)}deg`;
          const r1 = `${Math.round((Math.random() * 220 + 220) * (fromLeft ? 1 : -1))}deg`;
          const dur = 780 + Math.random() * 420;
          const delay = b * 160 + Math.random() * 60;
          const len = 10 + Math.random() * 18;
          const thick = 2 + Math.random() * 2;
          out.push({
            id: `s${b}-${fromLeft ? "L" : "R"}-${i}`,
            cls: "spark",
            style: {
              ["--c"]: c,
              ["--x0"]: `${x0}px`,
              ["--y0"]: `${y0}px`,
              ["--x1"]: `${x1}px`,
              ["--y1"]: `${y1}px`,
              ["--r0"]: r0,
              ["--r1"]: r1,
              ["--dur"]: `${dur}ms`,
              animationDelay: `${delay}ms`,
              height: `${len}px`,
              width: `${thick}px`,
            },
          });
        }
      }
    }

    setParticles(out);
    const t = setTimeout(() => setParticles([]), 2600);
    return () => clearTimeout(t);
  }, [burstKey]);

  return (
    <div className="celebrateLayer" aria-hidden="true">
      {particles.map((p) => (
        <div key={p.id} className={p.cls} style={p.style} />
      ))}
    </div>
  );
}

function Page({ index, flipped, turning, content, shouldHydrate }) {
  const imgRef = useRef(null);

  const srcJpg = `/photos/${index + 1}.jpg`;
  const srcJpeg = `/photos/${index + 1}.jpeg`;

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (!shouldHydrate) {
      img.src = "";
      return;
    }
    img.src = srcJpg;
  }, [shouldHydrate, srcJpg]);

  const onError = () => {
    const img = imgRef.current;
    if (!img) return;
    const cur = img.getAttribute("src") || "";
    if (cur.endsWith(".jpg")) img.src = srcJpeg;
  };

  return (
    <div
      className={`page${flipped ? " flipped" : ""}${turning ? " turning" : ""}`}
      style={{ zIndex: flipped ? index : 1000 + (BOOK_PAGE_COUNT - index) }}
      data-index={index}
    >
      <div className="pageShadow" />
      <div className="side front">
        <div className="pageInner">
          <div className="pageMedia">
            <div className="img">
              <img ref={imgRef} alt={`Memory ${index + 1}`} onError={onError} />
            </div>
          </div>
          <div className="pageText">
            <div className="kicker">{content.kicker}</div>
            <h3 className="title">{content.title}</h3>
            <p className="msg">{content.msg}</p>
            <div className="pageNumber">
              Sheet {index + 1} / {BOOK_PAGE_COUNT}
            </div>
          </div>
        </div>
      </div>
      <div className="side back">
        <div className="pageInner">
          <div className="pageMedia">
            <div className="img">
              <img alt={`Memory ${index + 1} back`} src={shouldHydrate ? srcJpg : ""} onError={onError} />
            </div>
          </div>
          <div className="pageText">
            <div className="kicker">{content.kicker}</div>
            <h3 className="title">{content.title} (Back)</h3>
            <p className="msg">{content.msg}</p>
            <div className="pageNumber">
              Sheet {index + 1} / {BOOK_PAGE_COUNT}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MemoryBook({ onBack }) {
  const memories = useMemo(() => makeMemories(), []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [turningIndex, setTurningIndex] = useState(null);
  const [locked, setLocked] = useState(false);

  const pageShown = clamp(currentIndex + 1, 1, BOOK_PAGE_COUNT);
  const hydrateMin = Math.max(0, currentIndex - 2);
  const hydrateMax = Math.min(BOOK_PAGE_COUNT - 1, currentIndex + 3);
  const flipMs = 1650;

  const next = () => {
    if (locked) return;
    if (currentIndex >= BOOK_PAGE_COUNT) return;
    setLocked(true);
    setTurningIndex(currentIndex);
    setCurrentIndex((v) => v + 1);
    setTimeout(() => {
      setTurningIndex(null);
      setLocked(false);
    }, flipMs + 80);
  };

  const prev = () => {
    if (locked) return;
    if (currentIndex <= 0) return;
    setLocked(true);
    const ti = currentIndex - 1;
    setTurningIndex(ti);
    setCurrentIndex((v) => v - 1);
    setTimeout(() => {
      setTurningIndex(null);
      setLocked(false);
    }, flipMs + 80);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") onBack?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentIndex, locked, onBack]);

  // Mobile swipe
  useEffect(() => {
    let startX = 0;
    let endX = 0;
    const stage = document.querySelector(".bookStage");
    if (!stage) return;
    const onStart = (e) => {
      startX = e.touches[0].clientX;
    };
    const onEnd = (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) < 50) return;
      if (diff > 0) next();
      else prev();
    };
    stage.addEventListener("touchstart", onStart, { passive: true });
    stage.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      stage.removeEventListener("touchstart", onStart);
      stage.removeEventListener("touchend", onEnd);
    };
  }, [currentIndex, locked]);

  return (
    <section className="screen active" aria-label="Memory book">
      <div className="panel">
        <div className="center" style={{ marginBottom: 14 }}>
          <h1 style={{ fontSize: "clamp(26px, 3.1vw, 40px)", marginBottom: 8 }}>Memory Book</h1>
          <p className="lede" style={{ marginBottom: 0 }}>
            Flip through our moments — one page at a time.
          </p>
        </div>

        <div className="bookWrap">
          <div className="bookStage">
            <div className="book" aria-label="Book">
              <div className="spine" aria-hidden="true" />
              {memories.map((m, i) => (
                <Page
                  key={i}
                  index={i}
                  flipped={i < currentIndex}
                  turning={turningIndex === i}
                  content={m}
                  shouldHydrate={i >= hydrateMin && i <= hydrateMax}
                />
              ))}
            </div>
          </div>

          <div className="navBar">
            <button className="btn" type="button" onClick={prev} disabled={currentIndex === 0}>
              ⬅ Prev
            </button>
            <div className="statusPill" aria-live="polite">
              Page {pageShown} / {BOOK_PAGE_COUNT}
            </div>
            <button className="btn btnPrimary" type="button" onClick={next} disabled={currentIndex === BOOK_PAGE_COUNT}>
              Next ➡
            </button>
          </div>

          <div className="btnRow" style={{ marginTop: 6 }}>
            <button className="btn" type="button" onClick={onBack}>
              Back
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState("start"); // start | surprise | book
  const [burstKey, setBurstKey] = useState(0);
  const [balloons, setBalloons] = useState(10);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      setBalloons(screen === "book" ? 14 : screen === "surprise" ? 18 : 10);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [screen]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (musicOn) a.play().catch(() => {});
    else {
      a.pause();
      a.currentTime = 0;
    }
  }, [musicOn]);

  const openGift = () => {
    setBurstKey((k) => k + 1);
    setScreen("surprise");
  };

  return (
    <>
      <div className="topRight" aria-hidden="false">
        <div className="chip" title="Background music">
          <span>Music</span>
          <div
            className={`toggle${musicOn ? " on" : ""}`}
            role="switch"
            aria-checked={musicOn ? "true" : "false"}
            tabIndex={0}
            onClick={() => setMusicOn((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setMusicOn((v) => !v);
              }
            }}
          />
        </div>
      </div>

      {/* Put audio file at birthday-react/public/audio.mp3 */}
      <audio ref={audioRef} src="/audio.mp3" loop preload="auto" />

      <div className="app">
        <BalloonsLayer density={balloons} />
        <CelebrationLayer burstKey={burstKey} />

        <section className={`screen ${screen === "start" ? "active" : ""}`} aria-label="Start screen">
          <div className="panel center">
            <h1>For You</h1>
            <p className="lede">A tiny surprise, wrapped with love.</p>
            <div className="btnRow">
              <button className="btn btnPrimary" type="button" onClick={openGift}>
                Open Gift 🎁
              </button>
            </div>
            <div className="fineprint">Photos: put files in <code>birthday-react/public/photos</code>.</div>
          </div>
        </section>

        <section className={`screen ${screen === "surprise" ? "active" : ""}`} aria-label="Surprise screen">
          <div className="panel center">
            <h1>🎉 Happy Birthday ❤️</h1>
            <p className="lede">May your day be soft, bright, and full of little magic.</p>
            <div className="btnRow">
              <button className="btn btnPrimary" type="button" onClick={() => setScreen("book")}>
                View Memories 📖
              </button>
              <button className="btn" type="button" onClick={() => setScreen("start")}>
                Back
              </button>
            </div>
          </div>
        </section>

        {screen === "book" ? <MemoryBook onBack={() => setScreen("surprise")} /> : null}
      </div>
    </>
  );
}
