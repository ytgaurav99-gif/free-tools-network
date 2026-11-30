import React, { useEffect, useState } from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { DATE_TOOLS } from '../data/tools';
import { countWorkingDays, daysBetween, formatInTimeZone, parseUnixTimestamp } from '../utils/dateUtils';

type NavProps = { onNavigate: (path: string) => void };
const related = (slugs: string[]) => DATE_TOOLS.filter((t) => slugs.includes(t.slug));

const ZONES = ['UTC', 'Asia/Kolkata', 'America/New_York', 'America/Los_Angeles', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney'];

export const DateDifferencePage: React.FC<NavProps> = ({ onNavigate }) => {
  const [start, setStart] = useState('2026-01-01');
  const [end, setEnd] = useState('2026-12-31');
  const diff = daysBetween(start, end);
  return (
    <ToolPageLayout
      seo={{ title: `Date Difference Calculator | ${SITE_CONFIG.siteName}`, description: 'Calculate exact days and weeks between two calendar dates.', siteUrl: SITE_CONFIG.siteUrl, path: '/date-difference', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Date Difference Calculator"
      intro="Measure the exact span in days and weeks between any two calendar dates."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Date Difference', path: '/date-difference' }]}
      howToUse={['Pick a start date and an end date.', 'View total days and full weeks immediately.']}
      examples={[{ title: 'Full Year Span', input: '2026-01-01 to 2026-12-31', output: '364 days (52 weeks)' }]}
      faqs={[{ question: 'Does it work for past and future dates?', answer: 'Yes, any valid calendar dates are supported.' }]}
      relatedTools={related(['days-between-dates', 'working-days', 'countdown'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      </div>
      {diff !== null && (
        <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4">
          <div className="text-2xl font-bold text-[var(--ftn-accent)]">{Math.abs(diff)} days</div>
          <div className="text-sm text-[var(--ftn-muted)]">{(Math.abs(diff) / 7).toFixed(1)} weeks</div>
        </div>
      )}
    </ToolPageLayout>
  );
};

export const DaysBetweenDatesPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [start, setStart] = useState('2026-01-01');
  const [end, setEnd] = useState('2026-06-01');
  const diff = daysBetween(start, end);
  return (
    <ToolPageLayout
      seo={{ title: `Days Between Dates Calculator | ${SITE_CONFIG.siteName}`, description: 'Count total days and hours between any two dates.', siteUrl: SITE_CONFIG.siteUrl, path: '/days-between-dates', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Days Between Dates"
      intro="Quickly count total days and hours separating two dates."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Days Between Dates', path: '/days-between-dates' }]}
      howToUse={['Choose Start Date and End Date.', 'View total days and equivalent hours.']}
      examples={[{ title: 'Project Sprint', input: '14-day window', output: '14 days (336 hours)' }]}
      faqs={[{ question: 'Is the end date inclusive?', answer: 'It measures exact 24-hour intervals between the two dates.' }]}
      relatedTools={related(['date-difference', 'working-days', 'countdown'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      </div>
      {diff !== null && (
        <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4">
          <div className="text-2xl font-bold text-[var(--ftn-accent)]">{Math.abs(diff)} days</div>
          <div className="text-sm text-[var(--ftn-muted)]">{(Math.abs(diff) * 24).toLocaleString()} hours</div>
        </div>
      )}
    </ToolPageLayout>
  );
};

export const WorkingDaysPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [start, setStart] = useState('2026-01-05');
  const [end, setEnd] = useState('2026-01-31');
  const res = countWorkingDays(start, end);
  return (
    <ToolPageLayout
      seo={{ title: `Working Days Calculator | ${SITE_CONFIG.siteName}`, description: 'Count Monday to Friday business working days excluding weekends.', siteUrl: SITE_CONFIG.siteUrl, path: '/working-days', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Working Days Calculator"
      intro="Count Monday–Friday business days and weekend days within any date range."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Working Days', path: '/working-days' }]}
      howToUse={['Select start and end dates.', 'View business days and weekend days automatically.']}
      examples={[{ title: '1-Week Sprint', input: 'Mon Jan 5 to Sun Jan 11', output: '5 working days, 2 weekend days' }]}
      faqs={[{ question: 'Which days count as working days?', answer: 'Monday through Friday (Saturday and Sunday are counted as weekends).' }]}
      relatedTools={related(['date-difference', 'days-between-dates', 'timezone-converter'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      </div>
      {res ? (
        <div className="mt-4 grid gap-3 rounded-xl bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-2">
          <div><span className="text-xs text-[var(--ftn-muted)]">Working Days (Mon–Fri)</span><div className="text-2xl font-bold text-[var(--ftn-accent)]">{res.workdays}</div></div>
          <div><span className="text-xs text-[var(--ftn-muted)]">Weekend Days (Sat–Sun)</span><div className="text-2xl font-bold">{res.weekends}</div></div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-red-600">End date must be on or after start date.</p>
      )}
    </ToolPageLayout>
  );
};

export const TimezoneConverterPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [isoLocal, setIsoLocal] = useState(() => new Date().toISOString().slice(0, 16));
  const parsed = new Date(isoLocal);
  const valid = !Number.isNaN(parsed.getTime());
  return (
    <ToolPageLayout
      seo={{ title: `World Time Zone Converter | ${SITE_CONFIG.siteName}`, description: 'Compare and convert time across UTC, IST, EST, PST, London, and Tokyo.', siteUrl: SITE_CONFIG.siteUrl, path: '/timezone-converter', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Time Zone Converter"
      intro="Compare a date and time across major global time zones using your browser's IANA database."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Time Zone Converter', path: '/timezone-converter' }]}
      howToUse={['Pick a local date and time.', 'Compare converted times across global cities below.']}
      examples={[{ title: 'Global Standup', input: '14:00 Local', output: 'Converted UTC, IST, EST, PST, London, Tokyo' }]}
      faqs={[{ question: 'Does it handle Daylight Saving Time?', answer: 'Yes, Intl.DateTimeFormat uses up-to-date IANA DST rules.' }]}
      relatedTools={related(['unix-timestamp', 'working-days', 'countdown'])}
      onNavigate={onNavigate}
    >
      <input type="datetime-local" value={isoLocal} onChange={(e) => setIsoLocal(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      {valid && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {ZONES.map((tz) => (
            <div key={tz} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-3 text-sm">
              <div className="text-xs font-semibold text-[var(--ftn-muted)]">{tz}</div>
              <div className="mt-1 font-mono font-bold">{formatInTimeZone(parsed, tz)}</div>
            </div>
          ))}
        </div>
      )}
    </ToolPageLayout>
  );
};

export const UnixTimestampPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [epoch, setEpoch] = useState(() => String(Math.floor(Date.now() / 1000)));
  const parsed = parseUnixTimestamp(epoch);
  return (
    <ToolPageLayout
      seo={{ title: `Unix Timestamp Converter | ${SITE_CONFIG.siteName}`, description: 'Convert Unix epoch seconds or milliseconds to UTC and local ISO dates.', siteUrl: SITE_CONFIG.siteUrl, path: '/unix-timestamp', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Unix Timestamp Converter"
      intro="Convert Unix epoch timestamps (seconds or milliseconds) to human-readable UTC and local dates."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Unix Timestamp', path: '/unix-timestamp' }]}
      howToUse={['Enter a Unix timestamp in seconds or milliseconds.', 'View UTC ISO string and local time immediately.']}
      examples={[{ title: 'Epoch Seconds', input: '1700000000', output: '2023-11-14T22:13:20.000Z' }]}
      faqs={[{ question: 'How do I tell seconds from milliseconds?', answer: '10-digit numbers are seconds; 13-digit numbers are milliseconds (auto-detected).' }]}
      relatedTools={related(['timezone-converter', 'date-difference', 'countdown'])}
      onNavigate={onNavigate}
    >
      <div className="flex flex-wrap gap-2">
        <input type="text" value={epoch} onChange={(e) => setEpoch(e.target.value)} placeholder="Unix timestamp..." className="flex-1 rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 font-mono text-sm" />
        <button type="button" onClick={() => setEpoch(String(Math.floor(Date.now() / 1000)))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Now (sec)</button>
      </div>
      {parsed ? (
        <div className="mt-4 space-y-2 rounded-xl bg-[var(--ftn-surface-alt)] p-4 text-sm">
          <div><span className="text-xs text-[var(--ftn-muted)]">UTC ISO 8601:</span> <strong className="font-mono">{parsed.toISOString()}</strong></div>
          <div><span className="text-xs text-[var(--ftn-muted)]">Local Time:</span> <strong className="font-mono">{parsed.toLocaleString()}</strong></div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-red-600">Enter a valid numeric timestamp.</p>
      )}
    </ToolPageLayout>
  );
};

export const CountdownPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [target, setTarget] = useState('2027-01-01T00:00');
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const targetMs = new Date(target).getTime();
  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const mins = Math.floor((diff % 3_600_000) / 60_000);
  const secs = Math.floor((diff % 60_000) / 1000);

  return (
    <ToolPageLayout
      seo={{ title: `Countdown Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Live countdown timer showing days, hours, minutes, and seconds to any target date.', siteUrl: SITE_CONFIG.siteUrl, path: '/countdown', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Countdown Calculator"
      intro="Track a live countdown to any launch, holiday, exam, or milestone."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Countdown', path: '/countdown' }]}
      howToUse={['Pick a future date and time.', 'Watch the live countdown update every second.']}
      examples={[{ title: 'New Year Countdown', input: '2027-01-01 00:00', output: 'Live Days : Hours : Minutes : Seconds' }]}
      faqs={[{ question: 'Does it use my local clock?', answer: 'Yes, it counts down using your browser clock.' }]}
      relatedTools={related(['date-difference', 'days-between-dates', 'timezone-converter'])}
      onNavigate={onNavigate}
    >
      <input type="datetime-local" value={target} onChange={(e) => setTarget(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      <div className="mt-4 grid grid-cols-4 gap-3 text-center">
        <div className="rounded-xl bg-[var(--ftn-surface-alt)] p-4"><div className="text-2xl font-bold text-[var(--ftn-accent)]">{days}</div><div className="text-xs text-[var(--ftn-muted)]">Days</div></div>
        <div className="rounded-xl bg-[var(--ftn-surface-alt)] p-4"><div className="text-2xl font-bold">{hours}</div><div className="text-xs text-[var(--ftn-muted)]">Hours</div></div>
        <div className="rounded-xl bg-[var(--ftn-surface-alt)] p-4"><div className="text-2xl font-bold">{mins}</div><div className="text-xs text-[var(--ftn-muted)]">Minutes</div></div>
        <div className="rounded-xl bg-[var(--ftn-surface-alt)] p-4"><div className="text-2xl font-bold">{secs}</div><div className="text-xs text-[var(--ftn-muted)]">Seconds</div></div>
      </div>
    </ToolPageLayout>
  );
};
