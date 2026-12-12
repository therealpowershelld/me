(function () {
  var root = document.body.getAttribute("data-root") || ".";
  var page = document.body.getAttribute("data-page") || "";
  var header = document.querySelector("header.site .wrap");
  if (!header) return;

  function href(path) {
    return root.replace(/\/$/, "") + "/" + path.replace(/^\//, "");
  }

  var links = [
    { id: "home", href: href("index.html"), label: "Home" },
    { id: "grok-build", href: href("grok-build/index.html"), label: "Grok Build" },
    { id: "grok-bot", href: href("grok-bot/index.html"), label: "Grok Bot" },
    { id: "pokemon-go", href: href("pokemon-go/index.html"), label: "Pokémon GO" }
  ];

  header.innerHTML =
    '<a class="brand" href="' + href("index.html") + '">Interests Hub</a>' +
    '<nav class="menu" aria-label="Main">' +
    links.map(function (link) {
      var current = link.id === page ? ' aria-current="page"' : "";
      return '<a href="' + link.href + '"' + current + ">" + link.label + "</a>";
    }).join("") +
    "</nav>";
})();
