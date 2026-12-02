(() => {
  const NAME_KEY = "daymark.profileName.v1";
  const AVATAR_KEY = "daymark.profileAvatar.v1";
  const CHARACTERS = [
    { id: "boy-cap", group: "Boys", label: "Boy with a cap", src: "assets/characters/boy-cap.png" },
    { id: "boy-glasses", group: "Boys", label: "Boy with glasses", src: "assets/characters/boy-glasses.png" },
    { id: "boy-dark-hair", group: "Boys", label: "Boy with dark hair", src: "assets/characters/boy-dark-hair.png" },
    { id: "girl-denim", group: "Girls", label: "Girl in denim", src: "assets/characters/girl-denim.png" },
    { id: "girl-red-curls", group: "Girls", label: "Girl with red curls", src: "assets/characters/girl-red-curls.png" },
    { id: "girl-blue-jacket", group: "Girls", label: "Girl in a blue jacket", src: "assets/characters/girl-blue-jacket.png" },
  ];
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
  const normalizeName = (value) => String(value || "").trim().replace(/\s+/g, " ").slice(0, 40);
  const readName = () => normalizeName(read(NAME_KEY));
  const readAvatar = () => read(AVATAR_KEY);
  const findCharacter = (id) => CHARACTERS.find((item) => item.id === id) || null;

  function getAvatarSrc(value = readAvatar()) {
    if (String(value).startsWith("data:image/")) return value;
    return findCharacter(value)?.src || "";
  }

  function getAvatarLabel(value = readAvatar()) {
    if (String(value).startsWith("data:image/")) return "Uploaded character photo";
    return findCharacter(value)?.label || "Not selected";
  }

  function announceProfileUpdate(detail = {}) {
    window.dispatchEvent(new CustomEvent("dovia:profile-updated", {
      detail: { name: readName(), avatar: Boolean(getAvatarSrc()), ...detail },
    }));
  }

  function paintAvatarChoices() {
    const selected = readAvatar();
    document.querySelectorAll("[data-avatar-id]").forEach((button) => {
      const isSelected = button.dataset.avatarId === selected;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });
  }

  function paintProfile() {
    const name = readName();
    if (profileButton) {
      const profileName = profileButton.querySelector("[data-profile-name]");
      const labelText = name || (window.DoviaPrefs?.t?.("Your name") || "Your name");
      if (profileName) profileName.textContent = labelText;
      else profileButton.textContent = labelText;
      const spokenName = name === "Your name" && window.DoviaPrefs?.language?.() === "ar" ? (window.DoviaPrefs?.t?.(name) || name) : name;
      const label = name ? `Edit profile for ${spokenName}` : "Set your name and character";
      profileButton.setAttribute("aria-label", window.DoviaPrefs?.t?.(label) || label);
    }
    if (avatarInitial) avatarInitial.textContent = [...(name || "D")][0].toUpperCase();
    if (avatarImage) {
      const src = getAvatarSrc();
      avatarImage.hidden = !src;
      if (src) avatarImage.src = src;
      else avatarImage.removeAttribute("src");
    }
    if (removeAvatarButton) removeAvatarButton.hidden = !getAvatarSrc();
    paintAvatarChoices();
  }

  function setName(value, announce = true) {
    const name = normalizeName(value);
    try {
      if (name) localStorage.setItem(NAME_KEY, name);
      else localStorage.removeItem(NAME_KEY);
    } catch {}
    paintProfile();
    if (announce) announceProfileUpdate({ name });
    return name;
  }

  function setAvatar(value, announce = true) {
    const character = findCharacter(value);
    if (!character) return false;
    try { localStorage.setItem(AVATAR_KEY, character.id); } catch { return false; }
    paintProfile();
    if (avatarStatus) avatarStatus.textContent = `${character.label} selected. Your Portfolio is updated.`;
    if (announce) announceProfileUpdate({ avatar: true, avatarId: character.id });
    return true;
  }

  function clearAvatar(announce = true) {
    try { localStorage.removeItem(AVATAR_KEY); } catch {}
    if (avatarInput) avatarInput.value = "";
    paintProfile();
    if (avatarStatus) avatarStatus.textContent = "Character photo removed.";
    if (announce) announceProfileUpdate({ avatar: false });
  }

  function buildGalleries() {
    document.querySelectorAll("[data-avatar-gallery]").forEach((gallery) => {
      if (gallery.dataset.ready === "true") return;
      gallery.dataset.ready = "true";
      gallery.replaceChildren();
      for (const groupName of ["Boys", "Girls"]) {
        const group = document.createElement("section");
        group.className = "character-group";
        group.setAttribute("aria-label", `${groupName} characters`);
        const heading = document.createElement("h3");
        heading.className = "character-group__title";
        heading.textContent = `${groupName} characters`;
        const grid = document.createElement("div");
        grid.className = "character-grid";
        grid.setAttribute("role", "group");
        grid.setAttribute("aria-label", `${groupName} characters`);
        CHARACTERS.filter((item) => item.group === groupName).forEach((character) => {
          const button = document.createElement("button");
          button.className = "character-option";
          button.type = "button";
          button.dataset.avatarId = character.id;
          button.setAttribute("aria-label", `Select ${character.label}`);
          button.setAttribute("aria-pressed", "false");
          const imageFrame = document.createElement("span");
          imageFrame.className = "character-option__image";
          const image = document.createElement("img");
          image.src = character.src;
          image.alt = "";
          image.loading = "lazy";
          image.decoding = "async";
          imageFrame.append(image);
          const label = document.createElement("span");
          label.className = "character-option__label";
          label.textContent = character.label;
          const check = document.createElement("span");
          check.className = "character-option__check";
          check.setAttribute("aria-hidden", "true");
          check.textContent = "✓";
          button.append(imageFrame, label, check);
          grid.append(button);
        });
        group.append(heading, grid);
        gallery.append(group);
      }
    });
  }

  function openDialog() {
    if (!dialog || !form || !input) return false;
    input.value = readName();
    if (cancelButton) cancelButton.hidden = false;
    if (avatarInput) avatarInput.value = "";
    if (avatarStatus) avatarStatus.textContent = getAvatarSrc() ? `${getAvatarLabel()} is saved on this device.` : "No character selected yet.";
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
      if (avatarStatus) avatarStatus.textContent = "Your photo is saved on this device and shown in your Portfolio.";
      announceProfileUpdate({ avatar: true, uploaded: true });
    } catch (error) {
      if (avatarStatus) avatarStatus.textContent = error?.message || "The photo could not be saved.";
    }
  }

  buildGalleries();
  document.querySelectorAll("[data-avatar-gallery]").forEach((gallery) => {
    gallery.addEventListener("click", (event) => {
      const button = event.target.closest("[data-avatar-id]");
      if (button && gallery.contains(button)) setAvatar(button.dataset.avatarId);
    });
  });
  profileButton?.addEventListener("click", openDialog);
  cancelButton?.addEventListener("click", () => dialog?.close?.());
  avatarInput?.addEventListener("change", handleAvatarChange);
  removeAvatarButton?.addEventListener("click", () => clearAvatar());
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    setName(input?.value || "");
    dialog?.close?.();
  });
  dialog?.addEventListener("click", (event) => { if (event.target === dialog) dialog.close?.(); });
  paintProfile();
  window.addEventListener("storage", (event) => {
    if ([NAME_KEY, AVATAR_KEY].includes(event.key)) paintProfile();
  });
  window.addEventListener("dovia:preferences-change", paintProfile);

  window.DoviaProfile = {
    getName: readName,
    setName,
    getAvatar: readAvatar,
    getAvatarSrc,
    getAvatarLabel,
    setAvatar,
    openDialog,
    characters: CHARACTERS.map((character) => ({ ...character })),
  };
})();
