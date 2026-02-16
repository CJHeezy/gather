import { useState, useEffect, useRef } from "react";

const FEATURES = [
  { id: "voice", label: "Voice notes → structured summary", emoji: "🎙️", votes: 847 },
  { id: "pdf", label: "PDF export for appointments", emoji: "📄", votes: 623 },
  { id: "reminders", label: "Appointment prep reminders", emoji: "⏰", votes: 591 },
  { id: "patterns", label: "Symptom pattern tracking over time", emoji: "📊", votes: 534 },
  { id: "meds", label: "Medication timing & wear-off alerts", emoji: "💊", votes: 489 },
  { id: "sharing", label: "Share summary directly with doctor", emoji: "📨", votes: 412 },
];

const TESTIMONIALS = [
  { text: "I spend 20 minutes before every appointment trying to remember what happened since my last visit. I literally need this.", author: "Sarah K.", detail: "diagnosed at 32", avatar: "🧠" },
  { text: "My psychiatrist always asks 'how have your meds been?' and my brain goes completely blank. Every. Single. Time.", author: "Marcus T.", detail: "ADHD-C", avatar: "💭" },
  { text: "I keep notes in 4 different apps, my camera roll, and random scraps of paper. Something that just collects it all would be a game changer.", author: "Jamie L.", detail: "parent of ADHD teen", avatar: "📝" },
];

const PRICING = [
  { id: "free", label: "Free with limits", sub: "3 summaries/month", price: "$0" },
  { id: "monthly", label: "Monthly", sub: "Unlimited summaries + PDF export", price: "$7/mo" },
  { id: "yearly", label: "Annual", sub: "Everything + pattern insights", price: "$49/yr", badge: "Save 42%" },
];

const C = {
  bg1: "#F5EDE4", bg2: "#EBE0D2", bg3: "#E2D5C4",
  card: "#FBF7F2", cardBorder: "rgba(140,95,65,.1)",
  heading: "#2C2218", body: "#5E4E3E", subtle: "#9A8670",
  accent: "#B85C3A", accentLight: "#D49A7C",
  green: "#2E5E4A", greenLight: "#3A7A5E",
  barBg: "#E2D5C4", border: "#D4C4B0",
};

const ArrowRight = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);
const HeartIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

