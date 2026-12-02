const app = document.querySelector("#app");
const questionTimeSeconds = 10;
let activeSet;
let mode = "Review";
let reviewIndex = 0;
let detailsVisible = false;
let round;
let position;
let missed;
let isRetry;
let streak;
let bestStreak;
let subject = new URLSearchParams(window.location.search).get("subject") === "vocabulary"
  ? "Vocabulary" : "Grammar";

function show(markup, focus = true) {
  app.innerHTML = markup;
  if (focus) app.querySelector("h1, h2").focus();
  window.scrollTo(0, 0);
}

function showTopics(focus = true) {
  const vocabulary = subject === "Vocabulary";
  const sets = schoolEnglishSets.filter(set => set.category === subject);
  const cards = topics => topics.map((set, index) => `
    <button type="button" class="topic" data-set="${schoolEnglishSets.indexOf(set)}">
      <strong class="deck-cover tone-${index % 4}" lang="ja">${set.title}</strong>
      <span class="deck-title">${set.english}</span>
      <small>${reviewCards(set).length} cards</small>
    </button>`).join("");

  show(`
    <div class="catalog-heading">
      <h1 tabindex="-1">${subject}</h1>
      <div class="subject-switch" role="group" aria-label="Practice type">
        ${["Vocabulary", "Grammar"].map(name => `
          <button type="button" data-subject="${name}" aria-pressed="${subject === name}">
            ${name}
          </button>`).join("")}
      </div>
    </div>
    <section aria-label="${vocabulary ? "Vocabulary categories" : "Grammar topics"}">
      <div class="topic-grid">${cards(vocabulary ? sets.filter(set => set.wordPractice) : sets)}</div>
      ${vocabulary ? `<h2 class="context-heading">Vocabulary in Context</h2>
      <div class="topic-grid">${cards(sets.filter(set => !set.wordPractice))}</div>` : ""}
    </section>`, focus);

  app.querySelectorAll("[data-subject]").forEach(button => {
    button.onclick = () => {
      subject = button.dataset.subject;
      showTopics(false);
      app.querySelector('[data-subject="' + subject + '"]').focus();
    };
  });
  app.querySelectorAll("[data-set]").forEach(button => {
    button.onclick = () => {
      activeSet = schoolEnglishSets[Number(button.dataset.set)];
      mode = "Review";
      reviewIndex = 0;
      detailsVisible = false;
      showTopic();
    };
  });
}

function modeSwitch() {
  return `<div class="subject-switch mode-switch" role="group" aria-label="Study mode">
    ${["Review", "Quiz"].map(name => `<button type="button" data-mode="${name}" aria-pressed="${mode === name}">${name} <span lang="ja">${name === "Review" ? "復習" : "クイズ"}</span></button>`).join("")}
  </div>`;
}

function bindModeSwitch(render) {
  app.querySelectorAll("[data-mode]").forEach(button => {
    button.onclick = () => {
      if (mode !== button.dataset.mode) detailsVisible = false;
      mode = button.dataset.mode;
      render();
      app.querySelector('[data-mode="' + mode + '"]').focus();
    };
  });
}

function reviewCards(set) {
  if (set.category === "Grammar") {
    return set.review.concat(grammarExamples[set.title] ?? []);
  }
  if (set.wordPractice) return set.review;
  return set.review.flatMap(([heading, glossary, example]) => [
    ...glossary.split("・").map(item => {
      const [word, meaning] = item.split("（");
      return [word, meaning.replace(/）$/, ""), ""];
    }),
    [example, heading, ""]
  ]);
}

