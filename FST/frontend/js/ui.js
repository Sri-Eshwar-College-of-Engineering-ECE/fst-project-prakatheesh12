// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
});

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

// Modal Logic
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Auth State Management
function updateNavbarAuth() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    // Check if we already added auth items
    let userDisplay = document.getElementById('nav-user-display');
    let loginLink = document.getElementById('nav-login-link');
    
    // Clean up old ones
    if (userDisplay) userDisplay.remove();
    if (loginLink) loginLink.remove();

    const currentUserStr = localStorage.getItem('currentUser');
    
    // Insert before the theme toggle
    const themeToggleLi = navLinks.lastElementChild;
    
    if (currentUserStr) {
        const user = JSON.parse(currentUserStr);
        const li = document.createElement('li');
        li.id = 'nav-user-display';
        li.innerHTML = `<span style="font-weight:600; color:var(--primary-color)">Hello, ${user.name}</span> <a href="#" id="logout-btn" style="margin-left:15px; font-size:0.9rem;">Logout</a>`;
        navLinks.insertBefore(li, themeToggleLi);
        
        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        });
    } else {
        const li = document.createElement('li');
        li.id = 'nav-login-link';
        li.innerHTML = `<a href="login.html">Login</a>`;
        navLinks.insertBefore(li, themeToggleLi);
    }
}

// Call on load
document.addEventListener('DOMContentLoaded', updateNavbarAuth);
