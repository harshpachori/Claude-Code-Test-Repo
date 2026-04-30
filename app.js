// app.js — Nexus Banking Intelligence Platform
// React 18 + JSX via Babel CDN
const { useState, useEffect, useRef, useCallback } = React;

// ── ICONS ──────────────────────────────────────────────────────────────────
const I = {
  Search: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  Mic: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>,
  Moon: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Sun: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Bell: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  ChevronDown: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  ChevronRight: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  X: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Users: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  TrendingUp: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  AlertCircle: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  Calendar: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  DollarSign: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Link: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  Activity: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Send: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  ArrowLeft: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Sparkles: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>,
  Building: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/></svg>,
  Check: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Copy: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
  Zap: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Menu: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  FileText: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  Mail: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  BarChart2: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
};

const iconForWidget = (type) => {
  const map = { alert: I.AlertCircle, trending: I.TrendingUp, calendar: I.Calendar, users: I.Users, dollar: I.DollarSign, link: I.Link, activity: I.Activity };
  return map[type] || I.Sparkles;
};

// ── UTILS ──────────────────────────────────────────────────────────────────
const getCopilotResponse = (query) => {
  const q = query.toLowerCase();
  if (q.includes('debt') || q.includes('credit') || q.includes('facility') || q.includes('revolv')) return COPILOT_RESPONSES.amazon_debt;
  if (q.includes('treasury') || q.includes('cash') || q.includes('tms') || q.includes('liquidity')) return COPILOT_RESPONSES.treasury;
  if (q.includes('merchant') || q.includes('payment') || q.includes('amazon pay') || q.includes('processing')) return COPILOT_RESPONSES.merchant;
  return COPILOT_RESPONSES.default;
};

const Avatar = ({ initials, color = '#2563eb', size = 32 }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.36, fontWeight: 700, color: '#fff', flexShrink: 0, letterSpacing: '-0.5px' }}>
    {initials}
  </div>
);

const avatarColor = (initials) => {
  const colors = ['#2563eb','#059669','#d97706','#7c3aed','#db2777','#0891b2','#65a30d'];
  let n = 0; for (const c of initials) n += c.charCodeAt(0);
  return colors[n % colors.length];
};

const StatusDot = ({ status }) => {
  const col = { online: '#10b981', away: '#f59e0b', offline: '#94a3b8' }[status] || '#94a3b8';
  return <span style={{ width: 8, height: 8, borderRadius: '50%', background: col, display: 'inline-block', flexShrink: 0 }} />;
};

// ── CHART COMPONENT ────────────────────────────────────────────────────────
const LineChart = ({ data, height = 160, dark }) => {
  const ref = useRef(null);
  const chartRef = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (chartRef.current) chartRef.current.destroy();
    const gridColor = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    const tickColor = dark ? '#64748b' : '#94a3b8';
    chartRef.current = new Chart(ref.current, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: data.datasets.map((ds, i) => ({
          label: ds.label,
          data: ds.values,
          borderColor: ds.color || (i === 0 ? '#3b82f6' : '#10b981'),
          backgroundColor: ds.fill ? (i === 0 ? 'rgba(59,130,246,0.08)' : 'rgba(16,185,129,0.08)') : 'transparent',
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
          tension: 0.4,
          fill: !!ds.fill,
        })),
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: data.datasets.length > 1, labels: { color: tickColor, font: { size: 11 }, boxWidth: 12, padding: 12 } }, tooltip: { mode: 'index', intersect: false } },
        scales: {
          x: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } } },
          y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 }, callback: v => `$${v}B` } },
        },
      },
    });
    return () => { chartRef.current && chartRef.current.destroy(); };
  }, [data, dark]);
  return <div className="chart-wrap" style={{ height }}><canvas ref={ref} /></div>;
};

const BarChart = ({ data, height = 160, dark }) => {
  const ref = useRef(null);
  const chartRef = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (chartRef.current) chartRef.current.destroy();
    const gridColor = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    const tickColor = dark ? '#64748b' : '#94a3b8';
    chartRef.current = new Chart(ref.current, {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [{
          label: data.label || '',
          data: data.values,
          backgroundColor: data.values.map((_, i) => i >= 4 ? 'rgba(59,130,246,0.4)' : '#3b82f6'),
          borderRadius: 4,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 11 } } },
          y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 }, callback: v => `$${v}B` } },
        },
      },
    });
    return () => { chartRef.current && chartRef.current.destroy(); };
  }, [data, dark]);
  return <div className="chart-wrap" style={{ height }}><canvas ref={ref} /></div>;
};

// ── SCORE RING ──────────────────────────────────────────────────────────────
const ScoreRing = ({ score, size = 100 }) => {
  const r = 38, circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const col = score >= 85 ? '#10b981' : score >= 65 ? '#f59e0b' : '#ef4444';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="score-svg">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
      <circle cx="50" cy="50" r={r} fill="none" stroke={col} strokeWidth="8"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" style={{ transformOrigin:'center', transform:'rotate(-90deg)', transition:'stroke-dashoffset 1.1s ease' }} />
      <text x="50" y="46" textAnchor="middle" fontSize="20" fontWeight="700" fill={col}>{score}</text>
      <text x="50" y="61" textAnchor="middle" fontSize="10" fill="#94a3b8">/ 100</text>
    </svg>
  );
};

// ── MODAL SHELL ────────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children, wide }) => (
  <div className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={e => e.target === e.currentTarget && onClose()}>
    <div className={`modal-box bg-white dark:bg-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden ${wide ? 'w-full max-w-3xl' : 'w-full max-w-lg'}`} style={{ maxHeight: '90vh' }}>
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
          <I.X width={18} height={18} />
        </button>
      </div>
      <div className="overflow-y-auto flex-1">{children}</div>
    </div>
  </div>
);

