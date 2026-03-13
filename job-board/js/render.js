const JOBS_PER_PAGE = 6;
let currentPage = 1;
let currentView = 'list';
const savedJobs = new Set();

function typeBadgeClass(type) {
  return {
    'Full-time': 'badge--fulltime',
    'Contract': 'badge--contract',
    'Part-time': 'badge--parttime',
    'Internship': 'badge--internship',
  }[type] || '';
}

function modeBadgeClass(mode) {
  return {
    'Remote': 'badge--remote',
    'Hybrid': 'badge--hybrid',
    'On-site': 'badge--onsite',
  }[mode] || '';
}

function expBadgeClass(exp) {
  return {
    'Junior': 'badge--junior',
    'Mid': 'badge--mid',
    'Senior': 'badge--senior',
  }[exp] || '';
}

function formatPostedDate(daysAgo) {
  if (daysAgo == null || !isFinite(+daysAgo)) return '';
  const d = Math.max(0, Math.floor(+daysAgo));
  if (d === 0) return 'Today';
  if (d === 1) return '1 day ago';
  if (d < 7) return `${d} days ago`;
  const weeks = Math.floor(d / 7);
  return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
}

function buildCardHTML(job, isSaved) {
  const skillsHTML = job.skills.slice(0, 4).map(s =>
    `<span class="skill-tag">${s}</span>`
  ).join('');

  const featuredBadge = job.featured ? `
    <div class="job-card__featured-badge" aria-label="Featured job">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
      FEATURED
    </div>` : '';

  const bookmarkIcon = isSaved
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;

  const pinIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;

  return `
    <article
      class="job-card"
      role="listitem"
      data-job-id="${job.id}"
      aria-label="${job.title} at ${job.company}"
    >
      ${featuredBadge}

      <div class="job-card__top">
        <div
          class="company-avatar"
          style="background-color: ${job.companyColor};"
          aria-hidden="true"
        >${job.companyInitials}</div>

        <div class="job-card__content">
          <div class="job-card__meta">
            <p class="job-card__company">${job.company}</p>
            <h2 class="job-card__title">${job.title}</h2>
            <div class="job-card__meta-row" aria-label="Job metadata">
              <span class="job-card__meta-item">
                ${pinIcon}
                ${job.location}
              </span>
              <span class="meta-sep" aria-hidden="true"></span>
              <span class="badge ${typeBadgeClass(job.type)}">${job.type}</span>
              <span class="meta-sep" aria-hidden="true"></span>
              <span class="badge ${modeBadgeClass(job.workMode)}">${job.workMode}</span>
              <span class="meta-sep" aria-hidden="true"></span>
              <span class="badge ${expBadgeClass(job.experience)}">${job.experience}</span>
            </div>
          </div>

          <div class="job-card__skills" role="list" aria-label="Required skills">
            ${skillsHTML}
          </div>
        </div>
      </div>

      <div class="job-card__footer">
        <div class="job-card__bottom-left">
          <p class="job-card__salary">${job.salary}</p>
          <p class="job-card__date">${formatPostedDate(job.postedDaysAgo)}</p>
        </div>

        <div class="job-card__footer-right">
          <button
            class="btn-bookmark${isSaved ? ' saved' : ''}"
            data-id="${job.id}"
            aria-label="${isSaved ? 'Remove from saved jobs' : 'Save this job'}"
            aria-pressed="${isSaved}"
          >${bookmarkIcon}</button>

          <button
            class="btn-apply"
            data-id="${job.id}"
            aria-label="Apply for ${job.title} at ${job.company}"
          >Apply</button>
        </div>
      </div>

    </article>
  `;
}

function renderJobs(filteredJobs) {
  const container = document.getElementById('jobs-container');
  const countEl = document.getElementById('results-count');
  if (!container) return;

  if (countEl) {
    const n = filteredJobs.length;
    countEl.innerHTML = `<strong>${n}</strong> job${n !== 1 ? 's' : ''} found`;
  }

  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);
  currentPage = Math.min(currentPage, totalPages || 1);
  const start = (currentPage - 1) * JOBS_PER_PAGE;
  const pageJobs = filteredJobs.slice(start, start + JOBS_PER_PAGE);

  if (pageJobs.length === 0) {
    container.innerHTML = buildEmptyState();
    renderPagination(0, 0);
    return;
  }

  container.innerHTML = pageJobs
    .map(job => buildCardHTML(job, savedJobs.has(job.id)))
    .join('');

  attachCardListeners(container);
  renderPagination(totalPages, currentPage);
}

