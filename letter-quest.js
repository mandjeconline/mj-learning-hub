(() => {
  const byId = id => document.getElementById(id);
  const isLetter = character => /^[a-z]$/i.test(character);
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const decks = (window.mjFlashcardDecks ?? [])
    .map(deck => ({
      ...deck,
      cards: deck.cards.filter(card => /[a-z]/i.test(card.word))
    }))
    .filter(deck => deck.cards.length)
    .sort((left, right) => left.name.localeCompare(right.name, "en"));

  const picker = byId("picker");
  const game = byId("game");
  const summary = byId("summary");
  let resultsTimer;
  let speechTimer;

  const clue = byId("clue");
  const image = byId("hint-image");
  const hint = byId("hint");
  const hintText = byId("hint-text");
  const next = byId("next");
  const feedback = byId("feedback");
  const bomb = byId("bomb");
  const fuse = byId("bomb-fuse");
  const spark = byId("bomb-spark");
  const flash = byId("boom-flash");
  const burst = byId("bomb-burst");
  const settings = byId("settings");
  const settingsToggle = byId("settings-toggle");
  settingsToggle.addEventListener("click", () => {
    settings.showModal();
    settingsToggle.setAttribute("aria-expanded", "true");
  });
  settings.addEventListener("close", () => settingsToggle.setAttribute("aria-expanded", "false"));
  byId("new-game").addEventListener("click", () => {
    settings.close();
    start(deck);
  });
  const wordCount = byId("word-count");
  const soundButton = byId("sound");
  let preferredCount = "5";
  let soundOn = true;
  let audioContext;
  const celebration = window.createRoundCelebration(
    byId("confetti"), () => soundOn ? audioContext : null
  );
  function stopCelebration() {
    clearTimeout(speechTimer);
    window.mjGameSpeech.cancel();
    celebration.stopMusic();
    celebration.stopConfetti();
    for (const animation of explosionAnimations) animation.cancel();
  }
  summary.addEventListener("close", () => {
    if (!summary.open) stopCelebration();
  });
  let deck;

  wordCount.addEventListener("change", () => { preferredCount = wordCount.value; });
  soundButton.addEventListener("click", () => {
    soundOn = !soundOn;
    soundButton.textContent = soundOn ? "Sound on" : "Sound off";
    soundButton.setAttribute("aria-pressed", String(soundOn));
    if (soundOn) playSound([660]);
    else {
      clearTimeout(speechTimer);
      window.mjGameSpeech.cancel();
      celebration.stopMusic();
    }
  });

  function playExplosion() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!soundOn || !Audio) return;
    try {
      audioContext ??= new Audio();
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      const audio = audioContext;
      const now = audio.currentTime;
      const output = audio.createGain();
      output.gain.value = 0.35;
      output.connect(audio.destination);

      const buffer = audio.createBuffer(1, Math.round(audio.sampleRate * 1.6), audio.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;
      const noise = audio.createBufferSource();
      noise.buffer = buffer;
      const filter = audio.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3000, now);
      filter.frequency.exponentialRampToValueAtTime(80, now + 1.4);
      const noiseGain = audio.createGain();
      noiseGain.gain.setValueAtTime(1, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
      noise.connect(filter).connect(noiseGain).connect(output);

      const thump = audio.createOscillator();
      thump.frequency.setValueAtTime(160, now);
      thump.frequency.exponentialRampToValueAtTime(30, now + 0.8);
      const thumpGain = audio.createGain();
      thumpGain.gain.setValueAtTime(1, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      thump.connect(thumpGain).connect(output);
      noise.onended = () => output.disconnect();
      noise.start(now);
      thump.start(now);
      thump.stop(now + 1);
    } catch {
      // Visual effects remain available without audio.
    }
  }

  const explosionAnimations = new Set();

  function trackExplosion(animation, cleanup = () => {}) {
    explosionAnimations.add(animation);
    animation.onfinish = animation.oncancel = () => {
      explosionAnimations.delete(animation);
      cleanup();
    };
  }

  function showExplosion() {
    if (!game.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = burst.getBoundingClientRect();
    trackExplosion(flash.animate([{ opacity: 0.5 }, { opacity: 0 }], 550));
    trackExplosion(game.animate(
      ["0 0", "-9px 4px", "9px -4px", "-6px 3px", "5px -2px", "0 0"].map(translate => ({ translate })),
      550
    ));

    const symbols = ["💥", "🔥", "💨", "✨"];
    const range = Math.min(280, window.innerWidth * 0.25);
    for (let index = 0; index < 20; index++) {
      const particle = document.createElement("span");
      particle.className = "boom-particle";
      particle.setAttribute("aria-hidden", "true");
      particle.textContent = symbols[index % symbols.length];
      particle.style.left = `${bounds.left + bounds.width / 2}px`;
      particle.style.top = `${bounds.top + bounds.height / 2}px`;
      document.body.append(particle);
      const angle = index / 20 * Math.PI * 2;
      const distance = range * (0.45 + Math.random() * 0.55);
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      trackExplosion(particle.animate([
        { transform: "translate(-50%, -50%) scale(0.5)", opacity: 1 },
        { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.2)`, opacity: 0 }
      ], { duration: 650 + Math.random() * 420, easing: "ease-out" }), () => particle.remove());
    }
  }

  function playSound(notes) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!soundOn || !Audio) return;
    try {
      audioContext ??= new Audio();
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      const startTime = audioContext.currentTime;
      notes.forEach((frequency, step) => {
        const start = startTime + step * 0.09;
        const tone = audioContext.createOscillator();
        const volume = audioContext.createGain();
        tone.frequency.value = frequency;
        volume.gain.setValueAtTime(0.001, start);
        volume.gain.linearRampToValueAtTime(0.045, start + 0.015);
        volume.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
        tone.connect(volume);
        volume.connect(audioContext.destination);
        tone.start(start);
        tone.stop(start + 0.17);
      });
    } catch {
      // The game remains playable when audio is unavailable.
    }
  }
  let cards = [];
  let index = 0;
  let solved = 0;
  let limit = 6;
  let misses = 0;
  let result = "";
  const guesses = new Set();

  const keys = Array.from(alphabet, letter => {
    const key = document.createElement("button");
    key.type = "button";
    key.className = "key";
    key.textContent = letter;
    key.classList.toggle("vowel", "AEIOU".includes(letter));
    key.addEventListener("click", () => guess(letter));
    return key;
  });
  byId("keys").append(...keys);

  function show(section, focusId) {
    picker.hidden = section !== picker;
    game.hidden = section !== game;
    if (section === picker) {
      clearTimeout(resultsTimer);
      if (summary.open) summary.close();
      stopCelebration();
    }
    settingsToggle.hidden = section === picker;
    document.body.classList.toggle("playing", section !== picker);
    byId(focusId).focus();
  }

  function setHint(open) {
    clue.hidden = !open;
    hint.textContent = open ? "Hide hint" : "Show hint";
    hint.setAttribute("aria-expanded", String(open));
  }

  function showLetterHint() {
    hintText.textContent = "First letter: " + cards[index].word.match(/[a-z]/i)[0].toUpperCase();
    image.hidden = true;
    hintText.hidden = false;
  }

  function start(chosenDeck) {
    deck = chosenDeck;
    cards = [...deck.cards];
    for (let position = cards.length - 1; position > 0; position--) {
      const swap = Math.floor(Math.random() * (position + 1));
      [cards[position], cards[swap]] = [cards[swap], cards[position]];
    }
    const sizes = [5, 10, 15, 20].filter(size => size < cards.length);
    const options = sizes.map(size => new Option(String(size), String(size)));
    options.push(new Option(`All (${cards.length})`, "all"));
    wordCount.replaceChildren(...options);
    wordCount.value = sizes.includes(Number(preferredCount)) ? preferredCount : "all";
    if (wordCount.value !== "all") cards = cards.slice(0, Number(wordCount.value));
    index = 0;
    solved = 0;
    limit = Number(byId("difficulty").value);
    byId("deck-name").textContent = deck.name;
    renderRound();
    show(game, "deck-name");
  }

  function renderRound() {
    clearTimeout(resultsTimer);
    if (summary.open) summary.close();
    stopCelebration();
    guesses.clear();
    misses = 0;
    result = "";
    feedback.textContent = "";
    image.alt = "Flashcard picture clue";
    setHint(false);
    image.removeAttribute("src");
    image.hidden = true;
    hintText.hidden = true;
    byId("round").textContent = `Card ${index + 1} of ${cards.length}`;
    next.hidden = true;
    renderPuzzle();
  }

  function renderPuzzle() {
    const card = cards[index];
    const letters = Array.from(card.word).filter(isLetter).map(letter => letter.toUpperCase());
    const tiles = byId("tiles");
    const spoken = [];
    const words = card.word.trim().split(/\s+/).map(word => {
      const group = document.createElement("span");
      group.className = "word";
      for (const character of word) {
        const letter = isLetter(character);
        const found = guesses.has(character.toUpperCase());
        const tile = document.createElement("span");
        tile.className = "tile";
        tile.classList.toggle("punctuation", !letter);
        tile.classList.toggle("found", letter && found);
        const visible = !letter || found || result;
        tile.textContent = visible ? character : "";
        spoken.push(visible ? character : "blank");
        group.append(tile);
      }
      return group;
    });
    tiles.replaceChildren(...words);
    game.setAttribute("data-result", result);
    byId("solved-count").textContent = `★ ${solved} solved`;
    tiles.setAttribute("aria-label", result ? card.word : spoken.join(" "));
    const remaining = limit - misses;
    byId("attempts").textContent = `${remaining} incorrect ${remaining === 1 ? "guess" : "guesses"} left`;
    const fullLength = fuse.getTotalLength();
    const litLength = fullLength * remaining / limit;
    const tip = fuse.getPointAtLength(litLength);
    fuse.setAttribute("stroke-dasharray", `${litLength} ${fullLength}`);
    spark.setAttribute("transform", `translate(${tip.x} ${tip.y})`);
    bomb.dataset.spent = String(remaining === 0);
    for (const key of keys) {
      const used = guesses.has(key.textContent);
      key.disabled = used || Boolean(result);
      key.classList.toggle("hit", used && letters.includes(key.textContent));
      key.classList.toggle("miss", used && !letters.includes(key.textContent));
    }
  }

  function guess(letter) {
    if (game.hidden || result || guesses.has(letter)) return;
    const letters = Array.from(cards[index].word).filter(isLetter).map(character => character.toUpperCase());
    const hit = letters.includes(letter);
    guesses.add(letter);
    if (!hit) misses++;
    if (letters.every(character => guesses.has(character))) {
      result = "solved";
      solved++;
    } else if (misses === limit) {
      result = "revealed";
    }
    renderPuzzle();
    const roundComplete = Boolean(result) && index + 1 === cards.length;
    if (result === "revealed") {
      playExplosion();
      showExplosion();
    } else if (result === "solved") {
      const card = cards[index];
      if (card.image) {
        image.alt = card.word;
        hintText.hidden = true;
        image.hidden = false;
        if (image.getAttribute("src") !== card.image) image.src = card.image;
        setHint(true);
      }
      if (soundOn) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (Audio) {
          try {
            audioContext ??= new Audio();
            if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
            window.mjAnswerSounds.correct(audioContext);
          } catch {
            // Speech can still play if the chime is unavailable.
          }
        }
        speechTimer = setTimeout(() => window.mjGameSpeech.speak(card.word), 220);
      }
    } else {
      playSound(hit ? [740] : [330]);
    }
    if (result) {
      feedback.textContent = result === "solved"
        ? `You found it! ${cards[index].word}`
        : `The answer was ${cards[index].word}.`;
      if (roundComplete) {
        byId("score").textContent = `You solved ${solved} of ${cards.length} cards in ${deck.name}.`;
        resultsTimer = setTimeout(() => {
          if (settings.open) settings.close();
          summary.showModal();
          celebration.confetti();
          celebration.music();
        }, 2000);
        return;
      }
      next.textContent = "Next card";
      next.hidden = false;
      next.focus();
      return;
    }
    feedback.textContent = hit ? `${letter} is in the spelling.` : `${letter} is out. ${limit - misses} left.`;
    if (document.activeElement === document.body || document.activeElement.disabled) {
      keys.slice(alphabet.indexOf(letter) + 1).concat(keys).find(key => !key.disabled)?.focus();
    }
  }

  hint.addEventListener("click", () => {
    const open = clue.hidden;
    const card = cards[index];
    setHint(open);
    if (!open || image.hasAttribute("src") || !hintText.hidden) return;
    if (card.image) {
      image.hidden = false;
      image.src = card.image;
    } else {
      showLetterHint();
    }
  });
  image.addEventListener("error", () => {
    if (image.getAttribute("src") === cards[index]?.image) showLetterHint();
  });

  next.addEventListener("click", () => {
    index++;
    renderRound();
    byId("deck-name").focus();
  });
  byId("replay").addEventListener("click", () => start(deck));
  byId("change-deck").addEventListener("click", () => {
    if (settings.open) settings.close();
    show(picker, "picker-title");
  });
  document.addEventListener("keydown", event => {
    if (settings.open || event.altKey || event.ctrlKey || event.metaKey || event.repeat || !isLetter(event.key)) return;
    guess(event.key.toUpperCase());
  });

  for (const availableDeck of decks) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "deck-tile";
    const preview = document.createElement("span");
    preview.className = "deck-preview";
    preview.setAttribute("aria-hidden", "true");
    for (const card of availableDeck.cards.filter(card => card.image).slice(0, 3)) {
      const thumbnail = document.createElement("img");
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.src = card.image;
      preview.append(thumbnail);
    }
    const name = document.createElement("strong");
    name.textContent = availableDeck.name;
    const count = document.createElement("span");
    count.className = "deck-size";
    count.textContent = `${availableDeck.cards.length} cards`;
    button.append(preview, name, count);
    button.addEventListener("click", () => start(availableDeck));
    byId("gallery").append(button);
  }
  byId("empty").hidden = decks.length > 0;
})();
