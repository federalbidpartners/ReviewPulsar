import { StrictMode, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function makeIcon(paths) {
  return function Icon({ size = 24 }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        {paths}
      </svg>
    );
  };
}

const ArrowRight = makeIcon(<path d="M5 12h14M13 6l6 6-6 6" />);
const BarChart3 = makeIcon(<><path d="M4 20V4" /><path d="M4 20h16" /><path d="M8 16V9" /><path d="M13 16V6" /><path d="M18 16v-4" /></>);
const Bell = makeIcon(<><path d="M6 10a6 6 0 0 1 12 0v4l2 3H4l2-3z" /><path d="M10 20h4" /></>);
const Calendar = makeIcon(<><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></>);
const Check = makeIcon(<path d="M20 6 9 17l-5-5" />);
const CreditCard = makeIcon(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></>);
const Database = makeIcon(<><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v10c0 1.7 3.1 3 7 3s7-1.3 7-3V5" /><path d="M5 10c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>);
const FileText = makeIcon(<><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4" /><path d="M8 12h8M8 16h6" /></>);
const Link = makeIcon(<><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1" /></>);
const Lock = makeIcon(<><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>);
const Mail = makeIcon(<><rect x="4" y="5" width="16" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>);
const MapPin = makeIcon(<><path d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12z" /><circle cx="12" cy="9" r="2" /></>);
const Phone = makeIcon(<path d="M6 4h4l2 5-3 2a12 12 0 0 0 4 4l2-3 5 2v4c0 1-1 2-2 2A16 16 0 0 1 4 6c0-1 1-2 2-2z" />);
const Rocket = makeIcon(<><path d="M5 16c-1 1-1.5 3-1.5 4.5C5 20.5 7 20 8 19" /><path d="M9 15 6 12c2-5 6-8 13-9-1 7-4 11-9 13z" /><path d="M15 9h.01" /></>);
const Send = makeIcon(<><path d="M21 3 10 14" /><path d="m21 3-7 18-4-7-7-4z" /></>);
const Shield = makeIcon(<path d="M12 21s8-4 8-10V5l-8-3-8 3v6c0 6 8 10 8 10z" />);
const Sparkles = makeIcon(<><path d="M12 3 14 8l5 2-5 2-2 5-2-5-5-2 5-2z" /><path d="M19 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /></>);
const Star = makeIcon(<path d="m12 3 3 6 6 1-4.5 4.3 1.1 6.4L12 17.7 6.4 20.7l1.1-6.4L3 10l6-1z" />);
const Trophy = makeIcon(<><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4" /><path d="M12 13v5M8 21h8" /></>);
const Upload = makeIcon(<><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M5 20h14" /></>);
const Users = makeIcon(<><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><circle cx="17" cy="9" r="2" /><path d="M15 15a5 5 0 0 1 6 5" /></>);
const Workflow = makeIcon(<><rect x="3" y="4" width="6" height="6" rx="1" /><rect x="15" y="14" width="6" height="6" rx="1" /><path d="M9 7h3a3 3 0 0 1 3 3v4" /></>);
const Zap = makeIcon(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />);

const navItems = ['Dashboard', 'Launchpad', 'Reviews', 'Customers', 'Rescue', 'Competitors', 'Reports', 'Settings'];

const metrics = [
  ['Average Rating', '4.7 ★', '+0.2 this month', 'green'],
  ['Reviews Gained', '14', 'Closest competitor gained 5', 'blue'],
  ['Requests Sent', '312', '28% response rate', 'blue'],
  ['Competitor Gap', '+9', 'Reviews ahead', 'green']
];

const customers = [
  { name: 'Jessica M.', tag: 'Water heater', consent: 'SMS + email', status: 'Reviewed', action: '5-star Google review' },
  { name: 'Robert T.', tag: 'Drain repair', consent: 'SMS', status: 'Rescue', action: 'Bad-review alert' },
  { name: 'Amanda L.', tag: 'Leak repair', consent: 'Email', status: 'Sent', action: 'Request sent' },
  { name: 'Jose R.', tag: 'Membership', consent: 'SMS + email', status: 'Queued', action: 'Ready for campaign' }
];

const reviews = [
  {
    customer: 'Jessica M.',
    rating: 5,
    sentiment: 'Positive',
    source: 'Google',
    text: 'Fast, kind, and clear about pricing. The tech fixed our water heater the same day.',
    draft: 'Jessica, thank you for trusting Sunny Side Plumbing. We are glad the same-day water heater repair helped.'
  },
  {
    customer: 'Robert T.',
    rating: 2,
    sentiment: 'Negative',
    source: 'Google',
    text: 'The repair worked, but the appointment window slipped and I had to call twice.',
    draft: 'Robert, I am sorry we missed the mark on communication. Please call us at (512) 555-0100 so we can make this right.'
  },
  {
    customer: 'Amanda L.',
    rating: 4,
    sentiment: 'Positive',
    source: 'Google',
    text: 'Good service and friendly technician. Scheduling took a little longer than expected.',
    draft: 'Amanda, thank you for the kind words and for the scheduling feedback. We appreciate the chance to improve.'
  }
];

const competitors = [
  { name: 'Sunny Side Plumbing', rating: 4.7, reviews: 282, gained: 14 },
  { name: 'Bluebonnet Plumbing', rating: 4.8, reviews: 291, gained: 5 },
  { name: 'Capitol Pipe Pros', rating: 4.6, reviews: 264, gained: 9 },
  { name: 'Lone Star Drain Co.', rating: 4.5, reviews: 246, gained: 4 }
];

const activity = [
  ['Jessica M.', 'Left a 5-star review', 'Google', 'May 31, 9:41 AM'],
  ['Robert T.', 'Triggered a rescue workflow', 'Google', 'May 30, 4:22 PM'],
  ['Amanda L.', 'Received an AI reply draft', 'Google', 'May 30, 11:03 AM'],
  ['Queued campaign', '25 SMS review requests sent', 'SMS', 'May 30, 10:15 AM']
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

function Header({ active, setActive }) {
  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={() => setActive('Landing')}>
        <BrandMark />
        <span>Review<b>Pulsar</b></span>
      </button>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <button className={active === item ? 'active' : ''} key={item} type="button" onClick={() => setActive(item)}>
            {item}
          </button>
        ))}
      </nav>
      <button className="primary-button" type="button" onClick={() => setActive('Launchpad')}>
        Start for $39/mo
      </button>
    </header>
  );
}

function Metric({ label, value, note, tone = 'blue' }) {
  return (
    <article className={`metric-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </article>
  );
}

function ProductPreview() {
  return (
    <section className="product-preview" aria-label="ReviewPulsar dashboard preview">
      <aside className="preview-nav">
        <div className="business-switcher">
          <Link size={17} />
          <strong>Sunny Side Plumbing</strong>
        </div>
        {['Overview', 'Requests', 'Reviews', 'Rescue', 'AI Replies', 'Competitors', 'Reports'].map((item, index) => (
          <button className={index === 0 ? 'active' : ''} key={item} type="button">
            <BarChart3 size={16} />
            {item}
          </button>
        ))}
        <div className="support-card">
          <Mail size={17} />
          <span>Need help?<b>Chat with support</b></span>
        </div>
      </aside>
      <div className="preview-main">
        <div className="preview-title">
          <h2>You gained <span>14</span> reviews this month. Your closest competitor gained <b>5</b>.</h2>
          <select aria-label="Date range" defaultValue="May 1 - May 31, 2026">
            <option>May 1 - May 31, 2026</option>
          </select>
        </div>
        <div className="metric-row">
          <Metric label="Average Rating" value="4.7 ★" note="+0.2 vs Apr 1 - Apr 30" tone="green" />
          <Metric label="Reviews Gained" value="14" note="+55% vs last month" />
          <Metric label="Requests Sent" value="312" note="+18% vs last month" />
          <Metric label="Response Rate" value="28%" note="+4pp vs last month" />
          <Metric label="Competitor Gap" value="+9" note="vs closest competitor" tone="green" />
        </div>
        <div className="preview-grid">
          <ReviewChart />
          <SourceDonut />
        </div>
        <ActivityTable compact />
      </div>
    </section>
  );
}

function ReviewChart() {
  return (
    <article className="panel chart-card">
      <div className="panel-title">
        <h3>Reviews Over Time</h3>
        <span>You vs closest competitor</span>
      </div>
      <svg viewBox="0 0 520 220" role="img" aria-label="Reviews over time chart">
        <path className="grid" d="M30 40H500M30 90H500M30 140H500M30 190H500" />
        <polyline className="line blue" points="34,176 72,146 110,126 148,112 186,100 224,90 262,82 300,76 338,70 376,64 414,56 480,42" />
        <polyline className="line gray" points="34,188 72,178 110,170 148,162 186,156 224,150 262,146 300,142 338,138 376,134 414,130 480,120" />
        <circle cx="480" cy="42" r="5" />
        <text x="492" y="47">14</text>
        <text className="muted" x="492" y="125">5</text>
      </svg>
    </article>
  );
}

function SourceDonut() {
  return (
    <article className="panel source-card">
      <div className="panel-title">
        <h3>Reviews by Source</h3>
        <span>Current month</span>
      </div>
      <div className="donut-layout">
        <div className="donut">
          <strong>14</strong>
          <span>Total</span>
        </div>
        <ul>
          <li><i />Google 12</li>
          <li><i />Facebook 1</li>
          <li><i />Other 1</li>
        </ul>
      </div>
    </article>
  );
}

function Landing({ setActive }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <h1>Get more Google reviews without paying $400/month.</h1>
          <p>ReviewPulsar helps local businesses request reviews, reply faster, recover unhappy customers, and see exactly how reviews turn into more calls.</p>
          <div className="hero-actions">
            <button className="primary-button large" type="button" onClick={() => setActive('Launchpad')}>
              Start for $39/mo <Send size={18} />
            </button>
            <button className="secondary-button large" type="button" onClick={() => setActive('Reports')}>
              <FileText size={18} /> Free review gap report
            </button>
          </div>
          <ul className="proof-list">
            <li><Send size={18} />Automated SMS and email review requests</li>
            <li><Sparkles size={18} />AI review replies in your brand voice</li>
            <li><Shield size={18} />Bad-review rescue alerts</li>
            <li><BarChart3 size={18} />Weekly competitor review report</li>
            <li><Users size={18} />Built for local businesses, not enterprise teams</li>
          </ul>
          <div className="hero-scorecard">
            <div><strong>30-day target</strong><span>+18 reviews</span></div>
            <div><strong>Missed asks</strong><span>21 jobs</span></div>
            <div><strong>Next best action</strong><span>Send campaign</span></div>
          </div>
        </div>
        <ProductPreview />
      </section>

      <section className="security-band" aria-label="Security and compliance plan">
        <div>
          <Lock size={20} />
          <strong>Supabase-ready security</strong>
          <span>Auth, tenant isolation, row-level security, audit logs, and private server-side keys.</span>
        </div>
        <div>
          <Shield size={20} />
          <strong>Review compliance first</strong>
          <span>Neutral requests for all eligible customers. No review gating.</span>
        </div>
        <div>
          <CreditCard size={20} />
          <strong>Stripe next</strong>
          <span>Checkout, setup fees, subscriptions, webhooks, and customer portal when payments go live.</span>
        </div>
      </section>

      <section className="workflow-section">
        <div className="section-heading">
          <h2>The review engine a local business actually needs.</h2>
          <p>Not a giant messaging suite. A focused operating system for turning finished jobs into reviews, saves, and owner follow-up.</p>
        </div>
        <div className="workflow-grid">
          <FeatureCard icon={Calendar} title="Import completed jobs" body="Bring in customers from CSV, booking exports, invoices, or CRM integrations." />
          <FeatureCard icon={Send} title="Send neutral requests" body="SMS and email templates include opt-out language and consent tracking." />
          <FeatureCard icon={Sparkles} title="Draft human replies" body="AI prepares on-brand drafts, but owners approve before anything is posted." />
          <FeatureCard icon={Bell} title="Rescue unhappy customers" body="Negative review alerts create a direct save-this-customer workflow." />
          <FeatureCard icon={Trophy} title="Beat local competitors" body="Track rating, review count, velocity, and the gap to nearby businesses." />
          <FeatureCard icon={FileText} title="Send the weekly report" body="A simple owner-ready recap: wins, missed opportunities, and next actions." />
        </div>
      </section>

      <section className="lead-magnet">
        <div>
          <h2>Free Google Review Gap Report</h2>
          <p>Use the report as the wedge: rating, review count, 30/90-day velocity, top competitors, reviews needed to catch up, and a sample neutral SMS campaign.</p>
        </div>
        <button className="primary-button large" type="button" onClick={() => setActive('Reports')}>
          Build a sample report <ArrowRight size={18} />
        </button>
      </section>

      <section className="pricing-section" id="pricing">
        <div>
          <h2>Affordable review growth. Enterprise results.</h2>
          <p>Podium and Birdeye are powerful, but many small businesses do not need a huge customer messaging platform. ReviewPulsar gives you the review engine at a small-business price.</p>
        </div>
        <article className="price-card">
          <span>ReviewPulsar</span>
          <strong>$39<small>/mo</small></strong>
          <p>Starter plan for one location, 100 review requests, Google review tracking, AI reply drafts, and weekly reports.</p>
          <button className="primary-button" type="button" onClick={() => setActive('Launchpad')}>Start for $39/mo</button>
        </article>
        <table className="comparison-table">
          <thead><tr><th>Feature</th><th>ReviewPulsar</th><th>Podium</th><th>Birdeye</th></tr></thead>
          <tbody>
            <tr><td>Automated review requests</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
            <tr><td>AI review replies draft-only</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
            <tr><td>Bad-review rescue alerts</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
            <tr><td>Affordable for local businesses</td><td>Yes</td><td>No</td><td>No</td></tr>
            <tr><td>Starting price</td><td>$39/mo</td><td>$399/mo</td><td>$299/mo</td></tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}

function FeatureCard({ icon: Icon, title, body }) {
  return (
    <article className="feature-card">
      <Icon size={20} />
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}

function AppShell({ active, setActive, children }) {
  const icons = {
    Dashboard: BarChart3,
    Launchpad: Rocket,
    Reviews: Star,
    Customers: Users,
    Rescue: Shield,
    Competitors: Trophy,
    Reports: FileText,
    Settings: Shield
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="business-card">
          <span>Plumbing</span>
          <strong>Sunny Side Plumbing</strong>
          <small>Austin, TX</small>
        </div>
        {navItems.map((item) => {
          const Icon = icons[item];
          return (
            <button className={active === item ? 'active' : ''} key={item} type="button" onClick={() => setActive(item)}>
              <Icon size={18} />
              {item}
            </button>
          );
        })}
        <div className="sidebar-note">
          <Shield size={18} />
          Neutral requests only. Never suppress negative reviews.
        </div>
      </aside>
      <section className="app-content">{children}</section>
    </main>
  );
}

function ModuleHeading({ title, subtitle, action }) {
  return (
    <div className="module-heading">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function ActivityTable({ compact = false }) {
  return (
    <article className={`panel activity-panel ${compact ? 'compact' : ''}`}>
      <div className="panel-title">
        <h3>Recent Activity</h3>
        <span>Request history</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Customer</th><th>Event</th><th>Source</th><th>Time</th></tr></thead>
          <tbody>
            {activity.map(([customer, event, source, time]) => (
              <tr key={`${customer}-${event}`}>
                <td>{customer}</td>
                <td>{event}</td>
                <td>{source}</td>
                <td>{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function Dashboard({ active, setActive }) {
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading
        title="You gained 14 reviews this month. Your closest competitor gained 5."
        subtitle="Every finished job should create either a public review, a recovered unhappy customer, or a clear next action."
        action={<button className="primary-button" type="button" onClick={() => setActive('Launchpad')}><Send size={18} />Send 25 requests today</button>}
      />
      <div className="metric-row app-metrics">
        {metrics.map(([label, value, note, tone]) => <Metric key={label} label={label} value={value} note={note} tone={tone} />)}
      </div>
      <div className="module-grid">
        <article className="panel action-panel">
          <h2>Launchpad</h2>
          <p>Send a neutral request to every eligible customer from completed jobs.</p>
          <button className="primary-button" type="button" onClick={() => setActive('Launchpad')}><Send size={18} />Send 25 review requests</button>
          <small>Includes opt-out language and records consent source.</small>
        </article>
        <article className="panel insight-panel">
          <h2>Next best actions</h2>
          <ul>
            <li><Zap size={17} />Send requests to 21 completed jobs without an ask.</li>
            <li><Bell size={17} />Call Robert T. before tomorrow at noon.</li>
            <li><Trophy size={17} />Nine reviews closes the local gap.</li>
          </ul>
        </article>
        <CompetitorPanel />
        <ActivityTable />
      </div>
    </AppShell>
  );
}

function Launchpad({ active, setActive }) {
  const [sent, setSent] = useState(false);
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading
        title={`Send ${sent ? 0 : 25} review requests today.`}
        subtitle="Neutral SMS and email requests for completed jobs with consent on file."
        action={<button className="primary-button" type="button" onClick={() => setSent(true)}><Send size={18} />Launch campaign</button>}
      />
      <div className="two-column">
        <article className="panel form-panel">
          <h2>Campaign Composer</h2>
          <label>Google review link<input defaultValue="https://g.page/r/reviewpulsar-demo/review" /></label>
          <label>SMS template<textarea defaultValue="Thanks for choosing Sunny Side Plumbing. Would you share your honest feedback on Google? {{review_link}} Reply STOP to opt out." /></label>
          <label>Email template<textarea defaultValue="Hi {{first_name}}, your honest Google review helps neighbors choose a local team they can trust: {{review_link}}" /></label>
          <div className="check-list">
            <span><Check size={17} />Asks all eligible customers neutrally</span>
            <span><Check size={17} />Includes Reply STOP to opt out</span>
            <span><Check size={17} />Stores consent source and timestamp</span>
          </div>
        </article>
        <CustomerTable title="Queued Customers" />
      </div>
    </AppShell>
  );
}

function Reviews({ active, setActive }) {
  const [selected, setSelected] = useState(reviews[1]);
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading
        title="Reviews"
        subtitle="Monitor Google reviews, draft replies, and keep owner approval in the loop."
        action={<button className="secondary-button" type="button"><Sparkles size={18} />Draft replies</button>}
      />
      <div className="two-column reviews-layout">
        <article className="panel review-list">
          {reviews.map((review) => (
            <button className={selected.customer === review.customer ? 'active' : ''} key={review.customer} type="button" onClick={() => setSelected(review)}>
              <span>{'★'.repeat(review.rating)}</span>
              <strong>{review.customer}</strong>
              <small>{review.text}</small>
              <i>{review.sentiment}</i>
            </button>
          ))}
        </article>
        <article className="panel form-panel reply-detail">
          <h2>{selected.customer}</h2>
          <blockquote>{selected.text}</blockquote>
          <label>AI reply draft<textarea defaultValue={selected.draft} /></label>
          <p className="policy-note">AI replies are draft-only in v1. A human approves before anything is posted.</p>
          <button className="primary-button" type="button"><Check size={18} />Approve draft</button>
        </article>
      </div>
    </AppShell>
  );
}

function CustomerTable({ title = 'Customers' }) {
  return (
    <article className="panel">
      <div className="panel-title">
        <h3>{title}</h3>
        <button className="text-button" type="button"><Upload size={17} />Import CSV</button>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Name</th><th>Tag</th><th>Consent</th><th>Status</th><th>Last action</th></tr></thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.name}>
                <td>{customer.name}</td>
                <td>{customer.tag}</td>
                <td>{customer.consent}</td>
                <td><span className={`status ${customer.status.toLowerCase()}`}>{customer.status}</span></td>
                <td>{customer.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function Customers({ active, setActive }) {
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading title="Customers" subtitle="Import customers from completed jobs, invoice exports, appointments, or visits." action={<button className="primary-button" type="button"><Upload size={18} />Import CSV</button>} />
      <CustomerTable title="Customer Import and Request Status" />
    </AppShell>
  );
}

function Rescue({ active, setActive }) {
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading title="Rescue" subtitle="Flag negative reviews and create a clear save-this-customer workflow." action={<button className="primary-button coral" type="button"><Phone size={18} />Call customer</button>} />
      <div className="two-column">
        <article className="panel form-panel">
          <h2>Robert T.</h2>
          <blockquote>The repair worked, but the appointment window slipped and I had to call twice.</blockquote>
          <ol>
            <li>Owner calls customer within 24 hours.</li>
            <li>Resolve the issue outside the public review thread.</li>
            <li>Post a calm public reply after owner approval.</li>
          </ol>
          <label>Owner note<textarea defaultValue="I saw your review and want to make this right personally. Can we call you today?" /></label>
        </article>
        <article className="panel action-panel">
          <h2>Compliance guardrail</h2>
          <p>ReviewPulsar never asks whether a customer was happy before routing. Every eligible real customer gets a neutral review request, while unhappy customers also get a direct path to contact the business.</p>
        </article>
      </div>
    </AppShell>
  );
}

function CompetitorPanel() {
  const maxReviews = useMemo(() => Math.max(...competitors.map((item) => item.reviews)), []);
  return (
    <article className="panel competitor-panel">
      <div className="panel-title">
        <h3>Competitor Gap</h3>
        <span>Review velocity in your market</span>
      </div>
      <div className="competitor-bars">
        {competitors.map((competitor, index) => (
          <div className={index === 0 ? 'you' : ''} key={competitor.name}>
            <span>{competitor.name}</span>
            <b><i style={{ width: `${(competitor.reviews / maxReviews) * 100}%` }} /></b>
            <strong>{competitor.reviews}</strong>
            <small>+{competitor.gained}</small>
          </div>
        ))}
      </div>
    </article>
  );
}

function Competitors({ active, setActive }) {
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading title="Competitors" subtitle="Track your Google rating, review count, recent velocity, and gap to nearby businesses." />
      <CompetitorPanel />
    </AppShell>
  );
}

function Reports({ active, setActive }) {
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading title="Weekly Report" subtitle="Reviews gained, ranking signals, competitor gap, and missed review opportunities." action={<button className="primary-button" type="button"><FileText size={18} />Export PDF</button>} />
      <div className="metric-row app-metrics">
        <Metric label="Reviews gained" value="14" note="This month" />
        <Metric label="Calls from Google profile" value="126" note="+18% vs prior month" />
        <Metric label="Missed opportunities" value="21" note="Completed jobs without request" />
        <Metric label="Reviews to catch up" value="9" note="Closest competitor gap" tone="green" />
      </div>
      <article className="panel report-card">
        <div>
          <h2>Free Google Review Gap Report</h2>
          <p>The report includes rating, review count, 30/90-day velocity, top 3 competitors, reviews needed to catch up, and a sample neutral SMS campaign.</p>
        </div>
        <button className="secondary-button" type="button"><Mail size={18} />Email sample</button>
      </article>
    </AppShell>
  );
}

function Settings({ active, setActive }) {
  return (
    <AppShell active={active} setActive={setActive}>
      <ModuleHeading title="Settings" subtitle="Business profile, templates, brand voice, Google connection, and SMS consent." />
      <div className="two-column">
        <article className="panel form-panel">
          <h2>Business Profile</h2>
          <label>Business name<input defaultValue="Sunny Side Plumbing" /></label>
          <label>Niche<input defaultValue="Plumbing" /></label>
          <label>City<input defaultValue="Austin, TX" /></label>
          <label>Brand voice<textarea defaultValue="Warm, fast, practical, and never defensive." /></label>
        </article>
        <article className="panel form-panel">
          <h2>Security Plan</h2>
          <div className="check-list">
            <span><Database size={17} />Supabase Auth for owners and team members</span>
            <span><Lock size={17} />Row-level security per account and location</span>
            <span><Workflow size={17} />Edge Functions for SMS, email, AI, Google, and Stripe secrets</span>
            <span><MapPin size={17} />Location-scoped reporting and competitor data</span>
          </div>
        </article>
      </div>
    </AppShell>
  );
}

function App() {
  const [active, setActive] = useState('Landing');

  const screens = {
    Landing: <Landing setActive={setActive} />,
    Dashboard: <Dashboard active={active} setActive={setActive} />,
    Launchpad: <Launchpad active={active} setActive={setActive} />,
    Reviews: <Reviews active={active} setActive={setActive} />,
    Customers: <Customers active={active} setActive={setActive} />,
    Rescue: <Rescue active={active} setActive={setActive} />,
    Competitors: <Competitors active={active} setActive={setActive} />,
    Reports: <Reports active={active} setActive={setActive} />,
    Settings: <Settings active={active} setActive={setActive} />
  };

  return (
    <>
      <Header active={active} setActive={setActive} />
      {screens[active]}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
