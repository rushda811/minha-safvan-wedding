import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CalendarPlus, ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";
import tile from "@/assets/floral-tile.webp";
import flower from "@/assets/flower.webp";
import music from "@/assets/wedding-music.mp3";
import ring from "@/assets/ring.webp";
import couple from "@/assets/couple.png";
import bird from "@/assets/bird.webp";
import bell from "@/assets/bell.webp";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      // Browser title
      {
        title: "Minha Fathima & Mohammed Safvan | A Royal Wedding Celebration",
      },

      // Search engine description
      {
        name: "description",
        content:
          "With the blessings of their families, Minha Fathima and Mohammed Safvan invite you to celebrate their wedding on Saturday, 19 December 2026, at Anaswara Auditorium, Kottakkal.",
      },

      // Open Graph – WhatsApp, Facebook, etc.
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:title",
        content: "The Wedding of Minha Fathima & Mohammed Safvan",
      },
      {
        property: "og:description",
        content:
          "Two hearts, one beautiful beginning. Join us as we celebrate the wedding of Minha Fathima and Mohammed Safvan on 19 December 2026.",
      },
  {
  property: "og:image",
  content: "https://minha-safvan-wedding.vercel.app/wedding-preview.webp?v=2",
},
{
  property: "og:image:secure_url",
  content: "https://minha-safvan-wedding.vercel.app/wedding-preview.webp?v=2",
},
{
  property: "og:image:type",
  content: "image/webp",
},
      {
        property: "og:image:alt",
        content: "Wedding portrait of Minha Fathima and Mohammed Safvan",
      },
      {
        property: "og:url",
        content: "https://minha-safvan-wedding.vercel.app/",
      },

      // Twitter / X preview
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Minha Fathima & Mohammed Safvan | Wedding Invitation",
      },
      {
        name: "twitter:description",
        content:
          "A beautiful beginning awaits. Celebrate with us on 19 December 2026.",
      },
      {
        name: "twitter:image",
        content: "https://minha-safvan-wedding.vercel.app/wedding-preview.webp",
      },
    ],
  }),
  component: Index,
});

const WEDDING = new Date("2026-12-19T18:00:00+03:00");const VENUE = "Anaswara Auditorium, Kottakal";

/* ---------- helpers ---------- */
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${shown ? "is-shown" : ""} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}


function CreamCard({
  children,
  flowers = true,
}: {
  children: ReactNode;
  flowers?: boolean | "bell";
}) {
  return (
    <div className="relative mx-auto w-[min(92vw,560px)] overflow-hidden rounded-md bg-card px-8 py-10 text-center shadow-luxe sm:px-16 sm:py-14">
      <div className="pointer-events-none absolute inset-2 rounded-sm border border-gold/50" />
      <div className="pointer-events-none absolute inset-3.5 rounded-sm border border-gold/25" />

      {flowers === "bell" ? (
        <>
          <img
            src={bell}
            alt=""
            className="pointer-events-none absolute -left-[18%] top-1/2 w-[28%] -translate-y-1/2 sm:-left-[13%] sm:w-[30%]"
          />
          <img
            src={bell}
            alt=""
            className="pointer-events-none absolute -right-[18%] top-1/2 w-[28%] -translate-y-1/2 sm:-right-[13%] sm:w-[30%]"
          />
        </>
      ) : flowers === true ? (
        <>
          <img
            src={flower}
            alt=""
            className="sway pointer-events-none absolute -left-[18%] top-1/2 w-[28%] -translate-y-1/2 sm:-left-[13%] sm:w-[30%]"
          />
          <img
            src={flower}
            alt=""
            className="sway-r pointer-events-none absolute -right-[18%] top-1/2 w-[28%] -translate-y-1/2 sm:-right-[13%] sm:w-[30%]"
          />
        </>
      ) : null}

      <div className="relative">{children}</div>
    </div>
  );
}

