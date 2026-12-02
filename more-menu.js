(() => {
  const dialog = document.getElementById("moreDrawer");
  const triggers = [...document.querySelectorAll("[data-more-open]")];
  const closeButton = dialog?.querySelector("[data-more-close]");
  const profileButton = document.getElementById("profileButton");
  let activeTrigger = null;

  if (!dialog || !triggers.length) return;

  function openMenu(trigger) {
    activeTrigger = trigger;
    trigger.setAttribute("aria-expanded", "true");
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    window.setTimeout(() => closeButton?.focus(), 0);
  }

  function closeMenu() {
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
  }

  function markCurrentPage() {
    const isPortfolio = /(?:^|\/)portfolio\.html$/.test(window.location.pathname);
    dialog.querySelectorAll("[data-more-page]").forEach((link) => {
      const current = link.dataset.morePage === (isPortfolio ? "portfolio" : "planner");
      link.classList.toggle("is-current", current);
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openMenu(trigger));
  });
  closeButton?.addEventListener("click", closeMenu);
  dialog.querySelectorAll("[data-more-navigation]").forEach((link) => link.addEventListener("click", closeMenu));
  profileButton?.addEventListener("click", closeMenu);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeMenu();
  });
  dialog.addEventListener("close", () => {
    triggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    activeTrigger?.focus({ preventScroll: true });
    activeTrigger = null;
  });

  markCurrentPage();
})();
