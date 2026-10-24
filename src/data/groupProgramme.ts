// Content for the UK small-group programme page (/group-classes).
// Source: "Lauraedemy UK Small-Group Programme" parent-facing framework.

export const COHORT_SIZE = '3–5 learners'

export const PROGRAMME_DATES = {
  science: '23 Nov 2026 – 19 Feb 2027',
  language: '23 Nov 2026 – 23 Jan 2027',
}

export const GROUP_PRICING = {
  science: { monthly: 300, total: 900, months: 3 },
  language: { monthly: 120, total: 240, months: 2 },
}

export interface Pathway {
  id: string
  title: string
  who: string
  duration: string
  promise: string
  theme: 'science' | 'heritage'
}

export const PATHWAYS: Pathway[] = [
  {
    id: 'igcse',
    title: 'IGCSE',
    who: 'Students preparing for IGCSE / International GCSE Maths, Biology, Chemistry or Physics.',
    duration: '3 months',
    promise: 'Build secure core knowledge, practical/data skills and exam confidence.',
    theme: 'science',
  },
  {
    id: 'as',
    title: 'AS Level · Year 12',
    who: 'Students in their first year of A-Level / AS Maths, Biology, Chemistry or Physics.',
    duration: '3 months',
    promise: 'Strengthen foundations, close topic gaps and build exam technique.',
    theme: 'science',
  },
  {
    id: 'alevel',
    title: 'A Level · Year 13',
    who: 'Students preparing for final A-Level Maths, Biology, Chemistry or Physics.',
    duration: '3 months',
    promise: 'Prioritise advanced content, synoptic links, practical/data skills and exam performance.',
    theme: 'science',
  },
  {
    id: 'language',
    title: 'Nigerian Heritage Language',
    who: 'Learners building practical Yoruba, Igbo, Hausa or Urhobo.',
    duration: '2 months',
    promise: 'Move from recognition to sentence-building and confident everyday use.',
    theme: 'heritage',
  },
]

export interface JourneyStage {
  label: string
  title: string
  description: string
}

export const SCIENCE_JOURNEY: JourneyStage[] = [
  {
    label: 'Month 1',
    title: 'Diagnose & Build',
    description:
      "Baseline check, identify gaps, and rebuild the essential knowledge and skills for the learner's level.",
  },
  {
    label: 'Month 2',
    title: 'Apply & Connect',
    description:
      'More demanding application, calculations and data work, with deliberate practice.',
  },
  {
    label: 'Month 3',
    title: 'Perform & Consolidate',
    description:
      'Timed exam practice, feedback and correction, ending with a clear next-step plan.',
  },
]

export interface MonthPlan {
  focus: string
  priorities: string
  outcome: string
}

export type Level = 'igcse' | 'as' | 'alevel'
export type Subject = 'maths' | 'biology' | 'chemistry' | 'physics'

export const LEVEL_LABELS: Record<Level, string> = {
  igcse: 'IGCSE',
  as: 'AS · Year 12',
  alevel: 'A Level · Year 13',
}

export const SUBJECT_LABELS: Record<Subject, string> = {
  maths: 'Mathematics',
  biology: 'Biology',
  chemistry: 'Chemistry',
  physics: 'Physics',
}

