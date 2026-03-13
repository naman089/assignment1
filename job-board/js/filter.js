let currentFilters = {
    keyword: '',
    location: '',
    types: [],
    workModes: [],
    experiences: [],
    salary: '',
    categories: [],
    sort: 'recent',
};

function salaryInBucket(salaryNum, bucket) {
    switch (bucket) {
        case 'under50': return salaryNum < 50000;
        case '50to100': return salaryNum >= 50000 && salaryNum < 100000;
        case '100to150': return salaryNum >= 100000 && salaryNum < 150000;
        case '150plus': return salaryNum >= 150000;
        default: return true;
    }
}

function sortJobs(jobsArr, sortBy) {
    const copy = [...jobsArr];
    switch (sortBy) {
        case 'salary':
            return copy.sort((a, b) => b.salaryNum - a.salaryNum);
        case 'recent':
            return copy.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        case 'relevance':
        default:
            if (currentFilters.keyword) {
                const kw = currentFilters.keyword.toLowerCase();
                return copy.sort((a, b) => {
                    const aScore = a.title.toLowerCase().includes(kw) ? 1 : 0;
                    const bScore = b.title.toLowerCase().includes(kw) ? 1 : 0;
                    return bScore - aScore;
                });
            }
            return copy;
    }
}

function applyFilters() {
    let result = [...jobs];

    if (currentFilters.keyword) {
        const kw = currentFilters.keyword.toLowerCase();
        result = result.filter(j =>
            j.title.toLowerCase().includes(kw) ||
            j.company.toLowerCase().includes(kw) ||
            j.skills.some(s => s.toLowerCase().includes(kw))
        );
    }

    if (currentFilters.location && currentFilters.location !== 'all') {
        const loc = currentFilters.location;
        result = result.filter(j =>
            j.workMode.toLowerCase() === loc.toLowerCase() ||
            j.location.toLowerCase().includes(loc.toLowerCase())
        );
    }

    if (currentFilters.types.length > 0) {
        result = result.filter(j => currentFilters.types.includes(j.type));
    }

    if (currentFilters.workModes.length > 0) {
        result = result.filter(j => currentFilters.workModes.includes(j.workMode));
    }

    if (currentFilters.experiences.length > 0) {
        result = result.filter(j => currentFilters.experiences.includes(j.experience));
    }

    if (currentFilters.salary) {
        result = result.filter(j => salaryInBucket(j.salaryNum, currentFilters.salary));
    }

    if (currentFilters.categories.length > 0) {
        result = result.filter(j => currentFilters.categories.includes(j.category));
    }

    result = sortJobs(result, currentFilters.sort);

    renderJobs(result);
    renderFilterChips();
}

function renderFilterChips() {
    const chipsContainer = document.getElementById('filter-chips');
    if (!chipsContainer) return;

    const chips = [];

    if (currentFilters.keyword) {
        chips.push({ label: `"${currentFilters.keyword}"`, key: 'keyword', value: '' });
    }

    if (currentFilters.location && currentFilters.location !== 'all') {
        chips.push({ label: currentFilters.location, key: 'location', value: '' });
    }

    currentFilters.types.forEach(t =>
        chips.push({ label: t, key: 'types', value: t })
    );

    currentFilters.workModes.forEach(m =>
        chips.push({ label: m, key: 'workModes', value: m })
    );

    currentFilters.experiences.forEach(e =>
        chips.push({ label: e, key: 'experiences', value: e })
    );

    if (currentFilters.salary) {
        const labels = { under50: '< $50k', '50to100': '$50k–$100k', '100to150': '$100k–$150k', '150plus': '$150k+' };
        chips.push({ label: labels[currentFilters.salary] || currentFilters.salary, key: 'salary', value: '' });
    }

    currentFilters.categories.forEach(c =>
        chips.push({ label: c, key: 'categories', value: c })
    );

    let html = chips.map(chip => `
    <button
      class="chip"
      data-key="${chip.key}"
      data-value="${chip.value}"
      aria-label="Remove filter: ${chip.label}"
    >
      ${chip.label}
      <span class="chip__remove" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </span>
    </button>
  `).join('');

    if (chips.length > 0) {
        html += `<button class="chip__clear-all" id="chip-clear-all" aria-label="Clear all filters">Clear all</button>`;
    }

    chipsContainer.innerHTML = html;

    chipsContainer.querySelectorAll('.chip[data-key]').forEach(chip => {
        chip.addEventListener('click', () => {
            removeFilter(chip.dataset.key, chip.dataset.value);
        });
    });

    const clearAll = document.getElementById('chip-clear-all');
    if (clearAll) {
        clearAll.addEventListener('click', clearAllFilters);
    }
}

