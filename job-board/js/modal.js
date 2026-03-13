let activeModal = null;
let applyJobId = null;

function _typeBadge(type) {
    const map = {
        'Full-time': 'badge--fulltime', 'Contract': 'badge--contract',
        'Part-time': 'badge--parttime', 'Internship': 'badge--internship',
    };
    return map[type] || '';
}

function _modeBadge(mode) {
    const map = { 'Remote': 'badge--remote', 'Hybrid': 'badge--hybrid', 'On-site': 'badge--onsite' };
    return map[mode] || '';
}

function _expBadge(exp) {
    const map = { 'Junior': 'badge--junior', 'Mid': 'badge--mid', 'Senior': 'badge--senior' };
    return map[exp] || '';
}

function openJobDetail(id) {
    const job = jobs.find(j => j.id === id);
    if (!job) return;

    const modal = document.getElementById('modal-job-detail');
    if (!modal) return;

    const headerTitle = modal.querySelector('.modal-header__title');
    if (headerTitle) headerTitle.textContent = job.title;

    const body = modal.querySelector('#jd-body');
    if (!body) return;

    const responsibilitiesHTML = job.responsibilities.map(r => `<li>${r}</li>`).join('');
    const requirementsHTML = job.requirements.map(r => `<li>${r}</li>`).join('');
    const skillsHTML = job.skills.map(s => `<span class="skill-tag">${s}</span>`).join('');

    body.innerHTML = `
    <div class="jd-top">
      <div class="company-avatar" style="background-color: ${job.companyColor};" aria-hidden="true">
        ${job.companyInitials}
      </div>
      <div>
        <h2 class="jd-title">${job.title}</h2>
        <p class="jd-company">${job.company} &middot; ${job.location}</p>
      </div>
    </div>

    <div class="jd-chips-row" role="list" aria-label="Job metadata">
      <span class="badge ${_typeBadge(job.type)}" role="listitem">${job.type}</span>
      <span class="badge ${_modeBadge(job.workMode)}" role="listitem">${job.workMode}</span>
      <span class="badge ${_expBadge(job.experience)}" role="listitem">${job.experience}</span>
      <span class="badge" style="background:var(--color-surface-2);color:var(--color-text-secondary);border:1px solid var(--color-border);" role="listitem">
        ${job.category}
      </span>
    </div>

    <div class="jd-salary-row">
      <div>
        <p class="jd-salary-label">Compensation</p>
        <p class="jd-salary-value">${job.salary}</p>
      </div>
    </div>

    <div class="jd-section">
      <h3 class="jd-section__heading">About the Role</h3>
      <p class="jd-paragraph">${job.description}</p>
    </div>

    <div class="jd-section">
      <h3 class="jd-section__heading">Responsibilities</h3>
      <ul class="jd-list" aria-label="Job responsibilities">
        ${responsibilitiesHTML}
      </ul>
    </div>

    <div class="jd-section">
      <h3 class="jd-section__heading">Requirements</h3>
      <ul class="jd-list" aria-label="Job requirements">
        ${requirementsHTML}
      </ul>
    </div>

    <div class="jd-section">
      <h3 class="jd-section__heading">Tech Stack</h3>
      <div class="jd-tags" role="list" aria-label="Required technologies">
        ${skillsHTML}
      </div>
    </div>
  `;

    const applyNowBtn = modal.querySelector('#jd-apply-now-btn');
    if (applyNowBtn) {
        const clone = applyNowBtn.cloneNode(true);
        applyNowBtn.parentNode.replaceChild(clone, applyNowBtn);
        clone.addEventListener('click', () => {
            closeModal(modal);
            openApplyForm(id);
        });
    }

    openModal(modal);
}

function openApplyForm(id) {
    applyJobId = id;
    const job = jobs.find(j => j.id === id);
    const modal = document.getElementById('modal-apply');
    if (!modal) return;

    const titleEl = modal.querySelector('#apply-job-title');
    if (titleEl && job) {
        titleEl.textContent = `${job.title} @ ${job.company}`;
    }

    openModal(modal);
}

function openModal(modalBackdrop) {
    if (activeModal) closeModal(activeModal);

    activeModal = modalBackdrop;
    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    const closeBtn = modalBackdrop.querySelector('.btn-modal-close');
    setTimeout(() => {
        if (closeBtn) closeBtn.focus();
    }, 250);
}

function closeModal(modalBackdrop) {
    const target = modalBackdrop || activeModal;
    if (!target) return;

    target.classList.remove('is-open');
    document.body.style.overflow = '';
    activeModal = null;
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) {
        closeModal(activeModal);
    }
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
            closeModal(backdrop);
        }
    });
});

function initModalCloseButtons() {
    document.querySelectorAll('.btn-modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-backdrop');
            if (modal) closeModal(modal);
        });
    });
}
