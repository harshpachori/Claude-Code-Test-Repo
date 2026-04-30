// data.js — Nexus Banking Intelligence Platform · Mock Data
// Real integration: replace these with API calls to your agentic backend

const ROLE_CONFIGS = {
  rm: {
    label: 'Relationship Manager', shortLabel: 'RM', colorClass: 'role-rm',
    greeting: 'Good morning, Sarah', name: 'Sarah Chen', avatar: 'SC',
    subtitle: '3 high-priority actions · 2 client meetings today',
    placeholder: 'Ask about clients, opportunities, pipeline, market intel...',
    suggestions: ['Show Amazon debt opportunities', 'Prep for Amazon earnings call', 'What cross-sell opportunities this week?', 'Draft outreach email to Andy Zhang'],
  },
  treasury: {
    label: 'Payments/Treasury Specialist', shortLabel: 'Treasury', colorClass: 'role-treasury',
    greeting: 'Good morning, Tom', name: 'Tom Walsh', avatar: 'TW',
    subtitle: 'Amazon TMS opportunity flagged · $4.2M fee potential',
    placeholder: 'Ask about cash positions, TMS, FX exposure, working capital...',
    suggestions: ['Amazon treasury optimization', 'Model working capital bundle', 'FX hedging analysis for Amazon', 'Benchmark TMS ROI vs peers'],
  },
  merchant: {
    label: 'Merchant Services', shortLabel: 'Merchant', colorClass: 'role-merchant',
    greeting: 'Good morning, Mia', name: 'Mia Rodriguez', avatar: 'MR',
    subtitle: 'Auth rate alert on Amazon Pay · Cross-sell via RM debt deal',
    placeholder: 'Ask about merchant volumes, auth rates, processing, chargeback trends...',
    suggestions: ['Amazon Pay volume trends', 'Auth rate improvement analysis', 'Bundle credit + processing proposal', 'Marketplace seller onboarding'],
  },
  ib: {
    label: 'Investment Banking', shortLabel: 'IB', colorClass: 'role-ib',
    greeting: 'Good morning, David', name: 'David Okafor', avatar: 'DO',
    subtitle: 'Amazon M&A signal detected · IG debt market window open',
    placeholder: 'Ask about M&A targets, capital markets, valuations, deal structuring...',
    suggestions: ['Amazon M&A target screen', 'IG bond issuance timing', 'Amazon peer comps', 'Healthcare AI acquisition targets'],
  },
};

