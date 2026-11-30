export interface DateToolDef {
  slug: string; path: string; title: string; shortTitle: string; description: string; badge: string; icon: string;
}

export const DATE_TOOLS: DateToolDef[] = [
  { slug: 'date-difference', path: '/date-difference', title: 'Date Difference Calculator', shortTitle: 'Date Diff', description: 'Find exact years, months, weeks, and days between two calendar dates.', badge: 'Popular', icon: '📅' },
  { slug: 'days-between-dates', path: '/days-between-dates', title: 'Days Between Dates', shortTitle: 'Days Count', description: 'Count total days, weeks, and hours between any start and end date.', badge: 'Quick', icon: '🗓️' },
  { slug: 'working-days', path: '/working-days', title: 'Working Days Calculator', shortTitle: 'Workdays', description: 'Count Monday–Friday business days excluding weekends.', badge: 'Business', icon: '💼' },
  { slug: 'timezone-converter', path: '/timezone-converter', title: 'Time Zone Converter', shortTitle: 'Time Zones', description: 'Convert local times across UTC, IST, EST, PST, GMT, and JST.', badge: 'Global', icon: '🌍' },
  { slug: 'unix-timestamp', path: '/unix-timestamp', title: 'Unix Timestamp Converter', shortTitle: 'Unix Epoch', description: 'Convert epoch seconds or milliseconds to human-readable UTC/local dates.', badge: 'Developer', icon: '⏱️' },
  { slug: 'countdown', path: '/countdown', title: 'Countdown Calculator', shortTitle: 'Countdown', description: 'Live days, hours, minutes, and seconds remaining to any target date.', badge: 'Live', icon: '⏳' }
];
