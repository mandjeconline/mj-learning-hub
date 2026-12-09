(() => {
  const byId = id => document.getElementById(id);
  const picker = byId("picker");
  const game = byId("game");
  const results = byId("results");
  const deckList = byId("decks");
  const changeDeck = byId("change-deck");
  const picture = byId("picture");
  const tileGrid = byId("tiles");
  const answers = byId("answers");
  const feedback = byId("feedback");
  const next = byId("next");
  const tileCount = 16;
  const roundSize = byId("round-size");
  const newRound = byId("new-round");
  let audio;
  const celebration = window.createRoundCelebration(byId("confetti"), () => audio);
  function enableAudio() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      audio ??= new Audio();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch {
      // The game remains playable without sound.
    }
  }
  let speechTimer;
  let resultsTimer;

  function playCorrect(word, afterSpeech) {
    enableAudio();
    window.mjAnswerSounds.correct(audio);
    clearTimeout(speechTimer);
    window.mjGameSpeech.cancel();
    speechTimer = setTimeout(() => window.mjGameSpeech.speak(word, afterSpeech), 220);
  }

  function stopCelebration() {
    clearTimeout(resultsTimer);
    clearTimeout(speechTimer);
    window.mjGameSpeech.cancel();
    celebration.stopMusic();
    celebration.stopConfetti();
  }

  const settings = byId("settings");
  const speed = byId("speed");
  const spelling = byId("spelling");
  const slots = byId("slots");
  const keyboard = byId("keyboard");
  const check = byId("check");
  const spellingKeys = [];
  let mode = "auto";
  let level = "beginner";
  let revealTimer;

  function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }

  const decks = (window.mjFlashcardDecks ?? []).map(deck => {
    const unique = new Map();
    const images = new Set();
    for (const card of deck.cards) {
      const word = card.word?.trim();
      if (/^[^(/]*[a-z]/i.test(word || "") && card.image && !images.has(card.image) && !unique.has(word.toLowerCase())) {
        unique.set(word.toLowerCase(), { word, image: card.image });
        images.add(card.image);
      }
    }
    return { name: deck.name, cards: [...unique.values()] };
  }).filter(deck => deck.cards.length >= 2);

  let deck;
  let cards;
  let index;
  let total;
  let current;

  function show(section) {
    picker.hidden = section !== picker;
    game.hidden = section !== game;
    newRound.hidden = section === picker;
    changeDeck.hidden = section === picker;
  }

  function start(selected) {
    deck = selected;
    cards = shuffled(deck.cards).slice(0, Number(roundSize.value));
    index = 0;
    total = 0;
    show(game);
    renderCard();
  }

  function canAnswer() {
    return Boolean(current?.ready && current.opened && !current.finished && !game.hidden && !settings.open);
  }

  function updateControls() {
    game.dataset.level = level;
    tileGrid.dataset.mode = mode;
    answers.hidden = level !== "beginner";
    spelling.hidden = level !== "advanced";
    if (!current) return;
    for (const tile of current.tiles) {
      tile.disabled = !current.ready || current.finished || mode !== "manual" || tile.classList.contains("open");
    }
    const active = canAnswer();
    for (const choice of answers.children) choice.disabled = !active || choice.classList.contains("incorrect");
    for (const key of spellingKeys) key.disabled = !active;
    check.disabled = !active || current.typed.length !== current.target.length;
  }

  function scheduleReveal() {
    clearTimeout(revealTimer);
    if (mode !== "auto" || settings.open || game.hidden || !current?.ready ||
        current.finished || current.opened === tileCount) return;
    const state = current;
    revealTimer = setTimeout(() => {
      if (current !== state || settings.open || game.hidden || mode !== "auto") return;
      openTile(shuffled(state.tiles.filter(tile => !tile.classList.contains("open")))[0]);
    }, Number(speed.value) * 1000);
  }

  function openTile(tile) {
    if (!current.ready || current.finished || tile.classList.contains("open")) return;
    current.opened++;
    tile.classList.add("open");
    const points = tileCount + 1 - current.opened;
    byId("available").textContent = points;
    feedback.textContent = current.opened === tileCount ? "Picture revealed. Make your final guess."
      : `${points} ${points === 1 ? "point" : "points"} available.`;
    updateControls();
    scheduleReveal();
  }

  function renderSpelling() {
    let index = 0;
    const letters = Array.from(current.spelling, character => {
      const slot = document.createElement("span");
      const isLetter = /[a-z]/i.test(character);
      slot.className = isLetter ? "slot" : "slot separator";
      slot.textContent = isLetter ? current.typed[index++] || "" : character;
      return slot;
    });
    slots.replaceChildren(...letters);
    slots.setAttribute("aria-label", `${current.target.length} letter slots. Entered: ${current.typed || "none"}`);
  }

  function typeLetter(letter) {
    if (!canAnswer() || level !== "advanced") return;
    current.typed = letter === "Backspace" ? current.typed.slice(0, -1)
      : (current.typed + letter).slice(0, current.target.length);
    renderSpelling();
    updateControls();
  }

  function finish(correct, selected) {
    if (!canAnswer() || selected?.disabled) return;
    if (!correct) {
      enableAudio();
      window.mjAnswerSounds.incorrect(audio);
    }
    if (!correct && current.opened < tileCount) {
      if (selected) selected.classList.add("incorrect");
      else {
        current.typed = "";
        renderSpelling();
      }
      feedback.textContent = "Try again!";
      updateControls();
      if (selected === document.activeElement) {
        Array.from(answers.children).find(choice => !choice.disabled)?.focus();
      }
      return;
    }
    clearTimeout(revealTimer);
    current.finished = true;
    const points = correct ? tileCount + 1 - current.opened : 0;
    total += points;
    byId("total").textContent = total;
    byId("available").textContent = "0";
    tileGrid.hidden = true;
    current.image.alt = current.card.word;
    current.correctChoice.classList.add("correct");
    if (selected && !correct) selected.classList.add("incorrect");
    feedback.textContent = correct ? `Correct! +${points} ${points === 1 ? "point" : "points"}.`
      : `The answer is ${current.card.word}.`;
    updateControls();
    const scoredCard = current;
    scoredCard.wordAudioPending = correct;
    advanceOrShowResults();
    if (correct) playCorrect(current.spelling, () => {
      scoredCard.wordAudioPending = false;
      if (results.open && current === scoredCard) celebration.music();
    });
  }

  function renderCard() {
    clearTimeout(revealTimer);
    const card = cards[index];
    const distractors = shuffled(deck.cards.filter(option => option !== card));
    const options = shuffled([card, ...distractors.slice(0, 3)]);
    const firstSpelling = card.word.split(/[(/]/)[0].trim();
    const image = document.createElement("img");
    image.alt = "";
    const state = { card, image, spelling: firstSpelling, target: firstSpelling.toUpperCase().replace(/[^A-Z]/g, ""),
      typed: "", opened: 0, ready: false, finished: false };
    current = state;
    const count = byId("card-count");
    count.textContent = `Picture ${index + 1} of ${cards.length}`;
    byId("total").textContent = total;
    byId("available").textContent = tileCount + 1;
    feedback.textContent = "Loading picture…";
    next.hidden = true;
    tileGrid.hidden = false;
    state.tiles = Array.from({ length: tileCount }, (_, tileIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cover";
      button.textContent = tileIndex + 1;
      button.setAttribute("aria-label", `Open tile ${tileIndex + 1}`);
      button.addEventListener("click", () => {
        if (current !== state || button.disabled || mode !== "manual") return;
        openTile(button);
        const following = [...state.tiles.slice(tileIndex + 1), ...state.tiles].find(tile => !tile.disabled);
        (following ?? (level === "advanced" ? spellingKeys[0] : answers.firstElementChild)).focus();
      });
      return button;
    });
    tileGrid.replaceChildren(...state.tiles);
    answers.replaceChildren(...options.map(option => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer";
      button.textContent = option.word;
      if (option === card) state.correctChoice = button;
      button.addEventListener("click", () => finish(option === card, button));
      return button;
    }));
    renderSpelling();
    updateControls();
    image.addEventListener("load", () => {
      if (current !== state || game.hidden) return;
      state.ready = true;
      feedback.textContent = mode === "manual" ? "Choose a numbered tile." : "The tiles will open automatically.";
      updateControls();
      scheduleReveal();
    }, { once: true });
    image.addEventListener("error", () => {
      if (current !== state || game.hidden) return;
      state.finished = true;
      byId("available").textContent = "0";
      feedback.textContent = "This picture couldn’t load.";
      updateControls();
      advanceOrShowResults();
    }, { once: true });
    picture.replaceChildren(image);
    image.src = card.image;
    count.focus();
  }

  for (const letters of ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM⌫"]) {
    const row = document.createElement("div");
    row.className = "key-row";
    for (const letter of letters) {
      const key = document.createElement("button");
      key.type = "button";
      key.className = "spelling-key";
      key.textContent = letter;
      if (letter === "⌫") key.setAttribute("aria-label", "Backspace");
      key.addEventListener("click", () => typeLetter(letter === "⌫" ? "Backspace" : letter));
      spellingKeys.push(key);
      row.append(key);
    }
    keyboard.append(row);
  }

  function checkSpelling() {
    if (level === "advanced" && canAnswer() && current.typed.length === current.target.length) {
      finish(current.typed === current.target);
    }
  }

  check.addEventListener("click", checkSpelling);
  document.addEventListener("keydown", event => {
    if (level !== "advanced" || !canAnswer() || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Backspace" || /^[a-z]$/i.test(event.key)) {
      event.preventDefault();
      typeLetter(event.key === "Backspace" ? event.key : event.key.toUpperCase());
    } else if (event.key === "Enter" && current.typed.length === current.target.length &&
               (event.target === check || !event.target.closest("button, a"))) {
      event.preventDefault();
      checkSpelling();
    }
  });

  byId("settings-toggle").addEventListener("click", () => {
    clearTimeout(revealTimer);
    settings.showModal();
  });
  settings.addEventListener("close", () => {
    mode = byId("mode").value;
    updateControls();
    if (current?.ready && !current.finished && !current.opened) {
      feedback.textContent = mode === "manual" ? "Choose a numbered tile." : "The tiles will open automatically.";
    }
    scheduleReveal();
  });
  settings.addEventListener("input", () => {
    byId("speed-setting").hidden = byId("mode").value !== "auto";
    byId("speed-value").textContent = speed.value === "1" ? "1 second" : `${speed.value} seconds`;
  });

  function advanceOrShowResults() {
    if (index + 1 < cards.length) {
      next.hidden = false;
      next.focus();
      return;
    }
    const finishedCard = current;
    resultsTimer = setTimeout(() => {
      if (current !== finishedCard || game.hidden) return;
      if (settings.open) settings.close();
      byId("result-score").textContent = `You scored ${total} out of ${cards.length * tileCount} points.`;
      results.showModal();
      celebration.confetti();
      if (!finishedCard.wordAudioPending) celebration.music();
    }, 1600);
  }

  next.addEventListener("click", () => {
    if (!current?.finished || index + 1 >= cards.length) return;
    index++;
    renderCard();
  });

  const levelChoices = document.querySelectorAll(".level-choice");
  for (const button of levelChoices) {
    button.addEventListener("click", () => {
      level = button.dataset.level;
      for (const choice of levelChoices) choice.setAttribute("aria-pressed", String(choice === button));
      byId("level-description").textContent = level === "beginner" ? "Choose the word." : "Type the word.";
    });
  }

  function chooseDeck() {
    clearTimeout(revealTimer);
    current = undefined;
    if (settings.open) settings.close();
    if (results.open) results.close();
    stopCelebration();
    show(picker);
    byId("picker-title").focus();
  }
  function replay() {
    if (results.open) results.close();
    stopCelebration();
    start(deck);
  }

  results.addEventListener("cancel", event => event.preventDefault());
  changeDeck.addEventListener("click", chooseDeck);
  byId("results-decks").addEventListener("click", chooseDeck);
  byId("replay").addEventListener("click", replay);
  newRound.addEventListener("click", () => {
    settings.close();
    replay();
  });

  for (const available of decks) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "deck";
    const thumbnail = document.createElement("img");
    thumbnail.alt = "";
    thumbnail.loading = "lazy";
    thumbnail.src = available.cards[0].image;
    const name = document.createElement("span");
    name.textContent = available.name;
    button.append(thumbnail, name);
    button.addEventListener("click", () => {
      enableAudio();
      start(available);
    });
    deckList.append(button);
  }
  if (!decks.length) deckList.textContent = "No flashcard decks are available.";
})();
