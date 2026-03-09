window.addEventListener('DOMContentLoaded', function () {
    const canContinue = window.AdminCommon.ensureAdminAuth('../login/index.html');
    if (!canContinue) return;

    window.AdminCommon.mountSidebar('adminSidebar', 'dashboard');

    const students = window.AdminCommon.getStudents();
    const notices = window.AdminCommon.getNotices();
    const latestStudents = students.slice(0, 5);

    document.getElementById('totalStudents').textContent = String(students.length);
    document.getElementById('latestStudentsCount').textContent = String(latestStudents.length);
    document.getElementById('totalNotices').textContent = String(notices.length);

    const tableBody = document.getElementById('latestStudentsTableBody');
    tableBody.innerHTML = '';

    if (latestStudents.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5">No registrations yet.</td></tr>';
        return;
    }

    latestStudents.forEach((student) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.selectedCareerLabel}</td>
            <td>${window.AdminCommon.formatDate(student.registrationDate)}</td>
            <td>${student.level}</td>
        `;
        tableBody.appendChild(row);
    });
});
