/* ============================================================
   Auth Logic — FacilityOps AI
   Get Started mode: click button → go to dashboard directly.
   ============================================================ */

function goToDashboard() {
  // Save a simple session so the dashboard auth guard passes
  var session = JSON.stringify({
    uid:         'user-001',
    email:       'veeralakshmi2k5@gmail.com',
    displayName: 'Veeralakshmi',
    role:        'Facility Manager'
  });
  sessionStorage.setItem('fops_user', session);
  window.location.href = 'dashboard.html';
}

// If already has a session, go straight to dashboard
(function () {
  if (sessionStorage.getItem('fops_user') || localStorage.getItem('fops_user')) {
    window.location.href = 'dashboard.html';
  }
})();
