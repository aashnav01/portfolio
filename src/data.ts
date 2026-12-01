export const links = {
  linkedin: 'https://www.linkedin.com/in/aashna-v-87218640a',
  github: 'https://github.com/aashnav01',
  email: 'aashnav456@gmail.com',
  phone: '+91-9959768835',
  location: 'Hyderabad, India',
  asha: 'https://asha-sathi.onrender.com',
  resume: '/Aashna_Vundavalli_Resume.pdf'
}

export const proofMetrics = [
  { value: '87% vs 73%', label: 'Eye-Tracking Confound Audit' },
  { value: '93.3%', label: 'Skeletal Gait Accuracy' },
  { value: '97.7%', label: 'Rare-Disease Top-5' },
  { value: '3 Q1', label: 'Journal Submissions' },
  { value: '2', label: 'Published Patents' },
  { value: 'Top 10', label: 'Amazon ML (32,000+ Teams)' }
]

export const research = [
  'Found that popular autism-screening results can be misleading: on a public eye-tracking dataset (56 children), how complete each recording was—with no eye movement at all—predicted autism with 87% accuracy, beating eye movement itself (73%), whereas papers on this data claim up to 99.8%. Designed a four-step check that catches this.',
  'Built a model that spots autism-linked walking patterns from body-joint tracking: 93.3% accuracy on 100 children from a public dataset, tested fairly (no child in both practice and test groups), with a plain-language reason for each result.',
  'Co-built 2 webcam tools that run in a web browser (one records walking, one tracks eye movement) for autism screening; video stays on the device for privacy; both covered by published patent applications.',
  'Fixed bugs and added features to Total Solutions, a platform used by a rehabilitation centre, via GitHub.'
]

export interface ProjectItem {
  id: string
  category: string
  title: string
  subtitle: string
  metric: string
  metricLabel: string
  summary: string
  tags: string[]
  problem: string
  approach: string
  highlights: string[]
  pipeline?: string[]
  liveUrl?: string
  liveLabel?: string
}

export const projects: ProjectItem[] = [
  {
    id: 'rare-disease',
    category: 'Sole-Author Research · Python',
    title: 'Rare-Disease Diagnosis from Facial Features',
    subtitle: 'Interpretable phenotype screening & conformal prediction sets',
    metric: '97.7%',
    metricLabel: 'Shortlist coverage (goal: 90%)',
    summary: 'Suggests which of 35 rare genetic conditions a patient may have from described facial features across 384 patients, while auditing benchmark leakage.',
    tags: ['Python', 'PyTorch', 'Conformal Prediction', 'Feature Provenance'],
    problem: 'Published rare-disease facial benchmarks included each patient’s gene—so a trivial one-column lookup scored 98% against the 80% reported, masking true visual diagnostic performance.',
    approach: 'Removed the leaked gene signal, built a feature-provenance model over described facial phenotypes (384 patients, 35 conditions), and calibrated prediction sets to guarantee shortlist coverage.',
    highlights: [
      'Correct condition appears in the top 5 suggestions 96% of the time.',
      'Exposed benchmark leakage where a one-column gene lookup scored 98% vs 80% reported.',
      'Calibrated shortlist includes the right condition 97.7% of the time (exceeding the 90% target).'
    ],
    pipeline: [
      'Described facial phenotype encoding (35 conditions)',
      'Gene-leakage audit & strict patient-level split',
      'Feature provenance attribution per prediction',
      'Calibrated shortlist generation (97.7% coverage)'
    ]
  },
  {
    id: 'stride',
    category: 'Smart India Hackathon 2026 · Python, React',
    title: 'STRIDE',
    subtitle: 'Offline mobile-video knee arthritis risk screening',
    metric: '101',
    metricLabel: 'Walking features · 33 body points',
    summary: 'Film a short walk on a phone to get a knee arthritis risk level, severity grade, and plain-language reasons—working offline in English, Assamese, and Manipuri.',
    tags: ['Python', 'React', 'MediaPipe', 'Offline-First'],
    problem: 'Walking speed alone almost separated patients from healthy people, creating a shortcut confound that fails when patients walk at varied paces.',
    approach: 'Tracked 33 body points per video frame to extract 101 walking features across 80 adults, and explicitly trained the model to rely less on raw walking speed.',
    highlights: [
      'Tracks 33 body points per frame to compute 101 biomechanical walking features (80 adults).',
      'Debiased model to reduce over-reliance on raw walking speed.',
      'Works offline in English, Assamese, and Manipuri, deployed online with PDF reports.'
    ],
    pipeline: [
      'Short phone walk capture (offline-ready)',
      '33-point MediaPipe body-pose extraction',
      '101 walking features (speed-debiased)',
      'Risk level, severity grade & multilingual PDF report'
    ]
  },
  {
    id: 'cliniq',
    category: 'Clinical AI · Python, FastAPI, React, Gemini, MongoDB',
    title: 'ClinIQ',
    subtitle: 'Multilingual voice-to-clinical-note & drug safety assistant',
    metric: '5+',
    metricLabel: 'Indian languages + Hinglish',
    summary: 'Turns a doctor’s spoken notes into clear clinical documentation, flags warning signs, scores patient severity, and checks Indian brand-name drug interactions.',
    tags: ['Python', 'FastAPI', 'React', 'Gemini', 'MongoDB'],
    problem: 'Doctors in busy multilingual Indian clinics need fast charting that understands Hinglish/regional speech and catches unsafe drug combinations across local brand names.',
    approach: 'Built a FastAPI + Gemini pipeline that transcribes spoken notes into structured charts, matches Indian brand names (like Dolo) to generic drugs for interaction checks, and exports PDF discharge summaries.',
    highlights: [
      'Supports English, Hinglish, and 5 Indian languages.',
      'Flags clinical warning signs and scores patient severity.',
      'Matches Indian brand names (e.g., Dolo) to generic drugs to catch unsafe combinations, suggests diagnoses with billing codes, and prints PDF discharge summaries.'
    ],
    pipeline: [
      'Spoken notes (English / Hinglish / 5 languages) → clinical note',
      'Warning sign detection & severity scoring',
      'Indian brand-to-generic drug interaction check',
      'Diagnosis suggestions, billing codes & PDF discharge summary'
    ]
  },
  {
    id: 'asha-sathi',
    category: 'Live Healthcare App · React, TypeScript, Node.js, MongoDB',
    title: 'ASHA Sathi',
    subtitle: 'Offline-first field companion for India’s 1M+ ASHA workers',
    metric: '74',
    metricLabel: 'Standard tasks & pay tracked',
    summary: 'Works without internet for India’s 1M+ ASHA health workers: screens for anemia, postpartum depression, and risky pregnancies, and syncs when connectivity returns.',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Offline Sync'],
    problem: 'ASHA frontline health workers operate in low-connectivity areas while managing maternal screenings and 74 standard tasks and incentive records.',
    approach: 'Engineered an offline-first web app with local persistence and automatic background sync, voice-assisted flows, and support for English, Hindi, and Telugu.',
    highlights: [
      'Screens for anemia, postpartum depression, and risky pregnancies.',
      'Tracks 74 standard ASHA tasks and incentive pay.',
      'Works without internet and syncs automatically when the network returns.',
      'Supports English, Hindi, and Telugu with voice.'
    ],
    liveUrl: 'https://asha-sathi.onrender.com',
    liveLabel: 'Open Live App'
  }
]

