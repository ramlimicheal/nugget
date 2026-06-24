import { Category, Nugget, Pathway, User } from './types';

export const MOCK_USERS: Record<string, User> = {
  u1: {
    id: 'u1',
    name: 'Sarah Chen',
    avatar: 'https://picsum.photos/id/1011/200/200',
    bio: 'CFO turned Startup Advisor. Helping you understand finance.',
    followers: 12400
  },
  u2: {
    id: 'u2',
    name: 'Marcus Thorne',
    avatar: 'https://picsum.photos/id/1005/200/200',
    bio: 'Product Manager at BigTech. Obsessed with efficiency.',
    followers: 8900
  },
  u3: {
    id: 'u3',
    name: 'Dr. Elena Rostova',
    avatar: 'https://picsum.photos/id/1027/200/200',
    bio: 'Cognitive Psychologist. Mindfulness for high performers.',
    followers: 25600
  }
};

const SAMPLE_TRANSCRIPT = [
  { time: '0:00', text: "Welcome back. Today we're tackling one of the most intimidating moments in your career." },
  { time: '0:15', text: "The moment they put a number on the table, and you know it's too low." },
  { time: '0:30', text: "Most people just say 'Okay' or they freeze. I want to give you three specific phrases." },
  { time: '0:45', text: "Phrase number one: 'Is that number flexible?' Simple, right? But effective." },
  { time: '1:00', text: "Phrase two, and this is for when they push back: 'I'm incredibly excited about the role...'" },
  { time: '1:15', text: "...but based on my research and the scope we discussed, I was expecting something in the range of X." },
  { time: '1:45', text: "Notice I didn't say 'I want'. I said 'Based on research'. That's the anchor." },
  { time: '2:15', text: "Finally, the most powerful tool you have is silence. State your number, and then stop talking." }
];

