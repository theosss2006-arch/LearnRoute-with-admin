(function () {
    const STORAGE_KEYS = {
        users: 'users',
        notices: 'adminNotices',
        adminSession: 'adminSession'
    };

    const ADMIN_CREDENTIALS = {
        email: 'admin@learnroute.com',
        password: 'Admin@123'
    };

    const DEFAULT_NOTICES = [
        {
            id: 'notice-1',
            title: 'New Career Path Added: Cybersecurity',
            description: 'Explore the cybersecurity path for high-demand security roles across industries.',
            careerSuggestion: 'Cybersecurity',
            targetAudience: 'all',
            datePosted: new Date('2026-03-01T10:00:00').toISOString()
        },
        {
            id: 'notice-2',
            title: 'Top Skills Required for Data Science',
            description: 'Focus on statistics, Python, SQL, and model interpretation to improve your profile.',
            careerSuggestion: 'Data Science',
            targetAudience: 'data-scientist',
            datePosted: new Date('2026-03-04T16:30:00').toISOString()
        },
        {
            id: 'notice-3',
            title: 'Government Job Preparation Tips',
            description: 'Build a daily revision schedule and prioritize previous year question papers.',
            careerSuggestion: 'Government Exams',
            targetAudience: 'upsc',
            datePosted: new Date('2026-03-07T09:15:00').toISOString()
        }
    ];

    const DUMMY_STUDENTS = [
        {
            id: 'dummy-1',
            firstName: 'Ananya',
            lastName: 'Raman',
            email: 'ananya.raman@example.com',
            phone: '9876543210',
            selectedCareer: 'data-scientist',
            createdAt: '2026-03-03T08:20:00.000Z',
            evaluationScore: 82,
            learningProgress: '82%'
        },
        {
            id: 'dummy-2',
            firstName: 'Vikram',
            lastName: 'Patel',
            email: 'vikram.patel@example.com',
            phone: '9123456780',
            selectedCareer: 'software-developer',
            createdAt: '2026-03-05T11:50:00.000Z',
            evaluationScore: 67,
            learningProgress: '67%'
        },
        {
            id: 'dummy-3',
            firstName: 'Meera',
            lastName: 'S',
            email: 'meera.s@example.com',
            phone: '9988776655',
            selectedCareer: 'upsc',
            createdAt: '2026-03-06T14:15:00.000Z',
            evaluationScore: 44,
            learningProgress: '44%'
        }
    ];

    function parseJSON(value, fallback) {
        try {
            return JSON.parse(value);
        } catch (error) {
            return fallback;
        }
    }

    function readStorageArray(key) {
        const value = localStorage.getItem(key);
        const parsed = parseJSON(value, []);
        return Array.isArray(parsed) ? parsed : [];
    }

    function writeStorageArray(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function ensureNoticesSeeded() {
        const notices = readStorageArray(STORAGE_KEYS.notices);
        if (notices.length === 0) {
            writeStorageArray(STORAGE_KEYS.notices, DEFAULT_NOTICES);
        }
    }

    function getCareerLabel(careerKey) {
        if (!careerKey) return 'Not selected';
        return String(careerKey)
            .split('-')
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
            .join(' ');
    }

    function getLevelFromScore(score) {
        if (!Number.isFinite(score)) return 'Beginner';
        if (score >= 80) return 'Advanced';
        if (score >= 50) return 'Average';
        return 'Beginner';
    }

    function normalizeStudent(user, index) {
        const registrationDate = user.createdAt || user.registrationDate || new Date().toISOString();
        const score = Number.isFinite(Number(user.evaluationScore)) ? Number(user.evaluationScore) : null;
        const level = user.level || getLevelFromScore(score);
        const displayName = [user.firstName, user.lastName].filter(Boolean).join(' ').trim() || user.name || `Student ${index + 1}`;
        const rawProgress = user.learningProgress || (score !== null ? `${score}%` : 'Not started');

        return {
            id: user.id || `student-${index + 1}`,
            name: displayName,
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            email: user.email || '-',
            phone: user.phone || user.phoneNumber || '-',
            selectedCareer: user.selectedCareer || '',
            selectedCareerLabel: getCareerLabel(user.selectedCareer),
            registrationDate,
            evaluationScore: score,
            level,
            learningProgress: rawProgress
        };
    }

    function getStudents() {
        const users = readStorageArray(STORAGE_KEYS.users);
        const source = users.length > 0 ? users : DUMMY_STUDENTS;

        return source
            .map(normalizeStudent)
            .sort((a, b) => new Date(b.registrationDate).getTime() - new Date(a.registrationDate).getTime());
    }

    function getStudentById(studentId) {
        return getStudents().find((student) => String(student.id) === String(studentId)) || null;
    }

    function isAdminAuthenticated() {
        const session = parseJSON(localStorage.getItem(STORAGE_KEYS.adminSession), null);
        return Boolean(session && session.role === 'admin' && session.email);
    }

    function ensureAdminAuth(redirectPath) {
        if (!isAdminAuthenticated()) {
            window.location.href = redirectPath || '../login/index.html';
            return false;
        }
        return true;
    }

    function loginAdmin(email, password) {
        const normalizedEmail = String(email || '').trim().toLowerCase();
        const isValid = normalizedEmail === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;

        if (!isValid) {
            return { success: false, message: 'Invalid admin credentials.' };
        }

        const adminSession = {
            role: 'admin',
            email: ADMIN_CREDENTIALS.email,
            loginAt: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEYS.adminSession, JSON.stringify(adminSession));
        return { success: true };
    }

    function logoutAdmin() {
        localStorage.removeItem(STORAGE_KEYS.adminSession);
        window.location.href = '../login/index.html';
    }

    function getNotices() {
        ensureNoticesSeeded();
        return readStorageArray(STORAGE_KEYS.notices)
            .sort((a, b) => new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime());
    }

    function saveNotice(noticePayload) {
        const notices = getNotices();
        const existingIndex = notices.findIndex((item) => item.id === noticePayload.id);
        const normalizedNotice = {
            id: noticePayload.id || `notice-${Date.now()}`,
            title: noticePayload.title || '',
            description: noticePayload.description || '',
            careerSuggestion: noticePayload.careerSuggestion || '',
            targetAudience: noticePayload.targetAudience || 'all',
            datePosted: noticePayload.datePosted || new Date().toISOString()
        };

        if (existingIndex >= 0) {
            notices[existingIndex] = normalizedNotice;
        } else {
            notices.push(normalizedNotice);
        }
        writeStorageArray(STORAGE_KEYS.notices, notices);
        return normalizedNotice;
    }

    function deleteNotice(noticeId) {
        const filtered = getNotices().filter((item) => item.id !== noticeId);
        writeStorageArray(STORAGE_KEYS.notices, filtered);
    }

    function formatDate(dateValue) {
        if (!dateValue) return '-';
        const date = new Date(dateValue);
        if (Number.isNaN(date.getTime())) return '-';
        return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    }

    function formatDateTime(dateValue) {
        if (!dateValue) return '-';
        const date = new Date(dateValue);
        if (Number.isNaN(date.getTime())) return '-';
        return date.toLocaleString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    function exportStudentsCsv(students) {
        const rows = [
            ['Student Name', 'Email', 'Phone Number', 'Selected Career Path', 'Registration Date', 'Evaluation Score', 'Level']
        ];

        students.forEach((student) => {
            rows.push([
                student.name,
                student.email,
                student.phone,
                student.selectedCareerLabel,
                formatDate(student.registrationDate),
                student.evaluationScore !== null ? String(student.evaluationScore) : '-',
                student.level
            ]);
        });

        const csvContent = rows
            .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','))
            .join('\n');

        const link = document.createElement('a');
        link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);
        link.download = `learnroute-students-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function mountSidebar(containerId, activePage) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="admin-brand">
                <h2>LearnRoute Admin</h2>
                <p>Control Center</p>
            </div>
            <nav class="admin-nav">
                <a href="../dashboard/index.html" class="admin-nav-link ${activePage === 'dashboard' ? 'active' : ''}">Dashboard</a>
                <a href="../students/index.html" class="admin-nav-link ${activePage === 'students' ? 'active' : ''}">Students</a>
                <a href="../notices/index.html" class="admin-nav-link ${activePage === 'notices' ? 'active' : ''}">Notices</a>
            </nav>
            <button id="adminLogoutBtn" class="admin-btn admin-btn-outline">Logout</button>
        `;

        const logoutBtn = document.getElementById('adminLogoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', logoutAdmin);
        }
    }

    window.AdminCommon = {
        STORAGE_KEYS,
        ADMIN_CREDENTIALS,
        ensureAdminAuth,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        getStudents,
        getStudentById,
        getNotices,
        saveNotice,
        deleteNotice,
        formatDate,
        formatDateTime,
        exportStudentsCsv,
        mountSidebar,
        getCareerLabel
    };
})();
