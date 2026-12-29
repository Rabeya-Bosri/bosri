/* Site header — the single place to edit the top bar.
   Each page includes it with:  <script src="header.js"></script>
   (pages inside blog/ use:     <script src="../header.js"></script>)
   It is inserted right where the <script> tag sits, so there is no flash. */
(function () {
  // Site root = the folder this script lives in, so links work from any sub-folder.
  var root = new URL(".", document.currentScript.src).href;

  var links = [
    { href: "publication.html", label: "Publications" },
    { href: "teaching.html",    label: "TA" },
    // { href: "notes.html",    label: "Noted" },
    { href: "resume.html",      label: "Failure Resume" },
    { href: "blog/blog.html",   label: "Blog", section: "blog/" },
    { href: "life.html",        label: "Untitled" }
  ];

  // Path of the current page relative to the site root, e.g. "blog/bibtex.html".
  var here = location.href.split(/[?#]/)[0];
  var path = here.indexOf(root) === 0 ? here.slice(root.length) : "";

  var nav = links.map(function (l) {
    var current = path === l.href || (l.section && path.indexOf(l.section) === 0);
    return '<a href="' + root + l.href + '"' + (current ? ' aria-current="page"' : "") + ">" + l.label + "</a>";
  }).join("\n      ");

  var html =
    '<header class="topbar">\n' +
    '  <div class="topbar-inner">\n' +
    '    <div class="brand"><a href="' + root + 'index.html">Rabeya Bosri</a></div>\n' +
    '    <nav class="nav" aria-label="Main navigation">\n      ' + nav + "\n    </nav>\n" +
    "  </div>\n" +
    "</header>";

  document.currentScript.insertAdjacentHTML("beforebegin", html);
})();