function showTopic(focus = true) {
  const reviewing = mode === "Review";
  const cards = reviewCards(activeSet);
  const [heading, rule, example] = cards[reviewIndex];
  const grammar = activeSet.category === "Grammar";
  show(`
    <section class="panel review-panel">
      <button class="secondary" id="topics" type="button">← All Topics</button>
      <h2 tabindex="-1" lang="ja">${activeSet.title}</h2>
      ${modeSwitch()}
      ${reviewing ? `
        <p id="card-count" class="card-count" aria-live="polite">${reviewIndex + 1} / ${cards.length}</p>
        <article class="study-card">
          <h3 lang="${grammar ? "ja" : "en"}">${heading}</h3>
          <div class="study-details" id="study-details" ${grammar || detailsVisible ? "" : "hidden"}>
            <p lang="ja">${rule}</p>
            ${example ? `<p class="example">${example}</p>` : ""}
          </div>
        </article>
        <div class="slide-controls">
          <button class="secondary" id="previous" type="button" ${reviewIndex === 0 ? "disabled" : ""}>← Previous</button>
          ${grammar ? "" : `<button class="primary" id="details" type="button" aria-controls="study-details" aria-expanded="${detailsVisible}">${detailsVisible ? "Hide" : "Show"} meaning</button>`}
          <button class="secondary" id="next-card" type="button" ${reviewIndex + 1 === cards.length ? "disabled" : ""}>Next →</button>
        </div>` : `
        <p class="heading-note" lang="ja">選択式・全10問。制限時間は1問10秒です。</p>
        <div class="actions"><button class="primary" id="start" type="button">Start Quiz</button></div>`}
    </section>`, focus);
  bindModeSwitch(() => showTopic(false));
  app.querySelector("#topics").onclick = () => showTopics();
  if (!reviewing) {
    app.querySelector("#start").onclick = () => startRound(shuffleChoices([...activeSet.questions]).slice(0, 10), false);
    return;
  }

  function move(offset, control) {
    const nextIndex = reviewIndex + offset;
    if (nextIndex < 0 || nextIndex >= cards.length) return;
    reviewIndex = nextIndex;
    detailsVisible = false;
    showTopic(false);
    const button = app.querySelector(control);
    const fallback = grammar ? (offset > 0 ? "#previous" : "#next-card") : "#details";
    (button.disabled ? app.querySelector(fallback) : button).focus();
  }
  app.querySelector("#previous").onclick = () => move(-1, "#previous");
  app.querySelector("#next-card").onclick = () => move(1, "#next-card");
  if (!grammar) {
    app.querySelector("#details").onclick = () => {
      detailsVisible = !detailsVisible;
      showTopic(false);
      app.querySelector("#details").focus();
    };
  }
  app.querySelector(".review-panel").onkeydown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (event.key === "ArrowLeft") move(-1, "#previous");
      else move(1, "#next-card");
    }
  };
}

function startRound(questions, retry) {
  round = questions;
  position = 0;
  missed = [];
  streak = 0;
  bestStreak = 0;
  isRetry = retry;
  showQuestion();
}

function shuffleChoices(choices) {
  for (let index = choices.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [choices[index], choices[other]] = [choices[other], choices[index]];
  }
  return choices;
}