export const CURRICULUM: Record<Level, Record<Subject, MonthPlan[]>> = {
  igcse: {
    maths: [
      {
        focus: 'Core number & algebra',
        priorities: 'Number skills; fractions/percentages; algebraic manipulation; equations; graphs; diagnostic gaps.',
        outcome: 'Learner becomes more accurate and confident with core methods.',
      },
      {
        focus: 'Geometry, ratio & data',
        priorities: 'Geometry and measures; ratio/proportion; trigonometry; probability/statistics; problem solving.',
        outcome: 'Learner selects appropriate methods and applies them to unfamiliar questions.',
      },
      {
        focus: 'Exam performance',
        priorities: 'Mixed-topic practice; multi-step problems; calculator/non-calculator strategy; timed questions; error correction.',
        outcome: 'Learner improves method marks, accuracy, pacing and exam confidence.',
      },
    ],
    biology: [
      {
        focus: 'Core foundations',
        priorities: 'Cells and organisation; biological molecules; movement of substances; enzymes; core practical/data skills.',
        outcome: 'Learner explains core processes accurately and interprets basic biological evidence.',
      },
      {
        focus: 'Systems, inheritance & ecology',
        priorities: 'Human/plant systems; reproduction and inheritance; variation; ecosystems and required board-specific content.',
        outcome: 'Learner applies knowledge to unfamiliar contexts and connects topics.',
      },
      {
        focus: 'Exam performance',
        priorities: 'Command words; calculations/data; practical questions; extended responses; timed mixed practice.',
        outcome: 'Learner answers more precisely, manages time better and identifies recurring errors.',
      },
    ],
    chemistry: [
      {
        focus: 'Chemical foundations',
        priorities: 'Atomic structure; periodic table; bonding; formulae/equations; quantitative chemistry and units.',
        outcome: 'Learner uses chemical language and calculations more accurately.',
      },
      {
        focus: 'Reactions & patterns',
        priorities: 'Energetics; rates; acids/bases; redox; organic chemistry; analysis and board-specific practical skills.',
        outcome: 'Learner recognises patterns and applies them to unfamiliar questions.',
      },
      {
        focus: 'Exam performance',
        priorities: 'Calculations; practical/data interpretation; command words; mixed-topic and timed board-style questions.',
        outcome: 'Learner improves method, accuracy and exam pacing.',
      },
    ],
    physics: [
      {
        focus: 'Core measurements & mechanics',
        priorities: 'Units; motion; forces; energy; graphs; equations and rearranging formulae.',
        outcome: 'Learner translates physical situations into equations and uses units reliably.',
      },
      {
        focus: 'Waves, electricity & matter',
        priorities: 'Waves; electricity; thermal physics; particle/nuclear content and board-specific practical skills.',
        outcome: 'Learner connects models, calculations and explanations across topics.',
      },
      {
        focus: 'Exam performance',
        priorities: 'Multi-step calculations; practical/data questions; explanations; timed mixed practice and error correction.',
        outcome: 'Learner becomes more confident with board-style questions and time management.',
      },
    ],
  },
  as: {
    maths: [
      {
        focus: 'Pure foundations',
        priorities: 'Algebra/functions; coordinate geometry; trigonometry; exponentials/logarithms; calculus foundations as applicable.',
        outcome: 'Learner strengthens first-year pure methods and mathematical notation.',
      },
      {
        focus: 'Applied & connected mathematics',
        priorities: "Statistics and/or mechanics for the learner's board; modelling; multi-step application; board-specific gaps.",
        outcome: 'Learner connects pure techniques to applied problems and unfamiliar contexts.',
      },
      {
        focus: 'AS / Year 12 exam performance',
        priorities: 'Mixed pure/applied questions; proof/reasoning; timed board-specific practice; error analysis.',
        outcome: 'Learner completes first-year questions more independently and accurately.',
      },
    ],
    biology: [
      {
        focus: 'Foundations',
        priorities: 'Biological molecules; cells; enzymes/membranes; core practical and data skills.',
        outcome: 'Learner can explain core ideas accurately and interpret basic biological data.',
      },
      {
        focus: 'Systems & variation',
        priorities: 'Exchange/transport; genetic information and variation; biodiversity/disease as appropriate to board.',
        outcome: 'Learner applies knowledge across unfamiliar contexts and connects related topics.',
      },
      {
        focus: 'AS exam performance',
        priorities: 'Board-specific short/long answers; practical/data questions; command words; timed mixed practice.',
        outcome: 'Learner identifies recurring errors and answers with greater precision under time pressure.',
      },
    ],
    chemistry: [
      {
        focus: 'Physical foundations',
        priorities: 'Atomic structure; amount of substance; bonding; energetics; calculations and units.',
        outcome: 'Learner becomes more secure with chemical language and quantitative work.',
      },
      {
        focus: 'Inorganic & organic core',
        priorities: 'Periodicity/groups; redox/equilibria; introductory organic chemistry, mechanisms and analysis as applicable.',
        outcome: 'Learner recognises patterns and applies them to reactions and unfamiliar questions.',
      },
      {
        focus: 'AS exam performance',
        priorities: 'Board-specific calculations; practical/data questions; organic pathways; timed mixed practice.',
        outcome: 'Learner improves accuracy, method and exam pacing.',
      },
    ],
    physics: [
      {
        focus: 'Measurements & mechanics',
        priorities: 'Units/uncertainty; mechanics; forces/materials; mathematical setup and graph skills.',
        outcome: 'Learner translates physical situations into equations and interprets data more reliably.',
      },
      {
        focus: 'Waves, electricity & particles',
        priorities: 'Waves; circuits/electricity; particles/quantum content according to board.',
        outcome: 'Learner connects models, calculations and explanations across core first-year topics.',
      },
      {
        focus: 'AS exam performance',
        priorities: 'Practical/data analysis; multi-step calculations; explanations; timed board-specific practice.',
        outcome: 'Learner improves working, units, reasoning and time management.',
      },
    ],
  },
  alevel: {
    maths: [
      {
        focus: 'Advanced pure mathematics',
        priorities: 'Advanced algebra/functions; trigonometry; differentiation/integration; sequences/numerical methods and prerequisite retrieval.',
        outcome: 'Learner handles advanced pure techniques with stronger fluency.',
      },
      {
        focus: 'Advanced applied & synoptic work',
        priorities: 'Advanced statistics/mechanics; modelling; linking Year 12 and Year 13 methods; multi-topic problems.',
        outcome: 'Learner chooses methods strategically across synoptic questions.',
      },
      {
        focus: 'A-Level exam performance',
        priorities: 'Timed mixed papers; proof/reasoning; complex multi-step problems; calculator strategy; error log and targeted revision.',
        outcome: 'Learner enters final preparation with an evidence-based revision plan.',
      },
    ],
    biology: [
      {
        focus: 'Advanced processes',
        priorities: 'Energy transfer; homeostasis/response; advanced physiology and required Year 12 retrieval.',
        outcome: 'Learner connects mechanisms across topics instead of memorising isolated facts.',
      },
      {
        focus: 'Genetics & ecosystems',
        priorities: 'Inheritance, populations/evolution/ecology, gene control/biotechnology as applicable to board.',
        outcome: 'Learner handles synoptic and data-rich questions with stronger reasoning.',
      },
      {
        focus: 'A-Level exam performance',
        priorities: 'Mixed-topic papers; practical/data analysis; extended responses/essays where relevant; timed correction cycles.',
        outcome: 'Learner enters exam preparation with a clear evidence-based revision plan.',
      },
    ],
    chemistry: [
      {
        focus: 'Advanced physical chemistry',
        priorities: 'Thermodynamics; rate equations; advanced equilibria/acids-bases/electrochemistry as applicable.',
        outcome: 'Learner solves multi-step quantitative problems with better reasoning.',
      },
      {
        focus: 'Advanced inorganic & organic',
        priorities: 'Transition chemistry; advanced functional groups; synthesis; spectroscopy/analysis as applicable to board.',
        outcome: 'Learner connects reactions, mechanisms and analytical evidence.',
      },
      {
        focus: 'A-Level exam performance',
        priorities: 'Synoptic chemistry; practical interpretation; multi-step synthesis/calculation; timed papers and error logs.',
        outcome: 'Learner can prioritise weaknesses and execute board-style questions more confidently.',
      },
    ],
    physics: [
      {
        focus: 'Further mechanics & thermal',
        priorities: 'Circular/oscillatory motion, thermal physics and Year 12 retrieval as required.',
        outcome: 'Learner handles more complex mathematical models and links prior knowledge.',
      },
      {
        focus: 'Fields, nuclear & advanced topics',
        priorities: 'Gravitational/electric/magnetic fields; nuclear/particle physics; board-specific advanced/optional content.',
        outcome: 'Learner applies advanced models to unfamiliar and synoptic problems.',
      },
      {
        focus: 'A-Level exam performance',
        priorities: 'Practical/data analysis; optional/advanced content; timed mixed papers; error correction.',
        outcome: 'Learner has a targeted final-revision strategy based on actual performance.',
      },
    ],
  },
}

