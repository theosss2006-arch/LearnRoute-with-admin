window.addEventListener('DOMContentLoaded', function () {
    const canContinue = window.AdminCommon.ensureAdminAuth('../login/index.html');
    if (!canContinue) return;

    window.AdminCommon.mountSidebar('adminSidebar', 'notices');
    bindNoticeForm();
    renderNoticesTable();
});

function bindNoticeForm() {
    const form = document.getElementById('noticeForm');
    const resetBtn = document.getElementById('noticeResetBtn');
    const dateInput = document.getElementById('noticeDatePosted');
    dateInput.value = new Date().toISOString().slice(0, 10);

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const noticeId = document.getElementById('noticeId').value.trim();
        const title = document.getElementById('noticeTitle').value.trim();
        const description = document.getElementById('noticeDescription').value.trim();
        const careerSuggestion = document.getElementById('noticeCareerSuggestion').value.trim();
        const targetAudience = document.getElementById('noticeTargetAudience').value;
        const datePosted = document.getElementById('noticeDatePosted').value;

        window.AdminCommon.saveNotice({
            id: noticeId || `notice-${Date.now()}`,
            title,
            description,
            careerSuggestion,
            targetAudience,
            datePosted: new Date(`${datePosted}T09:00:00`).toISOString()
        });

        resetNoticeForm();
        renderNoticesTable();
    });

    resetBtn.addEventListener('click', resetNoticeForm);
}

function resetNoticeForm() {
    document.getElementById('noticeId').value = '';
    document.getElementById('noticeForm').reset();
    document.getElementById('noticeDatePosted').value = new Date().toISOString().slice(0, 10);
    document.getElementById('noticeTargetAudience').value = 'all';
}

function renderNoticesTable() {
    const tableBody = document.getElementById('noticesTableBody');
    const notices = window.AdminCommon.getNotices();
    tableBody.innerHTML = '';

    if (notices.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6">No notices available.</td></tr>';
        return;
    }

    notices.forEach((notice) => {
        const targetClass = notice.targetAudience === 'all' ? 'all' : 'path';
        const targetLabel = notice.targetAudience === 'all'
            ? 'All students'
            : window.AdminCommon.getCareerLabel(notice.targetAudience);

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${notice.title}</td>
            <td>${notice.description}</td>
            <td>${notice.careerSuggestion || '-'}</td>
            <td><span class="pill ${targetClass}">${targetLabel}</span></td>
            <td>${window.AdminCommon.formatDate(notice.datePosted)}</td>
            <td>
                <div class="table-actions">
                    <button class="admin-btn admin-btn-light" data-action="edit" data-id="${notice.id}" type="button">Edit</button>
                    <button class="admin-btn admin-btn-danger" data-action="delete" data-id="${notice.id}" type="button">Delete</button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });

    tableBody.querySelectorAll('button[data-action="edit"]').forEach((button) => {
        button.addEventListener('click', function () {
            const noticeId = this.getAttribute('data-id');
            startEditNotice(noticeId);
        });
    });

    tableBody.querySelectorAll('button[data-action="delete"]').forEach((button) => {
        button.addEventListener('click', function () {
            const noticeId = this.getAttribute('data-id');
            const shouldDelete = window.confirm('Delete this notice?');
            if (!shouldDelete) return;
            window.AdminCommon.deleteNotice(noticeId);
            renderNoticesTable();
        });
    });
}

function startEditNotice(noticeId) {
    const notice = window.AdminCommon.getNotices().find((item) => item.id === noticeId);
    if (!notice) return;

    document.getElementById('noticeId').value = notice.id;
    document.getElementById('noticeTitle').value = notice.title;
    document.getElementById('noticeDescription').value = notice.description;
    document.getElementById('noticeCareerSuggestion').value = notice.careerSuggestion || '';
    document.getElementById('noticeTargetAudience').value = notice.targetAudience || 'all';
    document.getElementById('noticeDatePosted').value = new Date(notice.datePosted).toISOString().slice(0, 10);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
