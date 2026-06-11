function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('show');
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value;
    if (email && email.includes('@')) {
        alert('Thank you for subscribing!');
        document.getElementById('newsletterEmail').value = '';
    } else {
        alert('Please enter a valid email.');
    }
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(e) {
    const nav = document.getElementById('navLinks');
    if (nav && !nav.contains(e.target) && !e.target.closest('.mobile-menu')) {
        if (window.innerWidth <= 768) {
            nav.classList.remove('show');
        }
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
