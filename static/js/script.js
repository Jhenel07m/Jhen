function smoothScrollTo(targetId, offset = 100) {
    const targetElement = document.querySelector(targetId);
    if (!targetElement) {
        console.warn(`Target element ${targetId} not found.`);
        return;
    }
    const targetPosition = targetElement.offsetTop - offset;
    if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    } else {
        window.scrollTo(0, targetPosition);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                smoothScrollTo(href);
            }
        });
    });
});

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 120;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`nav a[href="#${section.id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
});

const modal = document.getElementById('auth-modal');
const mainContent = document.getElementById('main-content');
const closeBtn = document.querySelector('.close');

window.addEventListener('load', () => {
    modal.style.display = 'block';
});

closeBtn.onclick = function() {
    modal.style.display = 'none';
};

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab');
    const tabButtons = document.querySelectorAll('.tab-button');
    tabs.forEach(tab => tab.classList.remove('active'));
    tabButtons.forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Login successful!');
    modal.style.display = 'none';
    mainContent.style.display = 'block';
});

document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    alert('Sign up successful!');
    modal.style.display = 'none';
    mainContent.style.display = 'block';
    
});