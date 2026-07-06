(function(){

  /* ---------------- Data ---------------- */
  const JOBS = [
    { id:"0142", title:"Senior Frontend Engineer", company:"Northbridge Analytics", location:"Bengaluru, IN", remote:true, category:"Engineering", type:"Full-time", level:"Senior", salaryMin:28, salaryMax:38, posted:"2026-07-03",
      summary:"Own the component architecture for a data-visualization platform used by financial analysts across 40 countries.",
      responsibilities:["Lead frontend architecture decisions for the analytics dashboard suite","Mentor two mid-level engineers and review their pull requests","Partner with design to build a shared component library","Improve rendering performance for large real-time datasets"],
      requirements:["6+ years building production React or Vue applications","Strong grasp of performance profiling and browser rendering","Experience with design systems at scale","Comfortable working directly with data/backend teams"] },

    { id:"0143", title:"Product Designer", company:"Northbridge Analytics", location:"Bengaluru, IN", remote:false, category:"Design", type:"Full-time", level:"Mid", salaryMin:16, salaryMax:22, posted:"2026-07-04",
      summary:"Shape the end-to-end experience for a new reporting tool, from early sketches through shipped UI.",
      responsibilities:["Run discovery interviews with analyst users","Produce wireframes, prototypes and final UI specs","Collaborate closely with engineering during implementation","Maintain and extend the design system"],
      requirements:["3+ years of product design experience","Strong portfolio showing end-to-end process","Proficiency in Figma","Experience designing data-dense interfaces is a plus"] },

    { id:"0144", title:"Backend Engineer — Payments", company:"Solace Financial", location:"Remote", remote:true, category:"Engineering", type:"Full-time", level:"Mid", salaryMin:20, salaryMax:30, posted:"2026-06-28",
      summary:"Build and harden the ledger services that process millions of transactions daily.",
      responsibilities:["Design idempotent payment processing pipelines","Write extensive tests for edge cases in money movement","Participate in an on-call rotation","Collaborate with compliance on audit requirements"],
      requirements:["4+ years backend development in Go, Java, or similar","Experience with distributed systems and message queues","Understanding of financial reconciliation is a plus","Comfortable with high-accountability, low-tolerance-for-error systems"] },

    { id:"0145", title:"Marketing Manager, Lifecycle", company:"Petal & Pine", location:"Mumbai, IN", remote:false, category:"Marketing", type:"Full-time", level:"Mid", salaryMin:14, salaryMax:19, posted:"2026-07-01",
      summary:"Own email, push, and in-app lifecycle campaigns for a fast-growing DTC home goods brand.",
      responsibilities:["Plan and execute lifecycle campaigns across channels","Set up automated flows for onboarding and retention","Analyze cohort performance and report on key metrics","Partner with creative team on campaign assets"],
      requirements:["3+ years in lifecycle or CRM marketing","Experience with a major ESP (Klaviyo, Braze, etc.)","Comfortable with SQL for pulling your own segments","Strong written communication"] },

    { id:"0146", title:"Customer Support Specialist", company:"Solace Financial", location:"Pune, IN", remote:false, category:"Support", type:"Full-time", level:"Entry", salaryMin:6, salaryMax:9, posted:"2026-07-02",
      summary:"Be the first point of contact for customers navigating payment issues, with a focus on empathy and speed.",
      responsibilities:["Resolve customer tickets across chat and email","Escalate systemic issues to product and engineering","Maintain the internal knowledge base","Meet response and resolution time targets"],
      requirements:["1+ years in a customer-facing support role","Clear written communication in English","Patience under pressure","Experience with Zendesk or similar is a plus"] },

    { id:"0147", title:"Data Analyst", company:"Meridian Health Labs", location:"Hyderabad, IN", remote:false, category:"Data", type:"Full-time", level:"Entry", salaryMin:9, salaryMax:13, posted:"2026-06-25",
      summary:"Turn clinical trial data into clear, decision-ready insight for research leadership.",
      responsibilities:["Build and maintain recurring reporting dashboards","Clean and validate incoming trial datasets","Support ad-hoc analysis requests from research teams","Document data definitions and pipeline logic"],
      requirements:["Strong SQL and spreadsheet skills","Familiarity with Python or R for analysis","Comfort working with sensitive, regulated data","Bachelor's degree in a quantitative field"] },

    { id:"0148", title:"Staff Software Engineer, Platform", company:"Meridian Health Labs", location:"Remote", remote:true, category:"Engineering", type:"Full-time", level:"Senior", salaryMin:35, salaryMax:48, posted:"2026-06-30",
      summary:"Set technical direction for the internal platform team supporting 12 product squads.",
      responsibilities:["Define platform architecture and long-term roadmap","Reduce deployment friction across product teams","Coach senior and staff-track engineers","Represent platform concerns in cross-org planning"],
      requirements:["8+ years of software engineering experience","Track record of leading multi-team technical initiatives","Deep knowledge of cloud infrastructure (AWS or GCP)","Excellent written communication for RFCs and design docs"] },

    { id:"0149", title:"Sales Development Representative", company:"Petal & Pine", location:"Delhi, IN", remote:false, category:"Sales", type:"Full-time", level:"Entry", salaryMin:7, salaryMax:10, posted:"2026-07-05",
      summary:"Generate and qualify pipeline for the enterprise sales team through outbound prospecting.",
      responsibilities:["Research and prioritize target accounts","Run outbound email and call sequences","Qualify inbound leads against ideal customer profile","Hand off qualified meetings to account executives"],
      requirements:["0–2 years in a sales or outreach role","Comfortable with high call/email volume","Resilient and coachable","Experience with a CRM is a plus"] },

    { id:"0150", title:"UX Researcher", company:"Northbridge Analytics", location:"Remote", remote:true, category:"Design", type:"Contract", level:"Mid", salaryMin:17, salaryMax:24, posted:"2026-06-20",
      summary:"Lead a 4-month research engagement to understand how analysts adopt new reporting features.",
      responsibilities:["Plan and run moderated usability studies","Synthesize findings into actionable recommendations","Present insights to design and product leadership","Build a lightweight research repository"],
      requirements:["4+ years of UX research experience","Comfortable working independently on a fixed-term engagement","Strong synthesis and presentation skills","Experience in B2B or analytics tools preferred"] },

    { id:"0151", title:"DevOps Engineer", company:"Solace Financial", location:"Bengaluru, IN", remote:true, category:"Engineering", type:"Full-time", level:"Mid", salaryMin:19, salaryMax:27, posted:"2026-06-18",
      summary:"Keep payment infrastructure fast, observable, and boring in the best possible way.",
      responsibilities:["Maintain CI/CD pipelines across a dozen services","Improve observability with metrics, logs, and tracing","Lead incident response and write clear postmortems","Automate recurring infrastructure toil"],
      requirements:["3+ years in DevOps, SRE, or infrastructure roles","Strong Kubernetes and Terraform experience","Experience with on-call rotations","Calm under pressure during incidents"] },

    { id:"0152", title:"Content Marketing Lead", company:"Meridian Health Labs", location:"Remote", remote:true, category:"Marketing", type:"Part-time", level:"Senior", salaryMin:15, salaryMax:20, posted:"2026-06-22",
      summary:"Build a content engine that explains complex clinical research to a non-technical audience.",
      responsibilities:["Set editorial strategy across blog, newsletter, and social","Write and edit long-form explainer content","Brief and manage freelance writers","Track content performance against pipeline goals"],
      requirements:["5+ years in content or editorial marketing","Experience translating technical topics for general readers","Strong editing skills","Healthcare or science background is a plus"] },

    { id:"0153", title:"Junior Data Engineer", company:"Northbridge Analytics", location:"Pune, IN", remote:false, category:"Data", type:"Full-time", level:"Entry", salaryMin:8, salaryMax:12, posted:"2026-06-15",
      summary:"Help build the pipelines that feed real-time dashboards for enterprise clients.",
      responsibilities:["Build and maintain ETL pipelines under senior guidance","Write tests to catch data quality issues early","Document schemas and pipeline logic","Pair with senior engineers on larger migrations"],
      requirements:["Internship or 0–1 years of data engineering experience","Working knowledge of SQL and Python","Familiarity with a cloud data warehouse is a plus","Eagerness to learn pipeline tooling on the job"] },

    { id:"0154", title:"Account Executive, Mid-Market", company:"Solace Financial", location:"Mumbai, IN", remote:false, category:"Sales", type:"Full-time", level:"Senior", salaryMin:22, salaryMax:32, posted:"2026-06-12",
      summary:"Run full-cycle sales for mid-market merchants adopting Solace's payment infrastructure.",
      responsibilities:["Manage a pipeline of qualified mid-market opportunities","Run product demos tailored to merchant needs","Negotiate contracts and close new business","Forecast accurately against quarterly targets"],
      requirements:["4+ years of closing experience, ideally in fintech","Comfortable with technical product demos","Strong negotiation and forecasting discipline","Track record of hitting or exceeding quota"] },

    { id:"0155", title:"Support Engineer, Technical", company:"Meridian Health Labs", location:"Remote", remote:true, category:"Support", type:"Full-time", level:"Mid", salaryMin:13, salaryMax:18, posted:"2026-06-08",
      summary:"Bridge the gap between customer support and engineering for complex technical issues.",
      responsibilities:["Triage and reproduce technical bug reports","Write clear handoff notes for the engineering team","Build internal tooling to speed up diagnosis","Own resolution communication with customers"],
      requirements:["2+ years in a technical support or QA role","Comfortable reading logs and basic code","Strong troubleshooting instincts","Clear, patient communication style"] }
  ];

  /* ---------------- State ---------------- */
  const state = {
    query: "",
    categories: new Set(),
    types: new Set(),
    levels: new Set(),
    location: "",
    remoteOnly: false,
    sort: "newest",
    selectedId: null,
    applied: new Set()
  };

  const els = {
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    jobList: document.getElementById('jobList'),
    resultCount: document.getElementById('resultCount'),
    categoryGroup: document.getElementById('categoryGroup'),
    typeGroup: document.getElementById('typeGroup'),
    levelGroup: document.getElementById('levelGroup'),
    locationSelect: document.getElementById('locationSelect'),
    remoteOnly: document.getElementById('remoteOnly'),
    clearFilters: document.getElementById('clearFilters'),
    detailPanel: document.getElementById('detailPanel'),
    filtersPanel: document.getElementById('filtersPanel'),
    filtersToggle: document.getElementById('filtersToggle'),
    filterBadge: document.getElementById('filterBadge'),
    drawerBackdrop: document.getElementById('drawerBackdrop')
  };

  /* ---------------- Helpers ---------------- */
  function uniqueSorted(arr){ return [...new Set(arr)].sort(); }

  function daysAgo(dateStr){
    const posted = new Date(dateStr + "T00:00:00");
    const today = new Date("2026-07-05T00:00:00");
    return Math.round((today - posted) / 86400000);
  }

  function formatPosted(dateStr){
    const d = daysAgo(dateStr);
    if(d <= 0) return "Posted today";
    if(d === 1) return "Posted 1 day ago";
    if(d < 30) return `Posted ${d} days ago`;
    return `Posted on ${dateStr}`;
  }

  function salaryLabel(job){
    return `₹${job.salaryMin}L–₹${job.salaryMax}L`;
  }

  /* ---------------- Build filter UI ---------------- */
  function buildCheckboxGroup(container, legendText, values, counts, stateSet, key){
    const legend = document.createElement('legend');
    legend.textContent = legendText;
    container.appendChild(legend);
    values.forEach(val => {
      const id = `${key}-${val.replace(/\s+/g,'-')}`;
      const wrap = document.createElement('label');
      wrap.className = 'filter-option';
      wrap.setAttribute('for', id);
      wrap.innerHTML = `<input type="checkbox" id="${id}" value="${val}"><span>${val}</span><span class="n">${counts[val] || 0}</span>`;
      const input = wrap.querySelector('input');
      input.addEventListener('change', () => {
        if(input.checked) stateSet.add(val); else stateSet.delete(val);
        syncFilterBadge();
        render();
      });
      container.appendChild(wrap);
    });
  }

  function countBy(field){
    const counts = {};
    JOBS.forEach(j => { counts[j[field]] = (counts[j[field]] || 0) + 1; });
    return counts;
  }

  function initFilters(){
    buildCheckboxGroup(els.categoryGroup, 'Category', uniqueSorted(JOBS.map(j=>j.category)), countBy('category'), state.categories, 'cat');
    buildCheckboxGroup(els.typeGroup, 'Job type', uniqueSorted(JOBS.map(j=>j.type)), countBy('type'), state.types, 'type');
    buildCheckboxGroup(els.levelGroup, 'Experience', ['Entry','Mid','Senior'], countBy('level'), state.levels, 'level');

    uniqueSorted(JOBS.map(j=>j.location)).forEach(loc => {
      const opt = document.createElement('option');
      opt.value = loc; opt.textContent = loc;
      els.locationSelect.appendChild(opt);
    });
  }

  function syncFilterBadge(){
    const n = state.categories.size + state.types.size + state.levels.size + (state.location ? 1:0) + (state.remoteOnly ? 1:0);
    els.filterBadge.textContent = n;
    els.filterBadge.classList.toggle('show', n > 0);
  }

  /* ---------------- Filtering + sorting ---------------- */
  function getFiltered(){
    const q = state.query.trim().toLowerCase();
    let list = JOBS.filter(job => {
      if(q){
        const hay = `${job.title} ${job.company} ${job.category} ${job.location}`.toLowerCase();
        if(!hay.includes(q)) return false;
      }
      if(state.categories.size && !state.categories.has(job.category)) return false;
      if(state.types.size && !state.types.has(job.type)) return false;
      if(state.levels.size && !state.levels.has(job.level)) return false;
      if(state.location && job.location !== state.location) return false;
      if(state.remoteOnly && !job.remote) return false;
      return true;
    });

    switch(state.sort){
      case 'salary-high': list.sort((a,b)=> b.salaryMax - a.salaryMax); break;
      case 'salary-low': list.sort((a,b)=> a.salaryMin - b.salaryMin); break;
      case 'az': list.sort((a,b)=> a.title.localeCompare(b.title)); break;
      default: list.sort((a,b)=> new Date(b.posted) - new Date(a.posted));
    }
    return list;
  }

  /* ---------------- Rendering ---------------- */
  function jobCardHTML(job){
    const isNew = daysAgo(job.posted) <= 2;
    let stampHTML = '';
    if(isNew) stampHTML = `<span class="stamp">NEW</span>`;
    else if(job.remote) stampHTML = `<span class="stamp gold">REMOTE</span>`;

    return `
      <article class="job-card ${job.id===state.selectedId?'active':''}" data-id="${job.id}" tabindex="0" role="button" aria-pressed="${job.id===state.selectedId}">
        <div class="card-strip">
          <span class="ref">NO. ${job.id}</span>
          <span class="dot">·</span>
          <span>${formatPosted(job.posted)}</span>
          <span class="dot">·</span>
          <span>${job.category.toUpperCase()}</span>
        </div>
        <div class="card-body">
          <div class="card-main">
            <h3>${job.title}</h3>
            <div class="card-company"><b>${job.company}</b> — ${job.location}${job.remote ? ' · Remote OK' : ''}</div>
            <div class="pill-row">
              <span class="pill">${job.type}</span>
              <span class="pill">${job.level}</span>
              <span class="pill salary">${salaryLabel(job)} / yr</span>
            </div>
          </div>
          <div class="card-side">${stampHTML}</div>
        </div>
      </article>
    `;
  }

  function renderList(list){
    if(list.length === 0){
      els.jobList.innerHTML = `
        <div class="empty-state">
          <h3>No positions match</h3>
          <p>Try widening your search or clearing a few filters.</p>
          <button id="emptyClear">Clear all filters</button>
        </div>`;
      document.getElementById('emptyClear').addEventListener('click', clearAllFilters);
      return;
    }
    els.jobList.innerHTML = list.map(jobCardHTML).join('');
    els.jobList.querySelectorAll('.job-card').forEach(card => {
      card.addEventListener('click', () => selectJob(card.dataset.id));
      card.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); selectJob(card.dataset.id); } });
    });
  }

  function detailPlaceholderHTML(){
    return `
      <div class="detail-placeholder">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 3h6l1 4h4v4l-2 10H5L3 11V7h4l2-4z"/><path d="M9 11h6"/></svg>
        <h3>Select a position</h3>
        <p>Choose a listing from the ledger to read the full brief.</p>
      </div>`;
  }

  function detailHTML(job){
    const applied = state.applied.has(job.id);
    return `
      <div class="detail-content">
        <div class="detail-topline">
          <span>NO. ${job.id} · ${formatPosted(job.posted)}</span>
          <button class="detail-close" id="detailCloseBtn">Close ✕</button>
        </div>
        <h2>${job.title}</h2>
        <div class="detail-company"><b>${job.company}</b> — ${job.location}${job.remote ? ' · Remote OK' : ''}</div>
        <div class="detail-pillrow">
          <span class="pill">${job.type}</span>
          <span class="pill">${job.level} level</span>
          <span class="pill">${job.category}</span>
          <span class="pill salary">${salaryLabel(job)} / yr</span>
        </div>
        <button class="apply-btn ${applied?'applied':''}" id="applyBtn">${applied ? 'Application sent ✓' : 'Apply for this role'}</button>

        <div class="detail-section">
          <h4>About the role</h4>
          <p>${job.summary}</p>
        </div>
        <div class="detail-section">
          <h4>What you'll do</h4>
          <ul>${job.responsibilities.map(r=>`<li>${r}</li>`).join('')}</ul>
        </div>
        <div class="detail-section">
          <h4>What we're looking for</h4>
          <ul>${job.requirements.map(r=>`<li>${r}</li>`).join('')}</ul>
        </div>
      </div>`;
  }

  function renderDetail(){
    const job = JOBS.find(j => j.id === state.selectedId);
    els.detailPanel.innerHTML = job ? detailHTML(job) : detailPlaceholderHTML();
    if(job){
      const closeBtn = document.getElementById('detailCloseBtn');
      if(closeBtn) closeBtn.addEventListener('click', closeDetailOverlay);
      const applyBtn = document.getElementById('applyBtn');
      applyBtn.addEventListener('click', () => {
        if(state.applied.has(job.id)) return;
        state.applied.add(job.id);
        renderDetail();
      });
    }
  }

  function render(){
    const list = getFiltered();
    renderList(list);
    els.resultCount.innerHTML = `Showing <b>${list.length}</b> of <b>${JOBS.length}</b> open positions`;
    renderDetail();
  }

  /* ---------------- Selection / overlay behavior ---------------- */
  function isOverlayMode(){ return window.matchMedia('(max-width: 1180px)').matches; }

  function selectJob(id){
    state.selectedId = id;
    render();
    if(isOverlayMode()){
      els.detailPanel.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDetailOverlay(){
    els.detailPanel.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---------------- Filter drawer (mobile) ---------------- */
  function openFilterDrawer(){
    els.filtersPanel.classList.add('open');
    els.drawerBackdrop.classList.add('open');
  }
  function closeFilterDrawer(){
    els.filtersPanel.classList.remove('open');
    els.drawerBackdrop.classList.remove('open');
  }

  function clearAllFilters(){
    state.categories.clear();
    state.types.clear();
    state.levels.clear();
    state.location = "";
    state.remoteOnly = false;
    document.querySelectorAll('.filters input[type="checkbox"]').forEach(cb => cb.checked = false);
    els.locationSelect.value = "";
    els.remoteOnly.checked = false;
    syncFilterBadge();
    render();
  }

  /* ---------------- Wire up static controls ---------------- */
  els.searchInput.addEventListener('input', e => { state.query = e.target.value; render(); });
  els.sortSelect.addEventListener('change', e => { state.sort = e.target.value; render(); });
  els.locationSelect.addEventListener('change', e => { state.location = e.target.value; syncFilterBadge(); render(); });
  els.remoteOnly.addEventListener('change', e => { state.remoteOnly = e.target.checked; syncFilterBadge(); render(); });
  els.clearFilters.addEventListener('click', clearAllFilters);
  els.filtersToggle.addEventListener('click', openFilterDrawer);
  els.drawerBackdrop.addEventListener('click', closeFilterDrawer);

  window.addEventListener('keydown', e => {
    if(e.key === 'Escape'){
      closeFilterDrawer();
      closeDetailOverlay();
    }
  });

  /* ---------------- Init ---------------- */
  initFilters();
  syncFilterBadge();
  render();

})();
