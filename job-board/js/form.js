const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
const URL_REGEX = /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z]{2,6}([-a-zA-Z0-9@:%_+.~#?&/=]*)$/;

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errEl = document.getElementById(`${fieldId}-error`);

    if (field) {
        field.classList.add('has-error');
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', `${fieldId}-error`);
    }

    if (errEl) {
        errEl.textContent = message;
        errEl.classList.add('visible');
    }
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errEl = document.getElementById(`${fieldId}-error`);

    if (field) {
        field.classList.remove('has-error');
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
    }

    if (errEl) {
        errEl.textContent = '';
        errEl.classList.remove('visible');
    }
}

function clearAllErrors() {
    const fields = ['apply-firstname', 'apply-lastname', 'apply-email',
        'apply-phone', 'apply-url', 'apply-resume', 'apply-cover'];
    fields.forEach(clearError);
}

function validateForm() {
    let isValid = true;
    clearAllErrors();

    const firstName = document.getElementById('apply-firstname');
    if (!firstName || !firstName.value.trim()) {
        showError('apply-firstname', 'First name is required.');
        isValid = false;
    }

    const lastName = document.getElementById('apply-lastname');
    if (!lastName || !lastName.value.trim()) {
        showError('apply-lastname', 'Last name is required.');
        isValid = false;
    }

    const email = document.getElementById('apply-email');
    if (!email || !email.value.trim()) {
        showError('apply-email', 'Email address is required.');
        isValid = false;
    } else if (!EMAIL_REGEX.test(email.value.trim())) {
        showError('apply-email', 'Please enter a valid email address.');
        isValid = false;
    }

    const phone = document.getElementById('apply-phone');
    if (!phone || !phone.value.trim()) {
        showError('apply-phone', 'Phone number is required.');
        isValid = false;
    } else if (!/^[\d\s\+\-\(\)]{7,20}$/.test(phone.value.trim())) {
        showError('apply-phone', 'Please enter a valid phone number.');
        isValid = false;
    }

    const url = document.getElementById('apply-url');
    if (url && url.value.trim() && !URL_REGEX.test(url.value.trim())) {
        showError('apply-url', 'Please enter a valid URL (e.g. https://linkedin.com/in/you).');
        isValid = false;
    }

    const resume = document.getElementById('apply-resume');
    if (!resume || !resume.files || resume.files.length === 0) {
        showError('apply-resume', 'Please upload your resume (PDF, DOC, or DOCX).');
        isValid = false;
    } else {
        const file = resume.files[0];
        const allowed = ['application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const extAllowed = /\.(pdf|doc|docx)$/i.test(file.name);
        if (!allowed.includes(file.type) && !extAllowed) {
            showError('apply-resume', 'Only PDF, DOC, or DOCX files are accepted.');
            isValid = false;
        }
    }

    const cover = document.getElementById('apply-cover');
    if (!cover || !cover.value.trim()) {
        showError('apply-cover', 'Please write a short cover note.');
        isValid = false;
    } else if (cover.value.trim().length < 30) {
        showError('apply-cover', 'Your cover note must be at least 30 characters.');
        isValid = false;
    }

    return isValid;
}

function resetForm() {
    const form = document.getElementById('apply-form');
    if (form) form.reset();

    clearAllErrors();

    const fileDisplay = document.getElementById('resume-filename');
    if (fileDisplay) fileDisplay.textContent = '';
}

function handleFileSelect() {
    const resumeInput = document.getElementById('apply-resume');
    const fileDisplay = document.getElementById('resume-filename');

    if (!resumeInput || !fileDisplay) return;

    resumeInput.addEventListener('change', () => {
        clearError('apply-resume');
        if (resumeInput.files && resumeInput.files.length > 0) {
            const file = resumeInput.files[0];
            const sizeMB = (file.size / 1024 / 1024).toFixed(1);
            fileDisplay.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"
          aria-hidden="true">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        ${file.name} (${sizeMB} MB)
      `;
        } else {
            fileDisplay.textContent = '';
        }
    });
}

function showSuccessModal() {
    const modal = document.getElementById('modal-success');
    if (modal) openModal(modal);
}

function handleFormSubmit(e) {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
        const firstError = document.querySelector('.form-control.has-error, .file-upload-area.has-error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
        return;
    }

    const applyModal = document.getElementById('modal-apply');
    if (applyModal) closeModal(applyModal);

    setTimeout(() => {
        showSuccessModal();
        resetForm();
    }, 300);
}

function initRealtimeClear() {
    const fieldIds = ['apply-firstname', 'apply-lastname', 'apply-email',
        'apply-phone', 'apply-url', 'apply-cover'];

    fieldIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', () => clearError(id));
        }
    });
}

function initSuccessModal() {
    const doneBtn = document.getElementById('btn-success-done');
    if (doneBtn) {
        doneBtn.addEventListener('click', () => {
            const modal = document.getElementById('modal-success');
            if (modal) closeModal(modal);
        });
    }
}

function initForm() {
    const form = document.getElementById('apply-form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    handleFileSelect();
    initRealtimeClear();
    initSuccessModal();

    const cancelBtn = document.getElementById('apply-cancel-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            const modal = document.getElementById('modal-apply');
            if (modal) closeModal(modal);
        });
    }
}