const CLIENT_AMAZON = {
  id: 'amazon', name: 'Amazon.com, Inc.', ticker: 'AMZN',
  logoText: 'AMZ', logoColor: '#FF9900',
  industry: 'E-Commerce / Cloud', hq: 'Seattle, WA',
  employees: '1.54M', creditRating: 'AA-', relationship: 'Tier 1 Strategic',
  since: '2008', walletShare: '8.3%',
  financials: {
    revenue: '$574B', revenueGrowth: '+12.3%', ebitda: '$82.7B',
    ebitdaMargin: '14.4%', netIncome: '$30.4B', totalDebt: '$67.1B',
    debtToEbitda: '0.81x', cash: '$86.8B', marketCap: '$1.94T',
  },
  payments: {
    annualVolume: '$28.4B', monthlyVolume: '$2.37B', txnCount: '4.2B / yr',
    avgTicket: '$67.50', chargebackRate: '0.08%', authRate: '96.9%', intlVolume: '38%',
  },
  treasury: {
    dailyCash: '$12.4B', ccc: '28 days', liquidityBuffer: '$86.8B',
    bankingRelationships: 14, hedgingProgram: 'Active FX + IR',
  },
  contacts: [
    { name: 'Andy Zhang',   title: 'VP Corporate Treasury',          avatar: 'AZ', status: 'online'  },
    { name: 'Lisa Park',    title: 'Director, Banking Relations',    avatar: 'LP', status: 'online'  },
    { name: 'Marcus Webb',  title: 'SVP Finance & Accounting',       avatar: 'MW', status: 'away'    },
    { name: 'Priya Sharma', title: 'Head of Merchant Financial Svcs',avatar: 'PS', status: 'offline' },
  ],
  activity: [
    { type: 'news',    date: 'Apr 22', title: 'Amazon Q1\'26 earnings beat — AWS revenue +28% YoY',         sentiment: 'positive' },
    { type: 'meeting', date: 'Apr 18', title: 'Treasury optimization review with Andy Zhang',                sentiment: 'neutral'  },
    { type: 'news',    date: 'Apr 15', title: 'Amazon expands logistics network — $8.2B CAPEX plan',         sentiment: 'positive' },
    { type: 'alert',   date: 'Apr 10', title: 'Credit facility renewal window opens in 90 days',             sentiment: 'alert'    },
    { type: 'news',    date: 'Apr 8',  title: 'Amazon Pay reaches 200M active users globally',               sentiment: 'positive' },
  ],
  cashFlow: {
    labels: ['Q2\'25','Q3\'25','Q4\'25','Q1\'26','Q2\'26E','Q3\'26E'],
    operating: [18.2, 24.6, 31.4, 21.8, 22.1, 26.3],
    free:      [5.8,  9.4,  12.8,  7.6,  5.3,  7.1],
  },
  revenue: {
    labels: ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'],
    total:  [42.5,44.2,47.8,46.3,48.9,51.2,54.6,57.8,72.4,41.2,43.8,46.1],
    aws:    [24.6,25.1,26.2,27.3,28.1,29.4,30.2,31.5,32.8,29.3,30.1,31.4],
  },
  paymentVol: {
    labels: ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'],
    volume: [1.8,1.9,2.1,2.0,2.2,2.3,2.5,2.7,3.8,2.1,2.0,2.2],
  },
};

const OPPORTUNITIES = [
  {
    id: 'opp-001', clientId: 'amazon',
    type: 'Debt Financing', subType: 'Revolving Credit Facility',
    title: 'Amazon $5B Revolving Credit Facility',
    status: 'Active', priority: 'high', stage: 'Proposal',
    fitScore: 92, probability: 68,
    revenue: '$18.5M', size: '$5,000,000,000', tenor: '5-Year',
    closingDate: 'Jul 30, 2026',
    description: 'Amazon\'s $3B revolving credit facility expires in 8 months. They\'ve signaled interest in upsizing to $5B given expanded CAPEX for logistics and AWS data centers. RM Sarah Chen flagged an informal process — 3-week window to submit indicative terms.',
    terms: { pricing: 'SOFR + 65bps', fee: '28bps commitment fee', covenants: 'Net Leverage < 3.0x, Interest Coverage > 4.0x' },
    crossSell: [
      { type: 'Treasury Management', value: '$4.2M',  fit: 87, desc: 'Consolidated TMS replacing 14 fragmented banking relationships. Estimated $2.1M efficiency savings returned to client.' },
      { type: 'Merchant Services',   value: '$8.1M',  fit: 94, desc: 'End-to-end Amazon Pay processing. 8bps rate improvement on $28.4B volume = $22.7M savings for Amazon.' },
      { type: 'FX & Hedging',        value: '$2.8M',  fit: 78, desc: 'Structured FX program covering Amazon\'s 38% international revenue — $10B+ annual exposure.' },
      { type: 'Commercial Cards',    value: '$1.4M',  fit: 71, desc: 'P-card program for Amazon\'s $28B+ annual procurement spend with rebate optimization.' },
    ],
    aiInsights: [
      { type: 'market',      icon: '📊', text: 'Amazon\'s debt/EBITDA of 0.81x is well below peer median of 1.24x — substantial capacity for a $5B facility without rating pressure.' },
      { type: 'timing',      icon: '⏱',  text: 'Q2 is when Amazon\'s treasury reviews banking relationships. Initiating 12 weeks early gives first-mover advantage over Goldman.' },
      { type: 'competitive', icon: '⚔️', text: 'Goldman pre-pitched last week per intel. JPMorgan has incumbency. Differentiate via bundled platform + faster execution timeline.' },
      { type: 'risk',        icon: '⚠️', text: 'AWS growth deceleration risk from cloud competition. Structure with flex covenant provisions for CAPEX-heavy Q3-Q4 seasonality.' },
    ],
    clientQuestions: [
      'What are Amazon\'s primary objectives for this facility — liquidity backstop, acquisition financing, or working capital flexibility?',
      'Is there flexibility on the $5B target, or is that a firm internal budget number?',
      'How is treasury thinking about bank group composition — consolidating or expanding from current 14?',
      'What\'s the timeline pressure — does the new facility need to be in place before the existing one expires or earlier?',
      'Is the treasury team open to exploring integrated pricing across credit + treasury + payments?',
    ],
    team: [
      { name: 'Sarah Chen',    role: 'Relationship Manager', avatar: 'SC', status: 'online'  },
      { name: 'James Park',    role: 'DCM Coverage',         avatar: 'JP', status: 'online'  },
      { name: 'Mia Rodriguez', role: 'Merchant Services',    avatar: 'MR', status: 'away'    },
      { name: 'Tom Walsh',     role: 'Treasury Solutions',   avatar: 'TW', status: 'offline' },
    ],
  },
];