function showQuestion() {
  const question = round[position];
  const [prompt, answer, reason, instruction, distractors] = question;
  const choices = shuffleChoices([answer, ...distractors]);
  const last = position === round.length - 1;
  show(`
    <section class="play-panel">
      <div class="question-header">
        <div><p class="step">${isRetry ? "Retry Mistakes" : activeSet.english}</p>
        <strong>${position + 1} / ${round.length}</strong></div>
        <div class="game-stats">
          <span class="score" id="score" aria-label="${position - missed.length} correct">★ ${position - missed.length}</span>
          <span id="timer" role="timer" class="timer"><span id="seconds">${questionTimeSeconds}s</span></span>
        </div>
      </div>
      <progress id="round-progress" value="${position}" max="${round.length}" aria-label="Round progress"></progress>
      <div class="question-card ${activeSet.wordPractice ? "word-card" : ""}">
        <h2 tabindex="-1" lang="ja">${instruction}</h2>
        <p class="prompt" id="prompt">${prompt.replace("___", '<span class="blank">___</span>')}</p>
      </div>
      <div class="choices" role="group" aria-labelledby="prompt">
        ${choices.map((choice, index) => `<button class="choice" type="button" lang="${activeSet.wordPractice ? "ja" : "en"}"><span class="choice-letter" aria-hidden="true">${"ABCD"[index]}</span><span>${choice}</span></button>`).join("")}
      </div>
      <div class="feedback" id="feedback" tabindex="-1" hidden></div>
      <div class="actions" id="next-actions" hidden>
        <button class="primary" id="next" type="button">${last ? "See Results" : "Next Question"}</button>
      </div>
    </section>`);

  const timer = app.querySelector("#timer");
  const seconds = app.querySelector("#seconds");
  const feedback = app.querySelector("#feedback");
  const buttons = [...app.querySelectorAll(".choice")];
  const deadline = performance.now() + questionTimeSeconds * 1000;
  let graded = false;

  function grade(selection) {
    if (graded) return;
    graded = true;
    window.clearInterval(countdown);
    const timedOut = selection === undefined || performance.now() >= deadline;
    const correct = !timedOut && selection === answer;
    if (!correct) missed.push(question);
    streak = correct ? streak + 1 : 0;
    bestStreak = Math.max(streak, bestStreak);
    const score = app.querySelector("#score");
    score.textContent = `★ ${position + 1 - missed.length}`;
    score.setAttribute("aria-label", `${position + 1 - missed.length} correct`);
    app.querySelector("#round-progress").value = position + 1;

    buttons.forEach((button, index) => {
      button.disabled = true;
      button.classList.toggle("correct", choices[index] === answer);
      button.classList.toggle("incorrect", !timedOut && !correct && choices[index] === selection);
    });
    if (timedOut) {
      seconds.textContent = "0s";
      timer.style.setProperty("--time", 0);
      timer.classList.add("urgent");
    }
    const result = timedOut ? "Time’s up" : correct ? "Correct" : "Incorrect";
    feedback.classList.toggle("missed", !correct);
    feedback.innerHTML = `<strong>${result} · ${answer}</strong>${streak > 1 ? `<span class="streak">★ ${streak} in a row</span>` : ""}<p lang="${activeSet.wordPractice ? "en" : "ja"}">${reason}</p>`;
    feedback.hidden = false;
    app.querySelector("#next-actions").hidden = false;
    feedback.focus();
  }

  const countdown = window.setInterval(() => {
    const timeLeft = Math.max(0, deadline - performance.now());
    const remaining = Math.ceil(timeLeft / 1000);
    const label = `${remaining}s`;
    if (seconds.textContent !== label) seconds.textContent = label;
    timer.style.setProperty("--time", timeLeft / (questionTimeSeconds * 1000));
    timer.classList.toggle("urgent", remaining <= 3);
    if (remaining === 0) grade();
  }, 100);

  buttons.forEach((button, index) => {
    button.onclick = () => grade(choices[index]);
  });
  app.querySelector("#next").onclick = () => {
    position++;
    if (last) showResults();
    else showQuestion();
  };
}

function showResults() {
  show(`
    <section class="panel">
      <p class="step">${activeSet.english}</p>
      <h2 tabindex="-1" class="result-score">★ ${round.length - missed.length} / ${round.length} correct</h2>
      <p class="heading-note">Best streak · ${bestStreak}</p>
      <p class="heading-note" lang="ja">${missed.length
        ? `間違えた問題と時間切れの問題（${missed.length}問）にもう一度挑戦できます。`
        : "全問正解です！"}</p>
      <div class="actions">
        ${missed.length ? '<button class="primary" id="retry" type="button">Retry Mistakes</button>' : ""}
        <button class="secondary" id="review" type="button">Review Again</button>
        <button class="secondary" id="topics" type="button">Topics</button>
      </div>
    </section>`);
  if (missed.length) app.querySelector("#retry").onclick = () => startRound(missed, true);
  app.querySelector("#review").onclick = () => {
    mode = "Review";
    detailsVisible = false;
    showTopic();
  };
  app.querySelector("#topics").onclick = () => showTopics();
}

const topicParam = new URLSearchParams(window.location.search).get("topic");
activeSet = schoolEnglishSets.find(set => set.category === subject && set.title === topicParam);
if (activeSet) showTopic(false);
else showTopics(false);
