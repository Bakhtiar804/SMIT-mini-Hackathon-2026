// Function to navigate to login page
function goToLogin() {
    // Isko aap apni login file ke name se change kar sakte hain
    window.location.href = "login.html"; 
}

// Simple animation on scroll
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.stat-card, .flow-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});

// Button Click Actions
document.querySelectorAll('.btn-open').forEach(button => {
    button.addEventListener('click', () => {
        alert('Opening request details...');
    });
});

document.querySelector('.btn-pill').addEventListener('click', () => {
    console.log('Navigating to full feed...');
});

function openRequestDetails() {
    // Simple redirection to login page
    window.location.href = "../login page/index.html";
}
function goToLogin() {
    // Isko aap apni login file ke name se change kar sakte hain
    window.location.href = "login.html"; 
}