const WIDGETS = {
  rm: [
    { id:'w1', priority:'high',   icon:'alert',     badge:'Urgent',       badgeHex:'#ef4444',
      title:'Amazon Credit Renewal — Action Required',
      desc:'Facility expires in 8 months. Goldman pre-pitched last week. 3-week window to submit indicative terms.',
      action:'View Opportunity', target:'opportunity' },
    { id:'w2', priority:'high',   icon:'trending',  badge:'AI Insight',   badgeHex:'#3b82f6',
      title:'Amazon FCF dip — Liquidity bundle window open',
      desc:'Q2\'26 FCF est. $5.3B vs $12.8B in Q4\'25. Ideal moment to pitch TMS + commercial card bundle. 14% efficiency gain modeled.',
      action:'Build Treasury Bundle', target:'opportunity' },
    { id:'w3', priority:'medium', icon:'calendar',  badge:'Today',        badgeHex:'#10b981',
      title:'Amazon Q1 Earnings Call — 2:30 PM',
      desc:'AWS +28% YoY. 3 talking points pre-loaded. Draft follow-up email to Andy Zhang ready for review.',
      action:'View Prep Brief', target:'client360' },
    { id:'w4', priority:'low',    icon:'users',     badge:'Collaborate',  badgeHex:'#8b5cf6',
      title:'Merchant team flagged $8.1M cross-sell on Amazon Pay',
      desc:'Mia Rodriguez identified payment processing opportunity linked to your credit deal. 94% fit score.',
      action:'Open War Room', target:'warroom' },
  ],
  treasury: [
    { id:'w5', priority:'high',   icon:'dollar',    badge:'Hot Lead',     badgeHex:'#f59e0b',
      title:'Amazon TMS Optimization — $4.2M Opportunity',
      desc:'Amazon\'s TMS is fragmented across 14 banks. Consolidated platform saves $2.1M ops cost + full cash visibility on $86.8B position.',
      action:'Build Proposal', target:'opportunity' },
    { id:'w6', priority:'high',   icon:'trending',  badge:'AI Insight',   badgeHex:'#3b82f6',
      title:'Amazon Q2 FCF dip — Working capital pitch window',
      desc:'FCF drops 58% vs Q4\'25 peak. Commercial card + supply chain finance bundle modeled at $340M optimization potential.',
      action:'View Analysis', target:'client360' },
    { id:'w7', priority:'medium', icon:'activity',  badge:'Market Alert', badgeHex:'#f59e0b',
      title:'Fed hold + forward guidance — FX hedging review',
      desc:'Amazon\'s 38% intl revenue faces rising USD/EUR basis risk. FX hedging review = $2.8M advisory fee opportunity.',
      action:'View FX Analysis', target:'client360' },
  ],
  merchant: [
    { id:'w8', priority:'high',   icon:'link',      badge:'Cross-sell',   badgeHex:'#8b5cf6',
      title:'Amazon Debt Deal → Merchant Entry Point',
      desc:'RM\'s $5B credit deal opens door for Amazon Pay processing. $28.4B annual volume at risk. 94% fit, $8.1M revenue.',
      action:'Collaborate with RM', target:'warroom' },
    { id:'w9', priority:'medium', icon:'trending',  badge:'Growth Signal',badgeHex:'#10b981',
      title:'340K new Amazon Marketplace sellers Q1\'26',
      desc:'Each needs processing, instant settlements, fraud protection. Bundle opportunity: $1.2B+ potential TPV.',
      action:'View Marketplace Analysis', target:'client360' },
    { id:'w10',priority:'medium', icon:'alert',     badge:'Perf Alert',   badgeHex:'#f59e0b',
      title:'Amazon Pay auth rate dipped 0.3% — Pitch routing optimization',
      desc:'97.2% → 96.9% WoW. Below 97.5% benchmark. Root cause: network routing change. Our platform: 97.8%.',
      action:'View Auth Analysis', target:'client360' },
  ],
  ib: [
    { id:'w11',priority:'high',   icon:'trending',  badge:'M&A Intel',    badgeHex:'#8b5cf6',
      title:'Amazon M&A Signal — Healthcare AI Sector',
      desc:'$8.2B CAPEX + AWS healthcare hiring surge suggests acquisition. 3 targets identified: AI diagnostics, Epic competitor, Nuance spinoff.',
      action:'View M&A Brief', target:'opportunity' },
    { id:'w12',priority:'medium', icon:'activity',  badge:'Market Window', badgeHex:'#10b981',
      title:'IG spreads at 6-month tights — Bond issuance window',
      desc:'Amazon AA- ideal for 10/30yr issuance. Estimated $180M savings vs 2025 on a $3B deal.',
      action:'View Market Analysis', target:'client360' },
  ],
};

