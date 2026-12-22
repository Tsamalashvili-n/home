try {
  document.documentElement.dataset.theme =
    localStorage.getItem('theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch (e) {}

document.addEventListener('DOMContentLoaded', function () {
  var page   = document.documentElement;
  var header = document.getElementById('site-header');

  /* Dark mode ღილაკი: ღიას მუქად აქცევს და პირიქით, არჩევანს ინახავს */
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = page.dataset.theme === 'dark' ? 'light' : 'dark';
    page.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* Burger: header-ს ემატება/ეკარგება კლასი "open", CSS ამით აჩენს/მალავს მენიუს */
  document.getElementById('burger').addEventListener('click', function () {
    header.classList.toggle('open');
  });
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', function () { header.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') header.classList.remove('open');
  });
});