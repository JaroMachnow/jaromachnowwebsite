(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = "theme";

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  } catch {
    // The theme still works when browser storage is unavailable.
  }

  const currentTheme = () => root.dataset.theme || (systemTheme.matches ? "dark" : "light");
  const updateThemeColor = () => {
    themeColor.content = currentTheme() === "dark" ? "#171717" : "#FAFAFA";
  };
  updateThemeColor();

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    const icon = button.querySelector("path");
    const iconPaths = {
      light: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8ZM12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42",
      dark: "M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z",
    };
    const nextTheme = () => currentTheme() === "dark" ? "light" : "dark";
    const sync = () => {
      updateThemeColor();
      const target = nextTheme();
      button.setAttribute("aria-label", target === "light" ? button.dataset.lightLabel : button.dataset.darkLabel);
      icon.setAttribute("d", iconPaths[target]);
    };

    button.addEventListener("click", () => {
      root.dataset.theme = nextTheme();
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // Keep the selection for this page even if it cannot be saved.
      }
      sync();
    });
    systemTheme.addEventListener("change", sync);
    sync();
    button.hidden = false;
  });
})();
