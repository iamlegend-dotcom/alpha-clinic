(function() {
    'use strict';

    // ---------- DOM ELEMENTS ----------
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');
    const pages = document.querySelectorAll('.page');
    const currentDateEl = document.getElementById('currentDate');

    // ---------- SET CURRENT DATE ----------
    function updateDate() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        currentDateEl.textContent = now.toLocaleDateString('en-US', options);
    }
    updateDate();

    // ---------- SIDEBAR MOBILE TOGGLE ----------
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('open');
        const expanded = sidebar.classList.contains('open');
        menuToggle.setAttribute('aria-expanded', expanded);
        menuToggle.innerHTML = expanded ? '<i class="fa fa-times"></i>' : '<i class="fa fa-bars"></i>';
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 991.98 && sidebar.classList.contains('open')) {
            if (!sidebar.contains(e.target) && e.target !== menuToggle && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('open');
                menuToggle.innerHTML = '<i class="fa fa-bars"></i>';
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // ---------- NAVIGATION (SPA) ----------
    function navigateTo(pageId) {
        // Update active link
        sidebarLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });

        // Show corresponding page
        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === 'page-' + pageId) {
                page.classList.add('active');
            }
        });

        // Close sidebar on mobile after navigation
        if (window.innerWidth <= 991.98 && sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
            menuToggle.innerHTML = '<i class="fa fa-bars"></i>';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.dataset.page;
            navigateTo(pageId);
        });
    });

    // ---------- ACTIVE PAGE ON LOAD ----------
    // Default to dashboard if no hash, otherwise use hash
    function getInitialPage() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById('page-' + hash)) {
            return hash;
        }
        return 'dashboard';
    }

    const initialPage = getInitialPage();
    navigateTo(initialPage);

    // Update hash on navigation (for bookmarking)
    window.addEventListener('hashchange', function() {
        const newPage = window.location.hash.substring(1) || 'dashboard';
        navigateTo(newPage);
    });

    // Set hash when navigating via sidebar
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function() {
            const pageId = this.dataset.page;
            if (pageId !== 'logout') {
                history.pushState(null, null, '#' + pageId);
            } else {
                // Logout simulation: redirect to home or login
                alert('You have been logged out.');
                window.location.href = 'index.html'; // Or login page
            }
        });
    });

    // Handle browser back/forward
    window.addEventListener('popstate', function() {
        const pageId = window.location.hash.substring(1) || 'dashboard';
        navigateTo(pageId);
    });

    // ---------- ANIMATE ON LOAD (fadeInUp for dashboard) ----------
    // Already handled by animate.css classes in HTML; we could also use Intersection Observer for scroll animations, but static is fine.

    /* ---------- LOAD PATIENT DATA FROM PORTAL ---------- */
(function() {
    const user = JSON.parse(localStorage.getItem('alphaClinicUser'));
    if (!user) {
        // No user data – send back to portal
        window.location.href = 'patient-portal.html';
        return;
    }

    // Update the welcome message in the header
    const welcomeMsg = document.querySelector('.welcome-msg strong');
    if (welcomeMsg) {
        welcomeMsg.textContent = user.name || 'Patient';
    }

    // Optionally update the avatar image if you store an image URL later
    // const avatar = document.querySelector('.avatar');
    // if (avatar && user.avatar) {
    //     avatar.src = user.avatar;
    // }

    // You can also update the user dropdown / sidebar with patient name
    // Example: document.querySelector('.user-dropdown .avatar')?.setAttribute('alt', user.name);
})();
})();