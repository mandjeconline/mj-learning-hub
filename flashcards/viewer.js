(() => {
  const decks = window.mjFlashcardDecks;
  const get = id => document.getElementById("flashcard-" + id);
  const gallery = get("gallery");
  const panel = get("panel");
  const title = get("title");
  const picture = get("image");
  const word = get("word");
  const position = get("position");
  const previous = get("prev");
  const next = get("next");
  const reveal = get("reveal");
  let selectedDeck;
  let selectedTile;
  let index = 0;

  function render() {
    const { cards } = selectedDeck;
    picture.src = cards[index].image;
    word.textContent = "";
    reveal.textContent = "Show word";
    position.textContent = (index + 1) + " / " + cards.length;
    previous.disabled = index === 0;
    next.disabled = index === cards.length - 1;
  }

  const requestedDeck = new URLSearchParams(location.search).get("deck");
  let requestedTile;
  for (const deck of decks) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "flashcard-tile";
    const preview = document.createElement("span");
    preview.className = "flashcard-preview";
    preview.setAttribute("aria-hidden", "true");
    for (const card of deck.cards.slice(0, 3)) {
      const image = document.createElement("img");
      image.alt = "";
      image.width = 112;
      image.height = 112;
      image.loading = "lazy";
      image.src = card.image;
      preview.append(image);
    }
    const label = document.createElement("span");
    const name = document.createElement("strong");
    const count = document.createElement("span");
    name.textContent = deck.name;
    count.className = "muted";
    count.textContent = deck.cards.length + " cards";
    label.append(name, count);
    tile.append(preview, label);
    tile.addEventListener("click", () => {
      selectedDeck = deck;
      selectedTile = tile;
      index = 0;
      title.textContent = deck.name;
      gallery.hidden = true;
      panel.hidden = false;
      render();
      document.getElementById("flashcards").scrollIntoView({ block: "start" });
      title.focus({ preventScroll: true });
    });
    gallery.append(tile);
    if (deck.id === requestedDeck) requestedTile = tile;
  }

  get("back").addEventListener("click", () => {
    panel.hidden = true;
    gallery.hidden = false;
    selectedTile.focus({ preventScroll: true });
    selectedTile.scrollIntoView({ block: "nearest" });
  });
  previous.addEventListener("click", () => {
    index--;
    render();
  });
  next.addEventListener("click", () => {
    index++;
    render();
  });
  reveal.addEventListener("click", () => {
    const showing = Boolean(word.textContent);
    word.textContent = showing ? "" : selectedDeck.cards[index].word;
    reveal.textContent = showing ? "Show word" : "Hide word";
  });
  requestedTile?.click();
})();
