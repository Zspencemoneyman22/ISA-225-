'use strict';

const app = document.querySelector('#app');
const home = document.querySelector('#home');
const storageKey = 'isa225-study-lab-v1';
const questions = topics.flatMap(topic => topic.questions.map(question => ({...question, topic})));
let history;
let session;
let storageFailed = false;

try {
  history = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  history = {};
}
if (typeof history !== 'object' || Array.isArray(history)) history = {};

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setView(html, focus = true) {
  app.innerHTML = html;
  home.hidden = !session;
  if (focus) app.querySelector('h1')?.focus();
}

function dashboard(focus = true) {
  session = null;
  const attempted = questions.filter(q => Object.hasOwn(history, q.id));
  const missed = attempted.filter(q => history[q.id] === false);
  setView(`
    <section class="hero">
      <div><span class="eyebrow">Chapters 10–21</span><h1 tabindex="-1">ISA 225 Study Lab</h1><p>Practice the concepts and calculations from your course.</p></div>
      <div class="stats"><div><b>${attempted.length}/${questions.length}</b><span>Questions tried</span></div><div><b>${missed.length}</b><span>To retry</span></div></div>
    </section>
    ${storageFailed ? '<p role="status">Browser storage is unavailable. Progress will last until this page closes or reloads.</p>' : ''}
    <section class="actions" aria-label="Study modes">
      <article class="card"><h2>Mixed mock exam</h2><p>20 questions across all ten topics. See your score and explanations at the end.</p><button id="exam" class="primary">Start mock exam</button></article>
      <article class="card"><h2>Retry missed questions</h2><p>${missed.length ? 'Practice questions you last answered incorrectly.' : 'Questions you miss will appear here.'}</p><button id="missed" class="secondary" ${missed.length ? '' : 'disabled'}>Review misses</button></article>
    </section>
    <h2 class="section-title">Practice by topic</h2>
    <section class="topics" aria-label="Course topics">
      ${topics.map((topic, index) => {
        const total = topic.questions.length;
        const correct = topic.questions.filter(q => history[q.id] === true).length;
        return `<button class="topic" data-topic="${index}"><span class="eyebrow">Ch. ${topic.chapter}</span><strong>${topic.name}</strong><small>${correct}/${total} correct on latest attempt</small><meter aria-hidden="true" min="0" max="${total}" value="${correct}"></meter></button>`;
      }).join('')}
    </section>`, focus);

  app.querySelector('#exam').onclick = () => {
    const guaranteed = topics.map(topic => shuffle(questions.filter(q => q.topic === topic))[0]);
    const rest = shuffle(questions.filter(q => !guaranteed.includes(q)));
    start('Mixed mock exam', shuffle([...guaranteed, ...rest.slice(0, 20 - guaranteed.length)]), true);
  };
  app.querySelector('#missed').onclick = () => start('Retry missed questions', shuffle(missed));
  app.querySelectorAll('[data-topic]').forEach(button => {
    button.onclick = () => {
      const topic = topics[Number(button.dataset.topic)];
      start(topic.name, shuffle(questions.filter(q => q.topic === topic)));
    };
  });
}

function start(name, queue, exam = false) {
  session = {
    name, exam, index: 0, results: [],
    queue: queue.map(q => ({...q, order: q.options ? shuffle([0, 1, 2, 3]) : []})),
  };
  renderQuestion();
}

function displayAnswer(question) {
  return question.options ? question.options[0] : question.answer.toFixed(question.precision);
}

function formatEntry(question, entry) {
  return question.options ? question.options[entry] : String(entry);
}

function saveResult(q, entry) {
  const correct = q.options ? entry === 0 : Number(entry.toFixed(q.precision)) === q.answer &&
    (q.precision > 0 || Number.isInteger(entry));
  session.results.push({q, entry, correct});
  history[q.id] = correct;
  try {
    localStorage.setItem(storageKey, JSON.stringify(history));
  } catch {
    storageFailed = true;
  }
}

