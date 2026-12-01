import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Download,
  Eye,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  ScanSearch,
  ShieldCheck,
  Trophy,
  X
} from 'lucide-react'
import {
  links,
  papers,
  patents,
  projects,
  proofMetrics,
  research,
  skillGroups,
  type ProjectItem
} from './data'

const navItems = ['About', 'Research', 'Projects', 'Publications', 'Skills', 'Contact']

const heroDemos = [
  {
    id: 'eye',
    tag: '01 / EYE TRACKING',
    title: 'Eye-Tracking Confound Discovery',
    stat: '87% vs 73%',
    statLabel: 'Recording completeness vs actual eye movement (56 children)',
    summary:
      'Discovered that recording completeness alone—with zero eye movement—predicted autism at 87%, beating eye movement itself (73%) on a dataset where papers claim 99.8%. Built a 4-step check to catch this.',
    bars: [
      { label: 'Completeness Confound (No Gaze)', pct: 87, color: 'var(--orange)' },
      { label: 'Actual Eye Movement Signal', pct: 73, color: 'var(--teal)' },
      { label: '4-Step Audit Coverage', pct: 100, color: 'var(--peach)' }
    ],
    targetId: 'research'
  },
  {
    id: 'gait',
    tag: '02 / GAIT MODEL',
    title: 'Skeletal Gait Autism Screening',
    stat: '93.3%',
    statLabel: 'Accuracy across 100 children (fair child-level split)',
    summary:
      'Spots autism-linked walking patterns from body-joint tracking with zero child overlap between training and test groups, plus a plain-language reason for every result.',
    bars: [
      { label: 'Child-Level Split Accuracy', pct: 93.3, color: 'var(--teal)' },
      { label: 'Train/Test Overlap', pct: 0, color: 'var(--orange)' },
      { label: 'On-Device Browser Privacy', pct: 100, color: 'var(--peach)' }
    ],
    targetId: 'research'
  },
  {
    id: 'rare',
    tag: '03 / PHENOTYPES',
    title: 'Rare-Disease Facial Diagnosis',
    stat: '97.7%',
    statLabel: 'Shortlist coverage across 35 conditions (384 patients)',
    summary:
      'Exposed benchmark gene leakage where a 1-column lookup scored 98% vs 80% reported, and built an interpretable shortlist model reaching 97.7% (goal: 90%).',
    bars: [
      { label: 'Calibrated Shortlist', pct: 97.7, color: 'var(--orange)' },
      { label: 'Top-5 Suggestions', pct: 96, color: 'var(--teal)' },
      { label: 'Target Benchmark Goal', pct: 90, color: 'var(--peach)' }
    ],
    projectId: 'rare-disease'
  },
  {
    id: 'asha',
    tag: '04 / ASHA SATHI',
    title: 'Offline App for 1M+ ASHA Workers',
    stat: '74',
    statLabel: 'Standard health tasks & incentive pay tracked offline',
    summary:
      'Screens for anemia, postpartum depression, and risky pregnancies in English, Hindi, and Telugu with voice—syncing automatically when connectivity returns.',
    bars: [
      { label: 'Offline Reliability', pct: 100, color: 'var(--teal)' },
      { label: 'Multilingual Voice Flows', pct: 95, color: 'var(--orange)' },
      { label: 'Live Deployment', pct: 100, color: 'var(--peach)' }
    ],
    projectId: 'asha-sathi'
  }
]

