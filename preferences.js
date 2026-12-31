// Apply the saved theme before the first paint. CSS follows the system in Auto mode.
(() => {
  const page = document.documentElement;
  const read = (key) => {
    try {
      return localStorage.getItem("temporixlabs." + key);
    } catch {
      return null;
    }
  };
  const save = (key, value) => {
    try {
      localStorage.setItem("temporixlabs." + key, value);
    } catch {
      // Language links and the active theme still work without persistent storage.
    }
  };

  const theme = read("theme");
  if (["auto", "dark", "light"].includes(theme)) page.dataset.theme = theme;

  const requested = new URLSearchParams(location.search).get("lang");
  if (["en", "fr"].includes(requested)) {
    page.lang = requested;
    save("lang", requested);
  } else {
    const saved = read("lang");
    const preferred = navigator.languages?.find((lang) => /^(fr|en)($|-)/i.test(lang));
    page.lang = saved === "fr" || (!saved && /^fr/i.test(preferred || navigator.language)) ? "fr" : "en";
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (page.lang === "fr") {
      document.title = "Temporix Labs — Concevez. Simulez. Exécutez.";
      document.querySelectorAll("[data-fr]").forEach((el) => {
        el.textContent = el.dataset.fr;
      });
      // Screenshots keep the English interface. Only their descriptions change.
      document.querySelectorAll("[data-fr-alt]").forEach((img) => {
        img.alt = img.dataset.frAlt;
      });
    }
    const languages = document.querySelector(".languages");
    for (const link of languages.querySelectorAll("a")) {
      if (link.lang === page.lang) link.setAttribute("aria-current", "true");
      const followSection = () => {
        link.hash = location.hash;
      };
      followSection();
      window.addEventListener("hashchange", followSection);
    }
    languages.hidden = false;

    // Workshops read the same language and theme keys. Pass the language
    // explicitly so the page opens in it even before a choice is saved.
    document.querySelectorAll("a[data-keep-lang]").forEach((link) => {
      const url = new URL(link.href);
      url.searchParams.set("lang", page.lang);
      link.href = url.href;
    });

    const picker = document.getElementById("theme");
    const icon = document.querySelector(".theme use");
    picker.value = page.dataset.theme;
    const applyTheme = () => {
      page.dataset.theme = picker.value;
      icon.setAttribute("href", "#" + picker.value);
    };
    applyTheme();
    picker.addEventListener("change", () => {
      applyTheme();
      save("theme", picker.value);
    });
    picker.parentElement.hidden = false;
  });
})();
