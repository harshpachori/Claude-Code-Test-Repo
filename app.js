// ── State ─────────────────────────────────────────────────────────────────────

let state = {
  view: 'home',       // 'home' | 'stories' | 'story'
  moduleId: null,
  storyId: null,
  activeAge: '3',     // '3' | '5' | 'both'
  confirmReset: false,
}

function loadProgress() {
  try { return JSON.parse(localStorage.getItem('sbm_progress')) || {} }
  catch { return {} }
}

function saveProgress(progress) {
  try { localStorage.setItem('sbm_progress', JSON.stringify(progress)) }
  catch {}
}

let progress = loadProgress()

// ── Helpers ───────────────────────────────────────────────────────────────────

function getModule(id) {
  return MODULES.find(m => m.id === id)
}

function getStory(moduleId, storyId) {
  const mod = getModule(moduleId)
  return mod ? mod.stories.find(s => s.id === storyId) : null
}

function isComplete(moduleId, storyId) {
  return ((progress[moduleId] || [])).includes(storyId)
}

function completedCount(moduleId) {
  return (progress[moduleId] || []).length
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// ── Navigation ────────────────────────────────────────────────────────────────

function navigate(updates) {
  Object.assign(state, updates)
  render()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// ── Render ────────────────────────────────────────────────────────────────────

function render() {
  const app = document.getElementById('app')
  if (state.view === 'home')    app.innerHTML = renderHome()
  if (state.view === 'stories') app.innerHTML = renderStories()
  if (state.view === 'story')   app.innerHTML = renderStory()
  attachHandlers()
}

// ── HOME VIEW ─────────────────────────────────────────────────────────────────

function renderHome() {
  const cards = MODULES.map(mod => {
    const done = completedCount(mod.id)
    const total = mod.stories.length
    const pct = total > 0 ? Math.round((done / total) * 100) : 0
    const themes = [...new Set(mod.stories.map(s => s.theme))]
    const dots = themes.map(t =>
      `<span class="theme-dot" style="background:${THEME_COLORS[t]}">${esc(THEME_LABELS[t])}</span>`
    ).join('')

    return `
      <button class="module-card" data-action="open-module" data-module="${esc(mod.id)}">
        <div class="module-card-header">
          <div class="module-icon">${mod.icon}</div>
          <div>
            <div class="module-title">${esc(mod.title)}</div>
            <div class="module-meta">${total} stories · Ages 3–6</div>
          </div>
        </div>
        <p class="module-desc">${esc(mod.description)}</p>
        <div class="theme-dots">${dots}</div>
        <div>
          <div class="progress-label">
            <span>Progress</span>
            <span>${done} of ${total} completed</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      </button>`
  }).join('')

  return `
    <div class="home">
      <header class="home-header">
        <span class="home-eyebrow">Early Learning · Ages 3–6</span>
        <h1 class="home-title">Story Learning</h1>
        <p class="home-subtitle">Interactive read-aloud stories that teach math &amp; physics through hands-on play</p>
      </header>
      <div class="modules-grid">${cards}</div>
    </div>`
}

// ── STORY LIST VIEW ───────────────────────────────────────────────────────────

function renderStories() {
  const mod = getModule(state.moduleId)
  if (!mod) return renderHome()
  const done = completedCount(mod.id)

  const cards = mod.stories.map((story, idx) => {
    const complete = isComplete(mod.id, story.id)
    const color = THEME_COLORS[story.theme]
    const check = complete ? '<span class="story-check">✓</span>' : ''
    return `
      <button class="story-card${complete ? ' done' : ''}" data-action="open-story" data-story="${esc(story.id)}">
        <div class="card-accent" style="background:${color}"></div>
        <div class="card-body">
          <div class="card-top">
            <span class="story-num">Story ${idx + 1}</span>
            ${check}
          </div>
          <div class="card-title">${esc(story.title)}</div>
          <span class="card-theme" style="background:${color}">${esc(THEME_LABELS[story.theme])}</span>
          <div class="card-footer">⏱ 3–5 min · ${story.materials.length} items</div>
        </div>
      </button>`
  }).join('')

  const resetLabel = state.confirmReset ? 'Confirm Reset?' : 'Reset Progress'
  return `
    <div class="list-page">
      <header class="page-header">
        <button class="back-btn" data-action="go-home">← Modules</button>
        <div class="header-info">
          <div class="header-title">${esc(mod.title)}</div>
          <div class="header-meta">${done} of ${mod.stories.length} stories completed</div>
        </div>
        <button class="reset-btn${state.confirmReset ? ' confirm' : ''}" data-action="reset-progress" data-module="${esc(mod.id)}">${resetLabel}</button>
      </header>
      <div class="stories-grid">${cards}</div>
    </div>`
}

// ── STORY VIEW ────────────────────────────────────────────────────────────────

function renderStory() {
  const mod = getModule(state.moduleId)
  const story = getStory(state.moduleId, state.storyId)
  if (!mod || !story) return renderStories()

  const stories = mod.stories
  const idx = stories.findIndex(s => s.id === story.id)
  const prev = idx > 0 ? stories[idx - 1] : null
  const next = idx < stories.length - 1 ? stories[idx + 1] : null
  const done = isComplete(mod.id, story.id)
  const color = THEME_COLORS[story.theme]

  // Materials
  const matItems = story.materials.map(m => `<li>${esc(m)}</li>`).join('')

  // Interaction prompts
  const show3 = state.activeAge === '3' || state.activeAge === 'both'
  const show5 = state.activeAge === '5' || state.activeAge === 'both'
  const age3Block = show3 ? `
    <div class="prompts-group">
      <div class="prompts-header" style="background:#0ea5e9">
        ${esc(story.interactions.age3.label)}
        <span class="prompts-sub">· identify · point · choose</span>
      </div>
      <ul class="prompts-ul">${story.interactions.age3.prompts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>` : ''
  const age5Block = show5 ? `
    <div class="prompts-group">
      <div class="prompts-header" style="background:#7c3aed">
        ${esc(story.interactions.age5.label)}
        <span class="prompts-sub">· predict · compare · explain</span>
      </div>
      <ul class="prompts-ul">${story.interactions.age5.prompts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>` : ''

  // Extension (optional)
  const extBlock = story.extension ? `
    <div class="section extension-section">
      <div class="section-label">⭐ Want More? Try This!</div>
      <p class="extension-text">${esc(story.extension)}</p>
    </div>` : ''

  // Prev / Next nav
  const prevBtn = `<button class="snav-btn" ${!prev ? 'disabled' : `data-action="nav-story" data-story="${esc(prev ? prev.id : '')}"`}>
    <span class="snav-arrow">‹</span>
    ${prev ? `<div class="snav-info"><span class="snav-label">Previous</span><span class="snav-title">${esc(prev.title)}</span></div>` : ''}
  </button>`
  const nextBtn = `<button class="snav-btn next" ${!next ? 'disabled' : `data-action="nav-story" data-story="${esc(next ? next.id : '')}"`}>
    ${next ? `<div class="snav-info"><span class="snav-label">Next</span><span class="snav-title">${esc(next.title)}</span></div>` : ''}
    <span class="snav-arrow">›</span>
  </button>`

  return `
    <div class="story-view">
      <header class="view-header">
        <button class="back-btn" data-action="go-stories">← Stories</button>
        <span class="story-counter">${idx + 1} / ${stories.length}</span>
        <div class="view-nav">
          <button class="nav-arrow" ${!prev ? 'disabled' : `data-action="nav-story" data-story="${esc(prev ? prev.id : '')}"`}>‹</button>
          <button class="nav-arrow" ${!next ? 'disabled' : `data-action="nav-story" data-story="${esc(next ? next.id : '')}"`}>›</button>
        </div>
      </header>

      <div class="story-hero" style="background:linear-gradient(135deg,${color},${color}cc)">
        <div class="hero-badges">
          <span class="hero-badge">Story ${idx + 1}</span>
          <span class="hero-badge">⏱ 3–5 min</span>
        </div>
        <h1 class="hero-title">${esc(story.title)}</h1>
        <p class="hero-concept">${esc(THEME_LABELS[story.theme])} · ${esc(story.concept)}</p>
      </div>

      <div class="section">
        <div class="section-label">🧰 Materials Needed</div>
        <ul class="materials-list">${matItems}</ul>
      </div>

      <div class="script-box">
        <div class="script-header">📖 Story Script <span class="script-hint-text">— read aloud to your children</span></div>
        <div class="script-content">${esc(story.script)}</div>
      </div>

      <div class="section">
        <div class="section-label">💬 Interaction Prompts</div>
        <div class="age-tabs">
          <button class="age-tab${state.activeAge === '3'    ? ' active' : ''}" data-action="set-age" data-age="3">Age 3</button>
          <button class="age-tab${state.activeAge === '5'    ? ' active' : ''}" data-action="set-age" data-age="5">Age 5</button>
          <button class="age-tab${state.activeAge === 'both' ? ' active' : ''}" data-action="set-age" data-age="both">Both Ages</button>
        </div>
        ${age3Block}
        ${age5Block}
      </div>

      <div class="section activity-section">
        <div class="section-label">🏃 Physical Activity</div>
        <p>${esc(story.physicalActivity)}</p>
      </div>

      <div class="section">
        <div class="section-label">🔍 What's Happening?</div>
        <p class="explanation-text">${esc(story.explanation)}</p>
      </div>

      ${extBlock}

      <button class="complete-btn${done ? ' done' : ''}" data-action="toggle-complete" data-story="${esc(story.id)}">
        ${done ? '✓ Marked Complete — Tap to Undo' : 'Mark Story Complete'}
      </button>

      <div class="story-bottom-nav">${prevBtn}${nextBtn}</div>
    </div>`
}

// ── Event Delegation ──────────────────────────────────────────────────────────

function attachHandlers() {
  document.getElementById('app').addEventListener('click', handleClick)
}

function handleClick(e) {
  const btn = e.target.closest('[data-action]')
  if (!btn) return
  const action = btn.dataset.action

  if (action === 'open-module') {
    state.confirmReset = false
    navigate({ view: 'stories', moduleId: btn.dataset.module })
  }

  if (action === 'go-home') {
    state.confirmReset = false
    state.activeAge = '3'
    navigate({ view: 'home', moduleId: null, storyId: null })
  }

  if (action === 'go-stories') {
    state.confirmReset = false
    navigate({ view: 'stories', storyId: null })
  }

  if (action === 'open-story') {
    navigate({ view: 'story', storyId: btn.dataset.story })
  }

  if (action === 'nav-story') {
    navigate({ storyId: btn.dataset.story })
  }

  if (action === 'reset-progress') {
    if (state.confirmReset) {
      progress[btn.dataset.module] = []
      saveProgress(progress)
      state.confirmReset = false
      render()
    } else {
      state.confirmReset = true
      render()
    }
  }

  if (action === 'toggle-complete') {
    const sid = btn.dataset.story
    const mid = state.moduleId
    const list = progress[mid] || []
    if (list.includes(sid)) {
      progress[mid] = list.filter(id => id !== sid)
    } else {
      progress[mid] = [...list, sid]
    }
    saveProgress(progress)
    render()
  }

  if (action === 'set-age') {
    state.activeAge = btn.dataset.age
    render()
  }
}

// ── Boot ──────────────────────────────────────────────────────────────────────

render()