export interface PaperItem {
  title: string
  venue: string
  role: string
  citation: string
}

export const papers: PaperItem[] = [
  {
    title: 'Feature Provenance and Calibrated Prediction Sets for Interpretable Rare-Disease Diagnosis from Facial Phenotypes',
    venue: 'IEEE JBHI (Q1)',
    role: 'Sole author',
    citation: 'Vundavalli, A. (2026). Feature Provenance and Calibrated Prediction Sets for Interpretable Rare-Disease Diagnosis from Facial Phenotypes. Under review at IEEE JBHI.'
  },
  {
    title: 'Deconfounding Acquisition Quality in Clinical Machine Learning: A Validation Protocol for Autism Screening from Eye Tracking',
    venue: 'Array · Elsevier (Q1)',
    role: 'Co-author',
    citation: 'Vundavalli, A., et al. (2026). Deconfounding Acquisition Quality in Clinical Machine Learning: A Validation Protocol for Autism Screening from Eye Tracking. Under review at Array (Elsevier).'
  },
  {
    title: 'Interpretable Multilevel Fusion of Skeletal Gait Signals for Motor-Atypicality Screening in Autism',
    venue: 'Neuroscience Informatics · Elsevier (Q1)',
    role: 'Co-author',
    citation: 'Vundavalli, A., et al. (2026). Interpretable Multilevel Fusion of Skeletal Gait Signals for Motor-Atypicality Screening in Autism. Under review at Neuroscience Informatics (Elsevier).'
  }
]

export const patents = [
  { title: 'Browser-based walking capture for autism screening', no: '202641080489' },
  { title: 'Privacy-friendly webcam eye tracking for children', no: '202641079295' }
]

export interface SkillGroup {
  category: string
  description: string
  items: { name: string; context: string }[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Computer Vision',
    description: 'On-device pose estimation, gait kinematics, and privacy-preserving webcam eye tracking.',
    items: [
      { name: 'MediaPipe', context: '33-point body tracking in STRIDE' },
      { name: 'Body-Pose Tracking', context: 'NeuroParadigm gait screening' },
      { name: 'Video Analysis', context: '101 walking features extraction' },
      { name: 'Webcam Eye Tracking', context: 'Patented browser tool (on-device)' }
    ]
  },
  {
    category: 'Machine Learning',
    description: 'Interpretable clinical modeling, confounding audits, and leakage-free validation.',
    items: [
      { name: 'PyTorch', context: 'Facial phenotypes & gait fusion' },
      { name: 'scikit-learn', context: 'Confounding audits & baselines' },
      { name: 'XGBoost & LightGBM', context: 'Clinical risk & tabular modeling' },
      { name: 'Graph Neural Networks', context: 'Skeletal joint signal fusion' },
      { name: 'Model Testing & Validation', context: '4-step confound check & fair splits' }
    ]
  },
  {
    category: 'Building Apps',
    description: 'Full-stack, offline-capable web applications for health workers and clinics.',
    items: [
      { name: 'React & TypeScript', context: 'ASHA Sathi, STRIDE & ClinIQ' },
      { name: 'FastAPI & Flask', context: 'ClinIQ AI & clinical APIs' },
      { name: 'Node.js & MongoDB', context: 'ASHA Sathi & Total Solutions' },
      { name: 'Apps That Work Offline', context: 'Field sync in low connectivity' },
      { name: 'Git, GitHub & Render', context: 'Production deployment & collaboration' }
    ]
  },
  {
    category: 'Programming',
    description: 'Core languages across research pipelines, browser vision tools, and web apps.',
    items: [
      { name: 'Python', context: 'ML, CV & FastAPI backends' },
      { name: 'JavaScript', context: 'Browser capture & eye tracking' },
      { name: 'TypeScript', context: 'Type-safe clinical web apps' }
    ]
  }
]
