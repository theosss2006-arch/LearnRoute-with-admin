window.addEventListener('DOMContentLoaded', function () {
    if (window.AdminCommon.isAdminAuthenticated()) {
        window.location.href = '../dashboard/index.html';
        return;
    }

    const form = document.getElementById('adminLoginForm');
    const errorNode = document.getElementById('adminLoginError');
    const emailInput = document.getElementById('adminEmail');
    const passwordInput = document.getElementById('adminPassword');

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        errorNode.textContent = '';

        const result = window.AdminCommon.loginAdmin(emailInput.value, passwordInput.value);
        if (!result.success) {
            errorNode.textContent = result.message;
            return;
        }

        window.location.href = '../dashboard/index.html';
    });
});
