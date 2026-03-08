import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────────
   GLOBAL STYLES — Ultra-Minimal Solid Dark Theme + Site-Wide Dots
   Strictly NO gradients. Single accent color.
───────────────────────────────────────────────────────────────── */
const G = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800;900&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap');

*, body { font-family: 'Space Grotesk', sans-serif; box-sizing: border-box; }
html { scroll-behavior: smooth; background: var(--bg-main); }
body { color: var(--text-main); overflow-x: hidden; }
.mat { font-family: 'Material Symbols Outlined'; font-weight: normal; font-style: normal; line-height: 1; letter-spacing: normal; text-transform: none; white-space: nowrap; direction: ltr; -webkit-font-smoothing: antialiased; display: inline-block; }

/* ── Colour Tokens (Strict Minimum) ── */
:root {
  --accent: #a5b4fc;          /* Single Accent: Soft Indigo */
  --bg-main: #09090b;         /* Zinc 950 - True Dark */
  --bg-card: #18181b;         /* Zinc 900 */
  --bg-hover: #27272a;        /* Zinc 800 */
  --border-light: #27272a;    /* Zinc 800 */
  --text-main: #fafafa;       /* Zinc 50 */
  --text-muted: #a1a1aa;      /* Zinc 400 */
}

/* ── Typography & Strokes ── */
.text-accent { color: var(--accent); }
.text-outline {
  -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.2);
  color: transparent;
}

/* ── Glass Cards (Blur FX) ── */
.card-solid {
  background: rgba(24, 24, 27, 0.65);
  border: 1px solid var(--border-light);
  border-radius: 2rem;
  transition: all 0.3s ease;
  overflow: hidden;
  position: relative;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.card-solid:hover {
  border-color: var(--accent);
}

.nav-pill {
  background: rgba(24, 24, 27, 0.75);
  border: 1px solid var(--border-light);
  border-radius: 9999px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: none;
}

/* ── Ambient FX & Backgrounds (Site-Wide Dots) ── */
.grid-mesh {
  position: fixed; inset: 0; pointer-events: none; z-index: -1;
  background-image: radial-gradient(circle, var(--accent) 1px, transparent 1px);
  background-size: 32px 32px;
  opacity: 0.15;
}

/* ── Buttons (Solid Accent or Bordered) ── */
.btn-accent {
  background: var(--accent);
  color: var(--bg-main);
  font-weight: 800;
  padding: 0.8rem 1.8rem;
  border-radius: 9999px;
  border: none;
  transition: all 0.2s ease;
  cursor: pointer;
  display: inline-flex; align-items: center; gap: 0.6rem;
  text-decoration: none;
}
.btn-accent:hover {
  background: white;
}

.btn-outline {
  background: transparent;
  color: var(--accent);
  border: 1px solid var(--accent);
  font-weight: 800;
  padding: 0.8rem 1.8rem;
  border-radius: 9999px;
  transition: all 0.2s ease;
  cursor: pointer;
  display: inline-flex; align-items: center; gap: 0.6rem;
  text-decoration: none;
}
.btn-outline:hover {
  background: var(--accent);
  color: var(--bg-main);
}

/* ── Animations (Subtle only) ── */
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
.orb-float { animation: float 6s ease-in-out infinite; }

/* ── Marquee (from Copy 5) ── */
@keyframes marquee{ 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
.marquee-run { animation: marquee 35s linear infinite; display: inline-flex; }

::-webkit-scrollbar { width: 0; }
::selection { background: var(--accent); color: var(--bg-main); }

/* ── Responsive Layout Utilities ── */
.section-pad { padding: 8rem 6rem; }
.hero-grid-pad { padding: 0 6rem; }
.hero-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 5rem; align-items: center; }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8rem; align-items: flex-start; }
.bento-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 2.5rem; align-items: stretch; }
.field-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }

@media (max-width: 1024px) {
  .section-pad { padding: 6rem 3rem; }
  .hero-grid-pad { padding: 0 3rem; }
  .hero-grid { grid-template-columns: 1fr; text-align: left; gap: 4rem; padding-top: 4rem; }
  .about-grid { grid-template-columns: 1fr; gap: 4rem; }
  .bento-grid { display: flex; flex-direction: column; }
  .field-grid { grid-template-columns: 1fr; }
  .nav-pill { flex-wrap: wrap; gap: 1.5rem !important; padding: 1rem !important; border-radius: 1.5rem !important; }
  .hero-avatar-wrap { margin: 0 auto; }
}

