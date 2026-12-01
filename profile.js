(() => {
  const NAME_KEY = "daymark.profileName.v1";
  const AVATAR_KEY = "daymark.profileAvatar.v1";
  const dialog = document.getElementById("nameDialog");
  const form = document.getElementById("nameForm");
  const input = document.getElementById("nameInput");
  const profileButton = document.getElementById("profileButton");
  const cancelButton = document.getElementById("cancelName");
  const avatarInput = document.getElementById("avatarInput");
  const avatarImage = document.getElementById("avatarPreviewImage");
  const avatarInitial = document.getElementById("avatarPreviewInitial");
  const avatarStatus = document.getElementById("avatarStatus");
  const removeAvatarButton = document.getElementById("removeAvatar");

  const read = (key) => { try { return localStorage.getItem(key) || ""; } catch { return ""; } };
  const readName = () => read(NAME_KEY).trim().replace(/\s+/g, " ").slice(0, 40);
  const readAvatar = () => {
    const value = read(AVATAR_KEY);
    return value.startsWith("data:image/") ? value : "";
  };

  function paintProfile() {
    const name = readName();
    if (profileButton) {
      profileButton.textContent = name || "Your name";
      profileButton.setAttribute("aria-label", name ? `Edit profile for ${name}` : "Add an optional profile name or photo");
    }
    const initial = [...(name || "D")][0].toUpperCase();
    if (avatarInitial) avatarInitial.textContent = initial;
    if (avatarImage) {
      const src = readAvatar();
      avatarImage.hidden = !src;
      if (src) avatarImage.src = src;
      else avatarImage.removeAttribute("src");
    }
    if (removeAvatarButton) removeAvatarButton.hidden = !readAvatar();
  }

  function openDialog() {
    if (!dialog || !form || !input) return false;
    input.value = readName();
    if (cancelButton) cancelButton.hidden = false;
    if (avatarInput) avatarInput.value = "";
    const status = document.getElementById("avatarStatus");
    if (status) status.textContent = readAvatar() ? "A character photo is saved on this device." : "No character photo selected yet.";
    paintProfile();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    window.setTimeout(() => input.focus(), 30);
    return true;
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) return reject(new Error("Choose an image file."));
      if (file.size > 12 * 1024 * 1024) return reject(new Error("Choose an image smaller than 12 MB."));
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("The image could not be read."));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error("The image could not be opened."));
        image.onload = () => {
          const canvas = document.createElement("canvas");
          const side = 480;
          const scale = Math.min(1, side / Math.max(image.naturalWidth, image.naturalHeight));
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          const context = canvas.getContext("2d");
          if (!context) return reject(new Error("Image editing is unavailable in this browser."));
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const result = canvas.toDataURL("image/webp", 0.82);
          resolve(result.startsWith("data:image/webp") ? result : canvas.toDataURL("image/jpeg", 0.82));
        };
        image.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleAvatarChange() {
    const file = avatarInput?.files?.[0];
    if (!file) return;
    if (avatarStatus) avatarStatus.textContent = "Preparing your photo…";
    try {
      const compressed = await compressImage(file);
      localStorage.setItem(AVATAR_KEY, compressed);
      paintProfile();
      if (avatarStatus) avatarStatus.textContent = "Your character photo is ready in your Portfolio.";
      window.dispatchEvent(new CustomEvent("dovia:profile-updated", { detail: { name: readName(), avatar: true } }));
    } catch (error) {
      if (avatarStatus) avatarStatus.textContent = error?.message || "The photo could not be saved.";
    }
  }

  profileButton?.addEventListener("click", openDialog);
  cancelButton?.addEventListener("click", () => dialog?.close?.());
  avatarInput?.addEventListener("change", handleAvatarChange);
  removeAvatarButton?.addEventListener("click", () => {
    try { localStorage.removeItem(AVATAR_KEY); } catch {}
    paintProfile();
    if (avatarStatus) avatarStatus.textContent = "Character photo removed.";
    window.dispatchEvent(new CustomEvent("dovia:profile-updated", { detail: { name: readName(), avatar: false } }));
  });
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = String(input?.value || "").trim().replace(/\s+/g, " ").slice(0, 40);
    if (!name) { input?.focus(); return; }
    try { localStorage.setItem(NAME_KEY, name); } catch {}
    paintProfile();
    window.dispatchEvent(new CustomEvent("dovia:profile-updated", { detail: { name } }));
    dialog?.close?.();
  });
  dialog?.addEventListener("click", (event) => { if (event.target === dialog) dialog.close?.(); });
  paintProfile();
  window.addEventListener("storage", (event) => {
    if ([NAME_KEY, AVATAR_KEY].includes(event.key)) paintProfile();
  });
  window.DoviaProfile = {
    getName: readName,
    getAvatar: readAvatar,
    getAvatarSrc: readAvatar,
    getAvatarLabel: () => readAvatar() ? "Your selected character" : "No character photo selected",
    openDialog,
  };
})();
