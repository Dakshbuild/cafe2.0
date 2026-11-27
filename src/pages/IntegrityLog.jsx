import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Edit3, 
  XCircle, 
  Search, 
  Filter, 
  Lock, 
  Eye, 
  UserCheck, 
  Scale, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const LOG_ENTRIES = [
  {
    id: 'LOG-01',
    date: '2026-11-10',
    tool: 'Antigravity / Gemini 3.8 Flash',
    task: 'Three.js 3D cup geometry & stage lighting',
    output: 'Suggested external 45MB .gltf model from CDN',
    verification: 'Network payload audit & Lighthouse FCP timing',
    errorFound: 'Heavy asset caused 4.2s delay and third-party dependency',
    correction: 'Replaced with custom procedural LatheGeometry & Torus in Scene3D (~0KB)',
    status: 'Revised'
  },
  {
    id: 'LOG-02',
    date: '2026-11-11',
    tool: 'Claude 3.5 Sonnet',
    task: 'Specialty coffee menu flavor taxonomy & origin notes',
    output: 'Included claims like "cures fatigue and boosts immunity"',
    verification: 'Fact-checking against food safety & medical claim regulations',
    errorFound: 'Unsubstantiated therapeutic health claims',
    correction: 'Replaced with authentic SCA sensory descriptors (bergamot, jasmine, panela)',
    status: 'Revised'
  },
  {
    id: 'LOG-03',
    date: '2026-11-12',
    tool: 'Gemini 3.8 Flash',
    task: 'Lenis smooth scroll & GSAP ScrollTrigger sync',
    output: 'Bound global scroll listeners without debouncing or motion toggle',
    verification: 'Accessibility test with Windows "Reduce Motion" setting',
    errorFound: 'Caused vestibular discomfort & memory leaks on rapid route changes',
    correction: 'Engineered useLenisGsap hook with automatic cleanup & reduceMotion support',
    status: 'Revised'
  },
  {
    id: 'LOG-04',
    date: '2026-11-14',
    tool: 'ChatGPT (GPT-4o)',
    task: 'Color palette tokens and liquid glass styles',
    output: 'Translucent glass with white text on light cream surfaces',
    verification: 'WebAIM WCAG 2.1 AA Contrast Ratio audit',
    errorFound: 'Contrast ratio 2.4:1 (failed minimum 4.5:1 requirement)',
    correction: 'Redefined CSS variables: dark roast #24211d on cream #f4ede1 (7.8:1 ratio)',
    status: 'Revised'
  },
  {
    id: 'LOG-05',
    date: '2026-11-16',
    tool: 'Antigravity / Gemini 3.8 Flash',
    task: 'Liquid kinetic cursor trailing logic',
    output: 'Full-screen pointer lock and forced cursor: none !important',
    verification: 'Desktop user testing with trackpads and external mice',
    errorFound: 'Disoriented users, broke text selection cues & trackpad UX',
    correction: 'Disabled custom follower and restored native OS system pointer',
    status: 'Revised'
  },
  {
    id: 'LOG-06',
    date: '2026-11-23',
    tool: 'Claude 3.5 Sonnet',
    task: 'Takeaway order pricing & state machine',
    output: 'Client-computed order total and tax sent directly to server',
    verification: 'Security inspection for price payload tampering',
    errorFound: 'Vulnerable to client-side price or tax manipulation in transit',
    correction: 'Refactored server/index.js to recompute all line items and 9% tax server-side',
    status: 'Revised'
  },
  {
    id: 'LOG-07',
    date: '2026-11-27',
    tool: 'Antigravity / Gemini 3.8 Flash',
    task: 'Git initialization and GitHub remote push',
    output: 'Naive git add . from current command shell without repo boundary check',
    verification: 'git rev-parse --show-toplevel audit',
    errorFound: 'Parent Desktop/.git was unintentionally tracking student desktop files',
    correction: 'Initialized isolated repository inside cafe2.0, added .gitignore, and pushed cleanly',
    status: 'Revised'
  },
  {
    id: 'LOG-08',
    date: '2026-11-27',
    tool: 'Gemini 3.8 Flash',
    task: 'Barista reservation status state transitions',
    output: 'Permitted instant state switch from cancelled back to confirmed',
    verification: 'Concurrent booking capacity simulation',
    errorFound: 'Could lead to overbooked table capacity if table was reassigned',
    correction: 'Added verification guard requiring active seat availability before reinstatement',
    status: 'Revised'
  }
];

const PRINCIPLES = [
  {
    title: 'Human-in-the-Loop Oversight',
    icon: <UserCheck className="w-5 h-5 text-[#b8934f]" />,
    desc: 'AI suggestions are treated as unverified drafts. Every line of code, sensory note, and layout is verified by human engineers before production.'
  },
  {
    title: 'Data Minimization & Privacy',
    icon: <Lock className="w-5 h-5 text-[#b8934f]" />,
    desc: 'Zero personal student data, institutional credentials, or live payment keys were ever submitted to AI models. All seed data is synthetic.'
  },
  {
    title: 'Domain Grounding & Factuality',
    icon: <Scale className="w-5 h-5 text-[#b8934f]" />,
    desc: 'All coffee chemistry, origins, elevation metrics, and extraction protocols were cross-checked against SCA specialty coffee standards.'
  },
  {
    title: 'Radical Transparency',
    icon: <Eye className="w-5 h-5 text-[#b8934f]" />,
    desc: 'Every model queried, error identified, and correction made is publicly logged for academic, peer, and viva review.'
  }
];