export const MOCK_NUGGETS: Nugget[] = [
  {
    id: 'n1',
    title: 'Negotiating Your Salary Like a Pro',
    description: 'Three phrases to use when the initial offer is too low.',
    duration: 185, // 3:05
    audioUrl: '', // Mock
    author: MOCK_USERS.u1,
    category: Category.CareerGrowth,
    plays: 4500,
    likes: 320,
    createdAt: '2023-10-24',
    coverImage: 'https://picsum.photos/id/20/600/600',
    seriesTitle: 'The Compensation Playbook',
    seriesOrder: 1,
    takeaways: [
      'Never accept the first number immediately.',
      'Use the phrase "Is that flexible?" to open dialogue.',
      'Silence is your strongest leverage tool.'
    ],
    actionItem: 'Research the market rate for your role on 3 different sites today.',
    transcript: SAMPLE_TRANSCRIPT
  },
  {
    id: 'n5',
    title: 'Mastering the Counter-Offer',
    description: 'How to frame your counter-offer without sounding greedy.',
    duration: 240,
    audioUrl: '',
    author: MOCK_USERS.u1,
    category: Category.CareerGrowth,
    plays: 3200,
    likes: 280,
    createdAt: '2023-10-25',
    coverImage: 'https://picsum.photos/id/101/600/600',
    seriesTitle: 'The Compensation Playbook',
    seriesOrder: 2,
    takeaways: [
      'Anchor your counter to data, not personal need.',
      'Trade non-monetary perks if cash is tight.',
      'Always express enthusiasm before asking for more.'
    ],
    actionItem: 'Draft your counter-offer email using the "Sandwich Method".',
    transcript: SAMPLE_TRANSCRIPT
  },
  {
    id: 'n6',
    title: 'Closing the Deal & Equity',
    description: 'Understanding stock options and signing the contract.',
    duration: 210,
    audioUrl: '',
    author: MOCK_USERS.u1,
    category: Category.CareerGrowth,
    plays: 2800,
    likes: 250,
    createdAt: '2023-10-26',
    coverImage: 'https://picsum.photos/id/102/600/600',
    seriesTitle: 'The Compensation Playbook',
    seriesOrder: 3,
    takeaways: [
      'Understand the difference between ISOs and NSOs.',
      'Vest schedules matter more than the total grant.',
      'Get everything in writing before resigning.'
    ],
    actionItem: 'Review your offer letter for the 4 key clauses mentioned.',
    transcript: SAMPLE_TRANSCRIPT
  },
  {
    id: 'n2',
    title: 'The 2-Minute Rule for Inbox Zero',
    description: 'How to stop drowning in email today.',
    duration: 120, // 2:00
    audioUrl: '',
    author: MOCK_USERS.u2,
    category: Category.Productivity,
    plays: 8900,
    likes: 1200,
    createdAt: '2023-10-25',
    coverImage: 'https://picsum.photos/id/3/600/600',
    takeaways: [
      'If it takes < 2 mins, do it now.',
      'Touch every email only once.',
      'Archive, don\'t delete.'
    ],
    actionItem: 'Clear your inbox for 10 minutes using this rule right now.',
    transcript: SAMPLE_TRANSCRIPT
  },
  {
    id: 'n3',
    title: 'Breathing to Reset Anxiety',
    description: 'A quick physiological sigh technique used by Navy SEALs.',
    duration: 240, // 4:00
    audioUrl: '',
    author: MOCK_USERS.u3,
    category: Category.Mindfulness,
    plays: 15000,
    likes: 3400,
    createdAt: '2023-10-26',
    coverImage: 'https://picsum.photos/id/48/600/600',
    takeaways: [
      'Double inhale through nose.',
      'Long exhale through mouth.',
      'Repeat 3 times to lower heart rate.'
    ],
    actionItem: 'Practice the physiological sigh before your next meeting.',
    transcript: SAMPLE_TRANSCRIPT
  },
  {
    id: 'n4',
    title: 'Reading a Balance Sheet',
    description: 'Assets, Liabilities, and Equity explained simply.',
    duration: 300,
    audioUrl: '',
    author: MOCK_USERS.u1,
    category: Category.FinancialFreedom,
    plays: 2100,
    likes: 150,
    createdAt: '2023-10-22',
    coverImage: 'https://picsum.photos/id/60/600/600',
    seriesTitle: 'Finance for Founders',
    seriesOrder: 1,
    takeaways: [
      'Assets = Liabilities + Equity.',
      'Cash is king, but equity is wealth.',
      'Check the current ratio first.'
    ],
    actionItem: 'Download a sample balance sheet and identify the 3 core sections.',
    transcript: SAMPLE_TRANSCRIPT
  }
];

export const MOCK_PATHWAYS: Pathway[] = [
  {
    id: 'p1',
    title: 'First 90 Days as a Manager',
    description: 'Navigate your transition from individual contributor to leader.',
    author: MOCK_USERS.u2,
    totalDuration: 25,
    nuggetIds: ['n2'],
    level: 'Beginner',
    coverImage: 'https://picsum.photos/id/107/800/600'
  },
  {
    id: 'p2',
    title: 'Financial Literacy 101',
    description: 'Understand the numbers that drive your business.',
    author: MOCK_USERS.u1,
    totalDuration: 40,
    nuggetIds: ['n1', 'n5', 'n6', 'n4'],
    level: 'Intermediate',
    coverImage: 'https://picsum.photos/id/160/800/600'
  }
];

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.CareerGrowth]: 'border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100',
  [Category.FinancialFreedom]: 'border-emerald-900 text-emerald-900 dark:border-emerald-400 dark:text-emerald-400',
  [Category.Mindfulness]: 'border-violet-900 text-violet-900 dark:border-violet-400 dark:text-violet-400',
  [Category.Productivity]: 'border-amber-900 text-amber-900 dark:border-amber-400 dark:text-amber-400',
  [Category.StartupStories]: 'border-blue-900 text-blue-900 dark:border-blue-400 dark:text-blue-400',
  [Category.CreativeSkills]: 'border-rose-900 text-rose-900 dark:border-rose-400 dark:text-rose-400'
};