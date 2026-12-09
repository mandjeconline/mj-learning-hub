(() => {
  const synth = window.speechSynthesis;
  const preferences = [
    /natural|neural|online/i,
    /google us english/i,
    /samantha|ava|allison|serena|karen|jenny|aria|libby|sonia/i,
    /enhanced|premium/i,
    /daniel|alex|moira/i
  ];

  function score(voice) {
    let value = /en[-_](US|GB|AU)/i.test(voice.lang) ? 20 : 0;
    preferences.forEach((pattern, index) => {
      if (pattern.test(voice.name)) value += 50 - index * 8;
    });
    return value + (voice.localService ? 0 : 5);
  }

  window.mjGameSpeech = {
    cancel() { synth?.cancel(); },
    speak(word, onDone) {
      if (!synth || !window.SpeechSynthesisUtterance) {
        onDone?.();
        return;
      }
      synth.cancel();
      const voice = synth.getVoices().filter(item => /^en/i.test(item.lang))
        .sort((left, right) => score(right) - score(left))[0];
      const utterance = new window.SpeechSynthesisUtterance(word);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || "en-US";
      utterance.rate = 0.8;
      utterance.pitch = 1.05;
      utterance.onend = utterance.onerror = onDone ?? null;
      synth.speak(utterance);
    }
  };
})();