function removeFilter(key, value) {
    switch (key) {
        case 'keyword':
            currentFilters.keyword = '';
            const kwInput = document.getElementById('search-input');
            if (kwInput) kwInput.value = '';
            break;

        case 'location':
            currentFilters.location = '';
            const locSel = document.getElementById('location-select');
            if (locSel) locSel.value = 'all';
            break;

        case 'types':
            currentFilters.types = currentFilters.types.filter(v => v !== value);
            uncheckSidebarItem('type', value);
            break;

        case 'workModes':
            currentFilters.workModes = currentFilters.workModes.filter(v => v !== value);
            uncheckSidebarItem('workmode', value);
            break;

        case 'experiences':
            currentFilters.experiences = currentFilters.experiences.filter(v => v !== value);
            uncheckSidebarItem('experience', value);
            break;

        case 'salary':
            currentFilters.salary = '';
            uncheckSidebarSalary();
            break;

        case 'categories':
            currentFilters.categories = currentFilters.categories.filter(v => v !== value);
            uncheckSidebarItem('category', value);
            break;
    }

    currentPage = 1;
    applyFilters();
}

function clearAllFilters() {
    currentFilters = {
        keyword: '',
        location: '',
        types: [],
        workModes: [],
        experiences: [],
        salary: '',
        categories: [],
        sort: currentFilters.sort,
    };

    const kwInput = document.getElementById('search-input');
    if (kwInput) kwInput.value = '';

    const locSel = document.getElementById('location-select');
    if (locSel) locSel.value = 'all';

    document.querySelectorAll('.sidebar input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });

    currentPage = 1;
    applyFilters();
}

function uncheckSidebarItem(name, value) {
    const cb = document.querySelector(`.sidebar input[name="${name}"][value="${value}"]`);
    if (cb) cb.checked = false;
}

function uncheckSidebarSalary() {
    document.querySelectorAll('.sidebar input[name="salary"]').forEach(r => {
        r.checked = false;
    });
}

function initFilters() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentFilters.keyword = searchInput.value.trim();
            currentPage = 1;
            applyFilters();
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                currentFilters.keyword = searchInput.value.trim();
                currentPage = 1;
                applyFilters();
            }
        });
    }

    const heroSearchBtn = document.getElementById('hero-search-btn');
    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', () => {
            if (searchInput) currentFilters.keyword = searchInput.value.trim();
            currentPage = 1;
            applyFilters();
            document.getElementById('listings-section')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    const locationSelect = document.getElementById('location-select');
    if (locationSelect) {
        locationSelect.addEventListener('change', () => {
            currentFilters.location = locationSelect.value;
            currentPage = 1;
            applyFilters();
        });
    }

    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.addEventListener('change', (e) => {
            const input = e.target;
            if (input.type !== 'checkbox' && input.type !== 'radio') return;

            const { name, value, checked } = input;

            if (name === 'type') {
                if (checked) currentFilters.types.push(value);
                else currentFilters.types = currentFilters.types.filter(v => v !== value);
            }

            if (name === 'workmode') {
                if (checked) currentFilters.workModes.push(value);
                else currentFilters.workModes = currentFilters.workModes.filter(v => v !== value);
            }

            if (name === 'experience') {
                if (checked) currentFilters.experiences.push(value);
                else currentFilters.experiences = currentFilters.experiences.filter(v => v !== value);
            }

            if (name === 'salary') {
                currentFilters.salary = checked ? value : '';
            }

            if (name === 'category') {
                if (checked) currentFilters.categories.push(value);
                else currentFilters.categories = currentFilters.categories.filter(v => v !== value);
            }

            currentPage = 1;
            applyFilters();
        });
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            currentFilters.sort = sortSelect.value;
            applyFilters();
        });
    }

    document.querySelectorAll('.view-toggle__btn').forEach(btn => {
        btn.addEventListener('click', () => {
            toggleView(btn.dataset.view);
        });
    });

    const sidebarHeader = document.querySelector('.sidebar__header');
    const sidebarBody = document.querySelector('.sidebar__body');
    const sidebarIcon = sidebarHeader?.querySelector('.sidebar__toggle-icon');

    if (sidebarHeader && sidebarBody) {
        sidebarHeader.addEventListener('click', () => {
            const isOpen = sidebarBody.classList.toggle('is-open');
            if (sidebarIcon) {
                sidebarIcon.classList.toggle('is-open', isOpen);
            }
            sidebarHeader.setAttribute('aria-expanded', isOpen);
        });
    }

    const sidebarClear = document.getElementById('sidebar-clear-btn');
    if (sidebarClear) {
        sidebarClear.addEventListener('click', clearAllFilters);
    }

    const mobileFilterBtn = document.getElementById('btn-mobile-filter');
    if (mobileFilterBtn && sidebarBody) {
        mobileFilterBtn.addEventListener('click', () => {
            const isOpen = sidebarBody.classList.toggle('is-open');
            if (sidebarIcon) sidebarIcon.classList.toggle('is-open', isOpen);
        });
    }
}
