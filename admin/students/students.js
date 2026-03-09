let allStudents = [];
let filteredStudents = [];

window.addEventListener('DOMContentLoaded', function () {
    const canContinue = window.AdminCommon.ensureAdminAuth('../login/index.html');
    if (!canContinue) return;

    window.AdminCommon.mountSidebar('adminSidebar', 'students');

    allStudents = window.AdminCommon.getStudents();
    filteredStudents = allStudents.slice();

    const searchInput = document.getElementById('studentSearchInput');
    const sortSelect = document.getElementById('studentSortSelect');
    const exportBtn = document.getElementById('exportStudentsBtn');

    searchInput.addEventListener('input', applyFilters);
    sortSelect.addEventListener('change', applyFilters);
    exportBtn.addEventListener('click', function () {
        window.AdminCommon.exportStudentsCsv(filteredStudents);
    });

    renderStudentsTable();
});

function applyFilters() {
    const searchText = document.getElementById('studentSearchInput').value.trim().toLowerCase();
    const sortValue = document.getElementById('studentSortSelect').value;

    filteredStudents = allStudents.filter((student) => {
        const nameMatch = student.name.toLowerCase().includes(searchText);
        const emailMatch = student.email.toLowerCase().includes(searchText);
        return nameMatch || emailMatch;
    });

    filteredStudents.sort((a, b) => {
        const aTime = new Date(a.registrationDate).getTime();
        const bTime = new Date(b.registrationDate).getTime();
        return sortValue === 'oldest' ? aTime - bTime : bTime - aTime;
    });

    renderStudentsTable();
}

function renderStudentsTable() {
    const tableBody = document.getElementById('studentsTableBody');
    tableBody.innerHTML = '';

    if (filteredStudents.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8">No students found for the current filter.</td></tr>';
        return;
    }

    filteredStudents.forEach((student) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.selectedCareerLabel}</td>
            <td>${window.AdminCommon.formatDate(student.registrationDate)}</td>
            <td>${student.evaluationScore !== null ? student.evaluationScore : '-'}</td>
            <td>${student.level}</td>
            <td>
                <div class="table-actions">
                    <a class="admin-btn admin-btn-light" href="../student-profile/index.html?id=${encodeURIComponent(student.id)}">View Details</a>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}