const WAR_ROOM_MESSAGES = [
  { id:1, author:'Sarah Chen',    avatar:'SC', role:'RM',      time:'9:42 AM',
    text:'Just spoke with Andy Zhang — Amazon is open to an upsized facility. Informal process, 3-week window to submit initial terms. This is our shot.', isAI:false },
  { id:2, author:'James Park',    avatar:'JP', role:'DCM',     time:'9:45 AM',
    text:'On it. Pulling IG revolver comps in the $3–7B range now. Sweet spot for AA- credits today is SOFR + 60–70bps. We can be very competitive.', isAI:false },
  { id:3, author:'Nexus AI',      avatar:'AI', role:'AI',      time:'9:46 AM',
    text:'Market comps: Meta $5B revolver (SOFR+62bps, Nov\'25) · Microsoft $4B (SOFR+58bps, Jan\'26). Amazon leverage profile is closest to Microsoft. Recommend targeting SOFR+63bps, 28bp commitment fee — competitive vs. Goldman while protecting margin.', isAI:true },
  { id:4, author:'Mia Rodriguez', avatar:'MR', role:'Merchant',time:'9:51 AM',
    text:'If we bundle the credit facility with Amazon Pay processing, I can offer guaranteed auth rate improvements to 97.8%. That\'s a tangible $45M revenue lift for Amazon. That\'s our differentiator.', isAI:false },
  { id:5, author:'Tom Walsh',     avatar:'TW', role:'Treasury',time:'9:58 AM',
    text:'Modeled the TMS component — consolidating their cash management saves Amazon $2.1M annually in ops costs. Makes our credit pricing look even more attractive net-net. Should lead with bundled economics.', isAI:false },
  { id:6, author:'Nexus AI',      avatar:'AI', role:'AI',      time:'10:02 AM',
    text:'Bundle Impact: Credit ($18.5M) + Treasury ($4.2M) + Merchant ($8.1M) + FX ($2.8M) = $33.6M total revenue. Client saves $4.2M vs market rates. This bundle has 23% higher win probability vs credit-only based on similar deal patterns.', isAI:true },
  { id:7, author:'Sarah Chen',    avatar:'SC', role:'RM',      time:'10:05 AM',
    text:'Perfect. James — draft term sheet by Thursday EOD. Tom — TMS ROI in 3 slides. Mia — auth rate benchmarking deck. I\'ll coordinate with the client and set up the formal pitch for next week.', isAI:false },
];