function buildEmptyState() {
  return `
    <div class="empty-state" role="status" aria-live="polite">
      <div class="empty-state__icon" aria-hidden="true">🔍</div>
      <p class="empty-state__title">No jobs found</p>
      <p class="empty-state__subtitle">Try adjusting your search or clearing some filters.</p>
      <button class="btn-reset" onclick="clearAllFilters()" aria-label="Clear all filters">
        Clear all filters
      </button>
    </div>
  `;
}

function renderPagination(totalPages, activePage) {
  const nav = document.getElementById('pagination');
  if (!nav) return;

  if (totalPages <= 1) {
    nav.innerHTML = '';
    return;
  }

  let html = '';

  html += `
    <button class="pagination__btn" data-page="${activePage - 1}"
      aria-label="Previous page" ${activePage === 1 ? 'disabled' : ''}>
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>
  `;

  const pages = buildPageRange(totalPages, activePage);
  pages.forEach(p => {
    if (p === '…') {
      html += `<span class="pagination__ellipsis" aria-hidden="true">…</span>`;
    } else {
      html += `
        <button class="pagination__btn${p === activePage ? ' active' : ''}"
          data-page="${p}"
          aria-label="Page ${p}"
          aria-current="${p === activePage ? 'page' : 'false'}">
          ${p}
        </button>
      `;
    }
  });

  html += `
    <button class="pagination__btn" data-page="${activePage + 1}"
      aria-label="Next page" ${activePage === totalPages ? 'disabled' : ''}>
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>
  `;

  nav.innerHTML = html;

  nav.querySelectorAll('.pagination__btn:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = parseInt(btn.dataset.page);
      if (!isNaN(p) && p !== currentPage) {
        currentPage = p;
        applyFilters();
        document.getElementById('listings-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function buildPageRange(total, current) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = [];
  if (current <= 4) {
    pages.push(1, 2, 3, 4, 5, '…', total);
  } else if (current >= total - 3) {
    pages.push(1, '…', total - 4, total - 3, total - 2, total - 1, total);
  } else {
    pages.push(1, '…', current - 1, current, current + 1, '…', total);
  }
  return pages;
}

function attachCardListeners(container) {
  container.querySelectorAll('.btn-bookmark').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleBookmark(id, btn);
    });
  });

  container.querySelectorAll('.btn-apply').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      openApplyForm(id);
    });
  });

  container.querySelectorAll('.job-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.jobId);
      openJobDetail(id);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const id = parseInt(card.dataset.jobId);
        openJobDetail(id);
      }
    });
  });
}

function toggleBookmark(id, btn) {
  if (savedJobs.has(id)) {
    savedJobs.delete(id);
    btn.classList.remove('saved');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Save this job');
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  } else {
    savedJobs.add(id);
    btn.classList.add('saved');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'Remove from saved jobs');
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  }
}

function setView(view) {
  const container = document.getElementById('jobs-container');
  const listBtn = document.querySelector('.view-toggle__btn[data-view="list"]');
  const gridBtn = document.querySelector('.view-toggle__btn[data-view="grid"]');

  if (!container) return;

  currentView = view;

  if (view === 'grid') {
    container.classList.add('view-grid');
    listBtn?.classList.remove('active');
    listBtn?.setAttribute('aria-pressed', 'false');
    gridBtn?.classList.add('active');
    gridBtn?.setAttribute('aria-pressed', 'true');
  } else {
    container.classList.remove('view-grid');
    gridBtn?.classList.remove('active');
    gridBtn?.setAttribute('aria-pressed', 'false');
    listBtn?.classList.add('active');
    listBtn?.setAttribute('aria-pressed', 'true');
  }
}