const Divider = () => <div className="mx-auto my-6 h-px w-28 bg-gradient-to-r from-transparent via-gold to-transparent" />;
const Label = ({ children }: { children: ReactNode }) => (
  <p className="font-serif text-[10px] uppercase tracking-[0.35em] text-gold-text sm:text-xs sm:tracking-[0.4em]">{children}</p>
);

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <Reveal className="flex justify-center px-4">
      <div className="plaque relative w-[min(92vw,430px)] overflow-hidden rounded-md px-6 py-6 text-center sm:px-10 sm:py-7">
        <div className="pointer-events-none absolute inset-2 rounded-sm border border-gold/45" />
        <div className="relative">
          <Label>{kicker}</Label>
          <p className="mt-2 font-script text-4xl leading-none text-rose sm:text-5xl">{title}</p>
          {sub && <p className="mt-3 font-serif text-[10px] uppercase tracking-[0.28em] text-gold-text sm:text-xs">{sub}</p>}
        </div>
      </div>
    </Reveal>
  );
}

function DateBlock({ time }: { time: string }) {
  return (
    <div className="mt-6 flex items-center justify-center gap-4 font-serif text-gold-text sm:mt-8 sm:gap-6">
      {/* Time and weekday */}
      <div className="text-right uppercase tracking-[0.15em]">
        <div className="text-lg font-semibold sm:text-xl">
          At {time}
        </div>
        <div className="mt-1 text-sm sm:text-base">
          Saturday
        </div>
      </div>

      {/* Day */}
      <div className="border-x border-gold/50 px-4 font-script text-7xl leading-none text-rose sm:px-6 sm:text-8xl">
        19
      </div>

      {/* Month and year */}
      <div className="text-left uppercase tracking-[0.15em]">
        <div className="text-lg font-semibold sm:text-xl">
          December
        </div>
        <div className="mt-1 text-sm sm:text-base">
          2026
        </div>
      </div>
    </div>
  );
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => {
        const a = Math.random() * Math.PI * 2;
        const d = 160 + Math.random() * 420;
        return { i, x: Math.cos(a) * d, y: Math.sin(a) * d - 120, r: Math.random() * 720 - 360, dl: Math.random() * 0.25, c: ["var(--gold)", "var(--blush)", "var(--gold-soft)", "var(--rose)"][i % 4], w: 6 + Math.random() * 8, round: i % 3 === 0 };
      }),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
      {pieces.map((p) => (
        <span key={p.i} className="confetti-piece absolute" style={{ width: p.w, height: p.round ? p.w : p.w * 1.8, borderRadius: p.round ? "50%" : 2, background: p.c, animationDelay: `${p.dl}s`, "--x": `${p.x}px`, "--y": `${p.y}px`, "--r": `${p.r}deg` } as React.CSSProperties} />
      ))}
    </div>
  );
}