export const LEVEL_NOTES: Record<Level, string[]> = {
  igcse: [
    'Placement confirms the exact qualification, subject and exam board before teaching begins.',
    'Topics and exam skills are prioritised for the biggest difference over 12 weeks.',
  ],
  as: [
    'Best for students who need to catch up, strengthen first-year content, or stop small gaps becoming Year 13 problems.',
    'Board-matched questions from the start, so learners see how knowledge is assessed, not only how it is taught.',
    'A Week 1 diagnostic sets the priority topics for the cohort.',
  ],
  alevel: [
    'Best for students approaching mocks or final A-Level examinations.',
    'More mixed-topic questions, extended responses, calculations, practical/data analysis and timed work.',
    'Year 12 knowledge is revisited where it is needed for Year 13 content. The final month is strongly exam-facing.',
  ],
}

export const EXAM_BOARDS = [
  {
    name: 'AQA',
    adaptation:
      'We map the cohort to AS/first-year or A-Level-only content, then use AQA-style question structures, practical/data skills and past-paper practice.',
  },
  {
    name: 'OCR',
    adaptation:
      "We teach to the learner's exact OCR specification (e.g. Biology A, Chemistry A, Physics A), with module-based topic coverage and OCR-style assessment practice.",
  },
  {
    name: 'Pearson Edexcel',
    adaptation:
      'We confirm the exact Edexcel specification and route, then align topic priorities, mathematical/practical skills and exam practice to it.',
  },
]