function renderQuestion() {
  const {queue, index, results, exam, name} = session;
  const q = queue[index];
  const result = results[index];
  const last = index === queue.length - 1;

  setView(`
    <article class="stage">
      <div class="topline"><span class="eyebrow">${name}</span><span class="muted">${index + 1} / ${queue.length}</span></div>
      <progress class="progress" aria-label="Questions answered" max="${queue.length}" value="${results.length}"></progress>
      <div class="muted">Ch. ${q.topic.chapter} · ${q.topic.name}</div>
      <h1 tabindex="-1">${q.prompt}</h1>
      <form id="question">
      ${q.options ? `<div class="options" role="group" aria-label="Answer choices">
        ${q.order.map((choice, i) => {
          let state = '';
          if (result && choice === 0) state = 'good';
          else if (result && choice === result.entry) state = 'bad';
          return `<button type="button" class="option ${state}" aria-pressed="${result?.entry === choice}" data-choice="${choice}" ${result ? 'disabled' : ''}><span>${'ABCD'[i]}</span>${q.options[choice]}</button>`;
        }).join('')}
      </div>` : `<label for="number">Enter a number${q.precision ? ` · Round to ${q.precision} decimal place${q.precision === 1 ? '' : 's'}` : ''}</label>
        <input id="number" class="number" type="number" step="any" inputmode="decimal" required ${result ? `disabled value="${result.entry}"` : ''}>`}
      ${result ? `<div id="feedback" tabindex="-1" class="feedback ${result.correct ? 'good' : 'bad'}">
        <mark>${result.correct ? 'Correct' : `Correct answer · ${displayAnswer(q)}`}</mark><p>${q.explanation}</p>
      </div>` : ''}
      ${!exam && !result ? `<details><summary>Topic formula reference</summary><p>${q.topic.formula}</p></details>` : ''}
      <div class="controls">
        ${result ? `<button type="button" id="next" class="primary">${last ? 'See results' : 'Next question'}</button>`
          : `<button id="submit" class="primary" ${q.options ? 'disabled' : ''}>${exam ? (last ? 'Finish exam' : 'Submit and continue') : 'Check answer'}</button>`}
      </div>
      </form>
    </article>`, !result);

  if (result) {
    app.querySelector('#feedback').focus();
    app.querySelector('#next').onclick = advance;
    return;
  }
  let selected;
  const submit = app.querySelector('#submit');
  const choices = app.querySelectorAll('[data-choice]');
  choices.forEach(button => {
    button.onclick = () => {
      selected = Number(button.dataset.choice);
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      submit.disabled = false;
    };
  });
  app.querySelector('#question').onsubmit = event => {
    event.preventDefault();
    const entry = q.options ? selected : app.querySelector('#number').valueAsNumber;
    if (!Number.isFinite(entry)) return;
    saveResult(q, entry);
    if (exam) advance();
    else renderQuestion();
  };
}

function advance() {
  session.index++;
  if (session.index >= session.queue.length) renderResults();
  else renderQuestion();
}

function renderResults() {
  const {name, results} = session;
  const misses = results.filter(result => !result.correct);
  setView(`
    <article class="stage">
      <span class="eyebrow">${name}</span>
      <h1 tabindex="-1">${results.length - misses.length} of ${results.length} correct</h1>
      <p class="muted">${misses.length ? `${misses.length} question${misses.length === 1 ? '' : 's'} to revisit.` : 'You got every question in this set.'}</p>
      <div class="controls">
        <button id="back" class="secondary">Dashboard</button>
        ${misses.length ? '<button id="retry" class="primary">Retry this set’s misses</button>' : ''}
      </div>
      <details open>
        <summary>Review answers</summary>
        <ol class="review">${results.map(({q, entry, correct}) => `
          <li><strong>${q.prompt}</strong><p>${correct ? 'Correct' : `Your answer · ${formatEntry(q, entry)}`}</p>
          <p>Answer · ${displayAnswer(q)}</p><p class="muted">${q.explanation}</p></li>`).join('')}</ol>
      </details>
    </article>`);
  app.querySelector('#back').onclick = () => dashboard();
  const retry = app.querySelector('#retry');
  if (retry) retry.onclick = () => start('Retry missed questions', shuffle(misses.map(({q}) => q)));
}

home.onclick = () => dashboard();
dashboard(false);