/* ---------- sections ---------- */
function Hero() {
  return (
    <section className="hero-in relative flex min-h-[100svh] flex-col items-center justify-center px-4 py-10">

      {/* Frame with couple image */}
<div className="w-[min(90vw,440px)]">
  <img
    src={couple}
    alt="Minha Fathima and Mohammed Safvan"
    className="block h-auto w-full object-contain drop-shadow-2xl"
  />
</div>

{/* Names below the frame */}
<div className="name-haze mt-5 mx-auto w-fit text-center sm:mt-7">
  <h2 className="rise font-script text-5xl leading-tight text-rose sm:text-7xl">
    Minha Fathima
  </h2>

  <span className="rise my-1 block font-script text-3xl text-gold-text sm:text-5xl">
    &amp;
  </span>

  <h2 className="rise font-script text-5xl leading-tight text-rose sm:text-7xl">
    Mohammed Safvan
  </h2>
</div>
    </section>
  );
}
function Ceremony() {
  return (
    <section className="px-4 py-14 sm:py-16">
      <Reveal>
        <CreamCard>
                    <p className="mt-4 font-script text-2xl text-rose sm:text-3xl">Ceremony Info</p>

          {/* Parents */}
          <div className="mt-7 grid grid-cols-2 gap-4 font-serif text-sm text-muted-foreground sm:mt-8 sm:gap-6 sm:text-base">
            <div>
              <p className="mb-2 text-base font-semibold text-gold-text sm:text-lg">
                Mr. & Mrs.
              </p>
              <p className="text-base sm:text-lg">Mujeeb</p>
              <p className="text-base sm:text-lg">Riyasa</p>
            </div>

            <div>
              <p className="mb-2 text-base font-semibold text-gold-text sm:text-lg">
                Mr. & Mrs.
              </p>
              <p className="text-base sm:text-lg">Moosakutty</p>
              <p className="text-base sm:text-lg">Ummu Salma</p>
            </div>
          </div>

        {/* Islamic quote */}
<div className="mx-auto mt-10 max-w-lg px-2 sm:mt-12">
  <p
    className="font-serif text-2xl leading-[2] text-gold-text sm:text-3xl sm:leading-[2.1]"
    dir="rtl"
  >
    وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ
    أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
  </p>

  <p className="mt-5 font-serif text-base italic leading-relaxed text-muted-foreground sm:text-lg">
    “And among His signs is that He created for you spouses
    from among yourselves so that you may find comfort in them.”
  </p>

  <p className="mt-4 text-sm font-semibold tracking-[0.2em] text-gold-text sm:text-base">
    SURAH AR-RUM · 30:21
  </p>
</div>
          <Divider />

          <p className="mt-6 font-script text-2xl leading-snug text-gold-text sm:mt-8 sm:text-3xl">
            With hearts full of happiness
we announce our wedding
          </p>

<h3 className="mt-6 font-script text-4xl leading-tight text-rose sm:mt-6 sm:text-5xl md:text-6xl">
  Minha Fathima
</h3>

<p className="font-script text-3xl leading-none text-gold-text sm:text-3xl md:text-4xl">
  &amp;
</p>

<h3 className="font-script text-4xl leading-tight text-rose sm:text-5xl md:text-6xl">
  Mohammed Safvan
</h3>
       
          {/* Ring image */}
          <img
            src={ring}
            alt="Wedding rings"
            className="mx-auto mt-5 h-20 w-20 object-contain sm:mt-6 sm:h-24 sm:w-24"
          />

          <Divider />
        </CreamCard>
      </Reveal>
    </section>
  );
}


function Blessing() {
  return (
    <section className="px-4 py-10 sm:py-14">
      <Reveal>
      
<CreamCard flowers="bell">
            <p
            dir="rtl"
            className="mt-7 font-serif text-3xl leading-[2.1] text-gold-text sm:text-4xl"
          >
            بَارَكَ اللَّهُ لَكُمَا
            وَبَارَكَ عَلَيْكُمَا
            وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <Divider />

          <p className="mx-auto max-w-md font-serif text-base leading-8 text-gold-text sm:text-lg">
            May Allah bless you both, shower His blessings
            upon your marriage, and unite your hearts in
            goodness, love and mercy.
          </p>

        
        </CreamCard>
      </Reveal>
    </section>
  );
}


function useCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());

    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(
    0,
    WEDDING.getTime() - (now ?? Date.now())
  );

  return {
    d: Math.floor(diff / 864e5),
    h: Math.floor(diff / 36e5) % 24,
    m: Math.floor(diff / 6e4) % 60,
    s: Math.floor(diff / 1e3) % 60,
  };
}

