/* ============================================================
   Auth Guard — FacilityOps AI (Plain JS, NO ES modules)
   Checks sessionStorage/localStorage for login session.
   ============================================================ */

(function () {

  // ── Check session ──────────────────────────────────────────
  function getSession() {
    var s = sessionStorage.getItem('fops_user') || localStorage.getItem('fops_user');
    if (!s) return null;
    try { return JSON.parse(s); } catch (e) { return null; }
  }

  var session = getSession();

  if (!session) {
    window.location.href = 'index.html';
    return;
  }

  // ── Inject user info into UI ───────────────────────────────
  function injectUser(user) {
    var nameEl   = document.getElementById('profile-name');
    var roleEl   = document.getElementById('profile-role');
    var avatarEl = document.getElementById('profile-avatar');
    var emailEl  = document.getElementById('dropdown-email');

    var initials = (user.displayName || 'U')
      .split(' ')
      .map(function (w) { return w[0]; })
      .slice(0, 2)
      .join('')
      .toUpperCase();

    if (nameEl)   nameEl.textContent   = user.displayName || 'User';
    if (roleEl)   roleEl.textContent   = user.role || 'Facility Manager';
    if (emailEl)  emailEl.textContent  = user.email || '';
    if (avatarEl) avatarEl.textContent = initials;
  }

  // ── Logout function ────────────────────────────────────────
  window.facilityOpsLogout = function () {
    sessionStorage.removeItem('fops_user');
    localStorage.removeItem('fops_user');
    window.location.href = 'index.html';
  };

  // ── Hide loading overlay ────────────────────────────────────
  function hideOverlay() {
    var overlay = document.getElementById('auth-loading');
    if (overlay) {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.3s';
      setTimeout(function () {
        overlay.style.display = 'none';
      }, 300);
    }
  }

  // ── Run on DOM ready ───────────────────────────────────────
  function init() {
    hideOverlay();
    injectUser(session);

    // Attach logout to all logout buttons
    var logoutBtns = document.querySelectorAll('.do-logout');
    logoutBtns.forEach(function (btn) {
      btn.addEventListener('click', window.facilityOpsLogout);
    });

    // Sidebar nav active state
    var navItems = document.querySelectorAll('.nav-item[data-page]');
    navItems.forEach(function (item) {
      item.addEventListener('click', function () {
        navItems.forEach(function (n) { n.classList.remove('active'); });
        item.classList.add('active');
      });
    });

    // User dropdown toggle
    var profileEl = document.getElementById('sidebar-profile');
    var dropdown  = document.getElementById('user-dropdown');
    if (profileEl && dropdown) {
      profileEl.addEventListener('click', function (e) {
        e.stopPropagation();
        dropdown.classList.toggle('show');
      });
      document.addEventListener('click', function () {
        dropdown.classList.remove('show');
      });
    }

    // Fire custom event so dashboard.js can initialize
    document.dispatchEvent(new CustomEvent('fops:ready', { detail: session }));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
