(() => {
  const decks = window.mjFlashcardDecks;
  const limit = 6;
  const row = document.getElementById("home-flashcard-decks");

  for (const deck of decks.slice(0, limit)) {
    const link = document.createElement("a");
    link.href = "flashcards.html?deck=" + encodeURIComponent(deck.id);
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "home-deck";
    link.setAttribute("aria-label", deck.name + ", " + deck.cards.length + " cards (opens in a new tab)");

    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.src = deck.cards[0].image;
    const title = document.createElement("strong");
    title.textContent = deck.name;
    const count = document.createElement("span");
    count.className = "muted";
    count.textContent = deck.cards.length + " cards";
    link.append(image, title, count);
    row.append(link);
  }

  document.getElementById("flashcard-more").hidden = decks.length <= limit;
})();
