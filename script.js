document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const userSelect = document.getElementById('userSelect');
    const roleSelect = document.getElementById('roleSelect');

    // Handle Form Submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const sessionData = {
            user: userSelect.value,
            role: roleSelect.value,
            timestamp: new Date().toISOString()
        };

        // Save to LocalStorage as mentioned in the UI description
        localStorage.setItem('helphub_session', JSON.stringify(sessionData));

        alert(`Welcome, ${sessionData.user}! Redirecting to dashboard...`);
        
        // In a real app, you'd use: window.location.href = '/dashboard';
    });
});