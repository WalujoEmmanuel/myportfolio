// Shows all work, or only the points that matter for one kind of role.
// Share a tailored link by adding #frontend or #backend to the address.
(function () {
  var titles = { all: 'Software engineer and full stack developer', frontend: 'Frontend developer', backend: 'Backend developer' };
  var buttons = document.querySelectorAll('[data-role]');

  function show(role) {
    document.querySelectorAll('[data-for]').forEach(function (el) {
      el.hidden = role !== 'all' && el.dataset.for.split(' ').indexOf(role) < 0;
    });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.role === role)); });
    document.getElementById('role').textContent = titles[role];
  }

  function fromAddress() {
    var name = location.hash.slice(1);
    if (name === 'frontend' || name === 'backend') show(name);
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var role = b.dataset.role;
      show(role);
      try { history.replaceState(null, '', role === 'all' ? location.pathname : '#' + role); } catch (err) { /* address stays as it is */ }
    });
  });
  window.addEventListener('hashchange', fromAddress);
  fromAddress();
})();
