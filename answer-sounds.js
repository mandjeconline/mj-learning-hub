(() => {
  function note(context, frequency, offset, duration, peak) {
    const start = context.currentTime + offset;
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.type = "sine";
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(peak, start + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    tone.connect(volume);
    volume.connect(context.destination);
    tone.start(start);
    tone.stop(start + duration + 0.05);
  }

  function bell(context, frequency, offset, duration, peak) {
    note(context, frequency, offset, duration, peak);
    note(context, frequency * 2, offset, duration * 0.7, peak * 0.35);
    note(context, frequency * 3, offset, duration * 0.4, peak * 0.15);
  }

  window.mjAnswerSounds = {
    correct(context) {
      if (!context) return;
      [784, 988, 1175].forEach((frequency, index) => bell(context, frequency, index * 0.09, 0.55, 0.22));
      bell(context, 1568, 0.27, 1, 0.24);
      bell(context, 2093, 0.36, 0.8, 0.08);
    },
    incorrect(context) {
      if (!context) return;
      const start = context.currentTime;
      const tone = context.createOscillator();
      const filter = context.createBiquadFilter();
      const volume = context.createGain();
      tone.type = "triangle";
      tone.frequency.setValueAtTime(320, start);
      tone.frequency.exponentialRampToValueAtTime(250, start + 0.18);
      filter.type = "lowpass";
      filter.frequency.value = 1250;
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(0.23, start + 0.02);
      volume.gain.setValueAtTime(0.23, start + 0.11);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
      tone.connect(filter);
      filter.connect(volume);
      volume.connect(context.destination);
      tone.start(start);
      tone.stop(start + 0.25);
    }
  };
})();
