export interface ProblemTheme {
  id: string;
  tag: string;
  title: string;
  headline: string;
  description: string;
  quote: string;
  bullets: string[];
}

export interface VisibilityPillar {
  number: string;
  title: string;
  description: string;
}

export interface SamplePage {
  pageNumber: number;
  eyebrow: string;
  title: string;
  body: string[];
  reflectionQuote: string;
}

export const problemThemes: ProblemTheme[] = [
  {
    id: 'busy-but-broke',
    tag: 'The Uncomfortable Truth',
    title: 'Busy But Broke',
    headline: 'Busy does not mean financially safe.',
    description:
      'Your phone rings constantly, quotes go out, and projects keep moving—yet behind the scenes debit orders bounce, suppliers demand cash upfront, and every week feels like a race against timing.',
    quote: 'Have you ever had a full workload but still felt financially unsafe?',
    bullets: [
      'Full schedule outside, relentless pressure inside',
      'Bounced debit orders when client EFTs run late',
      'Refreshing your banking app hoping payment lands before the weekend',
    ],
  },
  {
    id: 'cash-vs-profit',
    tag: 'The Core Misunderstanding',
    title: 'Cash Flow vs. Profit',
    headline: 'Profit on paper does not pay Friday’s bills.',
    description:
      'Profit is what your invoices and spreadsheets say you earned. Cash flow is what actually sits in your account on the exact day wages, rent, fuel, and materials must be paid.',
    quote: 'Do you have profit on paper — or money available when you actually need it?',
    bullets: [
      'Big invoiced amounts can still leave zero cash today',
      'Broken money timing creates emergencies inside profitable work',
      'Stability comes from tracking arrival dates, not just totals',
    ],
  },
  {
    id: 'sa-reality',
    tag: 'The South African Reality',
    title: 'Downstream Pressure',
    headline: 'The system pushes financial pressure downstream.',
    description:
      'Late client payments have become normal for subcontractors, township entrepreneurs, and solo operators. Yet fuel, rent, wages, materials, electricity, and tax obligations never pause while you wait.',
    quote: 'You are not carrying only your own pressure — you are carrying pressure transferred to you by the system.',
    bullets: [
      'Work hard → wait weeks or months → survive the gap → repeat',
      'Fixed daily costs demand cash immediately',
      'Emotional exhaustion steals focus from running the business',
    ],
  },
  {
    id: 'revenue-trap',
    tag: 'The Growth Paradox',
    title: 'The Revenue Trap',
    headline: 'More work can create more financial fragility.',
    description:
      'Winning larger jobs often increases risk before it creates safety. Upfront materials, transport, labour, supplier deposits, and tax exposure leave the business weaker long before the client pays.',
    quote: 'Has growth ever made your business feel more fragile instead of safer?',
    bullets: [
      'Larger contracts require heavy upfront cash outlays',
      'Growth on paper hides tightening cash reserves',
      'Some businesses collapse during their busiest season',
    ],
  },
];

export const fragmentationSources: string[] = [
  'WhatsApp messages',
  'Handwritten notes',
  'Memory',
  'Bank balances',
  'Delayed invoices',
  'Verbal agreements',
];

export const visibilityPillars: VisibilityPillar[] = [
  {
    number: '01',
    title: 'Money Coming In',
    description:
      'Track expected arrival dates—not just invoiced totals—so you know what cash will actually land this week and next.',
  },
  {
    number: '02',
    title: 'Upcoming Obligations',
    description:
      'See fuel, wages, rent, electricity, supplier payments, and tax commitments weeks before they hit your bank account.',
  },
  {
    number: '03',
    title: 'Delayed Invoices',
    description:
      'Spot overdue client payments early and follow up systematically before a timing delay turns into a cash-flow emergency.',
  },
  {
    number: '04',
    title: 'Protected Reserves',
    description:
      'Separate business and personal money and ring-fence tax and buffer reserves so one late client never wipes you out.',
  },
];

export const weeklyResetSteps: string[] = [
  'Check overdue client payments and send early follow-ups',
  'Review upcoming 14-day expenses, wages, and debit orders',
  'Forecast next week’s cash-flow pressure points before they hit',
  'Separate owner drawings from protected business & tax reserves',
  'Verify upfront material & transport cash before accepting new jobs',
  'Protect your available cash balance with calm, planned decisions',
];

export const sampleFlipbookPages: SamplePage[] = [
  {
    pageNumber: 1,
    eyebrow: 'Cover & Promise',
    title: 'The Cash Flow Survival Guide',
    body: [
      'How Solo Business Owners Move From Constant Crisis to Financial Control — by Ali Maseko.',
      'Designed specifically for South African solo operators, subcontractors, township entrepreneurs, and informal businesses who work hard every day yet still feel financially exposed.',
    ],
    reflectionQuote:
      '“What if the real issue isn’t your effort — but your cash-flow visibility?”',
  },
  {
    pageNumber: 2,
    eyebrow: 'Page 2 · Busy But Broke',
    title: 'Why Solo Businesses Stay Stuck in Survival Mode',
    body: [
      'Most solo business owners are not failing because they are lazy or untalented. They are failing because money arrives too late, pressure arrives too early, and nobody taught them how to build visibility into their cash flow.',
      'This guide replaces guesswork and panic with a simple weekly visibility habit you can actually maintain.',
    ],
    reflectionQuote:
      '“Have you ever had a full workload but still felt financially unsafe?”',
  },
  {
    pageNumber: 3,
    eyebrow: 'Page 4 · Cash Flow vs. Profit',
    title: 'Profit Is Not the Same as Cash',
    body: [
      'One of the most dangerous financial misunderstandings in small business is believing that profit automatically means stability. It doesn’t.',
      'Profit is what the numbers say you earned. Cash flow is what actually arrives in your account when bills need to be paid. You can invoice large amounts and still feel broke when timing is broken.',
    ],
    reflectionQuote:
      '“Do you have profit on paper — or money available when you actually need it?”',
  },
  {
    pageNumber: 4,
    eyebrow: 'Page 9 · The Visibility Problem',
    title: 'You Cannot Control What You Cannot Clearly See',
    body: [
      'When money lives across WhatsApp messages, handwritten notes, memory, bank balances, delayed invoices, and verbal agreements, small risks stay hidden until they become emergencies.',
      'The problem is not intelligence. The problem is fragmentation. Clarity changes everything.',
    ],
    reflectionQuote:
      '“What financial risks are already building quietly inside your business right now?”',
  },
];