function Reveal({
  children,
  delay = 0,
  className = ''
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Nav({ activeSection, onOpenPalette }: { activeSection: string; onOpenPalette: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="logo" aria-label="Vundavalli Aashna Home">
          <span className="logo-badge">VA</span>
          <span>VUNDAVALLI AASHNA</span>
        </a>
        <button
          className="burger"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={open ? 'open' : ''} aria-label="Primary">
          {navItems.map((item) => {
            const id = item.toLowerCase()
            return (
              <a
                key={item}
                href={`#${id}`}
                className={activeSection === id ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            )
          })}
          <button
            type="button"
            className="nav-cmd"
            onClick={() => {
              setOpen(false)
              onOpenPalette()
            }}
            aria-label="Open quick command palette"
          >
            <Command size={13} /> <span>K</span>
          </button>
          <a className="nav-cta" href={links.resume} download onClick={() => setOpen(false)}>
            Resume <Download size={14} />
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const [demoIdx, setDemoIdx] = useState(0)
  const demo = heroDemos[demoIdx]

  return (
    <section id="top" className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <motion.div
            className="issue-badge"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="live-dot" aria-hidden />
            RESEARCH INTERN @ NEUROPARADIGM · HYDERABAD
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="sv-word">INTERPRETABLE</span>{' '}
            <span className="highlight-orange">AI</span>{' '}
            <span className="sv-word">FOR</span>{' '}
            <span className="highlight-teal">CLINICAL</span>{' '}
            <span className="sv-word">SCREENING.</span>
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            I&apos;m <strong>Vundavalli Aashna</strong> — B.Tech Computer Science student auditing hidden dataset confounds in autism eye-tracking &amp; gait screening, and shipping offline healthcare tools for frontline workers.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            <a className="btn-sv primary" href="#projects">
              Explore Work <ArrowUpRight size={18} />
            </a>
            <a className="btn-sv cream" href={links.resume} download>
              Resume PDF <Download size={16} />
            </a>
            <a className="icon-box" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a className="icon-box" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
          </motion.div>
        </div>

        {/* Spider-Verse Editorial Panel: Interactive Research & Benchmark Inspector */}
        <motion.div
          className="inspector"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          <div className="inspector-top">
            <span className="mono">PANEL // EVIDENCE INSPECTOR</span>
            <span className="mono teal-pill">SELECT A STUDY</span>
          </div>

          <div className="inspector-tabs" role="tablist" aria-label="Key research findings">
            {heroDemos.map((d, i) => (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={demoIdx === i}
                className={demoIdx === i ? 'inspector-tab active' : 'inspector-tab'}
                onClick={() => setDemoIdx(i)}
              >
                {d.tag}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={demo.id}
              className="inspector-body"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="inspector-stat-row">
                <strong className="inspector-stat">{demo.stat}</strong>
                <span className="inspector-stat-label">{demo.statLabel}</span>
              </div>

              <h2 className="inspector-title">{demo.title}</h2>
              <p className="inspector-summary">{demo.summary}</p>

              <div className="inspector-bars">
                {demo.bars.map((b) => (
                  <div key={b.label} className="bar-row">
                    <div className="bar-meta">
                      <span>{b.label}</span>
                      <span className="mono">{b.pct}%</span>
                    </div>
                    <div className="bar-track">
                      <motion.div
                        className="bar-fill"
                        style={{ background: b.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(b.pct, 3)}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="inspector-foot">
                {demo.projectId ? (
                  <button
                    type="button"
                    className="inspector-cta"
                    onClick={() => onOpenProject(demo.projectId!)}
                  >
                    Open Full Case Study <ArrowRight size={15} />
                  </button>
                ) : (
                  <a className="inspector-cta" href={`#${demo.targetId}`}>
                    Inspect Research Breakdown <ArrowRight size={15} />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Graphic-Novel Ticker Strip */}
      <div className="ticker-wrap" aria-label="Highlights">
        <div className="ticker">
          {[...proofMetrics, ...proofMetrics, ...proofMetrics].map((m, idx) => (
            <div key={idx} className="ticker-item">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
              <i aria-hidden>//</i>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="band band-cream halftone-corner">
      <div className="container">
        <Reveal>
          <p className="kicker">ISSUE 01 // ABOUT</p>
          <h2 className="big-heading">
            Computer science pointed at <span>clinical truth</span> — not inflated benchmarks.
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="sv-card dark-card">
            <p className="mono peach-text">EDUCATION</p>
            <h3>B.Tech, Computer Science</h3>
            <p>Keshav Memorial College of Engineering, Hyderabad</p>
            <div className="badge-row">
              <span className="tag-dark">2024 – 2028 (expected)</span>
              <span className="tag-orange">CGPA 7.4</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="sv-card cream-card">
            <p className="mono orange-text">RESEARCH &amp; ENGINEERING</p>
            <h3>Eye Tracking · Pose &amp; Gait · Offline Health Apps</h3>
            <p>
              From catching recording-completeness confounds in autism eye-tracking datasets to shipping offline-first clinical apps for India&apos;s 1M+ ASHA workers, every project pairs rigorous validation with real-world usability.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const confoundCases = [
  {
    name: 'Autism Eye-Tracking Dataset',
    naiveScore: '99.8%',
    naiveNote: 'Published papers claim near-perfect accuracy, but recording completeness alone (zero gaze) scores 87%.',
    auditedScore: '73%',
    auditedNote: 'True eye-movement signal after applying Aashna’s 4-step acquisition-quality check (56 children).'
  },
  {
    name: 'Rare-Disease Facial Benchmark',
    naiveScore: '98.0%',
    naiveNote: 'Published benchmark leaked each patient’s gene column—a trivial 1-column lookup beat the 80% baseline.',
    auditedScore: '97.7%',
    auditedNote: 'Leakage-free facial phenotype shortlist coverage across 384 patients & 35 conditions (target: 90%).'
  },
  {
    name: 'STRIDE Knee Arthritis Gait',
    naiveScore: 'Speed Bias',
    naiveNote: 'Raw walking speed alone almost separated patients from healthy controls, risking clinic failure.',
    auditedScore: '101 Features',
    auditedNote: 'Trained across 33 body points per frame to rely less on speed and more on true joint kinematics.'
  }
]

function Research() {
  const [xrayMode, setXrayMode] = useState<'naive' | 'audited'>('audited')

  return (
    <section id="research" className="band band-dark">
      <div className="container">
        <Reveal>
          <p className="kicker teal-text">ISSUE 02 // RESEARCH EXPERIENCE</p>
          <h2 className="big-heading light">
            Research Intern · <span className="orange-text">Neuroparadigm</span>
          </h2>
          <p className="mono peach-text sub-meta">
            HYDERABAD · FEB 2026 – PRESENT · AUTISM SCREENING USING VIDEO &amp; EYE TRACKING
          </p>
        </Reveal>

        {/* Signature Interactive Feature: Confound X-Ray */}
        <Reveal className="xray-box">
          <div className="xray-head">
            <div>
              <span className="mono teal-text">
                <ScanSearch size={14} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                SIGNATURE METHODOLOGY // CONFOUND X-RAY LENS
              </span>
              <h3>Toggle between Naive ML Benchmarks &amp; Audited Clinical Reality</h3>
            </div>
            <div className="xray-toggle" role="group" aria-label="Benchmark comparison mode">
              <button
                type="button"
                className={xrayMode === 'naive' ? 'xray-btn active-naive' : 'xray-btn'}
                onClick={() => setXrayMode('naive')}
              >
                Naive Benchmark
              </button>
              <button
                type="button"
                className={xrayMode === 'audited' ? 'xray-btn active-audited' : 'xray-btn'}
                onClick={() => setXrayMode('audited')}
              >
                Audited Reality
              </button>
            </div>
          </div>

          <div className="xray-grid">
            {confoundCases.map((c) => (
              <div key={c.name} className={`xray-card ${xrayMode}`}>
                <span className="mono">{c.name}</span>
                <strong className="xray-score">
                  {xrayMode === 'naive' ? c.naiveScore : c.auditedScore}
                </strong>
                <p>{xrayMode === 'naive' ? c.naiveNote : c.auditedNote}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="research-grid">
          <Reveal className="sv-card charcoal-card">
            <ol className="numbered-list">
              {research.map((item, i) => (
                <li key={i}>
                  <span className="num-box">0{i + 1}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="research-stack">
            <Reveal delay={0.06} className="sv-card eye-card">
              <div className="card-head-row">
                <span className="mono">
                  <Eye size={14} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                  EYE-TRACKING CONFOUND AUDIT
                </span>
                <span className="tag-dark">56 CHILDREN</span>
              </div>
              <div className="vs-row">
                <div>
                  <strong className="vs-num orange-text">87%</strong>
                  <span className="vs-cap">Completeness alone (no gaze)</span>
                </div>
                <span className="vs-mid">VS</span>
                <div>
                  <strong className="vs-num teal-text">73%</strong>
                  <span className="vs-cap">Actual eye movement</span>
                </div>
              </div>
              <p className="small-note">
                Designed a 4-step validation check to catch acquisition-quality leakage where published papers claim up to 99.8%.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="sv-card orange-accent-card">
              <div className="card-head-row">
                <span className="mono">SKELETAL GAIT MODEL</span>
                <span className="tag-dark">FAIR CHILD-LEVEL SPLIT</span>
              </div>
              <p className="giant-stat">93.3%</p>
              <div className="dots" role="img" aria-label="100 children in public dataset">
                {Array.from({ length: 100 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <p className="small-note">
                100 children · zero child overlap between practice and test groups · plain-language reason for every prediction.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="sv-card teal-accent-card">
              <div className="card-head-row">
                <span className="mono">2 PATENTED WEBCAM TOOLS</span>
                <span className="tag-dark">ON-DEVICE PRIVACY</span>
              </div>
              <div className="flow-row">
                <span>Walking &amp; Eye Capture</span>
                <b>→</b>
                <span>In-Browser</span>
                <b>→</b>
                <span className="flow-win">
                  <ShieldCheck size={15} /> Video stays on device
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects({ onSelect }: { onSelect: (p: ProjectItem) => void }) {
  const [filter, setFilter] = useState<'all' | 'research' | 'app'>('all')

  const filtered = projects.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'research') return p.id === 'rare-disease' || p.id === 'stride'
    return p.id === 'cliniq' || p.id === 'asha-sathi'
  })

  return (
    <section id="projects" className="band band-cream halftone-corner">
      <div className="container">
        <div className="projects-header">
          <Reveal>
            <p className="kicker">ISSUE 03 // PROJECTS</p>
            <h2 className="big-heading">
              Built for <span>health workers &amp; clinicians</span>.
            </h2>
          </Reveal>

          <div className="filter-group" role="group" aria-label="Filter projects">
            {[
              { id: 'all', label: 'All (4)' },
              { id: 'research', label: 'ML & Vision Research' },
              { id: 'app', label: 'Clinical Apps' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter(f.id as 'all' | 'research' | 'app')}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.05} className="project-card">
              <div className="project-card-top">
                <span className="mono orange-text">{p.category}</span>
                <div className="kpi-chip">
                  <strong>{p.metric}</strong>
                  <span>{p.metricLabel}</span>
                </div>
              </div>

              <h3>{p.title}</h3>
              <p className="project-sub">{p.subtitle}</p>
              <p className="project-desc">{p.summary}</p>

              <ul className="tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className="project-actions">
                <button type="button" className="btn-sv small dark" onClick={() => onSelect(p)}>
                  <FileText size={15} /> Read Case Study
                </button>
                {p.liveUrl && (
                  <a className="btn-sv small orange" href={p.liveUrl} target="_blank" rel="noreferrer">
                    {p.liveLabel || 'Live App'} <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectDrawer({
  project,
  onClose
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-head">
              <div>
                <p className="mono orange-text">{project.category}</p>
                <h3 id="drawer-title">{project.title}</h3>
              </div>
              <button type="button" className="icon-box" onClick={onClose} aria-label="Close case study">
                <X size={18} />
              </button>
            </div>

            <div className="drawer-kpi">
              <strong>{project.metric}</strong>
              <span>{project.metricLabel}</span>
            </div>

            <div className="drawer-block">
              <h4>Problem</h4>
              <p>{project.problem}</p>
            </div>

            <div className="drawer-block">
              <h4>Approach</h4>
              <p>{project.approach}</p>
            </div>

            {project.pipeline && (
              <div className="drawer-block">
                <h4>System Pipeline</h4>
                <ol className="drawer-pipe">
                  {project.pipeline.map((step, i) => (
                    <li key={step}>
                      <span className="mono">0{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="drawer-block">
              <h4>Key Results</h4>
              <ul className="drawer-list">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="drawer-foot">
              <ul className="tags">
                {project.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {project.liveUrl && (
                <a className="btn-sv primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                  {project.liveLabel || 'Open Live App'} <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Publications() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  const copyCitation = async (citation: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(citation)
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx(null), 2000)
    } catch {
      // Clipboard fallback ignored
    }
  }

  return (
    <section id="publications" className="band band-dark">
      <div className="container">
        <Reveal>
          <p className="kicker peach-text">ISSUE 04 // Q1 JOURNALS, PATENTS &amp; ACHIEVEMENTS</p>
          <h2 className="big-heading light">
            Papers under review at <span>Q1 journals</span> &amp; published patents.
          </h2>
        </Reveal>

        <div className="pubs-layout">
          <Reveal className="sv-card charcoal-card">
            <div className="card-head-row">
              <h3>Papers Under Review</h3>
              <span className="tag-orange">Q1 JOURNALS</span>
            </div>
            <div className="papers">
              {papers.map((p, i) => (
                <div key={p.title} className="paper-item">
                  <span className="mono peach-text">0{i + 1}</span>
                  <div>
                    <h4>{p.title}</h4>
                    <div className="paper-bottom">
                      <span className="mono">
                        {p.venue} · {p.role}
                      </span>
                      <button
                        type="button"
                        className="cite-btn"
                        onClick={() => copyCitation(p.citation, i)}
                      >
                        {copiedIdx === i ? (
                          <>
                            <Check size={13} /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={13} /> Copy Citation
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="pubs-right">
            <Reveal delay={0.08} className="sv-card cream-card">
              <div className="card-head-row">
                <h3>Indian Patents</h3>
                <span className="tag-teal">PUBLISHED · JUN 2026</span>
              </div>
              <div className="patents-stack">
                {patents.map((p) => (
                  <div key={p.no} className="patent-box">
                    <span className="mono orange-text">PATENT APPLICATION</span>
                    <h4>{p.title}</h4>
                    <p className="mono">No. {p.no}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14} className="sv-card award-box">
              <div className="award-top">
                <Trophy size={20} />
                <span className="mono">AMAZON ML CHALLENGE 2026</span>
              </div>
              <p className="award-big">TOP 10</p>
              <p>Women-only teams, out of 32,000+ teams.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const [active, setActive] = useState(skillGroups[0].category)
  const current = skillGroups.find((g) => g.category === active) || skillGroups[0]

  return (
    <section id="skills" className="band band-cream halftone-corner">
      <div className="container">
        <Reveal>
          <p className="kicker">ISSUE 05 // SKILLS</p>
          <h2 className="big-heading">
            Capabilities mapped to <span>shipped systems</span>.
          </h2>
        </Reveal>

        <Reveal className="skills-board">
          <div className="skills-menu" role="tablist" aria-label="Skill categories">
            {skillGroups.map((g) => (
              <button
                key={g.category}
                type="button"
                role="tab"
                aria-selected={active === g.category}
                className={active === g.category ? 'skill-btn active' : 'skill-btn'}
                onClick={() => setActive(g.category)}
              >
                <span>{g.category}</span>
                <span className="mono">{g.items.length}</span>
              </button>
            ))}
          </div>

          <div className="skills-content" role="tabpanel">
            <p className="skills-intro">{current.description}</p>
            <div className="skills-cards">
              {current.items.map((item) => (
                <div key={item.name} className="skill-tile">
                  <strong>{item.name}</strong>
                  <span>{item.context}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Ignore if clipboard unavailable
    }
  }

  return (
    <section id="contact" className="band band-dark contact-band">
      <div className="container">
        <Reveal className="contact-box">
          <p className="kicker teal-text">ISSUE 06 // CONTACT</p>
          <h2 className="big-heading light">
            Let&apos;s build something <span className="orange-text">worth deploying</span>.
          </h2>
          <p className="contact-sub">
            Based in {links.location} · Open to AI/ML research collaborations, computer vision internships, and healthcare technology engineering.
          </p>

          <div className="contact-row">
            <a className="btn-sv primary" href={`mailto:${links.email}`}>
              <Mail size={17} /> {links.email}
            </a>
            <button type="button" className="btn-sv cream" onClick={copyEmail}>
              {copied ? (
                <>
                  <Check size={16} /> Copied!
                </>
              ) : (
                <>
                  <Copy size={16} /> Copy Email
                </>
              )}
            </button>
            <a className="btn-sv outline" href={`tel:${links.phone}`}>
              <Phone size={16} /> {links.phone}
            </a>
            <a className="btn-sv outline" href={links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a className="btn-sv outline" href={links.github} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub
            </a>
          </div>
        </Reveal>

        <footer className="footer">
          <span className="mono">© 2026 AASHNA VUNDAVALLI · HYDERABAD, INDIA</span>
          <span className="mono">AI/ML RESEARCH · COMPUTER VISION · HEALTHCARE TECH</span>
        </footer>
      </div>
    </section>
  )
}

function CommandPalette({
  open,
  onClose,
  onOpenProject
}: {
  open: boolean
  onClose: () => void
  onOpenProject: (id: string) => void
}) {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  const actions = [
    ...navItems.map((n) => ({
      label: `Jump to ${n}`,
      hint: 'Section',
      run: () => {
        document.getElementById(n.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      }
    })),
    ...projects.map((p) => ({
      label: `Case Study: ${p.title}`,
      hint: p.metric,
      run: () => {
        onOpenProject(p.id)
        onClose()
      }
    })),
    {
      label: 'Download Resume PDF (Vundavalli Aashna)',
      hint: 'PDF',
      run: () => {
        const a = document.createElement('a')
        a.href = links.resume
        a.download = 'Aashna_Vundavalli_Resume.pdf'
        a.click()
        onClose()
      }
    },
    {
      label: copied ? 'Copied aashnav456@gmail.com!' : 'Copy Email (aashnav456@gmail.com)',
      hint: 'Clipboard',
      run: async () => {
        try {
          await navigator.clipboard.writeText(links.email)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        } catch {
          // ignore
        }
      }
    }
  ]

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="cmd-box"
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-input-row">
              <Command size={16} className="orange-text" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or section..."
              />
              <button type="button" className="cmd-esc" onClick={onClose}>
                ESC
              </button>
            </div>
            <div className="cmd-list">
              {filtered.map((item) => (
                <button key={item.label} type="button" className="cmd-item" onClick={item.run}>
                  <span>{item.label}</span>
                  <span className="mono">{item.hint}</span>
                </button>
              ))}
              {filtered.length === 0 && <p className="cmd-empty">No matching commands.</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('about')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        setPaletteOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target.id) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const openProjectById = (id: string) => {
    const found = projects.find((p) => p.id === id)
    if (found) setSelectedProject(found)
  }

  return (
    <>
      <Nav activeSection={activeSection} onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero onOpenProject={openProjectById} />
        <About />
        <Research />
        <Projects onSelect={setSelectedProject} />
        <Publications />
        <Skills />
        <Contact />
      </main>
      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={openProjectById}
      />
    </>
  )
}