const COPILOT_RESPONSES = {
  amazon_debt: {
    summary: 'Amazon $5B Revolving Credit Facility — Strategic Analysis',
    confidence: 92,
    cards: [
      { icon:'💼', label:'Deal Size',           value:'$5.0B',    desc:'Upsizing from $3B driven by CAPEX expansion. Indicative pricing: SOFR + 65bps. Our margin: ~$18.5M annually.', color:'blue',   actions:['View Opportunity','Generate Term Sheet'] },
      { icon:'🔗', label:'Bundle Revenue Lift',  value:'+$15.1M',  desc:'Adding treasury + merchant + FX to credit deal: $33.6M total vs $18.5M credit-only. Win probability +23%.', color:'green',  actions:['Simulate Bundle','Build Proposal'] },
      { icon:'⚔️', label:'Competitive Position', value:'2nd / 3',  desc:'Goldman pre-pitched. JPMorgan has incumbency. Differentiator: integrated platform, bundled economics, faster execution.', color:'amber',  actions:['View Intel','Draft Win Strategy'] },
    ],
    nextActions: [
      'Schedule call with Andy Zhang — 2 open slots this week (Tue 3pm, Thu 11am)',
      'Generate bundled term sheet: credit + treasury + payments integrated pricing',
      'Loop Mia Rodriguez (Merchant) + Tom Walsh (Treasury) into formal pitch',
      'Review Q1\'26 earnings transcript for capital deployment signals',
    ],
  },
  treasury: {
    summary: 'Amazon Treasury Optimization — AI Analysis',
    confidence: 87,
    cards: [
      { icon:'🏦', label:'TMS Opportunity',      value:'$4.2M',    desc:'14 fragmented banking relationships → consolidated platform. Returns $2.1M in efficiency savings to Amazon.', color:'green',  actions:['Build TMS Proposal','Model ROI'] },
      { icon:'💧', label:'Working Capital Gap',   value:'$340M',    desc:'Supply chain finance + commercial card + accelerated receivables. Q2 FCF dip is the pitch trigger.', color:'blue',   actions:['Model Bundle','Schedule Review'] },
    ],
    nextActions: [
      'Request Amazon\'s current TMS RFP timeline from Lisa Park',
      'Prepare 8-month payback period model for treasury consolidation',
      'Connect Tom Walsh to lead the treasury solutions proposal',
    ],
  },
  merchant: {
    summary: 'Amazon Payment Processing — Opportunity Assessment',
    confidence: 94,
    cards: [
      { icon:'💳', label:'Processing Volume',     value:'$28.4B',   desc:'Fragmented processor stack → consolidate to our platform. 8bps rate improvement = $22.7M annual savings for Amazon.', color:'blue',   actions:['View Merchant Opp','Build Proposal'] },
      { icon:'📈', label:'Auth Rate Improvement', value:'+0.9%',    desc:'Our routing: 97.8% vs Amazon\'s current 96.9%. Each 0.1% improvement = ~$28.4M in recovered sales.', color:'green',  actions:['Run Auth Analysis','Draft Pitch'] },
    ],
    nextActions: [
      'Request processing data from Priya Sharma (Head, Merchant Financial Services)',
      'Prepare auth rate benchmarking report vs industry peers',
      'Coordinate with RM Sarah Chen on bundled credit + payments pitch timing',
    ],
  },
  default: {
    summary: 'Amazon.com — Relationship Intelligence Summary',
    confidence: 88,
    cards: [
      { icon:'⭐', label:'Relationship Score',    value:'92/100',   desc:'Tier 1 Strategic. $33.6M revenue potential across credit, treasury, merchant, and FX. Wallet share currently 8.3%.', color:'blue',   actions:['Open Client 360','View Pipeline'] },
      { icon:'🎯', label:'Top Opportunity',        value:'$5B Deal', desc:'Credit facility renewal in 8 months. Bundle with treasury + merchant services to maximize win probability.', color:'green',  actions:['View Opportunity','Build Proposal'] },
    ],
    nextActions: [
      'Review Q1\'26 earnings highlights — AWS +28% opens multiple product conversations',
      'Schedule quarterly review with Andy Zhang and Lisa Park',
      'Prepare integrated banking proposal with bundled economics',
    ],
  },
};

