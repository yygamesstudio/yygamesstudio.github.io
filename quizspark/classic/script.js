// Quiz logic. You normally do not need to edit this file: questions live in questions.js.
const grid = document.getElementById("category-grid");
const quizSection = document.getElementById("quiz");
const box = document.getElementById("quiz-box");
const announcer = document.getElementById("announcer");

let category, index, score, answered;

// Small helper that creates an element with text (safe for symbols like < and &)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(text, className, onClick) {
  const b = el("button", className, text);
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

// Build the category cards
QUIZ_CATEGORIES.forEach(cat => {
  const card = el("article", "card category");
  const icon = el("img");
  icon.src = cat.icon;
  icon.alt = "";
  icon.width = icon.height = 64;
  const start = button("Start", "btn btn-primary", () => startQuiz(cat));
  start.setAttribute("aria-label", "Start " + cat.name + " quiz");
  card.append(icon, el("h3", "", cat.name), el("p", "", cat.description), start);
  grid.append(card);
});

function startQuiz(cat) {
  category = cat;
  index = 0;
  score = 0;
  quizSection.hidden = false;
  showQuestion();
}

// Move the screen and keyboard focus to the top of the quiz
function focusQuiz(heading) {
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  quizSection.scrollIntoView();
}

function showQuestion() {
  answered = false;
  announcer.textContent = "";
  const q = category.questions[index];
  const total = category.questions.length;

  const top = el("div", "quiz-top");
  top.append(el("span", "", category.name), el("span", "", "Question " + (index + 1) + " of " + total));

  const progress = el("div", "progress");
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "Quiz progress");
  progress.setAttribute("aria-valuemin", 0);
  progress.setAttribute("aria-valuemax", total);
  progress.setAttribute("aria-valuenow", index);
  const fill = el("div");
  fill.style.width = (index / total) * 100 + "%";
  progress.append(fill);

  const heading = el("h2", "", q.question);
  const options = el("div", "options");
  q.options.forEach((text, i) => {
    const option = button("", "option", () => choose(i));
    option.append(el("span", "", (i + 1) + ". " + text), el("span", "mark"));
    options.append(option);
  });

  box.replaceChildren(top, progress, heading, options);
  focusQuiz(heading);
}

function choose(choice) {
  if (answered) return; // only one answer per question
  answered = true;

  const q = category.questions[index];
  const total = category.questions.length;
  const isRight = choice === q.answer;
  if (isRight) score++;

  box.querySelectorAll(".option").forEach((option, i) => {
    option.setAttribute("aria-disabled", "true");
    const mark = option.querySelector(".mark");
    if (i === q.answer) {
      option.classList.add("correct");
      mark.textContent = isRight ? "✔ Your answer: correct" : "✔ Correct answer";
    } else if (i === choice) {
      option.classList.add("wrong");
      mark.textContent = "✘ Your answer: wrong";
    }
  });

  box.querySelector(".progress").setAttribute("aria-valuenow", index + 1);
  box.querySelector(".progress div").style.width = ((index + 1) / total) * 100 + "%";

  const title = isRight ? "✔ Correct! Brilliant work." : "✘ Not quite, but now you'll know it!";
  const feedback = el("div", "feedback " + (isRight ? "good" : "bad"));
  feedback.append(el("strong", "", title), el("div", "", q.explanation));
  announcer.textContent = title + " The answer is " + q.options[q.answer] + ". " + q.explanation;

  const last = index === total - 1;
  const next = button(last ? "See My Score" : "Next Question", "btn btn-primary", () => {
    if (last) return showResult();
    index++;
    showQuestion();
  });

  box.append(feedback, next);
  next.focus({ preventScroll: true });
  next.scrollIntoView({ block: "nearest" });
}

function showResult() {
  const total = category.questions.length;
  const ratio = score / total;
  let message = "Every expert started somewhere. Read the explanations and try again!";
  if (ratio === 1) message = "Perfect score! You're on fire.";
  else if (ratio >= 0.6) message = "Great job! A little more practice and you'll ace it.";
  else if (ratio > 0) message = "Good start! Each try makes you sharper.";

  const wrap = el("div", "center");
  const heading = el("h2", "", category.name + " complete");
  const scoreLine = el("p", "score", score + " / " + total);
  scoreLine.setAttribute("aria-label", "You scored " + score + " out of " + total);
  const actions = el("div", "actions");
  actions.append(
    button("Try Again", "btn btn-primary", () => startQuiz(category)),
    button("Choose Another Category", "btn btn-secondary", chooseAnother)
  );
  wrap.append(heading, scoreLine, el("p", "", message), actions);
  box.replaceChildren(wrap);
  announcer.textContent = "You scored " + score + " out of " + total + ". " + message;
  focusQuiz(heading);
}

function chooseAnother() {
  quizSection.hidden = true;
  box.replaceChildren();
  document.getElementById("categories").scrollIntoView();
  const first = grid.querySelector("button");
  if (first) first.focus({ preventScroll: true });
}

// Keys 1-4 answer the current question while the quiz has focus
document.addEventListener("keydown", e => {
  if (!quizSection.contains(document.activeElement) || e.ctrlKey || e.metaKey || e.altKey) return;
  const options = box.querySelectorAll(".option");
  const n = Number(e.key);
  if (n >= 1 && n <= options.length) choose(n - 1);
});

// Collapsible mobile menu
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); toggle.focus(); }
});