@media (max-width: 768px) {
  .section-pad { padding: 4rem 1.5rem; }
  .hero-grid-pad { padding: 0 1.5rem; }
  .hero-grid h1 { font-size: clamp(3.5rem, 12vw, 5rem) !important; }
  h2 { font-size: clamp(2.5rem, 10vw, 3.5rem) !important; }
  .card-solid { padding: 2rem !important; }
  
  .desktop-nav { display: none !important; }
  .mobile-nav-toggle { display: flex !important; margin-left: auto; }
}

.mobile-nav-toggle {
  display: none;
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  color: var(--text-main);
  border-radius: 50%;
  width: 3.5rem;
  height: 3.5rem;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 200;
  backdrop-filter: blur(10px);
}

.mobile-nav-overlay {
  position: fixed;
  inset: 0;
  background: rgba(9, 9, 11, 0.95);
  backdrop-filter: blur(20px);
  z-index: 150;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3rem;
  padding: 2rem;
}
.mobile-nav-overlay a {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-main);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
`;

/* ── FadeUp wrapper ── */
const FadeUp = ({ children, delay = 0, className = '', style = {} }: {
  children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties;
}) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-20px' }}
    transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    className={className} style={style}>
    {children}
  </motion.div>
);

/* ── Text Scramble Effect ── */
const ScrambleText = ({ text }: { text: string }) => {
  const [disp, setDisp] = useState(text);
  useEffect(() => {
    let iter = 0;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    const interval = setInterval(() => {
      setDisp(text.split('').map((l, i) => {
        if (i < iter) return l;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(''));
      if (iter >= text.length) clearInterval(interval);
      iter += 1 / 3;
    }, 40);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{disp}</span>;
};

/* ── Minimal Constellation SVG (Solid Lines only) ── */
const Constellation = () => (
  <div style={{ position: 'relative', width: '100%', height: '460px' }}>
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }} viewBox="0 0 460 460">
      {[[230, 230, 90, 130], [230, 230, 370, 130], [230, 230, 70, 270], [230, 230, 390, 270], [230, 230, 140, 390], [230, 230, 320, 390]].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-light)" strokeWidth="1" strokeDasharray="4 4" />
      ))}
      <circle cx="230" cy="230" r="48" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="230" cy="230" r="8" fill="var(--text-main)" />
    </svg>
    {[
      { label: 'Machine Learning', x: '50%', y: '10%' },
      { label: 'Cyber Security', x: '10%', y: '35%' },
      { label: 'Deep Learning', x: '90%', y: '35%' },
      { label: 'NLP', x: '25%', y: '80%' },
      { label: 'Data Science', x: '75%', y: '80%' },
    ].map((n, i) => (
      <div key={n.label} className="orb-float" style={{ position: 'absolute', left: n.x, top: n.y, transform: 'translate(-50%,-50%)', borderRadius: '9999px', background: 'var(--bg-main)', border: '1px solid var(--border-light)', padding: '0.6rem 1.25rem', fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-main)', whiteSpace: 'nowrap', animationDelay: `${i * 0.7}s`, zIndex: 2 }}>
        {n.label}
      </div>
    ))}
    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', color: 'var(--accent)', fontWeight: 900, fontSize: '1.5rem', zIndex: 10, letterSpacing: '4px' }}>ML</div>
  </div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 100]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <style>{G}</style>
      <div style={{ overflowX: 'hidden', position: 'relative', zIndex: 0 }}>

        {/* Universal Site-Wide Dot Mesh */}
        <div className="grid-mesh" />

        {/* ══════════════ NAVBAR ══════════════ */}
        <header style={{ position: 'fixed', top: '1.5rem', left: '0', right: '0', zIndex: 100, padding: '0 1.5rem', pointerEvents: 'none' }}>
          <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', justifyContent: 'center' }}>

            {/* Desktop Nav */}
            <nav className="nav-pill desktop-nav" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.9rem 2rem', gap: '3rem', pointerEvents: 'auto' }}>
              <div style={{ display: 'flex', gap: '2.5rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', alignItems: 'center' }}>
                {[['#about', 'About'], ['#arsenal', 'Arsenal'], ['#journey', 'Journey'], ['#works', 'Works']].map(([h, l]) => (
                  <a key={l} href={h} style={{ textDecoration: 'none', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
                    {l}
                  </a>
                ))}
              </div>

              <a href="/resume.pdf" target="_blank" className="btn-accent" style={{ padding: '0.7rem 1.6rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Resume <span className="mat" style={{ fontSize: '1.2rem' }}>arrow_forward</span>
              </a>
            </nav>

            {/* Mobile Nav Toggle Button */}
            <button className="mobile-nav-toggle" style={{ pointerEvents: 'auto' }} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <span className="mat">{isMobileMenuOpen ? 'close' : 'menu'}</span>
            </button>

          </div>
        </header>

        {/* ══════════════ MOBILE FULLSCREEN OVERLAY ══════════════ */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mobile-nav-overlay"
            >
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'var(--bg-card)', border: '1px solid var(--border-light)', color: 'var(--text-main)', borderRadius: '50%', width: '3.5rem', height: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <span className="mat">close</span>
              </button>

              {[['#about', 'About'], ['#arsenal', 'Arsenal'], ['#journey', 'Journey'], ['#works', 'Works']].map(([h, l]) => (
                <a key={l} href={h} onClick={() => setIsMobileMenuOpen(false)}>{l}</a>
              ))}
              <a href="/resume.pdf" target="_blank" className="btn-accent" style={{ padding: '1rem 2.5rem', fontSize: '1.2rem', marginTop: '2rem' }} onClick={() => setIsMobileMenuOpen(false)}>
                Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ══════════════ HERO SECTION ══════════════ */}
        <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '6rem' }}>
          <motion.div className="hero-grid hero-grid-pad" style={{ y: heroY, position: 'relative', zIndex: 2, width: '100%', maxWidth: '1440px', margin: '0 auto' }}>

            <div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2.5rem', border: '1px solid var(--border-light)', borderRadius: '9999px', padding: '0.5rem 1.25rem 0.5rem 0.6rem', background: 'var(--bg-main)' }}>
                <span style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: 'var(--accent)', animation: 'pulse 2s infinite' }} />
                <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-muted)' }}><ScrambleText text="Status: Ready to Work" /></span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }}
                style={{ fontSize: 'clamp(5rem, 8vw, 8.5rem)', lineHeight: 0.85, fontWeight: 900, letterSpacing: '-0.05em', color: 'var(--text-main)', marginLeft: '-0.3rem' }}>
                SENJUTI<br />
                <span className="text-outline" style={{ display: 'block', marginTop: '1rem' }}>GHOSAL</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: 1.8, marginTop: '3rem', maxWidth: '560px', fontWeight: 400 }}>
                M.Tech CSE @ <strong style={{ color: 'var(--text-main)', fontWeight: 800 }}>IIIT Delhi</strong>. Building resilient ML systems and fortifying digital infrastructures at the intersection of data intelligence and cyber defense.
              </motion.p>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
              style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>

              <div className="hero-avatar-wrap" style={{ position: 'relative', width: 'clamp(280px, 25vw, 420px)', aspectRatio: '1/1' }}>
                {/* Minimal crosshair decor */}
                <div style={{ position: 'absolute', top: '50%', left: '-2rem', right: '-2rem', height: '1px', background: 'var(--border-light)', zIndex: 0 }} />
                <div style={{ position: 'absolute', left: '50%', top: '-2rem', bottom: '-2rem', width: '1px', background: 'var(--border-light)', zIndex: 0 }} />

                {/* Circular Portrait */}
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', border: '1px solid var(--border-light)', background: 'var(--bg-card)', position: 'relative', zIndex: 1, padding: '1rem' }}>
                  <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: 'var(--bg-main)' }}>
                    <img src="/logo_indic.png" alt="Senjuti" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>

                {/* Solid Stat 1 */}
                <div className="orb-float" style={{ position: 'absolute', top: '5%', right: '-8%', padding: '1.25rem 1.75rem', borderRadius: '1rem', background: 'var(--bg-card)', border: '1px solid var(--border-light)', zIndex: 2 }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '0.2rem' }}>IIIT Delhi</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent)' }}>M.Tech · 2025</div>
                </div>

                {/* Solid Stat 2 */}
                <div style={{ position: 'absolute', bottom: '0%', left: '-12%', padding: '1.25rem 1.75rem', borderRadius: '1rem', background: 'var(--accent)', color: 'var(--bg-main)', zIndex: 2 }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, marginBottom: '0.2rem' }}>ML + Security</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', opacity: 0.8 }}>Specialization</div>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </section>

        {/* ══════════════ ABOUT & ARSENAL (REFINED MODERN LAYOUT) ══════════════ */}
        <section id="about" className="section-pad" style={{ position: 'relative', borderTop: '1px solid var(--border-light)' }}>
          <div className="about-grid" style={{ maxWidth: '1440px', margin: '0 auto' }}>

            {/* Left Column: About Sync */}
            <div style={{ position: 'sticky', top: '8rem' }}>
              <FadeUp>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.3em', color: 'var(--accent)', marginBottom: '2rem' }}>[ SYSDUMP: ABOUT ]</div>
                <h2 style={{ fontSize: 'clamp(3.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.04em', color: 'var(--text-main)', marginBottom: '2.5rem' }}>
                  Engineering <br />
                  <span style={{ display: 'block', marginTop: '0.5rem', color: 'var(--accent)' }}>intelligent</span>
                  systems.
                </h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.8, maxWidth: '500px', marginBottom: '4rem' }}>
                  Post-Graduate student at <strong style={{ color: 'var(--text-main)' }}>IIIT Delhi</strong>. Deep focus on adversarial machine learning, network security, and resilient system architectures. I translate complex theoretical concepts into production-ready solutions.
                </p>

                {/* Sub-Arsenal Grid attached to About for better flow */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', maxWidth: '500px' }}>
                  <div className="card-solid" style={{ padding: '2rem' }}>
                    <span className="mat" style={{ fontSize: '2rem', color: 'var(--accent)', margin: '0 0 1rem 0', display: 'block' }}>terminal</span>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.2rem' }}>Core Code</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      {['Python', 'C++ / C', 'JavaScript', 'Bash'].map(t => (
                        <span key={t} style={{ padding: '0.4rem 0.8rem', border: '1px solid var(--border-light)', color: 'var(--text-main)', borderRadius: '0.5rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="card-solid" style={{ padding: '2rem' }}>
                    <span className="mat" style={{ fontSize: '2rem', color: 'var(--accent)', margin: '0 0 1rem 0', display: 'block' }}>hub</span>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.2rem' }}>Frameworks</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      {['TensorFlow', 'PyTorch', 'React', 'AWS Ecosystem'].map(t => (
                        <span key={t} style={{ padding: '0.4rem 0.8rem', border: '1px solid var(--border-light)', color: 'var(--text-main)', borderRadius: '0.5rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Right Column: Visuals & Core Nodes */}
            <div id="arsenal" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
              <FadeUp delay={0.2}>
                <div style={{ width: '100%', position: 'relative', borderRadius: '2rem', overflow: 'hidden', border: '1px solid var(--border-light)', background: 'var(--bg-card)', aspectRatio: '1/1' }}>
                  <img src="/new_engineering_systems_graph_1773000361171.png" alt="Engineering Intelligent Systems" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </FadeUp>

              {/* Advanced Arsenal Nodes (Staggered) */}
              <FadeUp delay={0.3}>
                <div className="card-solid" style={{ padding: '4rem', borderColor: 'var(--accent)', background: 'var(--bg-main)' }}>
                  <p style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--accent)', marginBottom: '3rem' }}>// Core Architectures</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                    {[
                      { icon: 'shield_lock', title: 'Adversarial Machine Learning', desc: 'Threat modeling and designing robust models resilient to adversarial perturbation.' },
                      { icon: 'psychology', title: 'Deep Learning & Vision', desc: 'CNNs, GANs, and Transformers specifically engineered for automated diagnostics and OCR.' },
                      { icon: 'security', title: 'Network & System Security', desc: 'Applied cryptography and distributed systems defense mechanisms.' }
                    ].map(n => (
                      <div key={n.title} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                        <span className="mat" style={{ color: 'var(--text-main)', fontSize: '1.8rem', padding: '1rem', border: '1px solid var(--border-light)', borderRadius: '50%', background: 'var(--bg-card)' }}>{n.icon}</span>
                        <div>
                          <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>{n.title}</h4>
                          <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{n.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>

          </div>
        </section>

        {/* ══════════════ THE JOURNEY ══════════════ */}
        <section id="journey" className="section-pad" style={{ borderTop: '1px solid var(--border-light)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <FadeUp style={{ textAlign: 'center', marginBottom: '8rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.3em', color: 'var(--accent)', marginBottom: '2rem' }}>[ SYS_LOG: EXPERIENCE ]</div>
              <h2 style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', fontWeight: 900, letterSpacing: '-0.04em', color: 'var(--text-main)' }}>THE JOURNEY</h2>
            </FadeUp>

            <div style={{ position: 'relative', borderLeft: '1px solid var(--border-light)', paddingLeft: '5rem', display: 'flex', flexDirection: 'column', gap: '7rem' }}>

              {[
                { school: 'IIIT Delhi', period: '2025 — Present', degree: 'M.Tech CSE', score: 'CGPA: 7.5', desc: 'Focus on adversarial ML, network security, and secure system protocols.', active: true, icon: 'school' },
                { school: 'SRM IST', period: '2021 — 2025', degree: 'B.Tech CSE', score: 'CGPA: 9.23', desc: 'Strong foundation in algorithms, OOP, and machine learning practicals.', active: false, icon: 'history_edu' },
                { school: 'Burnpur Riverside', period: '2019 — 2021', degree: 'CBSE Class XII', score: '92%', desc: 'Senior secondary education in Mathematics, Physics, and CS.', active: false, icon: 'apartment' },
              ].map((e, i) => (
                <FadeUp key={e.school} delay={i * 0.1} style={{ position: 'relative' }}>
                  {/* Timeline Node */}
                  <div style={{ position: 'absolute', left: '-6.42rem', top: '0', width: '2.8rem', height: '2.8rem', borderRadius: '50%', background: e.active ? 'var(--accent)' : 'var(--bg-main)', border: e.active ? 'none' : '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: e.active ? 'var(--bg-main)' : 'var(--text-muted)' }}>
                    <span className="mat" style={{ fontSize: '1.2rem' }}>{e.icon}</span>
                  </div>

                  <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: e.active ? 'var(--accent)' : 'var(--text-muted)', marginBottom: '1.2rem', display: 'block' }}>{e.period}</span>
                  <h3 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900, color: 'var(--text-main)', marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>{e.school}</h3>
                  <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{e.degree}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                    <span style={{ padding: '0.5rem 1.25rem', border: '1px solid var(--border-light)', color: 'var(--text-main)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 900 }}>{e.score}</span>
                    <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{e.desc}</span>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════ IN THE FIELD (MODERN TERMINAL CARDS) ══════════════ */}
        <section className="section-pad" style={{ borderTop: '1px solid var(--border-light)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <FadeUp style={{ marginBottom: '6rem' }}>
              <h2 style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', fontWeight: 900, letterSpacing: '-0.04em' }}>IN THE FIELD</h2>
            </FadeUp>
            <div className="field-grid">
              {[
                { tag: 'Current Role', role: 'Post-Graduate Researcher', org: 'IIIT Delhi', year: '2025', desc: 'Adversarial ML & network security. Deepening research on model robustness and secure protocol design.', active: true },
                { tag: 'Internship', role: 'Research Intern', org: 'SRM Technology', year: '2024', desc: 'Built NLP-powered resume parser with Python. Streamlined workflows for the placement cell.', active: false },
                { tag: 'Gov. Internship', role: 'Industrial Intern', org: 'Eastern Coalfields Ltd.', year: '2023', desc: 'Developed OCR document extraction pipeline for digitised archival of coal-mine records.', active: false },
              ].map((e, i) => (
                <FadeUp key={e.role} delay={i * 0.1}>
                  {/* Terminal Style Card */}
                  <div className="card-solid" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {/* Top Bar */}
                    <div style={{ borderBottom: '1px solid var(--border-light)', padding: '1rem 1.5rem', display: 'flex', gap: '0.5rem' }}>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--border-light)' }}></span>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--border-light)' }}></span>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: e.active ? 'var(--accent)' : 'var(--border-light)' }}></span>
                    </div>

                    <div style={{ padding: '3.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', background: e.active ? 'var(--accent)' : 'transparent', color: e.active ? 'var(--bg-main)' : 'var(--text-muted)', border: e.active ? 'none' : '1px solid var(--border-light)', padding: '0.4rem 1rem', borderRadius: '9999px' }}>{e.tag}</span>
                        <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', textAlign: 'right' }}>{e.org}</span>
                      </div>
                      <h3 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '1rem', lineHeight: 1.2 }}>{e.role}</h3>
                      <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1rem', flex: 1 }}>{e.desc}</p>
                      <div style={{ marginTop: '3rem', alignSelf: 'flex-start', width: '100%' }}>
                        <span style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--text-main)', fontFamily: 'monospace' }}>&gt; {e.year}</span>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════ SELECTED WORKS (TOP-WISE ILLUSTRATION LAYOUT) ══════════════ */}
        <section id="works" className="section-pad" style={{ borderTop: '1px solid var(--border-light)' }}>
          <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
            <FadeUp style={{ marginBottom: '8rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.3em', color: 'var(--accent)', marginBottom: '2rem' }}>[ PORTFOLIO: DEPLOYED ]</div>
              <h2 style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', fontWeight: 900, letterSpacing: '-0.04em', color: 'var(--text-main)' }}>SELECTED WORKS</h2>
            </FadeUp>

            <div className="bento-grid">

              {/* Project 1 - Main Feature (Left Column) */}
              <FadeUp delay={0.1} style={{ gridColumn: 'span 7', display: 'flex' }}>
                <div className="card-solid" style={{ padding: 0, display: 'flex', flexDirection: 'column', width: '100%' }}>
                  <div style={{ width: '100%', borderBottom: '1px solid var(--border-light)', overflow: 'hidden', padding: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-main)' }}>
                    <img src="/new_project_1_illustration_gan_1772999659998.png" alt="Skin Disease GAN" style={{ width: '100%', height: 'auto', maxHeight: '420px', objectFit: 'contain', borderRadius: '1rem', border: '1px solid var(--border-light)' }} />
                  </div>
                  <div style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                      <span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-main)', fontFamily: 'monospace' }}>[01]</span>
                      <div style={{ display: 'flex', gap: '0.75rem' }}>
                        {['PyTorch', 'GANs'].map(t => (
                          <span key={t} style={{ padding: '0.3rem 0.8rem', border: '1px solid var(--border-light)', color: 'var(--text-muted)', borderRadius: '9999px', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <h3 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '1.5rem', lineHeight: 1.1 }}>Skin Disease GAN</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '3rem', flex: 1 }}>Specialized GAN synthesizing high-fidelity dermatological images to augment CNN training data.</p>
                    <button className="btn-outline" style={{ alignSelf: 'flex-start' }}>Case Study <span className="mat">arrow_forward</span></button>
                  </div>
                </div>
              </FadeUp>

              {/* Right Column Stack (Projects 2 & 3) */}
              <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

                {/* Project 2 */}
                <FadeUp delay={0.2} style={{ display: 'flex', flex: 1 }}>
                  <div className="card-solid" style={{ padding: 0, display: 'flex', flexDirection: 'column', width: '100%' }}>
                    <div style={{ width: '100%', height: '240px', borderBottom: '1px solid var(--border-light)', overflow: 'hidden', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-main)' }}>
                      <img src="/new_project_2_illustration_erp_1772999678258.png" alt="C++ Threaded ERP Platform" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '1rem', border: '1px solid var(--border-light)' }} />
                    </div>
                    <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexDirection: 'column', gap: '1rem' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--text-main)', fontFamily: 'monospace' }}>[02]</span>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          {['C++', 'Architecture'].map(t => (
                            <span key={t} style={{ padding: '0.2rem 0.6rem', border: '1px solid var(--border-light)', color: 'var(--text-muted)', borderRadius: '9999px', fontSize: '0.6rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '1rem', lineHeight: 1.1 }}>C++ Threaded ERP Platform</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem', flex: 1 }}>High-performance university ERP leveraging multi-threading and O(log n) grade queries.</p>
                      <a href="#" style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 800, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Explore <span className="mat" style={{ fontSize: '1.2rem' }}>arrow_forward</span></a>
                    </div>
                  </div>
                </FadeUp>

                {/* Project 3 */}
                <FadeUp delay={0.3} style={{ display: 'flex', flex: 1 }}>
                  <div className="card-solid" style={{ padding: 0, display: 'flex', flexDirection: 'column', width: '100%' }}>
                    <div style={{ width: '100%', height: '240px', borderBottom: '1px solid var(--border-light)', overflow: 'hidden', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-main)' }}>
                      <img src="/new_project_3_illustration_ocr_1772999696396.png" alt="Intelligent OCR Pipeline" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '1rem', border: '1px solid var(--border-light)' }} />
                    </div>
                    <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexDirection: 'column', gap: '1rem' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--text-main)', fontFamily: 'monospace' }}>[03]</span>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          {['Computer Vision', 'ViT'].map(t => (
                            <span key={t} style={{ padding: '0.2rem 0.6rem', border: '1px solid var(--border-light)', color: 'var(--text-muted)', borderRadius: '9999px', fontSize: '0.6rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '1rem', lineHeight: 1.1 }}>Intelligent OCR Pipeline</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem', flex: 1 }}>End-to-end automated document digitizer combining vision transformers with NLP text correction.</p>
                      <a href="#" style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 800, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Explore <span className="mat" style={{ fontSize: '1.2rem' }}>arrow_forward</span></a>
                    </div>
                  </div>
                </FadeUp>

              </div>
            </div>
          </div>
        </section>



        {/* ══════════════ MARQUEE COMMAND LINE ══════════════ */}
        <div style={{ background: 'var(--accent)', padding: '1.6rem 0', overflow: 'hidden', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
          <div className="marquee-run" style={{ whiteSpace: 'nowrap' }}>
            {['AWS Machine Learning ★', 'IBM Full Stack ★', 'Google Cybersecurity ★', 'IBM Data Science ★', 'AWS Machine Learning ★', 'IBM Full Stack ★', 'Google Cybersecurity ★', 'IBM Data Science ★'].map((c, i) => (
              <span key={i} style={{ display: 'inline-block', marginRight: '3.5rem', fontSize: 'clamp(1.4rem,3vw,2.5rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.01em', color: 'var(--bg-main)' }}>{c}</span>
            ))}
          </div>
        </div>

        {/* ══════════════ FOOTER ══════════════ */}
        <footer className="section-pad" style={{ textAlign: 'center', paddingBottom: '4rem' }} id="contact">
          <FadeUp>
            <h2 style={{ fontSize: 'clamp(4rem, 10vw, 9rem)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: '4rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
              <span>LET'S WORK</span>
              <span className="text-accent">TOGETHER.</span>
            </h2>

            <a href="mailto:senjuti25085@iiitd.ac.in" className="btn-accent" style={{ marginBottom: '6rem', padding: '1rem 2rem', fontSize: '1.2rem' }}>
              GET IN TOUCH <span className="mat" style={{ fontSize: '1.5rem' }}>arrow_forward</span>
            </a>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '6rem' }}>
              {[
                { i: 'alternate_email', l: 'mailto:senjuti25085@iiitd.ac.in' },
                { i: 'link', l: '#' },
                { i: 'code', l: '#' }
              ].map(link => (
                <a key={link.i} href={link.l} style={{ width: '4rem', height: '4rem', borderRadius: '50%', background: 'var(--bg-main)', color: 'var(--text-main)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-light)'}>
                  <span className="mat" style={{ fontSize: '1.5rem' }}>{link.i}</span>
                </a>
              ))}
            </div>

            <p style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--border-light)' }}>
              $ sudo build --year {new Date().getFullYear()} --author "Senjuti Ghosal"
            </p>
          </FadeUp>
        </footer>

      </div>
    </>
  );
}