// ── WAR ROOM MODAL ─────────────────────────────────────────────────────────
const WarRoomModal = ({ onClose, role }) => {
  const [msgs, setMsgs] = useState(WAR_ROOM_MESSAGES);
  const [input, setInput] = useState('');
  const [aiThinking, setAiThinking] = useState(false);
  const bottomRef = useRef(null);
  const cfg = ROLE_CONFIGS[role];

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = () => {
    if (!input.trim()) return;
    const newMsg = { id: msgs.length + 1, author: cfg.name, avatar: cfg.avatar, role: cfg.shortLabel, time: 'Now', text: input.trim(), isAI: false };
    setMsgs(m => [...m, newMsg]);
    setInput('');
    setAiThinking(true);
    setTimeout(() => {
      setAiThinking(false);
      setMsgs(m => [...m, { id: m.length + 1, author: 'Nexus AI', avatar: 'AI', role: 'AI', time: 'Now', text: 'Based on the latest inputs, I recommend leading with the bundled economics model — $33.6M total relationship revenue vs. $18.5M credit-only represents a compelling 82% uplift. I can draft the executive summary slide for the pitch deck. Shall I proceed?', isAI: true }]);
    }, 1800);
  };

  return (
    <Modal title="Amazon Deal War Room" onClose={onClose} wide>
      <div className="flex flex-col" style={{ height: 480 }}>
        <div className="flex items-center gap-2 px-6 py-2 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
          <span className="live-dot w-2 h-2 rounded-full bg-green-500 inline-block" />
          <span className="text-xs text-slate-500 dark:text-slate-400">4 participants · AI-assisted · Amazon $5B Revolving Credit</span>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {msgs.map(m => (
            <div key={m.id} className={`war-msg flex gap-3 ${m.isAI ? 'items-start' : 'items-start'}`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${m.isAI ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white' : 'text-white'}`}
                style={{ background: m.isAI ? undefined : avatarColor(m.avatar) }}>
                {m.isAI ? '✦' : m.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">{m.author}</span>
                  <span className="text-xs text-slate-400">{m.role}</span>
                  <span className="text-xs text-slate-400">{m.time}</span>
                </div>
                <div className={`text-sm text-slate-700 dark:text-slate-300 leading-relaxed px-3 py-2 rounded-xl ${m.isAI ? 'ai-bubble' : 'bg-slate-100 dark:bg-slate-700/50'}`}>
                  {m.text}
                </div>
              </div>
            </div>
          ))}
          {aiThinking && (
            <div className="flex gap-3 items-start">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-gradient-to-br from-blue-500 to-cyan-500 text-white">✦</div>
              <div className="ai-bubble px-4 py-3 rounded-xl"><span className="ai-dot"/><span className="ai-dot"/><span className="ai-dot"/></div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-700 flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Add to the discussion..."
            className="flex-1 text-sm px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-400" />
          <button onClick={send} className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors flex items-center gap-2 text-sm font-medium">
            <I.Send width={15} height={15} /><span>Send</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ── PROPOSAL MODAL ─────────────────────────────────────────────────────────
const ProposalModal = ({ onClose }) => {
  const [phase, setPhase] = useState('generating');
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setProgress(p => { if (p >= 100) { clearInterval(t); setPhase('done'); return 100; } return p + 8; }), 120);
    return () => clearInterval(t);
  }, []);
  return (
    <Modal title="Generate Integrated Proposal" onClose={onClose} wide>
      <div className="p-6">
        {phase === 'generating' ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
              <I.Sparkles width={28} height={28} className="text-blue-500 spinner" />
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">Nexus AI is generating your proposal…</p>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mb-2"><div className="bg-blue-500 h-2 rounded-full transition-all duration-150" style={{ width: `${progress}%` }} /></div>
            <p className="text-xs text-slate-400">{progress < 40 ? 'Analyzing Amazon financials & market data…' : progress < 70 ? 'Modeling bundle impact & competitive positioning…' : 'Assembling executive summary & term sheet…'}</p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <I.Check width={16} height={16} className="text-green-600" /><span className="text-sm font-medium text-green-700 dark:text-green-400">Proposal generated — 8 slides, 3 appendices</span>
            </div>
            <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-5 text-white">
                <div className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">Confidential — For Discussion Purposes Only</div>
                <h3 className="text-xl font-bold">Amazon.com — Integrated Banking Proposal</h3>
                <p className="text-sm opacity-80 mt-1">$5B Revolving Credit Facility + Treasury + Merchant Services + FX</p>
              </div>
              <div className="p-5 space-y-4">
                {[
                  { n:'1', t:'Executive Summary', d:'$33.6M total relationship revenue · 82% uplift vs credit-only · 23% higher win probability' },
                  { n:'2', t:'Credit Facility Terms', d:'$5B, 5-Year Revolver · SOFR + 63bps · 28bp commitment fee · AA- covenants' },
                  { n:'3', t:'Treasury Management Solution', d:'Consolidated TMS · $2.1M annual savings returned to Amazon · 8-month payback' },
                  { n:'4', t:'Merchant Services Bundle', d:'Amazon Pay end-to-end processing · 97.8% auth rate · $22.7M annual savings' },
                  { n:'5', t:'FX & Hedging Program', d:'$10B+ international revenue coverage · Structured risk management' },
                  { n:'6', t:'Bundled Economics', d:'Net-net client savings: $4.2M vs market rates — compelling value story' },
                ].map(s => (
                  <div key={s.n} className="flex gap-3">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-400 flex-shrink-0">{s.n}</div>
                    <div><p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{s.t}</p><p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"><I.FileText width={15} height={15} />Open in Docs</button>
              <button className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"><I.Mail width={15} height={15} />Email to Team</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

// ── EMAIL MODAL ────────────────────────────────────────────────────────────
const EmailModal = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const email = `Subject: Amazon Treasury & Banking Relationship — Q2 Discussion\n\nHi Andy,\n\nThank you for connecting earlier this week. Following our conversation and Amazon's strong Q1 results (congrats on AWS +28%), I wanted to share some initial thoughts on how we can support Amazon's evolving capital needs heading into the back half of 2026.\n\nA few items I'd like to explore with you:\n\n1. Credit Facility — We've prepared indicative terms for an upsized $5B revolving facility (from the current $3B), reflecting Amazon's expanded CAPEX program. Our pricing is competitive at SOFR + 63bps with a 28bp commitment fee.\n\n2. Treasury Consolidation — Our analysis suggests Amazon could save $2.1M annually by consolidating cash management with us. Given your 14 banking relationships, we see meaningful efficiency opportunities.\n\n3. Integrated Economics — When combining credit + treasury + payments, we can offer bundled pricing that delivers $4.2M in annual savings vs. market rates — a meaningful value-add vs. standalone providers.\n\nI'd love to set up 30 minutes this week or next to walk through a brief deck. Would Tuesday at 3pm or Thursday at 11am work for you?\n\nBest regards,\nSarah Chen\nManaging Director, Relationship Management`;
  const copy = () => { navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <Modal title="Draft Client Email" onClose={onClose} wide>
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
          <I.Sparkles width={15} height={15} className="text-blue-500" /><span className="text-sm text-blue-700 dark:text-blue-400">AI-drafted · Edit before sending · Personalized to Andy Zhang's communication style</span>
        </div>
        <pre className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl p-5 whitespace-pre-wrap leading-relaxed font-sans" style={{ maxHeight: 340, overflowY: 'auto' }}>{email}</pre>
        <div className="flex gap-2">
          <button onClick={copy} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
            {copied ? <><I.Check width={15} height={15} />Copied!</> : <><I.Copy width={15} height={15} />Copy to Clipboard</>}
          </button>
          <button className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"><I.Mail width={15} height={15} />Open in Outlook</button>
        </div>
      </div>
    </Modal>
  );
};

// ── SIMULATE MODAL ─────────────────────────────────────────────────────────
const SimulateModal = ({ onClose }) => {
  const [credit, setCredit] = useState(true);
  const [treasury, setTreasury] = useState(true);
  const [merchant, setMerchant] = useState(true);
  const [fx, setFx] = useState(false);
  const total = (credit ? 18.5 : 0) + (treasury ? 4.2 : 0) + (merchant ? 8.1 : 0) + (fx ? 2.8 : 0);
  const winProb = 45 + (credit ? 8 : 0) + (treasury ? 7 : 0) + (merchant ? 8 : 0) + (fx ? 5 : 0);
  const Toggle = ({ val, set, label, rev }) => (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
      <div><p className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</p><p className="text-xs text-slate-500">{rev}</p></div>
      <button onClick={() => set(!val)} className={`w-11 h-6 rounded-full transition-colors relative ${val ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-600'}`}>
        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${val ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  );
  return (
    <Modal title="Simulate Bundle Impact" onClose={onClose}>
      <div className="p-6 space-y-5">
        <div className="space-y-1">
          <Toggle val={credit}   set={setCredit}   label="Revolving Credit Facility" rev="$18.5M annual revenue" />
          <Toggle val={treasury} set={setTreasury} label="Treasury Management (TMS)"  rev="$4.2M annual fees" />
          <Toggle val={merchant} set={setMerchant} label="Merchant Services / Amazon Pay" rev="$8.1M annual revenue" />
          <Toggle val={fx}       set={setFx}       label="FX & Interest Rate Hedging"  rev="$2.8M annual fees" />
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 text-white text-center">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-2">Projected Total Revenue</p>
          <p className="text-4xl font-bold">${total.toFixed(1)}M</p>
          <p className="text-sm opacity-75 mt-1">per year across selected products</p>
          <div className="mt-4 pt-4 border-t border-white/20 flex justify-around">
            <div><p className="text-2xl font-bold">{winProb}%</p><p className="text-xs opacity-70 mt-0.5">Win Probability</p></div>
            <div><p className="text-2xl font-bold">${(total * 0.125).toFixed(1)}M</p><p className="text-xs opacity-70 mt-0.5">Client Savings</p></div>
          </div>
        </div>
        <button onClick={onClose} className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors">Use This Bundle in Proposal</button>
      </div>
    </Modal>
  );
};

// ── TOP NAV ────────────────────────────────────────────────────────────────
const TopNav = ({ role, setRole, dark, toggleDark, setView, onNotifClick, notifCount }) => {
  const cfg = ROLE_CONFIGS[role];
  const roles = Object.keys(ROLE_CONFIGS);
  const [roleOpen, setRoleOpen] = useState(false);
  return (
    <nav className="glass sticky top-0 z-40 flex items-center justify-between px-4 h-14 border-b border-slate-200/60 dark:border-slate-700/60">
      <div className="flex items-center gap-3">
        <button onClick={() => setView('home')} className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-sm">
            <I.Sparkles width={16} height={16} className="text-white" />
          </div>
          <span className="font-bold text-base text-slate-900 dark:text-slate-100 tracking-tight">Nexus</span>
        </button>
        <span className="hidden sm:inline text-xs text-slate-400 dark:text-slate-500 font-medium border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-full">Banking Intelligence</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <button onClick={() => setRoleOpen(o => !o)} className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold ${cfg.colorClass} transition-all`}>
            <span>{cfg.shortLabel}</span><I.ChevronDown width={13} height={13} />
          </button>
          {roleOpen && (
            <div className="absolute right-0 top-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg overflow-hidden z-50 min-w-48 animate-slide-up">
              {roles.map(r => (
                <button key={r} onClick={() => { setRole(r); setRoleOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 ${r === role ? 'font-semibold text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>
                  {r === role && <I.Check width={13} height={13} />}{ROLE_CONFIGS[r].label}
                </button>
              ))}
            </div>
          )}
        </div>
        <button onClick={onNotifClick} className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
          <I.Bell width={18} height={18} />
          {notifCount > 0 && <span className="badge-bounce absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{notifCount}</span>}
        </button>
        <button onClick={toggleDark} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
          {dark ? <I.Sun width={18} height={18} /> : <I.Moon width={18} height={18} />}
        </button>
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: avatarColor(cfg.avatar) }}>{cfg.avatar}</div>
      </div>
    </nav>
  );
};

// ── SIDEBAR ────────────────────────────────────────────────────────────────
const Sidebar = ({ view, setView }) => {
  const items = [
    { id:'home',        label:'Home',         icon: I.Sparkles  },
    { id:'client360',   label:'Client 360',   icon: I.Building  },
    { id:'opportunity', label:'Opportunities',icon: I.TrendingUp },
    { id:'pipeline',    label:'Pipeline',     icon: I.BarChart2 },
    { id:'calendar',    label:'Calendar',     icon: I.Calendar  },
  ];
  return (
    <aside className="hidden md:flex flex-col w-52 flex-shrink-0 border-r border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 pt-3 pb-6">
      <div className="space-y-0.5 px-2">
        {items.map(it => {
          const active = view === it.id;
          return (
            <button key={it.id} onClick={() => setView(it.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${active ? 'nav-active' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <it.icon width={17} height={17} /><span>{it.label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-auto px-4">
        <div className="bg-gradient-to-br from-blue-600/90 to-blue-800/90 rounded-2xl p-4 text-white">
          <p className="text-xs font-semibold opacity-70 mb-1">Active Deal</p>
          <p className="text-sm font-bold">Amazon $5B RCF</p>
          <p className="text-xs opacity-70 mt-1">Closes Jul 30 · 68% prob</p>
          <div className="mt-3 bg-white/20 rounded-full h-1.5"><div className="bg-white rounded-full h-1.5" style={{ width:'68%' }} /></div>
        </div>
      </div>
    </aside>
  );
};

// ── PROACTIVE WIDGET CARD ──────────────────────────────────────────────────
const WidgetCard = ({ w, onAction, idx }) => {
  const [dismissed, setDismissed] = useState(false);
  const IconComp = iconForWidget(w.icon);
  if (dismissed) return null;
  return (
    <div className={`animate-widget-in widget-delay-${idx} priority-${w.priority} bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700/60 p-4 card-hover`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: w.badgeHex + '18' }}>
            <IconComp width={14} height={14} style={{ color: w.badgeHex }} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md" style={{ background: w.badgeHex + '18', color: w.badgeHex }}>{w.badge}</span>
        </div>
        <button onClick={() => setDismissed(true)} className="text-slate-300 hover:text-slate-500 dark:hover:text-slate-400 transition-colors flex-shrink-0">
          <I.X width={14} height={14} />
        </button>
      </div>
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1 leading-snug">{w.title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{w.desc}</p>
      <button onClick={() => onAction(w.target)} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 group">
        {w.action}<I.ChevronRight width={13} height={13} className="group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
};

// ── COPILOT BAR ────────────────────────────────────────────────────────────
const CopilotBar = ({ role, onSubmit, loading }) => {
  const cfg = ROLE_CONFIGS[role];
  const [q, setQ] = useState('');
  const submit = () => { if (q.trim()) { onSubmit(q); setQ(''); } };
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className={`copilot-glow flex items-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-2xl px-5 py-3.5 shadow-sm`}>
        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
          <I.Sparkles width={13} height={13} className="text-white" />
        </div>
        <input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder={cfg.placeholder}
          className="flex-1 text-sm bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none" />
        {loading ? (
          <div className="flex gap-1 items-center px-1"><span className="ai-dot"/><span className="ai-dot"/><span className="ai-dot"/></div>
        ) : (
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"><I.Mic width={16} height={16} /></button>
            <button onClick={submit} className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"><I.Search width={16} height={16} /></button>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 mt-3 justify-center">
        {cfg.suggestions.map((s, i) => (
          <button key={i} onClick={() => onSubmit(s)} className="chip text-xs px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-slate-600 dark:text-slate-400 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-400 shadow-sm">{s}</button>
        ))}
      </div>
    </div>
  );
};

// ── COPILOT RESPONSE CARDS ─────────────────────────────────────────────────
const CopilotResponse = ({ resp, onNavigate, setModal }) => {
  if (!resp) return null;
  const colorMap = { blue: '#3b82f6', green: '#10b981', amber: '#f59e0b', red: '#ef4444' };
  return (
    <div className="w-full max-w-2xl mx-auto mt-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center"><I.Sparkles width={12} height={12} className="text-white" /></div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{resp.summary}</p>
        <span className="ml-auto text-xs text-slate-400 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-full">{resp.confidence}% confidence</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {resp.cards.map((c, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-4 card-hover" style={{ borderTop: `3px solid ${colorMap[c.color]}` }}>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-xl">{c.icon}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{c.label}</span>
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">{c.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{c.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {c.actions.map((a, j) => (
                <button key={j} onClick={() => {
                  if (a.includes('Opportunity') || a.includes('View Intel')) onNavigate('opportunity');
                  else if (a.includes('Client') || a.includes('Pipeline')) onNavigate('client360');
                  else if (a.includes('Proposal')) setModal('proposal');
                  else if (a.includes('Simulate') || a.includes('Bundle')) setModal('simulate');
                  else if (a.includes('Email')) setModal('email');
                  else onNavigate('opportunity');
                }}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-colors ${j === 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>{a}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Recommended Next Actions</p>
        <div className="space-y-2">
          {resp.nextActions.map((a, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">{i+1}</span></div>
              <p className="text-sm text-slate-700 dark:text-slate-300">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── VIEW MODE TOGGLE ───────────────────────────────────────────────────────
const ViewToggle = ({ mode, setMode }) => (
  <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-1 gap-1">
    {[['today', '📅 Today'], ['feed', '⚡ Feed']].map(([id, label]) => (
      <button key={id} onClick={() => { setMode(id); localStorage.setItem('nexus_view_mode', id); }}
        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${mode === id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}>
        {label}
      </button>
    ))}
  </div>
);

// ── TODAY VIEW ─────────────────────────────────────────────────────────────
const TodayView = ({ role, setView, setModal, resp, loading, onSubmit }) => {
  const cfg = ROLE_CONFIGS[role];
  const briefing = AI_BRIEFING[role];
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const scheduleTypeColor = { internal: '#3b82f6', client: '#10b981', market: '#f59e0b' };

  const handleAction = (target) => {
    if (target === 'warroom' || target === 'simulate') setModal(target);
    else if (target === 'proposal') setModal('proposal');
    else if (target === 'email') setModal('email');
    else if (target === 'opportunity') setView('opportunity');
    else setView('client360');
  };

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* ── Main Column ── */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-2xl mx-auto space-y-6">

          {/* Header */}
          <div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">{dateStr}</p>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{greeting}, {cfg.name.split(' ')[0]}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{cfg.subtitle}</p>
          </div>

          {/* AI Briefing Card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <I.Sparkles width={15} height={15} className="text-blue-200" />
              <span className="text-xs font-bold uppercase tracking-widest text-blue-200">Nexus Daily Briefing</span>
            </div>
            <p className="text-base font-bold mb-2">{briefing.headline}</p>
            <p className="text-sm text-blue-100 leading-relaxed mb-4">{briefing.body}</p>
            <div className="flex flex-wrap gap-2">
              {briefing.actions.map((a, i) => (
                <button key={i} onClick={() => handleAction(briefing.actionTargets[i])}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${i === 0 ? 'bg-white text-blue-700 hover:bg-blue-50' : 'bg-white/15 text-white hover:bg-white/25'}`}>
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Priority Actions */}
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Priority Actions</p>
            <div className="space-y-2">
              {(WIDGETS[role] || []).filter(w => w.priority === 'high' || w.priority === 'medium').slice(0, 3).map((w, i) => (
                <div key={w.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group cursor-pointer" onClick={() => handleAction(w.target)}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5" style={{ background: w.badgeHex + '18', color: w.badgeHex }}>{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug">{w.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{w.desc}</p>
                  </div>
                  <I.ChevronRight width={14} height={14} className="text-slate-300 group-hover:text-blue-500 transition-colors mt-1 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Copilot Bar */}
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Ask Nexus</p>
            <CopilotBar role={role} onSubmit={onSubmit} loading={loading} />
          </div>

          {/* Copilot Response */}
          {loading && (
            <div className="animate-fade-in space-y-3">
              <div className="h-5 shimmer rounded-lg w-2/3" />
              <div className="grid grid-cols-3 gap-3"><div className="h-36 shimmer rounded-xl"/><div className="h-36 shimmer rounded-xl"/><div className="h-36 shimmer rounded-xl"/></div>
            </div>
          )}
          <CopilotResponse resp={resp} onNavigate={setView} setModal={setModal} />
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div className="hidden lg:flex flex-col w-72 flex-shrink-0 border-l border-slate-200 dark:border-slate-700/60 bg-white/50 dark:bg-slate-900/30 overflow-y-auto px-4 py-5 gap-6">

        {/* Today's Schedule */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Today's Schedule</p>
          <div className="space-y-1">
            {DAILY_SCHEDULE.map((s, i) => (
              <div key={i} className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors ${!s.done ? 'bg-blue-50 dark:bg-blue-900/20' : 'opacity-50'}`}>
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full mt-1.5" style={{ background: s.done ? '#94a3b8' : scheduleTypeColor[s.type] }} />
                </div>
                <div className="min-w-0">
                  <p className={`text-xs font-semibold ${s.done ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>{s.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{s.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Signals */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Client Signals</p>
          <div className="space-y-2">
            {CLIENT_SIGNALS.map((c, i) => (
              <button key={i} onClick={() => setView('client360')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0" style={{ background: c.logoColor }}>{c.logo}</div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{c.name}</p>
                  <p className={`text-[11px] mt-0.5 ${c.signal === 'up' ? 'val-up' : c.signal === 'down' ? 'val-down' : 'text-slate-400'}`}>{c.label}</p>
                </div>
                <span className="text-[11px] font-bold text-slate-400">{c.score}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Clients quick launch */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Quick Access</p>
          <div className="grid grid-cols-2 gap-2">
            {RECENT_CLIENTS.map(c => (
              <button key={c.id} onClick={() => setView('client360')} className="card-hover bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-3 text-left">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold mb-2" style={{ background: c.logoColor }}>{c.logo}</div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">{c.name}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{c.rating}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── FEED VIEW ──────────────────────────────────────────────────────────────
const FeedView = ({ role, setView, setModal, resp, loading, onSubmit }) => {
  const feedItems = FEED_ITEMS_BY_ROLE[role] || [];

  const handleAction = (target) => {
    if (target === 'warroom' || target === 'simulate') setModal(target);
    else if (target === 'proposal') setModal('proposal');
    else if (target === 'email') setModal('email');
    else if (target === 'opportunity') setView('opportunity');
    else setView('client360');
  };

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* ── Feed Column ── */}
      <div className="flex-1 overflow-y-auto px-6 py-5">
        <div className="max-w-xl mx-auto space-y-4">

          {/* Slim Copilot */}
          <CopilotBar role={role} onSubmit={onSubmit} loading={loading} />
          {loading && (
            <div className="animate-fade-in space-y-3 mt-2">
              <div className="h-5 shimmer rounded-lg w-2/3" />
              <div className="grid grid-cols-2 gap-3"><div className="h-32 shimmer rounded-xl"/><div className="h-32 shimmer rounded-xl"/></div>
            </div>
          )}
          {resp && <CopilotResponse resp={resp} onNavigate={setView} setModal={setModal} />}

          {!resp && !loading && (
            <>
              <div className="flex items-center gap-2 pt-2">
                <span className="live-dot w-2 h-2 rounded-full bg-green-500 inline-block" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Intelligence Feed · Live</p>
                <span className="ml-auto text-xs text-slate-400">{feedItems.length} items</span>
              </div>
              {feedItems.map((item, i) => (
                <div key={item.id} className={`animate-slide-up bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 priority-${item.priority} card-hover`} style={{ animationDelay: `${i * 0.06}s` }}>
                  <div className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0 mt-0.5">{item.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md" style={{ background: item.badgeHex + '18', color: item.badgeHex }}>{item.badge}</span>
                        <span className="text-[11px] text-slate-400">{item.time}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug mb-1">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{item.body}</p>
                      <button onClick={() => handleAction(item.target)} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 group">
                        {item.action}<I.ChevronRight width={12} height={12} className="group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div className="hidden lg:flex flex-col w-64 flex-shrink-0 border-l border-slate-200 dark:border-slate-700/60 bg-white/50 dark:bg-slate-900/30 overflow-y-auto px-4 py-5 gap-6">

        {/* Pinned */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Pinned</p>
          <div className="space-y-2">
            {PINNED_ITEMS.map((p, i) => (
              <button key={i} onClick={() => handleAction(p.target)} className="w-full text-left p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl hover:border-blue-300 dark:hover:border-blue-700 transition-colors group">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">{p.label}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{p.sublabel}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Recently Viewed */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Recently Viewed</p>
          <div className="space-y-1">
            {[['Amazon 360', '1h ago', 'client360'], ['MSFT Treasury', 'Yesterday', 'client360'], ['$5B RCF Opp', '2d ago', 'opportunity']].map(([l, t, target]) => (
              <button key={l} onClick={() => setView(target)} className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="text-xs text-slate-600 dark:text-slate-400">{l}</span>
                <span className="text-[11px] text-slate-400">{t}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Team Activity */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Team Activity</p>
          <div className="space-y-3">
            {TEAM_ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0" style={{ background: avatarColor(a.avatar) }}>{a.avatar}</div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-700 dark:text-slate-300"><span className="font-semibold">{a.author.split(' ')[0]}</span> {a.action}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── HOME VIEW (shell with toggle) ──────────────────────────────────────────
const HomeView = ({ role, setView, setModal }) => {
  const [viewMode, setViewMode] = useState(() => localStorage.getItem('nexus_view_mode') || 'today');
  const [resp, setResp] = useState(null);
  const [loading, setLoading] = useState(false);

  // Reset copilot response when switching modes
  const handleSetMode = (m) => { setViewMode(m); setResp(null); };

  const handleSubmit = (q) => {
    setLoading(true); setResp(null);
    setTimeout(() => { setLoading(false); setResp(getCopilotResponse(q)); }, 1400);
  };

  const sharedProps = { role, setView, setModal, resp, loading, onSubmit: handleSubmit };

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      {/* Persistent toggle bar */}
      <div className="flex items-center justify-between px-6 py-2.5 border-b border-slate-200 dark:border-slate-700/60 bg-white/80 dark:bg-slate-900/80 backdrop-blur flex-shrink-0">
        <ViewToggle mode={viewMode} setMode={handleSetMode} />
        <p className="text-xs text-slate-400 hidden sm:block">
          {viewMode === 'today' ? 'Structured daily briefing with schedule & priorities' : 'Live intelligence stream sorted by urgency'}
        </p>
      </div>
      {viewMode === 'today' ? <TodayView {...sharedProps} /> : <FeedView {...sharedProps} />}
    </div>
  );
};

// ── CLIENT 360 VIEW ────────────────────────────────────────────────────────
const Client360View = ({ dark, setView, setModal }) => {
  const c = CLIENT_AMAZON;
  const [tab, setTab] = useState('overview');
  const tabs = ['overview','financials','payments','opportunities','insights','team'];
  const sentimentColor = { positive:'text-green-600 dark:text-green-400', neutral:'text-slate-500', alert:'text-amber-600 dark:text-amber-400', negative:'text-red-500' };
  const sentimentIcon = { positive:'📈', neutral:'📋', alert:'⚠️', negative:'📉' };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white px-6 py-6">
        <button onClick={() => setView('home')} className="flex items-center gap-1.5 text-white/60 hover:text-white text-xs mb-4 transition-colors"><I.ArrowLeft width={14} height={14} />Back</button>
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-bold shadow-lg flex-shrink-0" style={{ background: c.logoColor }}>AMZ</div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-xl font-bold">{c.name}</h1>
              <span className="text-xs font-semibold bg-white/10 px-2 py-0.5 rounded-full">{c.creditRating}</span>
              <span className="text-xs font-semibold bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">{c.relationship}</span>
            </div>
            <p className="text-sm text-white/60">{c.industry} · {c.hq} · Client since {c.since}</p>
          </div>
          <div className="hidden sm:flex items-center gap-3 ml-auto">
            <button onClick={() => setModal('email')} className="flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-semibold transition-colors"><I.Mail width={13} height={13} />Draft Email</button>
            <button onClick={() => setModal('warroom')} className="flex items-center gap-2 px-3 py-1.5 bg-blue-500 hover:bg-blue-400 rounded-xl text-xs font-semibold transition-colors"><I.Users width={13} height={13} />War Room</button>
          </div>
        </div>
        <div className="flex gap-6 mt-5 flex-wrap">
          {[['Revenue', c.financials.revenue, c.financials.revenueGrowth, true], ['Market Cap', c.financials.marketCap, null, false], ['Wallet Share', c.treasury.walletShare, null, false], ['Pay Volume', c.payments.annualVolume, '/yr', false]].map(([l,v,s,up]) => (
            <div key={l}><p className="text-xs text-white/50 mb-0.5">{l}</p><p className="text-lg font-bold">{v}{s && <span className={`ml-1.5 text-xs font-semibold ${up ? 'text-green-400' : 'text-white/60'}`}>{s}</span>}</p></div>
          ))}
        </div>
      </div>
      <div className="sticky top-14 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-shrink-0 px-4 py-3 text-sm font-medium capitalize transition-colors ${tab === t ? 'tab-active text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}>{t}
            </button>
          ))}
        </div>
      </div>
      <div className="px-6 py-6 max-w-5xl">
        {tab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Key Financials</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[['Revenue','$574B','+12.3% YoY',true],['EBITDA','$82.7B','14.4% margin',false],['Net Income','$30.4B',null,false],['Total Debt','$67.1B','0.81x / EBITDA',false],['Cash','$86.8B',null,false],['Market Cap','$1.94T',null,false]].map(([l,v,s,up]) => (
                    <div key={l} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                      <p className="text-xs text-slate-400 mb-1">{l}</p>
                      <p className="text-base font-bold text-slate-900 dark:text-slate-100">{v}</p>
                      {s && <p className={`text-xs mt-0.5 font-medium ${up ? 'val-up' : 'text-slate-400'}`}>{s}</p>}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Recent Activity</p>
                <div className="space-y-3">
                  {c.activity.map((a, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-base mt-0.5">{sentimentIcon[a.sentiment]}</span>
                      <div><p className={`text-sm font-medium ${sentimentColor[a.sentiment]}`}>{a.title}</p><p className="text-xs text-slate-400 mt-0.5">{a.date}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Key Contacts</p>
                <div className="space-y-3">
                  {c.contacts.map((ct, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <Avatar initials={ct.avatar} color={avatarColor(ct.avatar)} size={36} />
                        <StatusDot status={ct.status} />
                      </div>
                      <div className="min-w-0"><p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{ct.name}</p><p className="text-xs text-slate-400 truncate">{ct.title}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Treasury Overview</p>
                {[['Daily Cash Position','$12.4B'],['Liquidity Buffer','$86.8B'],['Banking Relationships','14'],['Cash Conv. Cycle','28 days']].map(([l,v]) => (
                  <div key={l} className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700 last:border-0 text-sm">
                    <span className="text-slate-500 dark:text-slate-400">{l}</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab === 'financials' && (
          <div className="space-y-5">
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">Revenue Trend (TTM)</p>
              <p className="text-xs text-slate-400 mb-4">Total revenue vs AWS segment · $B</p>
              <LineChart data={{ labels: c.revenue.labels, datasets:[{ label:'Total Revenue', values: c.revenue.total, color:'#3b82f6', fill:true },{ label:'AWS', values: c.revenue.aws, color:'#10b981', fill:false }] }} height={200} dark={dark} />
            </div>
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">Free Cash Flow</p>
              <p className="text-xs text-slate-400 mb-4">Quarterly FCF · $B · Striped = estimate</p>
              <BarChart data={{ labels: c.cashFlow.labels, values: c.cashFlow.free }} height={180} dark={dark} />
            </div>
          </div>
        )}
        {tab === 'payments' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[['Annual Volume','$28.4B',null],['Monthly Volume','$2.37B',null],['Auth Rate','96.9%','⚠️ Below 97.5% benchmark'],['Chargeback Rate','0.08%','✅ Well below 1% threshold']].map(([l,v,s]) => (
                <div key={l} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-4">
                  <p className="text-xs text-slate-400 mb-1">{l}</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-slate-100">{v}</p>
                  {s && <p className="text-xs text-slate-500 mt-1">{s}</p>}
                </div>
              ))}
            </div>
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">Monthly Payment Volume</p>
              <p className="text-xs text-slate-400 mb-4">Processed volume · $B · seasonality peaks in Nov–Dec</p>
              <BarChart data={{ labels: c.paymentVol.labels, values: c.paymentVol.volume }} height={180} dark={dark} />
            </div>
          </div>
        )}
        {tab === 'opportunities' && (
          <div className="space-y-4">
            {OPPORTUNITIES.map(opp => (
              <div key={opp.id} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5 card-hover" onClick={() => setView('opportunity')}>
                <div className="flex items-start gap-4">
                  <ScoreRing score={opp.fitScore} size={80} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{opp.title}</h3>
                      <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-semibold px-2 py-0.5 rounded-full">{opp.stage}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">{opp.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span><span className="text-slate-400 text-xs">Size </span><span className="font-bold text-slate-900 dark:text-slate-100">{opp.size}</span></span>
                      <span><span className="text-slate-400 text-xs">Revenue </span><span className="font-bold val-up">{opp.revenue}</span></span>
                      <span><span className="text-slate-400 text-xs">Close </span><span className="font-semibold text-slate-700 dark:text-slate-300">{opp.closingDate}</span></span>
                      <span><span className="text-slate-400 text-xs">Probability </span><span className="font-bold text-slate-900 dark:text-slate-100">{opp.probability}%</span></span>
                    </div>
                  </div>
                  <button className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors flex-shrink-0"><I.ChevronRight width={13} height={13} />View</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === 'insights' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border border-blue-200 dark:border-blue-800 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3"><I.Sparkles width={16} height={16} className="text-blue-500" /><p className="text-sm font-bold text-blue-700 dark:text-blue-400">Nexus AI Summary</p></div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">Amazon represents a $33.6M total revenue opportunity across credit, treasury, merchant services, and FX. The Q2 free cash flow dip creates an immediate treasury pitch window. Bundling the $5B credit renewal with an integrated platform increases win probability by 23% vs. credit-only. Recommend initiating bundled proposal within the next 2 weeks before Goldman solidifies their position.</p>
            </div>
            {[{ icon:'📊', title:'Credit Capacity', txt:'Debt/EBITDA of 0.81x vs 1.24x peer median — Amazon has $12B+ of additional borrowing capacity at current leverage.' },{ icon:'💧', title:'FCF Seasonality Pattern', txt:'Free cash flow drops 58% every Q2 due to working capital build-up from Prime Day inventory. Recurring annual opportunity to pitch liquidity solutions.' },{ icon:'🌍', title:'FX Exposure Growing', txt:'International revenue now 38% of total (~$218B). AWS international growing faster than domestic — FX hedging urgency increasing quarterly.' }].map((ins, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
                <div className="flex gap-3"><span className="text-2xl">{ins.icon}</span><div><p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">{ins.title}</p><p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{ins.txt}</p></div></div>
              </div>
            ))}
          </div>
        )}
        {tab === 'team' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {OPPORTUNITIES[0].team.map((m, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5 flex items-center gap-4">
                <div className="relative flex-shrink-0">
                  <Avatar initials={m.avatar} color={avatarColor(m.avatar)} size={48} />
                  <span className="absolute bottom-0 right-0"><StatusDot status={m.status} /></span>
                </div>
                <div><p className="text-sm font-bold text-slate-900 dark:text-slate-100">{m.name}</p><p className="text-xs text-slate-400 mt-0.5">{m.role}</p></div>
                <button onClick={() => setModal('warroom')} className="ml-auto text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">Message</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ── OPPORTUNITY VIEW ───────────────────────────────────────────────────────
const OpportunityView = ({ setView, setModal }) => {
  const opp = OPPORTUNITIES[0];
  const [tab, setTab] = useState('overview');
  const tabs = ['overview','cross-sell','ai-insights','questions','team'];
  const colorMap = { blue:'#3b82f6', green:'#10b981', amber:'#f59e0b', purple:'#8b5cf6' };
  const fitColors = [null,'#ef4444','#f59e0b','#10b981'];
  const fitColor = (f) => f >= 85 ? '#10b981' : f >= 65 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 text-white px-6 py-6">
        <button onClick={() => setView('client360')} className="flex items-center gap-1.5 text-white/60 hover:text-white text-xs mb-4 transition-colors"><I.ArrowLeft width={14} height={14} />Back to Amazon 360</button>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0"><I.TrendingUp width={22} height={22} className="text-blue-300" /></div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-500/20 px-2 py-0.5 rounded-full">{opp.type}</span>
              <span className="text-xs font-bold uppercase tracking-wider text-green-300 bg-green-500/20 px-2 py-0.5 rounded-full">{opp.stage}</span>
            </div>
            <h1 className="text-xl font-bold mb-1">{opp.title}</h1>
            <p className="text-sm text-white/60">{opp.size} · {opp.tenor} · Closes {opp.closingDate}</p>
          </div>
          <div className="flex-shrink-0 text-center">
            <ScoreRing score={opp.fitScore} size={80} />
            <p className="text-xs text-white/60 mt-1">Fit Score</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-6 mt-5">
          {[['Projected Revenue', opp.revenue], ['Win Probability', `${opp.probability}%`], ['Tenor', opp.tenor], ['Pricing', opp.terms.pricing]].map(([l,v]) => (
            <div key={l}><p className="text-xs text-white/50 mb-0.5">{l}</p><p className="text-base font-bold">{v}</p></div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          <button onClick={() => setModal('proposal')} className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-400 rounded-xl text-sm font-semibold transition-colors"><I.FileText width={15} height={15} />Generate Proposal</button>
          <button onClick={() => setModal('simulate')} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-semibold transition-colors"><I.Zap width={15} height={15} />Simulate Bundle</button>
          <button onClick={() => setModal('email')} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-semibold transition-colors"><I.Mail width={15} height={15} />Draft Email</button>
          <button onClick={() => setModal('warroom')} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-semibold transition-colors"><I.Users width={15} height={15} />Open War Room</button>
        </div>
      </div>
      <div className="sticky top-14 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-shrink-0 px-4 py-3 text-sm font-medium capitalize transition-colors ${tab === t ? 'tab-active text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}>{t.replace('-',' ')}
            </button>
          ))}
        </div>
      </div>
      <div className="px-6 py-6 max-w-4xl">
        {tab === 'overview' && (
          <div className="space-y-5">
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Description</p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{opp.description}</p>
            </div>
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Indicative Terms</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {Object.entries(opp.terms).map(([k,v]) => (
                  <div key={k} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                    <p className="text-xs text-slate-400 capitalize mb-1">{k}</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{v}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Win Probability</p>
                <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">{opp.probability}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3"><div className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all" style={{ width:`${opp.probability}%` }} /></div>
              <p className="text-xs text-slate-400 mt-2">Bundling credit + treasury + merchant increases to ~{opp.probability + 20}%</p>
            </div>
          </div>
        )}
        {tab === 'cross-sell' && (
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 flex items-start gap-3">
              <I.Sparkles width={16} height={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-blue-700 dark:text-blue-300">Bundling these products increases total revenue from <strong>{opp.revenue}</strong> to <strong>$33.6M</strong> and win probability from <strong>{opp.probability}%</strong> to <strong>{opp.probability + 20}%</strong>.</p>
            </div>
            {opp.crossSell.map((cs, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{cs.type}</h3>
                      <span className="text-xs font-bold val-up">{cs.value}/yr</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cs.desc}</p>
                  </div>
                  <div className="flex-shrink-0 text-center">
                    <div className="text-2xl font-bold" style={{ color: fitColor(cs.fit) }}>{cs.fit}</div>
                    <div className="text-xs text-slate-400">Fit %</div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => setModal('proposal')} className="text-xs font-semibold px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Add to Proposal</button>
                  <button onClick={() => setModal('warroom')} className="text-xs font-semibold px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Invite Specialist</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === 'ai-insights' && (
          <div className="space-y-4">
            {opp.aiInsights.map((ins, i) => (
              <div key={i} className="ai-bubble rounded-2xl p-5 animate-slide-up" style={{ animationDelay: `${i*0.08}s` }}>
                <div className="flex gap-3">
                  <span className="text-xl flex-shrink-0">{ins.icon}</span>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5 capitalize">{ins.type}</p><p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{ins.text}</p></div>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === 'questions' && (
          <div className="space-y-3">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 flex items-start gap-3 mb-5">
              <I.Sparkles width={15} height={15} className="text-blue-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-700 dark:text-blue-300">These discovery questions were generated by Nexus AI based on Amazon's financial profile and deal context. Use them to guide your next client call.</p>
            </div>
            {opp.clientQuestions.map((q, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-4 flex gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-xs font-bold text-blue-600 dark:text-blue-400 flex-shrink-0">{i+1}</div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{q}</p>
              </div>
            ))}
            <button onClick={() => setModal('email')} className="mt-2 flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors w-full justify-center">
              <I.Mail width={15} height={15} />Use in Pre-Call Email Draft
            </button>
          </div>
        )}
        {tab === 'team' && (
          <div className="space-y-3">
            {opp.team.map((m, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 flex items-center gap-4">
                <div className="relative flex-shrink-0">
                  <Avatar initials={m.avatar} color={avatarColor(m.avatar)} size={44} />
                  <span className="absolute -bottom-0.5 -right-0.5"><StatusDot status={m.status} /></span>
                </div>
                <div className="flex-1 min-w-0"><p className="text-sm font-bold text-slate-900 dark:text-slate-100">{m.name}</p><p className="text-xs text-slate-400">{m.role}</p></div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${m.status === 'online' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : m.status === 'away' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}>{m.status}</span>
                <button onClick={() => setModal('warroom')} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors">Message</button>
              </div>
            ))}
            <button onClick={() => setModal('warroom')} className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-semibold transition-colors">
              <I.Users width={16} height={16} />Open Deal War Room
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ── ROOT APP ───────────────────────────────────────────────────────────────
const App = () => {
  const [role, setRole] = useState('rm');
  const [dark, setDark] = useState(false);
  const [view, setView] = useState('home');
  const [modal, setModal] = useState(null);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const handleSetView = (v) => {
    if (v === 'warroom') { setModal('warroom'); return; }
    setView(v);
  };

  const notifCount = (WIDGETS[role] || []).filter(w => w.priority === 'high').length;

  return (
    <div className={`flex flex-col h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100`}>
      <TopNav role={role} setRole={setRole} dark={dark} toggleDark={toggleDark} setView={handleSetView} onNotifClick={() => setView('home')} notifCount={notifCount} />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar view={view} setView={handleSetView} />
        <main className="flex flex-1 min-h-0 overflow-hidden">
          {view === 'home'        && <HomeView        role={role} setView={handleSetView} setModal={setModal} />}
          {view === 'client360'   && <Client360View   dark={dark} setView={handleSetView} setModal={setModal} />}
          {view === 'opportunity' && <OpportunityView setView={handleSetView} setModal={setModal} />}
          {(view === 'pipeline' || view === 'calendar') && (
            <div className="flex-1 flex items-center justify-center text-slate-400 dark:text-slate-500">
              <div className="text-center"><I.BarChart2 width={40} height={40} className="mx-auto mb-3 opacity-30" /><p className="text-sm font-medium capitalize">{view} view coming soon</p></div>
            </div>
          )}
        </main>
      </div>
      {modal === 'warroom'  && <WarRoomModal  onClose={() => setModal(null)} role={role} />}
      {modal === 'proposal' && <ProposalModal onClose={() => setModal(null)} />}
      {modal === 'email'    && <EmailModal    onClose={() => setModal(null)} />}
      {modal === 'simulate' && <SimulateModal onClose={() => setModal(null)} />}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