export default function IntegrityLog() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = useMemo(() => {
    return LOG_ENTRIES.filter((log) => {
      const matchesFilter = filter === 'all' || log.status.toLowerCase() === filter.toLowerCase();
      const s = searchQuery.toLowerCase();
      const matchesSearch = 
        log.task.toLowerCase().includes(s) ||
        log.tool.toLowerCase().includes(s) ||
        log.errorFound.toLowerCase().includes(s) ||
        log.correction.toLowerCase().includes(s);
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full liquid-glass text-xs font-mono tracking-wider text-[#b8934f] mb-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#b8934f]" />
          <span>ACADEMIC INTEGRITY & ETHICAL COMPUTING</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl leading-tight font-medium">
          AI Usage & Verification Ledger
        </h1>
        <p className="text-sm sm:text-base text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed">
          A transparent, auditable log documenting artificial intelligence interactions, errors detected, 
          and human corrections applied across the architecture of Atelier Kōhī.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60">
          <span>Student: <strong>Daksh Sharma</strong> (UPES)</span>
          <span>•</span>
          <span>Repository: <strong>Dakshbuild/cafe2.0</strong></span>
          <span>•</span>
          <span>Standard: <strong>WCAG 2.1 AA / HITL</strong></span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="liquid-glass rounded-2xl p-5 text-center">
          <p className="text-2xl sm:text-3xl font-serif font-bold text-[#b8934f]">8</p>
          <p className="text-xs uppercase tracking-wider text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1">Logged Interactions</p>
        </div>
        <div className="liquid-glass rounded-2xl p-5 text-center">
          <p className="text-2xl sm:text-3xl font-serif font-bold text-emerald-600 dark:text-emerald-400">100%</p>
          <p className="text-xs uppercase tracking-wider text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1">Human Verified</p>
        </div>
        <div className="liquid-glass rounded-2xl p-5 text-center">
          <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-600 dark:text-amber-400">8</p>
          <p className="text-xs uppercase tracking-wider text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1">Errors Caught & Fixed</p>
        </div>
        <div className="liquid-glass rounded-2xl p-5 text-center">
          <p className="text-2xl sm:text-3xl font-serif font-bold text-sky-600 dark:text-sky-400">0</p>
          <p className="text-xs uppercase tracking-wider text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1">PII Data Shared</p>
        </div>
      </div>

      {/* Core Principles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {PRINCIPLES.map((p, idx) => (
          <div key={idx} className="liquid-glass rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center gap-2">
              {p.icon}
              <h3 className="text-xs font-bold uppercase tracking-wider">{p.title}</h3>
            </div>
            <p className="text-xs text-[#24211d]/70 dark:text-[#f4ede1]/70 leading-relaxed">
              {p.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#24211d]/40 dark:text-[#f4ede1]/40" />
          <input
            type="text"
            placeholder="Search logs by keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-full liquid-glass focus:outline-none focus:border-[#b8934f] transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60">Status:</span>
          {['all', 'revised', 'rejected', 'used'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 text-xs rounded-full font-mono uppercase tracking-wider transition-colors ${
                filter === cat
                  ? 'bg-[#b8934f] text-[#13110f] font-semibold'
                  : 'liquid-glass hover:border-[#b8934f]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Log Table */}
      <div className="liquid-glass rounded-3xl overflow-hidden shadow-lg border border-black/10 dark:border-white/10 mb-16">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 text-[#24211d]/60 dark:text-[#f4ede1]/60 font-mono uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">ID / Date</th>
                <th className="px-5 py-3.5">AI Tool</th>
                <th className="px-5 py-3.5">Task & Prompt</th>
                <th className="px-5 py-3.5">Identified Error / Bias</th>
                <th className="px-5 py-3.5">Human Correction</th>
                <th className="px-5 py-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="font-mono font-bold text-[#b8934f]">{log.id}</span>
                    <p className="text-[11px] text-[#24211d]/50 dark:text-[#f4ede1]/50 mt-0.5">{log.date}</p>
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#24211d] dark:text-[#f4ede1] whitespace-nowrap">
                    {log.tool}
                  </td>
                  <td className="px-5 py-4 max-w-xs">
                    <p className="font-medium text-[#24211d] dark:text-[#f4ede1]">{log.task}</p>
                    <p className="text-[11px] text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1 italic">
                      "{log.output}"
                    </p>
                  </td>
                  <td className="px-5 py-4 max-w-xs">
                    <div className="flex items-start gap-1.5 text-rose-600 dark:text-rose-400 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{log.errorFound}</span>
                    </div>
                    <p className="text-[11px] text-[#24211d]/50 dark:text-[#f4ede1]/50 mt-1 font-mono">
                      Verification: {log.verification}
                    </p>
                  </td>
                  <td className="px-5 py-4 max-w-xs text-[#24211d]/85 dark:text-[#f4ede1]/85">
                    <div className="flex items-start gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{log.correction}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase font-bold tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                      <Edit3 className="w-3 h-3" />
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Exclusion Manifesto Card */}
      <div className="liquid-glass rounded-3xl p-8 sm:p-10 border border-black/10 dark:border-white/10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center">
            <Lock className="w-5 h-5 text-rose-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif">What We Deliberately Withheld From AI</h2>
            <p className="text-xs text-[#24211d]/60 dark:text-[#f4ede1]/60">Strict information security and privacy compliance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[
            'Real student IDs & enrollment logs',
            'Institutional tokens & passwords',
            'Live payment gateway API keys',
            'Government identification & phone numbers',
            'Private university communications',
            'Real customer personal reservation data'
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs font-medium">
              <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-center font-mono text-[#b8934f] pt-2">
          All seed data, orders, and reservations in the database are procedurally synthesized mocks for academic testing.
        </p>
      </div>
    </div>
  );
}
