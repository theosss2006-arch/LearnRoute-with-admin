window.addEventListener('DOMContentLoaded', function () {
    const canContinue = window.AdminCommon.ensureAdminAuth('../login/index.html');
    if (!canContinue) return;

    window.AdminCommon.mountSidebar('adminSidebar', 'students');

    const params = new URLSearchParams(window.location.search);
    const studentId = params.get('id');
    const student = window.AdminCommon.getStudentById(studentId);
    const container = document.getElementById('studentProfileContent');

    if (!student) {
        container.innerHTML = '<p class="empty-state">Student profile not found.</p>';
        return;
    }

    container.innerHTML = `
        <div class="profile-item"><h3>Name</h3><p>${student.name}</p></div>
        <div class="profile-item"><h3>Email</h3><p>${student.email}</p></div>
        <div class="profile-item"><h3>Phone</h3><p>${student.phone}</p></div>
        <div class="profile-item"><h3>Career Interest</h3><p>${student.selectedCareerLabel}</p></div>
        <div class="profile-item"><h3>Test Score</h3><p>${student.evaluationScore !== null ? student.evaluationScore : '-'}</p></div>
        <div class="profile-item"><h3>Learning Progress</h3><p>${student.learningProgress}</p></div>
        <div class="profile-item"><h3>Registration Date</h3><p>${window.AdminCommon.formatDateTime(student.registrationDate)}</p></div>
        <div class="profile-item"><h3>Level</h3><p>${student.level}</p></div>
    `;
});