function Countdown() {
  const { d, h, m, s } = useCountdown();

  const items = [
    ["Days", d],
    ["Hours", h],
    ["Minutes", m],
    ["Seconds", s],
  ] as const;

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-5">
      {items.map(([label, value]) => (
        <div key={label} className="text-center">
          <p className="font-serif text-3xl font-semibold text-rose sm:text-5xl md:text-6xl">
            {String(value).padStart(2, "0")}
          </p>
          <p className="mt-2 text-xs font-medium tracking-wider text-gold-text sm:text-sm">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}

function MiniCalendar() {
  // December 2026 starts on Tuesday
  const cells = [
    null,
    null,
    ...Array.from({ length: 31 }, (_, i) => i + 1),
  ];

  return (
    <div className="plaque relative mx-auto mt-6 w-[min(100%,320px)] overflow-hidden rounded-md px-4 py-5 sm:px-6">
      <div className="pointer-events-none absolute inset-1.5 rounded-sm border border-gold/40" />

      <div className="relative">
        <p className="mb-3 font-script text-3xl leading-none text-rose">
          December 2026
        </p>

        <div className="grid grid-cols-7 gap-1 text-xs">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div
              key={i}
              className="py-1 text-center font-serif text-[10px] uppercase tracking-widest text-gold-text"
            >
              {d}
            </div>
          ))}

          {cells.map((d, i) => (
            <div
              key={i}
              className={`flex aspect-square items-center justify-center rounded-full font-serif text-sm ${
                d === 19
                  ? "heart-day btn-gold text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {d ?? ""}
            </div>
          ))}
        </div>

        <p className="mt-3 text-center font-serif text-[10px] uppercase tracking-[0.25em] text-gold-text">
          Mark the day
        </p>
      </div>
    </div>
  );
}
function downloadIcs() {
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Minha FathimaMohammed Safvan//Wedding//EN", "BEGIN:VEVENT", "UID:Minha Fathima-Mohammed Safvan-20270223@wedding", "DTSTAMP:20261109T000000Z", "DTSTART:20270223T150000Z", "DTEND:20270223T203000Z", "SUMMARY:Wedding of Minha Fathima & Mohammed Safvan", `LOCATION:${VENUE}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "Minha Fathima-Mohammed Safvan-wedding.ics";
  a.click();
}

function Reception() {
  const c = useCountdown();
  const units = [["Days", c.d], ["Hours", c.h], ["Min", c.m], ["Sec", c.s]] as const;
  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Wedding of Minha Fathima & Mohammed Safvan")}&dates=20270223T150000Z/20270223T203000Z&location=${encodeURIComponent(VENUE)}`;
  return (
    <section className="px-4 py-14 sm:py-16">
      <Reveal>
        <CreamCard>
                    <p className="mt-4 font-script text-2xl text-rose sm:text-3xl">Wedding Info</p>

<div className="mt-6 text-center">
  <p className="font-serif text-lg font-semibold uppercase tracking-[0.18em] text-gold-text sm:text-xl">
    Saturday
  </p>

  <p className="mt-1 font-script text-4xl text-rose sm:text-5xl">
    12 December 2026
  </p>

  <div className="mt-6 space-y-3">
    <div className="rounded-md border border-gold/40 bg-background/60 px-4 py-4">
      <p className="font-serif text-xs uppercase tracking-[0.2em] text-gold-text">
        Nikkah Ceremony
      </p>
      <p className="mt-2 font-script text-2xl text-rose sm:text-3xl">
        9:00 AM – 10:00 AM
      </p>
    </div>

    <div className="rounded-md border border-gold/40 bg-background/60 px-4 py-4">
      <p className="font-serif text-xs uppercase tracking-[0.2em] text-gold-text">
        Wedding
      </p>
      <p className="mt-2 font-script text-2xl text-rose sm:text-3xl">
        11:00 AM
      </p>
    </div>
  </div>
</div>
          <Divider />
          <p className="foil-text font-script text-3xl leading-none sm:text-4xl">Countdown</p>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {units.map(([l, v]) => (
              <div key={l} className="rounded-md border border-gold/40 bg-background/60 py-2 sm:py-3">
                <div className="font-serif text-xl tabular-nums text-rose sm:text-3xl">{String(v).padStart(2, "0")}</div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-gold-text sm:text-[10px] sm:tracking-[0.25em]">{l}</div>
              </div>
            ))}
          </div>
          <MiniCalendar />
          <Divider />
                    <p className="mt-4 font-script text-2xl text-rose sm:text-3xl">Wedding Reception Venue

</p>
          <p className="mt-3 font-script text-3xl leading-none text-rose sm:text-4xl">Anaswara Auditorium, Kottakal</p>

          {/* Venue Map */}
<div className="mt-5 overflow-hidden rounded-xl border border-gold/40 shadow-sm">
  <iframe
    title="Four Seasons Kingdom Centre Map"
    src="https://maps.google.com/maps?q=Four%20Seasons%20Hotel%20Riyadh%20Kingdom%20Centre&t=&z=15&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="220"
    style={{ border: 0 }}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    allowFullScreen
  />
</div>
<a
  href="https://maps.app.goo.gl/ghQ17m9Xe5r4VPB89"
  target="_blank"
  rel="noreferrer"
  className="btn-gold mt-5 inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-serif text-[10px] uppercase tracking-[0.2em] text-primary-foreground sm:text-xs sm:tracking-[0.25em]"
>
  <MapPin className="h-4 w-4" />
  Get Directions
</a>          <Divider />
        </CreamCard>
      </Reveal>
    </section>
  );
}



type Wish = { id: string; name: string; message: string; created_at: string };

function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    try { setWishes(JSON.parse(localStorage.getItem("wishes") || "[]")); } catch { /* ignore */ }
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim(), m = message.trim();
    if (!n || !m) return setErr("Please add your name and a wish.");
    if (n.length > 60 || m.length > 500) return setErr("That's a little long — please shorten it.");
    setBusy(true); setErr("");
    const data: Wish = { id: crypto.randomUUID(), name: n, message: m, created_at: new Date().toISOString() };
    setBusy(false);
    setWishes((w) => { const next = [data, ...w]; localStorage.setItem("wishes", JSON.stringify(next)); return next; }); setName(""); setMessage("");
  };

  return (
    <section className="px-4 pb-16 pt-14 sm:pt-16">
      <Reveal>
        <CreamCard>
          <img src={ring} alt="" className="float-soft mx-auto mb-2 w-20 sm:w-24" />
          <Label>Wishes Book</Label>
          <p className="mt-3 font-script text-3xl leading-none text-rose sm:text-4xl">Leave your blessings</p>
          <form onSubmit={submit} className="mt-6 space-y-3 text-left font-serif">
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="Your name" className="w-full rounded-md border border-gold/40 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20" />
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} rows={3} placeholder="Write your wish for Minha Fathima & Mohammed Safvan…" className="w-full resize-none rounded-md border border-gold/40 bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20" />
            {err && <p className="text-sm text-destructive">{err}</p>}
            <button disabled={busy} className="btn-gold w-full rounded-full py-3 text-[10px] uppercase tracking-[0.25em] text-primary-foreground disabled:opacity-60 sm:text-xs sm:tracking-[0.3em]">{busy ? "Sending…" : "Send Wish"}</button>
          </form>
          <div className="mt-8 max-h-96 space-y-4 overflow-y-auto pr-1 text-left">
            {wishes.length === 0 && <p className="text-center font-serif text-sm italic text-muted-foreground">Be the first to leave a wish.</p>}
            {wishes.map((w) => (
              <div key={w.id} className="wish-in rounded-md border border-gold/30 bg-background/60 p-4">
                <p className="font-serif text-sm leading-relaxed text-foreground">"{w.message}"</p>
                <p className="mt-2 font-script text-xl text-rose sm:text-2xl">— {w.name}</p>
              </div>
            ))}
          </div>
        </CreamCard>
      </Reveal>
    </section>
  );
}


function Footer() {
  return (
    <footer className="px-4 pb-28 pt-8 text-center">
      <Reveal>
        <div className="relative mx-auto w-full max-w-[430px] rounded-2xl border border-gold/30 bg-[#f8efe4]/90 px-6 py-8 shadow-lg backdrop-blur-sm">

          <div className="mx-auto h-px w-48 rule-gold sm:w-72" />

          <div className="mt-8 flex flex-col items-center text-center">
            <span className="font-serif text-xs font-bold uppercase tracking-[0.28em] text-[#76532f] sm:text-sm">
              Crafted by
            </span>

            <span
              className="mt-3 font-script text-5xl leading-[1.15] text-[#956b35] sm:text-6xl"
              style={{
                animation: "gold-sheen 9s ease-in-out infinite",
              }}
            >
              Aurelle Vows
            </span>

            <span className="mt-3 font-serif text-xs font-semibold uppercase tracking-[0.2em] text-[#594735] sm:text-sm">
              Bespoke Wedding Invitations
            </span>
          </div>

          <div className="mx-auto mt-8 h-px w-48 rule-gold sm:w-72" />
        </div>
      </Reveal>
    </footer>
  );
}

/* ---------- page ---------- */
function Index() {
  const [opened, setOpened] = useState(false);
  const [pop, setPop] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else { a.pause(); setPlaying(false); }
  };

  const openInvite = () => {
    setPop(true);
    const a = audioRef.current;
    if (a) { a.volume = 0.6; a.play().then(() => setPlaying(true)).catch(() => {}); }
    setTimeout(() => { setOpened(true); window.scrollTo(0, 0); }, 900);
    setTimeout(() => setPop(false), 2600);
  };

  // gentle auto-scroll after opening; stops when the guest touches or scrolls
  useEffect(() => {
    if (!opened) return;
    let raf = 0, stopped = false, last = 0, acc = 0;
    const stop = () => { stopped = true; cancelAnimationFrame(raf); };
    const step = (t: number) => {
      if (stopped) return;
      if (last) { acc += (t - last) * 0.045; const px = Math.floor(acc); if (px) { window.scrollBy(0, px); acc -= px; } }
      last = t;
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) return;
      raf = requestAnimationFrame(step);
    };
    const start = setTimeout(() => (raf = requestAnimationFrame(step)), 3500);
    const evs = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    evs.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return () => { clearTimeout(start); stop(); evs.forEach((e) => window.removeEventListener(e, stop)); };
  }, [opened]);

  return (
    <main className="relative min-h-[100svh] overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0" style={{ backgroundImage: `url(${tile})`, backgroundSize: "520px" }} />
      <div className="pointer-events-none fixed inset-0 bg-background/30" />
      <div className="pointer-events-none fixed inset-0" style={{ background: "radial-gradient(circle at 50% 40%, transparent 45%, var(--vignette) 100%)" }} />

      <div className="relative z-10">
        <audio ref={audioRef} src={music} loop preload="auto" />
        {pop && <Confetti />}

        <button onClick={toggleMusic} aria-label={playing ? "Pause music" : "Play music"} className="btn-gold fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-primary-foreground">
          {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
          {playing && <span className="music-ring absolute inset-0 rounded-full" />}
        </button>

        {!opened ? (
          <section className="relative flex min-h-[100svh] items-center justify-center px-4 py-10">
            <div className="card-in relative aspect-[4/5.4] w-[min(92vw,420px)] overflow-hidden rounded-md bg-card shadow-luxe">
              <div className="absolute inset-2 rounded-sm border border-gold/50" />
              <div className="absolute inset-3.5 rounded-sm border border-gold/25" />
<img
  src={flower}
  alt=""
  className="pointer-events-none absolute left-[-10%] top-[56%] w-[30%] -translate-y-1/2"
/>

<img
  src={flower}
  alt=""
  className="pointer-events-none absolute right-[-10%] top-[56%] w-[30%] -translate-y-1/2"
  style={{ transform: "translateY(-50%) scaleX(-1)" }}
/>
                <div className="relative flex h-full flex-col items-center justify-center px-6 text-center sm:px-16">

                  <img
    src={bird}
    alt="Decorative bird"
    className="rise mb-3 h-16 w-16 object-contain sm:h-20 sm:w-20"
    style={{ animationDelay: ".4s" }}
  />
                <h3 className="rise font-serif text-[10px] uppercase tracking-[0.25em] sm:text-[11px] sm:tracking-[0.35em]" style={{ animationDelay: ".6s" }}>Together with their families</h3>
                <h1 className="rise mt-4 font-script text-5xl leading-none text-rose sm:mt-5 sm:text-6xl" style={{ animationDelay: ".9s" }}>Minha</h1>
                <span className="rise my-1 font-script text-3xl text-gold-text sm:text-4xl" style={{ animationDelay: "1.1s" }}>&</span>
                <h1 className="rise font-script text-5xl leading-none text-rose sm:text-6xl" style={{ animationDelay: "1.3s" }}>Safvan</h1>
                <div className="rise mt-5 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent sm:mt-6" style={{ animationDelay: "1.5s" }} />
                <h2 className="rise mt-4 font-serif text-base tracking-[0.12em] text-gold-text sm:text-lg sm:tracking-[0.2em]" style={{ animationDelay: "1.7s" }}>19 . December . 2026</h2>
                <button onClick={openInvite} className="rise btn-gold mt-7 rounded-full px-8 py-3 font-serif text-xs uppercase tracking-[0.25em] text-primary-foreground sm:mt-8 sm:text-sm sm:tracking-[0.3em]" style={{ animationDelay: "2s" }}>Open</button>
              </div>
            </div>
          </section>
        ) : (
          <div>
         <Hero />
<Ceremony />
<Blessing/>
<Reception />
<Footer />
          </div>
        )}
      </div>
    </main>
  );
}