(() => {
  const NAME_KEY = "daymark.profileName.v1";
  const dialog = document.getElementById("nameDialog");
  const form = document.getElementById("nameForm");
  const input = document.getElementById("nameInput");
  const profileButton = document.getElementById("profileButton");
  const cancelButton = document.getElementById("cancelName");
  if (!dialog || !form || !input) return;

  const readName = () => {
    try { return (localStorage.getItem(NAME_KEY) || "").trim().slice(0, 40); }
    catch { return ""; }
  };
  const paintProfile = () => {
    const name = readName();
    if (profileButton) {
      profileButton.textContent = name || "Your name";
      profileButton.setAttribute("aria-label", name ? `Change your name (${name})` : "Set your name");
    }
  };

  function openDialog(required = false) {
    const name = readName();
    input.value = name;
    cancelButton.hidden = required || !name;
    dialog.dataset.required = String(required);
    const heading = document.getElementById("nameDialogTitle");
    if (heading) heading.textContent = name ? "What should we call you?" : "What should we call you?";
    if (!dialog.open) dialog.showModal();
    window.setTimeout(() => input.focus(), 30);
  }

  profileButton?.addEventListener("click", () => openDialog(false));
  cancelButton?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => {
    if (dialog.dataset.required === "true") event.preventDefault();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = input.value.trim().replace(/\s+/g, " ").slice(0, 40);
    if (!name) { input.focus(); return; }
    try { localStorage.setItem(NAME_KEY, name); } catch {}
    paintProfile();
    dialog.dataset.required = "false";
    dialog.close();
  });

  paintProfile();
  if (!readName()) openDialog(true);
  window.addEventListener("storage", (event) => {
    if (event.key === NAME_KEY) paintProfile();
  });
  window.DoviaProfile = { getName: readName, openDialog: () => openDialog(false) };
})();
