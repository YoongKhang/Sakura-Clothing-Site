// Inject header and footer into the page
function loadHTML(selector, url) {
  fetch(url)
    .then(response => response.text())
    .then(data => {
      document.querySelector(selector).outerHTML = data;
    });
}

document.addEventListener('DOMContentLoaded', function() {
  // Replace header
  const header = document.querySelector('header');
  if (header) {
    loadHTML('header', 'header.html');
  }
  // Replace footer
  const footer = document.querySelector('footer');
  if (footer) {
    loadHTML('footer', 'footer.html');
  }
}); 