export const PARENTS_RECEIVE = [
  'Small-group live online teaching with 3–5 learners at the same subject, level and (where practical) exam board',
  'A Week 1 diagnostic and topic-priority plan',
  'A structured 12-week learning pathway, not disconnected tutoring sessions',
  "Board-aligned practice using your child's actual AQA, OCR or Pearson Edexcel specification",
  'Regular homework/retrieval tasks with feedback',
  'Progress updates for parents at agreed checkpoints',
  'A final programme review covering strengths, remaining gaps and recommended next steps',
]

export const WEEKLY_RHYTHM = [
  { element: 'Live group class', structure: 'One live online group session every week.' },
  { element: 'Independent practice', structure: 'A short targeted homework or retrieval task between sessions.' },
  { element: 'Exam practice', structure: 'Board-specific questions every week, increasing in intensity across the 12 weeks.' },
  { element: 'Progress review', structure: 'Short checkpoints after Month 1 and Month 2; a fuller review at the end of Month 3.' },
]

export const LANGUAGE_PLAN = [
  {
    label: 'Month 1',
    title: 'Foundations: hear, recognise & respond',
    workOn:
      'Greetings; introductions; family; numbers; everyday nouns and verbs; pronunciation and tones where relevant; listening, repetition and simple responses.',
    outcome: 'Learner understands and responds to familiar everyday language with less hesitation.',
  },
  {
    label: 'Month 2',
    title: 'Build, converse & use with confidence',
    workOn:
      'Pronouns; simple sentence patterns; questions and answers; wants and needs; routines; food/home/school vocabulary; short dialogues; stories, songs, role-play, family scenarios, cultural vocabulary and a final speaking task.',
    outcome:
      'Learner moves from isolated words to useful sentences and short conversations, and uses the language more confidently in family and cultural situations.',
  },
]