const RECENT_CLIENTS = [
  { id:'amazon',    name:'Amazon',    ticker:'AMZN', industry:'E-Commerce / Cloud', rating:'AA-', logo:'AMZ', logoColor:'#FF9900' },
  { id:'microsoft', name:'Microsoft', ticker:'MSFT', industry:'Cloud / Software',   rating:'AAA', logo:'MSF', logoColor:'#00a4ef' },
  { id:'walmart',   name:'Walmart',   ticker:'WMT',  industry:'Retail',             rating:'AA',  logo:'WMT', logoColor:'#007dc6' },
  { id:'fedex',     name:'FedEx',     ticker:'FDX',  industry:'Logistics',          rating:'BBB+',logo:'FDX', logoColor:'#4d148c' },
];

const DAILY_SCHEDULE = [
  { time: '9:00 AM',  title: 'Amazon deal team standup',          type: 'internal', done: true  },
  { time: '11:30 AM', title: 'MSFT treasury review call',         type: 'client',   done: true  },
  { time: '2:30 PM',  title: 'Amazon Q1 earnings call',           type: 'market',   done: false },
  { time: '4:00 PM',  title: 'War room: Amazon credit pitch prep', type: 'internal', done: false },
];

const CLIENT_SIGNALS = [
  { name: 'Amazon',    logo: 'AMZ', logoColor: '#FF9900', signal: 'up',   label: '2 urgent actions',   score: 92 },
  { name: 'Microsoft', logo: 'MSF', logoColor: '#00a4ef', signal: 'flat', label: '1 pending review',   score: 74 },
  { name: 'Walmart',   logo: 'WMT', logoColor: '#007dc6', signal: 'flat', label: 'Nurture',            score: 58 },
  { name: 'FedEx',     logo: 'FDX', logoColor: '#4d148c', signal: 'down', label: 'Auth rate alert',    score: 41 },
];

const AI_BRIEFING = {
  rm: {
    headline: 'Amazon is your #1 priority today.',
    body: "Goldman pre-pitched Amazon's $5B credit renewal last week — your 3-week window to respond opens now. Q1 earnings beat (AWS +28%) gives you a natural opener. Bundling credit + treasury + merchant services differentiates from Goldman: $33.6M total revenue vs. $18.5M credit-only, and win probability jumps from 68% to ~88%.",
    actions: ['Generate term sheet', 'Draft email to Andy Zhang', 'Open deal war room'],
    actionTargets: ['proposal', 'email', 'warroom'],
  },
  treasury: {
    headline: 'Two time-sensitive treasury opportunities today.',
    body: "Amazon's Q2 FCF dip to $5.3B is the trigger to pitch TMS consolidation — their fragmented 14-bank setup costs $2.1M in annual inefficiency. Separately, the FOMC hold decision increases FX hedging urgency for Amazon's $10B+ international exposure. Recommend scheduling both conversations this week.",
    actions: ['Build TMS proposal', 'FX hedging analysis', 'Open war room'],
    actionTargets: ['proposal', 'client360', 'warroom'],
  },
  merchant: {
    headline: 'Amazon Pay auth rate alert — and a major cross-sell entry point.',
    body: "Amazon Pay's auth rate dipped to 96.9%, below the 97.5% benchmark. This is an immediate pitch hook for our routing optimization platform. More importantly: RM Sarah Chen's $5B credit deal with Amazon creates a rare bundled entry for end-to-end payment processing — $28.4B annual volume at stake.",
    actions: ['Auth rate analysis', 'Collaborate with RM', 'View merchant opportunity'],
    actionTargets: ['client360', 'warroom', 'opportunity'],
  },
  ib: {
    headline: 'Amazon M&A signals are intensifying — act this week.',
    body: "Amazon's $8.2B CAPEX + AWS healthcare hiring surge points to a near-term acquisition in healthcare AI. Three targets identified. Separately, IG spreads are at 6-month tights — ideal window for Amazon to issue $3B in 10/30yr bonds, saving ~$180M vs. 2025 pricing. Two distinct pitches, both time-sensitive.",
    actions: ['View M&A targets', 'Bond issuance analysis', 'Draft pitch memo'],
    actionTargets: ['opportunity', 'client360', 'proposal'],
  },
};