function AnimatedNumber({ target, duration = 1800 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const s = performance.now();
        const step = (now) => {
          const p = Math.min((now - s) / duration, 1);
          setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{val.toLocaleString()}</span>;
}

function Section({ id, children, bg, style: extra }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section ref={ref} id={id} style={{ padding: "72px 20px", background: bg || "transparent", ...extra }}>
      <div style={{ maxWidth: 900, margin: "0 auto", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(36px)", transition: "opacity .7s ease, transform .7s ease" }}>
        {children}
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pricing, setPricing] = useState("monthly");
  const [votes, setVotes] = useState({});

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);

    try {
      const votedFeatures = Object.entries(votes).filter(([, v]) => v).map(([k]) => k).join(", ");

      await fetch("https://formspree.io/f/meelgnra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          pricing: pricing,
          features: votedFeatures || "none",
        }),
      });

      setSubmitted(true);
    } catch (err) {
      console.error("Signup failed:", err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleVote = (id) => setVotes((p) => ({ ...p, [id]: !p[id] }));

  const heading = { fontFamily: "'Lora',serif", fontWeight: 700, color: C.heading, letterSpacing: "-.5px", textAlign: "center" };
  const subtext = { fontSize: 16, color: C.body, textAlign: "center", marginTop: 8, lineHeight: 1.6 };

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", color: C.body, overflowX: "hidden", lineHeight: 1.6 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}body{overflow-x:hidden}
        @keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-10px) rotate(1.5deg)}}
        @keyframes floatAlt{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-7px) rotate(-1deg)}}
        @keyframes popIn{0%{opacity:0;transform:scale(.8)}60%{transform:scale(1.05)}100%{opacity:1;transform:scale(1)}}
        .cta-btn{transition:all .3s ease;position:relative}
        .cta-btn:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(46,94,74,.3)}
        .cta-btn:active{transform:translateY(0)}
        .pricing-card{transition:all .3s ease;cursor:pointer}
        .pricing-card:hover{transform:translateY(-3px);box-shadow:0 10px 36px rgba(0,0,0,.07)}
        .pricing-card.sel{border-color:${C.green}!important;background:#F7FAF8!important}
        .fv{transition:all .25s ease;cursor:pointer}
        .fv:hover{transform:translateX(3px);background:#FBF7F2!important}
        .fv.voted{background:#FBF7F2!important;border-color:${C.accentLight}!important}
        .sticky{transition:all .4s ease}
        .sticky:hover{transform:rotate(0deg) scale(1.03)!important;z-index:10}
        input:focus{outline:none;border-color:${C.green}!important;box-shadow:0 0 0 3px rgba(46,94,74,.1)!important}
        ::placeholder{color:${C.subtle}}
        a{color:${C.accent};text-decoration:none}a:hover{text-decoration:underline}
        @media(max-width:768px){
          .hero-grid{flex-direction:column!important;text-align:center}
          .hero-visual{display:none!important}
          .stats-row{flex-direction:column!important;gap:16px!important}
          .pricing-row{flex-direction:column!important}
          .tgrid{flex-direction:column!important}
        }
      `}</style>

      <div style={{ position: "fixed", inset: 0, opacity: 0.02, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, pointerEvents: "none", zIndex: 0 }} />

      {/* ── HERO ── */}
      <section style={{ position: "relative", padding: "0 20px 64px", background: `linear-gradient(170deg, #FAF5EE 0%, ${C.bg1} 40%, ${C.bg2} 100%)`, overflow: "hidden", minHeight: "90vh" }}>
        <div style={{ position: "absolute", width: 480, height: 480, top: -140, right: -80, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,92,58,.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 380, height: 380, bottom: -80, left: -60, borderRadius: "50%", background: "radial-gradient(circle, rgba(46,94,74,.05) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1060, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: C.green, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F5EDE4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8a10 10 0 0 1-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
              </div>
              <span style={{ fontFamily: "'Lora',serif", fontSize: 19, fontWeight: 700, color: C.heading }}>Gather</span>
            </div>
            <a href="#waitlist" style={{ padding: "9px 18px", borderRadius: 10, background: C.heading, color: "#F5EDE4", fontSize: 13, fontWeight: 600, textDecoration: "none", fontFamily: "inherit" }}>Get Early Access</a>
          </nav>

          <div className="hero-grid" style={{ display: "flex", gap: 56, alignItems: "center", paddingTop: 36 }}>
            <div style={{ flex: "1 1 52%" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 13px", borderRadius: 999, background: "rgba(46,94,74,.08)", border: "1px solid rgba(46,94,74,.12)", fontSize: 13, fontWeight: 600, color: C.green, marginBottom: 22 }}>
                <span style={{ fontSize: 14 }}>🌿</span> Built for ADHD brains
              </div>

              <h1 style={{ fontFamily: "'Lora',serif", fontSize: "clamp(34px, 5vw, 50px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-1px", color: C.heading, marginBottom: 18 }}>
                Your appointment took<br />months to get.<br />
                <span style={{ color: C.accent, fontStyle: "italic" }}>Make it count.</span>
              </h1>

              <p style={{ fontSize: 16, lineHeight: 1.7, color: C.body, maxWidth: 440, marginBottom: 26 }}>
                Jot messy notes all week, voice or text. Gather turns them into a clean summary your doctor can actually use.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 32 }}>
                <a href="#waitlist" className="cta-btn" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "15px 30px", borderRadius: 13, background: C.green, color: "#F5EDE4", fontSize: 16, fontWeight: 700, textDecoration: "none", fontFamily: "inherit", boxShadow: "0 5px 22px rgba(46,94,74,.28)", maxWidth: 270 }}>
                  Join the Waitlist <ArrowRight />
                </a>
                <span style={{ fontSize: 13, color: C.subtle }}>Free during beta · No credit card</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ position: "relative", width: 114, height: 34 }}>
                  {["#B85C3A", "#2E5E4A", "#D49A7C", "#9A8670", "#5E4E3E"].map((bg, i) => (
                    <div key={i} style={{ position: "absolute", width: 34, height: 34, borderRadius: "50%", background: bg, left: i * 20, zIndex: 5 - i, display: "flex", alignItems: "center", justifyContent: "center", color: "#F5EDE4", fontSize: 12, fontWeight: 700, border: "2px solid #FAF5EE" }}>
                      {["S", "M", "J", "A", "T"][i]}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 13, color: C.body }}>
                  <strong style={{ color: C.heading }}><AnimatedNumber target={2847} /></strong> people on the waitlist
                </div>
              </div>
            </div>

            <div className="hero-visual" style={{ flex: "1 1 44%", position: "relative", minHeight: 400 }}>
              {[
                { top: 0, left: 16, bg: "#FFF9E6", rotate: "-2.5deg", text: "wait did I take my meds today?? I feel ok but also I felt ok tuesday and I definitely forgot then", time: "Wed 8:14 AM", anim: "float 6s ease-in-out infinite" },
                { top: 85, right: 0, left: "auto", bg: "#FCEEE8", rotate: "2deg", text: "literally cannot keep my eyes open at 2pm again. is this the meds wearing off or did I just not sleep well idk", time: "Thu 2:47 PM", anim: "floatAlt 7s ease-in-out infinite" },
                { top: 185, left: 32, bg: "#EEF5F0", rotate: "-1.5deg", text: "not hungry at all during the day then starving at 9pm. this has been happening all week I think?", time: "Fri 9:22 PM", anim: "float 5.5s ease-in-out infinite" },
              ].map((n, i) => (
                <div key={i} className="sticky" style={{ position: "absolute", top: n.top, left: n.left, right: n.right, padding: "15px 17px", borderRadius: 6, background: n.bg, boxShadow: "0 3px 14px rgba(0,0,0,.05), 0 1px 3px rgba(0,0,0,.03)", width: 210, transform: `rotate(${n.rotate})`, animation: n.anim, animationDelay: `${i * 0.4}s` }}>
                  <p style={{ fontSize: 12.5, lineHeight: 1.5, color: "#3D3520" }}>{n.text}</p>
                  <span style={{ fontSize: 10, color: C.subtle, marginTop: 7, display: "block" }}>{n.time}</span>
                </div>
              ))}

              <div style={{ position: "absolute", top: 250, left: 150 }}>
                <svg width="55" height="70" viewBox="0 0 55 70" fill="none" style={{ transform: "rotate(12deg)" }}>
                  <path d="M8 4C16 26 46 36 42 62" stroke={C.accent} strokeWidth="2.5" strokeDasharray="5 5" fill="none" strokeLinecap="round" />
                  <polygon points="37,64 47,60 41,52" fill={C.accent} />
                </svg>
              </div>

              <div style={{ position: "absolute", top: 296, left: 24, right: 8, background: "white", borderRadius: 14, padding: 15, boxShadow: "0 6px 28px rgba(0,0,0,.07)", border: `1px solid ${C.cardBorder}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 9 }}>
                  <span style={{ fontSize: 13 }}>✨</span>
                  <span style={{ fontWeight: 700, color: C.heading, fontSize: 12.5 }}>Visit Summary</span>
                </div>
                {[
                  { color: C.accent, text: "Possible missed dose Wednesday. Confirmed miss Tuesday" },
                  { color: "#D4A03A", text: "Consistent energy crash around 2pm (daily pattern)" },
                  { color: "#C44A3A", text: "Appetite suppression during day, evening rebound" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 7, fontSize: 11.5, color: C.body, padding: "3px 0", lineHeight: 1.4 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: item.color, marginTop: 4, flexShrink: 0 }} />
                    <span>{item.text}</span>
                  </div>
                ))}
                <div style={{ marginTop: 7, padding: "7px 9px", background: "#FBF7F2", borderRadius: 7, fontSize: 11, color: C.body, lineHeight: 1.4, borderLeft: `2px solid ${C.accent}` }}>
                  💬 "Could the afternoon crash and appetite changes be related to medication timing?"
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <Section id="how" bg="#FAF5EE">
        <h2 style={{ ...heading, fontSize: "clamp(24px, 3.5vw, 34px)" }}>How it works</h2>
        <p style={subtext}>Three steps. Zero executive function required.</p>
        <div style={{ display: "flex", gap: 22, marginTop: 36, flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { emoji: "🗣️", title: "Brain dump", desc: "Voice note or type whatever comes to mind. Messy is fine. Incomplete is fine. Timestamps are automatic." },
            { emoji: "✨", title: "AI organizes", desc: "Our AI reads your entries and builds a structured timeline, spots patterns, flags side effects, and writes questions you'd forget to ask." },
            { emoji: "📋", title: "Walk in prepared", desc: "Show your doctor a clean summary. Copy it, print it, or share it directly. Finally feel like your appointments count." },
          ].map((step, i) => (
            <div key={i} style={{ flex: "1 1 250px", maxWidth: 290, background: C.card, borderRadius: 16, padding: "26px 22px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,.03)", border: `1px solid ${C.cardBorder}` }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{step.emoji}</div>
              <h3 style={{ fontFamily: "'Lora',serif", fontSize: 19, fontWeight: 700, color: C.heading, marginBottom: 7 }}>{step.title}</h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: C.body }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── THE PROBLEM ── */}
      <Section id="problem" bg={C.bg1}>
        <h2 style={{ ...heading, fontSize: 27 }}>Sound familiar?</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 28, maxWidth: 680, marginLeft: "auto", marginRight: "auto" }}>
          {[
            { q: '"How have your meds been?"', a: "Your brain: 🫠 complete void" },
            { q: '"Any side effects to report?"', a: "You definitely had 3 but forgot them all" },
            { q: '"When did that start?"', a: 'Erm... sometime in the last 2 years 😬' },
          ].map((item, i) => (
            <div key={i} style={{ background: C.card, borderRadius: 14, padding: "18px 22px", border: `1px solid ${C.cardBorder}`, boxShadow: "0 2px 8px rgba(0,0,0,.02)" }}>
              <div style={{ fontFamily: "'Lora',serif", fontSize: 16, fontWeight: 600, fontStyle: "italic", color: C.heading, marginBottom: 5 }}>{item.q}</div>
              <div style={{ fontSize: 14, color: C.subtle, lineHeight: 1.5 }}>{item.a}</div>
            </div>
          ))}
        </div>
        <p style={{ ...subtext, marginTop: 28, maxWidth: 500, marginLeft: "auto", marginRight: "auto" }}>
          You're not bad at this. Appointments just weren't designed for how your brain works.
        </p>
      </Section>

      {/* ── TESTIMONIALS ── */}
      <Section id="social" bg="#FAF5EE">
        
        <div className="tgrid" style={{ display: "flex", gap: 18, marginTop: 28, flexWrap: "wrap", justifyContent: "center" }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ flex: "1 1 250px", maxWidth: 290, background: C.card, borderRadius: 14, padding: 22, border: `1px solid ${C.cardBorder}`, boxShadow: "0 2px 8px rgba(0,0,0,.02)" }}>
              <p style={{ fontSize: 13.5, lineHeight: 1.7, color: C.body, fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 14, paddingTop: 11, borderTop: `1px solid ${C.barBg}` }}>
                <span style={{ fontSize: 22 }}>{t.avatar}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.heading }}>{t.author}</div>
                  <div style={{ fontSize: 11.5, color: C.subtle }}>{t.detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── FEATURE VOTING ── */}
      <Section id="features" bg={C.bg1}>
        <h2 style={{ ...heading, fontSize: "clamp(24px, 3.5vw, 34px)" }}>Vote on features</h2>
        <p style={subtext}>What matters most? Tap to vote. It shapes what we build first.</p>
        <div style={{ marginTop: 22, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
          {FEATURES.map((f) => {
            const voted = !!votes[f.id];
            return (
              <div key={f.id} className={`fv${voted ? " voted" : ""}`} onClick={() => toggleVote(f.id)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 15px", borderRadius: 12, border: `1.5px solid ${voted ? C.accentLight : C.barBg}`, background: "white", marginBottom: 9 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <span style={{ fontSize: 19 }}>{f.emoji}</span>
                  <span style={{ fontSize: 14, fontWeight: 500, color: C.heading }}>{f.label}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 13px", borderRadius: 999, fontSize: 13, fontWeight: 600, transition: "all .25s", background: voted ? C.green : C.barBg, color: voted ? "#F5EDE4" : C.subtle }}>
                  <HeartIcon /> {f.votes + (voted ? 1 : 0)}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── PRICING ── */}
      <Section id="pricing" bg="#FAF5EE">
        <h2 style={{ ...heading, fontSize: "clamp(24px, 3.5vw, 34px)" }}>Simple, fair pricing</h2>
        <p style={subtext}>Which plan would work for you? (This helps us build the right thing)</p>
        <div className="pricing-row" style={{ display: "flex", gap: 15, marginTop: 28, justifyContent: "center", flexWrap: "wrap" }}>
          {PRICING.map((p) => (
            <div key={p.id} className={`pricing-card${pricing === p.id ? " sel" : ""}`} onClick={() => setPricing(p.id)} style={{ flex: "1 1 190px", maxWidth: 230, background: C.card, borderRadius: 16, padding: "26px 22px", textAlign: "center", border: `2px solid ${pricing === p.id ? C.green : C.barBg}`, position: "relative" }}>
              {p.badge && <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)", background: C.green, color: "#F5EDE4", fontSize: 11, fontWeight: 700, padding: "3px 13px", borderRadius: 999, whiteSpace: "nowrap" }}>{p.badge}</div>}
              <div style={{ fontFamily: "'Lora',serif", fontSize: 30, fontWeight: 700, color: C.heading }}>{p.price}</div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: C.body, marginTop: 3 }}>{p.label}</div>
              <div style={{ fontSize: 13, color: C.subtle, marginTop: 3, lineHeight: 1.4 }}>{p.sub}</div>
              <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${pricing === p.id ? C.green : C.border}`, margin: "14px auto 0", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s" }}>
                {pricing === p.id && <div style={{ width: 11, height: 11, borderRadius: "50%", background: C.green }} />}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── WAITLIST CTA ── */}
      <Section id="waitlist" bg={`linear-gradient(180deg, ${C.bg1} 0%, ${C.bg2} 100%)`} style={{ paddingBottom: 80 }}>
        <div style={{ maxWidth: 500, margin: "0 auto" }}>
          {!submitted ? (
            <>
              <h2 style={{ ...heading, fontSize: 30 }}>Get early access</h2>
              <p style={subtext}>Be first to try Gather. Free during beta.</p>
              <div style={{ display: "flex", gap: 9, marginTop: 26, flexWrap: "wrap", justifyContent: "center" }}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" required style={{ flex: "1 1 230px", maxWidth: 310, padding: "14px 16px", borderRadius: 12, border: `2px solid ${C.barBg}`, fontSize: 15, fontFamily: "inherit", background: "white", color: C.heading }} />
                <button onClick={handleSubmit} className="cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "14px 26px", borderRadius: 12, border: "none", background: C.green, color: "#F5EDE4", fontSize: 15, fontWeight: 700, fontFamily: "inherit", cursor: "pointer", boxShadow: "0 4px 18px rgba(46,94,74,.28)" }}>
                  Join Waitlist <ArrowRight />
                </button>
              </div>
              <p style={{ fontSize: 12.5, color: C.subtle, textAlign: "center", marginTop: 11 }}>No spam ever. Unsubscribe anytime.</p>

              <div className="stats-row" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30, marginTop: 36, padding: 22, background: C.card, borderRadius: 14, border: `1px solid ${C.cardBorder}` }}>
                {[
                  { value: <AnimatedNumber target={2847} />, label: "on waitlist" },
                  null,
                  { value: <>4.9<span style={{ fontSize: 15 }}>★</span></>, label: "beta rating" },
                  null,
                  { value: <><AnimatedNumber target={89} />%</>, label: "felt more prepared" },
                ].map((item, i) =>
                  item === null ? (
                    <div key={i} style={{ width: 1, height: 36, background: C.barBg }} />
                  ) : (
                    <div key={i} style={{ textAlign: "center" }}>
                      <div style={{ fontFamily: "'Lora',serif", fontSize: 26, fontWeight: 700, color: C.heading }}>{item.value}</div>
                      <div style={{ fontSize: 12.5, color: C.subtle, marginTop: 1 }}>{item.label}</div>
                    </div>
                  )
                )}
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 52, animation: "popIn .5s ease-out" }}>🎉</div>
              <h2 style={{ ...heading, marginTop: 14, fontSize: 28 }}>You're on the list!</h2>
              <p style={{ ...subtext, maxWidth: 370, margin: "8px auto 0" }}>
                We'll email you when Gather is ready. Scroll up and vote on the features you want most!
              </p>
              <div style={{ marginTop: 18, padding: "13px 18px", background: C.card, borderRadius: 12, border: `1px solid ${C.cardBorder}` }}>
                <p style={{ fontSize: 13.5, color: C.body }}>
                  <strong>Preferences saved:</strong> {pricing === "free" ? "Free plan" : pricing === "monthly" ? "$7/month" : "$49/year"} · {Object.values(votes).filter(Boolean).length} features voted
                </p>
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "36px 20px", background: C.heading }}>
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 17, fontWeight: 700, color: C.bg1, marginBottom: 10 }}>🌿 Gather</div>
          <p style={{ fontSize: 13, color: C.subtle, lineHeight: 1.6 }}>
            Built with care for ADHD brains everywhere.<br />Not medical advice. Always consult your healthcare provider.
          </p>
          <p style={{ fontSize: 12, color: C.subtle, marginTop: 10 }}>
            © 2026 Gather · <a href="#" style={{ color: C.accentLight }}>Privacy</a> · <a href="#" style={{ color: C.accentLight }}>Terms</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