export const LANGUAGES = ['Yoruba', 'Igbo', 'Hausa', 'Urhobo']

export const LANGUAGE_GROUPING = [
  'Learners are grouped by approximate age and speaking level, not all ages together.',
  'A short placement conversation before enrolment identifies beginner, developing or conversational learners.',
  'Older learners get more conversation, culture and real-life scenarios; younger learners get more visual games, repetition and guided speaking.',
]

export interface Checklist {
  title: string
  items: string[]
}

export const CHECKLISTS: Checklist[] = [
  {
    title: 'IGCSE Science & Mathematics',
    items: [
      'Baseline diagnostic completed and priority gaps identified.',
      'Core subject vocabulary, equations and concepts for the priority topics are more secure.',
      'Learner can interpret common exam command words and structure responses accordingly.',
      'Learner completes core calculations with correct working, units and significant figures where relevant.',
      'Learner can interpret practical methods, graphs, tables and experimental data with greater confidence.',
      'Learner has completed board-matched mixed-topic practice and at least one timed review activity.',
      'Tutor has produced an end-of-programme strengths, gaps and next-step summary.',
    ],
  },
  {
    title: 'AS Level / Year 12 Science & Mathematics',
    items: [
      'Week 1 diagnostic identifies first-year topic gaps and mathematical/practical weaknesses.',
      'Learner demonstrates stronger mastery of the agreed AS/first-year core topics.',
      'Learner applies knowledge to unfamiliar contexts rather than relying only on recall.',
      'Learner handles first-year calculations, graphs, practical/data questions and command words more accurately.',
      'Learner completes regular board-specific questions across the programme.',
      'Learner completes timed mixed AS/Year 12 practice and reviews errors systematically.',
      'Tutor provides a clear readiness/priority plan for progression into Year 13 or AS assessment.',
    ],
  },
  {
    title: 'A Level / Year 13 Science & Mathematics',
    items: [
      'Advanced-topic and Year 12 prerequisite gaps are identified at the start.',
      'Learner can connect Year 12 and Year 13 knowledge in synoptic questions.',
      'Learner shows stronger performance in advanced calculations, practical/data analysis and extended responses.',
      'Learner can prioritise high-impact weaknesses using evidence from question performance.',
      'Learner completes board-specific mixed-topic and timed exam practice.',
      'Learner maintains an error log or equivalent correction process and can explain recurring mistakes.',
      'Tutor provides a final revision-priority plan for mocks/final A-Level examinations.',
    ],
  },
  {
    title: 'Mathematics (additional)',
    items: [
      'Diagnostic identifies priority mathematical gaps and fluency issues.',
      'Learner shows working clearly and uses mathematical notation more accurately.',
      'Learner selects appropriate methods for unfamiliar and multi-step problems.',
      'Learner improves algebraic manipulation, graph interpretation and calculation accuracy at the relevant level.',
      'Learner completes board-matched mixed-topic and timed practice.',
      'Learner reviews recurring errors and can explain how to correct them.',
      'Tutor provides a final strengths, gaps and next-step revision plan.',
    ],
  },
  {
    title: 'Nigerian Heritage Language',
    items: [
      'Placement conversation identifies starting speaking/listening level and family goals.',
      'Learner can use appropriate greetings, introductions and familiar everyday vocabulary.',
      'Learner can understand and respond to common questions with less prompting.',
      'Learner can build simple sentences and short exchanges in the target language.',
      'Learner takes part in role-play, story, song or game-based speaking activities.',
      'Learner shows increased confidence using the language in family/cultural scenarios.',
      'Tutor provides an end-of-programme progress note and recommended next language goals.',
    ],
  },
]