const FEED_ITEMS_BY_ROLE = {
  rm: [
    { id:'f1', time:'2h ago',  priority:'urgent', emoji:'🔴', badge:'Urgent',        badgeHex:'#ef4444', title:'Goldman pre-pitched Amazon credit deal',          body:'3-week window to respond. Submit indicative terms for $5B revolving facility before Q2 treasury review cycle.',                                action:'View Opportunity',    target:'opportunity' },
    { id:'f2', time:'4h ago',  priority:'high',   emoji:'✦',  badge:'AI Insight',    badgeHex:'#3b82f6', title:'Amazon Q2 FCF dip opens treasury bundle window',  body:'FCF est. $5.3B — 58% below Q4\'25 peak. Seasonal pattern matches TMS + commercial card pitch. $340M optimization modeled.',              action:'Build Proposal',     target:'proposal'    },
    { id:'f3', time:'5h ago',  priority:'medium', emoji:'💳', badge:'Merchant Alert', badgeHex:'#f59e0b', title:'Amazon Pay auth rate dipped 0.3% WoW',            body:'96.9% → below 97.5% benchmark. Root cause: network routing update. Our platform guarantees 97.8%. Pitch window open.',                    action:'View Analysis',      target:'client360'   },
    { id:'f4', time:'6h ago',  priority:'medium', emoji:'🤝', badge:'Team',          badgeHex:'#10b981', title:'James Park updated Amazon term sheet',             body:'DCM updated pricing to SOFR+63bps, 28bp commitment fee. Ready for your review before client submission.',                                   action:'Open War Room',      target:'warroom'     },
    { id:'f5', time:'8h ago',  priority:'low',    emoji:'📈', badge:'Market',        badgeHex:'#8b5cf6', title:'IG spreads at 6-month tights',                     body:'Amazon AA- ideal for 10/30yr issuance. Est. $180M savings vs 2025 on a $3B deal.',                                                          action:'View Market Brief',  target:'client360'   },
    { id:'f6', time:'1d ago',  priority:'low',    emoji:'📋', badge:'News',          badgeHex:'#64748b', title:'Amazon Q1\'26: AWS +28% YoY, beat on all metrics', body:'Strong results open capital structure conversation. Earnings call today 2:30 PM — 3 talking points ready.',                                  action:'View Prep Brief',    target:'client360'   },
  ],
  treasury: [
    { id:'f1', time:'2h ago',  priority:'urgent', emoji:'🏦', badge:'Urgent',        badgeHex:'#ef4444', title:'Amazon TMS pitch window open — FCF dip confirmed', body:'Q2 FCF dips 58%. Amazon\'s 14-bank fragmented setup costs $2.1M/yr. Consolidation ROI model ready.',                                         action:'Build TMS Proposal', target:'proposal'    },
    { id:'f2', time:'3h ago',  priority:'high',   emoji:'🌍', badge:'FX Alert',      badgeHex:'#3b82f6', title:'FOMC hold increases Amazon FX hedging urgency',    body:'USD/EUR basis risk growing on Amazon\'s 38% intl revenue. $2.8M advisory fee opportunity.',                                              action:'FX Analysis',        target:'client360'   },
    { id:'f3', time:'5h ago',  priority:'medium', emoji:'✦',  badge:'AI Insight',    badgeHex:'#8b5cf6', title:'Working capital bundle: $340M optimization',       body:'Supply chain finance + commercial card + accelerated receivables. Q2 is the pitch trigger.',                                               action:'Model Bundle',        target:'simulate'    },
    { id:'f4', time:'1d ago',  priority:'low',    emoji:'📋', badge:'News',          badgeHex:'#64748b', title:'Amazon Q1\'26 beat — treasury team receptive',      body:'Strong results and AWS growth means Amazon is likely expanding banking relationships. Right time to pitch consolidation.',                  action:'View Client 360',    target:'client360'   },
  ],
  merchant: [
    { id:'f1', time:'1h ago',  priority:'urgent', emoji:'⚠️', badge:'Perf Alert',   badgeHex:'#ef4444', title:'Amazon Pay auth rate dipped to 96.9%',             body:'Below 97.5% benchmark. Our routing: 97.8%. Each 0.1% = $28.4M recovered sales. Pitch hook is live.',                                     action:'View Auth Analysis', target:'client360'   },
    { id:'f2', time:'2h ago',  priority:'high',   emoji:'🔗', badge:'Cross-sell',    badgeHex:'#8b5cf6', title:'RM\'s $5B credit deal = payment processing entry',  body:'Sarah Chen\'s Amazon credit deal opens door. $28.4B annual volume. Bundle = $8.1M revenue, 94% fit.',                                   action:'Collaborate with RM', target:'warroom'    },
    { id:'f3', time:'5h ago',  priority:'medium', emoji:'📈', badge:'Growth Signal', badgeHex:'#10b981', title:'340K new Amazon Marketplace sellers onboarded Q1',  body:'Each needs processing + instant settlements + fraud protection. $1.2B+ TPV opportunity.',                                                action:'View Analysis',      target:'client360'   },
    { id:'f4', time:'1d ago',  priority:'low',    emoji:'📋', badge:'News',          badgeHex:'#64748b', title:'Amazon Pay reaches 200M active users globally',      body:'Scale milestone = stronger negotiating position for our platform pitch. Priya Sharma is the right contact.',                             action:'View Client 360',    target:'client360'   },
  ],
  ib: [
    { id:'f1', time:'3h ago',  priority:'urgent', emoji:'🎯', badge:'M&A Intel',     badgeHex:'#8b5cf6', title:'Amazon M&A signal: healthcare AI acquisition likely','body':'$8.2B CAPEX + AWS healthcare hiring. 3 targets identified. First-mover advisory advantage available now.',                              action:'View M&A Brief',     target:'opportunity' },
    { id:'f2', time:'2h ago',  priority:'high',   emoji:'📊', badge:'Market Window', badgeHex:'#10b981', title:'IG spreads at 6-month tights — bond issuance window', body:'Amazon AA- + strong FCF profile ideal for 10/30yr. Est. $180M savings vs 2025 on $3B deal.',                                           action:'View Market Analysis',target:'client360'  },
    { id:'f3', time:'6h ago',  priority:'medium', emoji:'✦',  badge:'AI Insight',    badgeHex:'#3b82f6', title:'Amazon Q1 beat supports equity issuance case too',  body:'Stock +4% post earnings. Optionality on equity vs. debt financing — worth presenting both scenarios.',                                    action:'Build Pitch',        target:'proposal'    },
  ],
};

const PINNED_ITEMS = [
  { label: 'Amazon $5B RCF', sublabel: 'Closes Jul 30 · 68% prob', target: 'opportunity' },
  { label: 'Amazon Earnings Follow-up', sublabel: 'Draft ready · Send to Andy Zhang', target: 'email' },
];

const TEAM_ACTIVITY = [
  { author: 'James Park',    avatar: 'JP', action: 'updated Amazon term sheet',        time: '45m ago' },
  { author: 'Mia Rodriguez', avatar: 'MR', action: 'flagged merchant cross-sell opp',  time: '2h ago'  },
  { author: 'Tom Walsh',     avatar: 'TW', action: 'shared TMS ROI model',             time: '3h ago'  },
];
