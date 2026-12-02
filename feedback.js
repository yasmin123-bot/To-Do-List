(() => {
  let audioContext = null;

  function getAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioContext) audioContext = new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    return audioContext;
  }

  function playNotes(notes) {
    const context = getAudioContext();
    if (!context) return;

    const schedule = () => {
      const origin = context.currentTime + 0.02;
      for (const note of notes) {
        const start = origin + note.offset;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(note.frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(note.volume, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + note.duration);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + note.duration + 0.025);
      }
    };

    if (context.state === "running") schedule();
    else context.resume().then(schedule).catch(() => {});
  }

  window.DoviaSounds = Object.freeze({
    unlock: getAudioContext,
    taskComplete() {
      playNotes([
        { frequency: 659.25, offset: 0, duration: 0.15, volume: 0.035 },
        { frequency: 830.61, offset: 0.1, duration: 0.17, volume: 0.04 },
        { frequency: 1046.5, offset: 0.21, duration: 0.23, volume: 0.045 },
      ]);
    },
    timerComplete() {
      playNotes([
        { frequency: 587.33, offset: 0, duration: 0.2, volume: 0.045 },
        { frequency: 783.99, offset: 0.2, duration: 0.22, volume: 0.05 },
        { frequency: 1046.5, offset: 0.43, duration: 0.28, volume: 0.055 },
        { frequency: 783.99, offset: 0.77, duration: 0.34, volume: 0.05 },
      ]);
    },
  });
})();
