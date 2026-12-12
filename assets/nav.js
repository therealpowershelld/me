(() => {
  const root = (document.body.dataset.root || ".").replace(/\/$/, "");
  const page = document.body.dataset.page || "";
  const header = document.querySelector(".site-header");

  const url = (path) => `${root}/${path.replace(/^\//, "")}`;

  if (header) {
    const links = [
      { id: "home", href: url("index.html"), label: "Home" },
      { id: "grok-build", href: url("grok-build/index.html"), label: "Grok Build" },
      { id: "grok-bot", href: url("grok-bot/index.html"), label: "Grok Bot" },
      { id: "pokemon-go", href: url("pokemon-go/index.html"), label: "Pokémon GO" }
    ];

    header.innerHTML =
      `<a class="brand" href="${url("index.html")}">TheRealPowerShelld/me</a>` +
      `<nav class="menu" aria-label="Main">` +
      links
        .map(
          (item) =>
            `<a href="${item.href}"${item.id === page ? ' aria-current="page"' : ""}>${item.label}</a>`
        )
        .join("") +
      `</nav>`;
  }

  // Click-to-copy on search-string / code bands
  document.querySelectorAll(".code-band[data-copy]").forEach((band) => {
    const code = band.querySelector("code");
    if (!code) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = "Copy"; }, 1400);
      } catch {
        btn.textContent = "Select text";
      }
    });
    band.appendChild(btn);
  });

  // Daily checklist state resets automatically each local day
  const checklist = document.querySelector(".checklist[data-daily]");
  if (checklist) {
    const today = new Date().toLocaleDateString("en-CA");
    const key = `pogo-daily-${today}`;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch {}

    checklist.querySelectorAll('input[type="checkbox"]').forEach((box, index) => {
      const id = box.dataset.id || String(index);
      box.checked = Boolean(saved[id]);
      box.addEventListener("change", () => {
        saved[id] = box.checked;
        try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
      });
    });
  }
})();
