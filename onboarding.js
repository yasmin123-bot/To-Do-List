(() => {
  const COMPLETE_KEY = "daymark.onboardingComplete.v1";
  const onboarding = document.getElementById("onboarding");
  const app = document.getElementById("siteApp");
  if (!onboarding || !app) return;

  const screens = [...onboarding.querySelectorAll("[data-onboarding-screen]")];
  const dots = [...onboarding.querySelectorAll("[data-step-dot]")];
  const stepCount = document.getElementById("onboardingStepCount");
  const nameInput = document.getElementById("onboardingNameInput");
  const avatarStatus = document.getElementById("onboardingAvatarStatus");
  const steps = ["welcome", "name", "avatar"];
  let selectedAvatar = "";

  const readComplete = () => {
    try { return localStorage.getItem(COMPLETE_KEY) === "yes"; } catch { return false; }
  };

  function setStep(step, shouldFocus = true) {
    const stepIndex = steps.indexOf(step);
    if (stepIndex < 0) return;
    onboarding.dataset.step = step;
    screens.forEach((screen) => { screen.hidden = screen.dataset.onboardingScreen !== step; });
    dots.forEach((dot, index) => {
      dot.classList.toggle("is-current", index === stepIndex);
      dot.classList.toggle("is-complete", index < stepIndex);
    });
    if (stepCount) stepCount.textContent = `STEP ${stepIndex + 1} OF ${steps.length}`;
    if (step === "name" && nameInput) nameInput.value = window.DoviaProfile?.getName?.() || "";
    if (step === "avatar") {
      const current = window.DoviaProfile?.getAvatar?.() || "";
      selectedAvatar = window.DoviaProfile?.characters?.some((character) => character.id === current) ? current : "";
      if (avatarStatus) avatarStatus.textContent = selectedAvatar
        ? `${window.DoviaProfile.getAvatarLabel()} is selected. You can change it or continue.`
        : "Choose one, or continue without a photo.";
    }
    if (shouldFocus) {
      window.setTimeout(() => {
        const target = step === "name" ? nameInput : onboarding.querySelector(`[data-onboarding-screen="${step}"] h1`);
        target?.focus?.();
      }, 40);
    }
  }

  function saveNameAndContinue() {
    const value = String(nameInput?.value || "").trim().replace(/\s+/g, " ");
    if (value) window.DoviaProfile?.setName?.(value);
    setStep("avatar");
  }

  function finishOnboarding() {
    const currentName = String(nameInput?.value || "").trim().replace(/\s+/g, " ");
    if (currentName) window.DoviaProfile?.setName?.(currentName);
    if (selectedAvatar) window.DoviaProfile?.setAvatar?.(selectedAvatar);
    try { localStorage.setItem(COMPLETE_KEY, "yes"); } catch {}
    onboarding.hidden = true;
    app.hidden = false;
    const heading = document.getElementById("page-title");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    window.dispatchEvent(new CustomEvent("dovia:onboarding-complete"));
  }

  if (readComplete()) {
    onboarding.hidden = true;
    app.hidden = false;
    return;
  }

  onboarding.hidden = false;
  app.hidden = true;
  document.getElementById("onboardingStart")?.addEventListener("click", () => setStep("name"));
  document.getElementById("onboardingBackWelcome")?.addEventListener("click", () => setStep("welcome"));
  document.getElementById("onboardingNameNext")?.addEventListener("click", saveNameAndContinue);
  document.getElementById("onboardingSkipName")?.addEventListener("click", () => setStep("avatar"));
  document.getElementById("onboardingBackName")?.addEventListener("click", () => setStep("name"));
  document.getElementById("onboardingFinish")?.addEventListener("click", finishOnboarding);
  document.getElementById("onboardingSkipAvatar")?.addEventListener("click", finishOnboarding);
  nameInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      saveNameAndContinue();
    }
  });
  onboarding.querySelector("#onboardingAvatarGallery")?.addEventListener("click", (event) => {
    const option = event.target.closest("[data-avatar-id]");
    if (!option) return;
    selectedAvatar = option.dataset.avatarId;
    if (avatarStatus) avatarStatus.textContent = `${window.DoviaProfile?.getAvatarLabel?.()} selected. You can change it later in your profile.`;
  });

  setStep("welcome", false);
})();
