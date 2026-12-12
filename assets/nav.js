(() => {
  const root = (document.body.dataset.root || ".").replace(/\/$/, "");
  const header = document.querySelector(".site-header");

  const url = (path) => `${root}/${path.replace(/^\//, "")}`;

  if (header) {
    const ball =
      `<svg class="brand-ball" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">` +
      `<circle cx="12" cy="12" r="10.5" fill="#ffffff" stroke="#161616" stroke-width="1.6"/>` +
      `<path d="M1.5 12a10.5 10.5 0 0 1 21 0Z" fill="#e33535" stroke="#161616" stroke-width="1.6"/>` +
      `<line x1="1.5" y1="12" x2="22.5" y2="12" stroke="#161616" stroke-width="1.6"/>` +
      `<circle cx="12" cy="12" r="3.4" fill="#ffffff" stroke="#161616" stroke-width="1.6"/>` +
      `<circle cx="12" cy="12" r="1.15" fill="#161616"/>` +
      `</svg>`;

    header.innerHTML =
      `<a class="brand" href="${url("index.html")}">${ball}TheRealPowerShelld/me</a>`;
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
  const today = new Date().toLocaleDateString("en-CA");
  document.querySelectorAll(".checklist[data-daily]").forEach((checklist) => {
    const name = checklist.dataset.daily || "daily";
    const key = `pogo-${name}-${today}`;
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
  });
})();
