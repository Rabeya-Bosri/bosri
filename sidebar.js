/* Site sidebar — the single place to edit the profile column.
   Each page includes it inside <main class="page"> with:
     <script src="sidebar.js"></script>      (top-level pages)
     <script src="../sidebar.js"></script>   (pages in blog/)
   It is inserted right where the <script> tag sits, so there is no flash. */
(function () {
  // Site root = the folder this script lives in, so image paths work from any sub-folder.
  var root = new URL(".", document.currentScript.src).href;

  var html =
    '<aside class="sidebar">\n' +
    '  <div class="profile-photo">\n' +
    '    <img src="' + root + 'images/4.jpeg" alt="Portrait of Rabeya Bosri" />\n' +
    "  </div>\n" +
    "\n" +
    "  <h1>Rabeya Bosri</h1>\n" +
    '  <p class="role">PhD Student</p>\n' +
    '  <p class="affiliation">University of Alberta</p>\n' +
    '  <p class="role">President</p>\n' +
    '  <p class="affiliation">Computing Science Graduate Student Association (CSGSA)</p>\n' +
    "\n" +
    '  <div class="meta">\n' +
    '    <div class="meta-item"><span class="icon">📍</span><span>Edmonton, Canada</span></div>\n' +
    '    <div class="meta-item"><span class="icon">✉️</span><a href="mailto:bosri@ualberta.ca">Email</a></div>\n' +
    '    <div class="meta-item"><span class="icon">🎓</span><a href="https://scholar.google.com/citations?user=mUgZ1usAAAAJ&amp;hl=en">Google Scholar</a></div>\n' +
    "  </div>\n" +
    "</aside>";

  document.currentScript.insertAdjacentHTML("beforebegin", html);
})();
