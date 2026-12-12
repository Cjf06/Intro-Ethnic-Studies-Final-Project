// Board game logic. All the text comes from content.js.

let you = 0;
let disney = DISNEY_HEAD_START;
let shields = 0;
let myIdeas = [];
let checkpointsDone = 0;
let cardCount = {};
let busy = false;
let won = false;

const LAST = BOARD.length - 1;
const COLS = 8;
const STEP_TIME = 180;        // ms per space for you
const DISNEY_STEP_TIME = 320; // Disney moves slower so you can see it

const app = document.getElementById("app");
const popup = document.getElementById("popup");
const popupBox = document.getElementById("popup-box");
const toast = document.getElementById("toast");

// ---------- helpers ----------

function showPopup(html) {
  popupBox.innerHTML = html;
  popup.style.display = "flex";
  popupBox.scrollTop = 0;
}

function hidePopup() {
  popup.style.display = "none";
}

function infoPopup(html) {
  showPopup(html + '<button class="btn" onclick="hidePopup()">Close</button>');
}

function list(lines) {
  return "<ul>" + lines.map(l => "<li>" + l + "</li>").join("") + "</ul>";
}

function wait(ms, then) {
  setTimeout(then, ms);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// banner at the top of the screen for a moment
function showToast(text, kind, ms, then) {
  toast.textContent = text;
  toast.className = "show " + (kind || "");
  wait(ms || 1200, () => {
    toast.className = "";
    if (then) wait(200, then);
  });
}

// one button that runs a function when clicked
function onClick(id, fn) {
  document.getElementById(id).onclick = fn;
}

function sectionOf(i) {
  let count = 0;
  for (let j = 1; j <= i; j++) if (BOARD[j] === "cp") count++;
  return Math.max(0, count - 1);
}

function checkpointNumber(i) {
  let count = 0;
  for (let j = 0; j < i; j++) if (BOARD[j] === "cp") count++;
  return count;
}

function isUndoneCheckpoint(i) {
  return (BOARD[i] === "cp" || BOARD[i] === "end") && checkpointNumber(i) >= checkpointsDone;
}

function drawCard(section, type) {
  const deck = CARDS[section][type];
  const key = section + type;
  const n = cardCount[key] || 0;
  cardCount[key] = n + 1;
  return deck[n % deck.length];
}

// ---------- screens ----------

function startScreen() {
  document.getElementById("topbar").style.display = "none";
  app.innerHTML = `
    <div class="center">
            <h1>${TITLE}</h1>
      <p class="sub">${SUBTITLE}</p>
      <button class="btn" onclick="introScreen()">Start</button>
    </div>`;
}

function introScreen() {
  app.innerHTML = `
    <div class="page">
      ${ABOUT.map(a => "<p>" + a + "</p>").join("")}
      <h3>How to play</h3>
      ${list(HOW_TO_PLAY)}
      <h3>A few words</h3>
      ${list(TERMS.map(t => "<b>" + t[0] + ":</b> " + t[1]))}
      <button class="btn" onclick="boardScreen()">Play</button>
    </div>`;
}

function boardScreen() {
  document.getElementById("topbar").style.display = "flex";
  let tiles = "";
  for (let i = 0; i < BOARD.length; i++) tiles += tileHTML(i);
  app.innerHTML = `
    <div class="status">
      <div class="score"><span class="dot you-dot"></span> You: <b id="you-pos">${you}</b></div>
      <div class="score"><span class="dot disney-dot"></span> Disney: <b id="disney-pos">${disney}</b></div>
      <div class="score">Shields: <b id="shields">${shields}</b></div>
      <div class="die" id="die">-</div>
      <button class="btn" id="roll-btn" onclick="roll()">Roll</button>
      <div id="message">Your turn. Roll the die.</div>
    </div>
    <div class="board">${tiles}</div>`;
  drawTokens();
}

const LABELS = { start: "Start", q: "Question", disney: "Disney", counter: "Counter-story", idea: "Key idea", blank: "" };

function tileHTML(i) {
  const row = Math.floor(i / COLS);
  let col = i % COLS;
  if (row % 2 === 1) col = COLS - 1 - col;
  const type = BOARD[i];
  let pic = TILE_PICS[type];
  let label = LABELS[type];
  if (type === "cp") {
    const n = checkpointNumber(i);
    pic = CHECKPOINT_PICS[n];
    label = "Checkpoint " + (n + 1) + "<small>" + CHECKPOINTS[n].title + "</small>";
  }
  if (type === "end") label = "Checkpoint 4<small>" + FINAL.title + "</small>";
  return `<div class="tile ${type}" id="tile-${i}" style="grid-row:${row + 1}; grid-column:${col + 1}">
            <span class="num">${i}</span>
            <span class="pic">${pic}</span>
            <span class="label">${label}</span>
            <span class="tokens" id="tokens-${i}"></span>
          </div>`;
}

function drawTokens(flash) {
  for (let i = 0; i < BOARD.length; i++) {
    document.getElementById("tile-" + i).classList.toggle("passed", i < you);
    let html = "";
    if (you === i) html += '<span class="token you-token">You</span>';
    if (disney === i) html += `<span class="token disney-token ${flash ? "flash" : ""}">D</span>`;
    document.getElementById("tokens-" + i).innerHTML = html;
  }
  document.getElementById("you-pos").textContent = you;
  document.getElementById("disney-pos").textContent = disney;
  document.getElementById("shields").textContent = shields;
}

function setMessage(text) {
  document.getElementById("message").textContent = text;
}

// ---------- moving ----------

function nextStop(from, steps) {
  const target = Math.max(0, Math.min(from + steps, LAST));
  for (let i = from + 1; i <= target; i++) {
    if (isUndoneCheckpoint(i)) return i;
  }
  return target;
}

function moveToken(who, target, done) {
  const speed = who === "you" ? STEP_TIME : DISNEY_STEP_TIME;
  const timer = setInterval(() => {
    let pos = who === "you" ? you : disney;
    if (pos === target) {
      clearInterval(timer);
      done();
      return;
    }
    pos += pos < target ? 1 : -1;
    if (who === "you") you = pos;
    else disney = pos;
    drawTokens(who === "disney");
  }, speed);
}

function moveYou(steps, done) {
  moveToken("you", nextStop(you, steps), done);
}

function moveDisney(steps, done) {
  const target = Math.max(0, Math.min(LAST, disney + steps));
  if (steps > 0) showToast("Disney moves ahead " + steps, "red", 1100, () => moveToken("disney", target, done));
  else showToast("Disney moves back " + -steps, "green", 1100, () => moveToken("disney", target, done));
}

// ---------- turns ----------

function roll() {
  if (busy) return;
  busy = true;
  document.getElementById("roll-btn").disabled = true;
  const die = document.getElementById("die");
  let spins = 0;
  const spin = setInterval(() => {
    die.textContent = Math.floor(Math.random() * 6) + 1;
    spins++;
    if (spins === 8) {
      clearInterval(spin);
      const n = Math.floor(Math.random() * 6) + 1;
      die.textContent = n;
      setMessage("You rolled a " + n + ".");
      moveYou(n, () => landOn(you, disneyTurn));
    }
  }, 70);
}

function disneyTurn() {
  setMessage("Disney's turn...");
  if (disney >= LAST) {
    showToast("Disney is waiting at the finish", "red", 1300, yourTurn);
    return;
  }
  const n = Math.floor(Math.random() * DISNEY_MAX_ROLL) + 1;
  showToast("Disney's turn: it rolls a " + n, "red", 1300, () => {
    moveToken("disney", Math.min(LAST, disney + n), yourTurn);
  });
}

function yourTurn() {
  drawTokens();
  setMessage("Your turn. Roll the die.");
  busy = false;
  document.getElementById("roll-btn").disabled = false;
}

function landOn(i, done) {
  const type = BOARD[i];
  const section = sectionOf(i);

  if (isUndoneCheckpoint(i)) {
    if (type === "end") finalCheckpoint();
    else runCheckpoint(checkpointNumber(i), done);
    return;
  }

  if (type === "q") questionSpace(drawCard(section, "questions"), done);
  else if (type === "idea") ideaSpace(drawCard(section, "ideas"), done);
  else if (type === "disney") disneySpace(drawCard(section, "disney"), done);
  else if (type === "counter") counterSpace(drawCard(section, "counter"), done);
  else done();
}

// after any bonus move, you might be stopped at a checkpoint
function afterMove(done) {
  if (isUndoneCheckpoint(you)) landOn(you, done);
  else done();
}

// ---------- spaces ----------

// Question: pick safe or risky first
function questionSpace(card, done) {
  showPopup(`
    <div class="card-top q">Question</div>
    <h3>How do you want to play it?</h3>
    <button class="choice" id="safe">Safe: right = move ${SAFE_MOVE}</button>
    <button class="choice" id="risky">Risky: right = move ${RISKY_MOVE}, wrong = back ${-RISKY_LOSS}</button>`);
  onClick("safe", () => ask(SAFE_MOVE, 0));
  onClick("risky", () => ask(RISKY_MOVE, RISKY_LOSS));

  function ask(win, lose) {
    multipleChoice("Question", "q", card.q, card.options, card.answer, right => {
      hidePopup();
      const move = right ? win : lose;
      if (move === 0) done();
      else moveYou(move, () => afterMove(done));
    });
  }
}

function ideaSpace(card, done) {
  pickIdea("Key idea", card.q, card.answer, right => {
    hidePopup();
    if (right) moveDisney(-2, done);
    else done();
  }, "Right = Disney moves back 2.");
}

// Disney card: use a shield or let it happen
function disneySpace(card, done) {
  let html = `
    <div class="card-top disney">Disney</div>
    <h3>${card.title}</h3>
    <p>${card.text}</p>
    <p><b>Disney moves ahead ${card.move}.</b></p>`;
  if (shields > 0) {
    html += `<button class="choice" id="block">Use a shield to block it (you have ${shields})</button>
             <button class="choice" id="allow">Let it happen</button>`;
  } else {
    html += `<button class="btn" id="allow">OK</button>`;
  }
  showPopup(html);
  if (shields > 0) {
    onClick("block", () => {
      shields--;
      hidePopup();
      drawTokens();
      showToast("Blocked!", "green", 1100, done);
    });
  }
  onClick("allow", () => {
    hidePopup();
    moveDisney(card.move, done);
  });
}

// Counter-story: move now or save as a shield
function counterSpace(card, done) {
  showPopup(`
    <div class="card-top counter">Counter-story</div>
    <h3>${card.title}</h3>
    <p>${card.text}</p>
    <button class="choice" id="go">Move ahead ${card.move} now</button>
    <button class="choice" id="save">Save it as a shield (blocks one Disney card)</button>`);
  onClick("go", () => {
    hidePopup();
    moveYou(card.move, () => afterMove(done));
  });
  onClick("save", () => {
    shields++;
    hidePopup();
    drawTokens();
    showToast("+1 shield", "green", 1000, done);
  });
}

// ---------- question popups ----------

// regular multiple choice. calls done(right) after Next.
function multipleChoice(heading, kind, question, options, answer, done, note) {
  let html = `<div class="card-top ${kind}">${heading}</div>`;
  if (note) html += `<p class="small">${note}</p>`;
  html += `<h3>${question}</h3>`;
  html += options.map((o, i) => `<button class="choice" data-i="${i}">${o}</button>`).join("");
  html += `<div id="result"></div>`;
  showPopup(html);
  const buttons = popupBox.querySelectorAll(".choice");
  buttons.forEach(b => {
    b.onclick = () => {
      const right = Number(b.dataset.i) === answer;
      buttons.forEach(x => {
        x.disabled = true;
        if (Number(x.dataset.i) === answer) x.classList.add("right");
      });
      if (!right) b.classList.add("wrong");
      document.getElementById("result").innerHTML =
        `<p><b>${right ? "Right!" : "Wrong!"}</b></p><button class="btn" id="next-btn">Next</button>`;
      onClick("next-btn", () => done(right));
    };
  });
}

// pick one of your key idea cards
function pickIdea(heading, question, answer, done, note) {
  let html = `<div class="card-top idea">${heading}</div>`;
  if (note) html += `<p class="small">${note}</p>`;
  html += `<h3>${question}</h3><div class="hand">`;
  html += myIdeas.map(id => `<button class="idea-card" data-id="${id}">${IDEAS[id].name}</button>`).join("");
  html += `</div><div id="result"></div>`;
  showPopup(html);
  const cards = popupBox.querySelectorAll(".idea-card");
  cards.forEach(c => {
    c.onclick = () => {
      const right = c.dataset.id === answer;
      cards.forEach(x => {
        x.disabled = true;
        if (x.dataset.id === answer) x.classList.add("right");
      });
      if (!right) c.classList.add("wrong");
      document.getElementById("result").innerHTML =
        `<p><b>${right ? "Right!" : "Wrong!"}</b> ${IDEAS[answer].name}: ${IDEAS[answer].desc}</p>
         <button class="btn" id="next-btn">Next</button>`;
      onClick("next-btn", () => done(right));
    };
  });
}

// ---------- checkpoints ----------

function runCheckpoint(n, done) {
  const cp = CHECKPOINTS[n];
  const heading = `Checkpoint ${n + 1}: ${cp.title}`;

  showPages(heading, cp.lesson, () => {
    gameStart(heading + " - " + cp.gameName, cp.gameIntro, () => {
      playGame(cp.game, heading + " - " + cp.gameName, score1 => {
        if (!cp.game2) { finish(score1); return; }
        gameStart(heading + " - " + cp.game2Name, cp.game2Intro, () => {
          playGame(cp.game2, heading + " - " + cp.game2Name, score2 => finish(score1 + score2));
        });
      });
    });
  });

  function finish(points) {
    checkpointsDone++;
    cp.ideas.forEach(id => myIdeas.push(id));
    document.getElementById("ideas-count").textContent = myIdeas.length;
    showPopup(`<div class="card-top cp">${heading}</div>
      <h3>Disney moves back ${points}.</h3>
      ${cp.takeaway.map(l => "<p>" + l + "</p>").join("")}
      <p><b>New key idea cards:</b></p>
      <div class="hand">${cp.ideas.map(id => `<div class="idea-card big"><b>${IDEAS[id].name}</b><small>${IDEAS[id].desc}</small></div>`).join("")}</div>
      <button class="btn" id="back">Back to the board</button>`);
    onClick("back", () => {
      hidePopup();
      if (points > 0) moveDisney(-points, done);
      else done();
    });
  }
}

// "get ready" screen before a mini-game
function gameStart(heading, intro, then) {
  showPopup(`<div class="card-top cp">${heading}</div><p>${intro}</p><button class="btn" id="go">Start</button>`);
  onClick("go", then);
}

// lesson pages, one at a time, with Back and Next
function showPages(heading, pages, done) {
  let p = 0;
  function show() {
    const page = pages[p];
    let html = `<div class="card-top cp">${heading}</div>
      <p class="small">Page ${p + 1} of ${pages.length}</p>
      <h3>${page.heading}</h3>`;
    if (page.image) html += `<img src="${page.image}" class="lesson-img">`;
    html += list(page.lines);
    if (page.quote) html += `<blockquote>"${page.quote.text}"<br><small>${page.quote.cite}</small></blockquote>`;
    if (p > 0) html += `<button class="btn light" id="prev">Back</button>`;
    html += `<button class="btn" id="next">${p === pages.length - 1 ? "Done" : "Next"}</button>`;
    showPopup(html);
    if (p > 0) onClick("prev", () => { p--; show(); });
    onClick("next", () => {
      p++;
      if (p < pages.length) show();
      else done();
    });
  }
  show();
}

// runs a mini-game, then calls done(points)
function playGame(game, heading, done) {
  if (game.type === "sort") sortGame(game, heading, done);
  if (game.type === "connections") connectionsGame(game, heading, done);
  if (game.type === "higherlower") higherLowerGame(game, heading, done);
}

// ---------- mini-game: timed two-button sort (Myth or Fact / Advice or Control) ----------

function sortGame(game, heading, done) {
  const items = shuffle(game.items);
  let i = 0;
  let score = 0;
  let streak = 0;
  let timer;

  function show() {
    if (i >= items.length) {
      const points = Math.floor(score / 2);
      showPopup(`<div class="card-top cp">${heading}</div>
        <h3>${score} / ${items.length} right</h3>
        <p>Disney moves back ${points} (1 for every 2 right).</p>
        <button class="btn" id="done">Continue</button>`);
      onClick("done", () => done(points));
      return;
    }
    const item = items[i];
    let timeLeft = game.seconds;
    showPopup(`<div class="card-top cp">${heading}</div>
      <div class="sort-top"><span>${i + 1} / ${items.length}</span><span>Streak: ${streak}</span></div>
      <div class="timer"><div id="timer-bar"></div></div>
      <div class="statement">${item.text}</div>
      <div class="two-buttons">
        <button class="big-choice left" id="b0">${game.labels[0]}</button>
        <button class="big-choice right-side" id="b1">${game.labels[1]}</button>
      </div>
      <div id="result"></div>`);
    onClick("b0", () => answer(0));
    onClick("b1", () => answer(1));
    timer = setInterval(() => {
      timeLeft -= 0.1;
      const bar = document.getElementById("timer-bar");
      if (bar) bar.style.width = Math.max(0, (timeLeft / game.seconds) * 100) + "%";
      if (timeLeft <= 0) answer(-1);
    }, 100);

    function answer(pick) {
      clearInterval(timer);
      document.getElementById("b0").disabled = true;
      document.getElementById("b1").disabled = true;
      const right = pick === item.answer;
      if (right) { score++; streak++; } else streak = 0;
      document.getElementById("b" + item.answer).classList.add("right");
      const msg = pick === -1 ? "Time's up!" : right ? "Right!" : "Wrong!";
      document.getElementById("result").innerHTML =
        `<p><b>${msg}</b> ${item.why}</p><button class="btn" id="next">Next</button>`;
      onClick("next", () => { i++; show(); });
    }
  }
  show();
}

// ---------- mini-game: Connections ----------

function connectionsGame(game, heading, done) {
  let words = shuffle(game.groups.flatMap(g => g.words));
  let solved = [];   // groups the player found
  let selected = [];
  let mistakes = 0;
  let message = "";

  function foundHTML(groups) {
    return groups.map(g => `<div class="found"><b>${g.name}</b><br>${g.words.join(", ")}</div>`).join("");
  }

  function draw() {
    let html = `<div class="card-top cp">${heading}</div>` + foundHTML(solved) + `<div class="grid">`;
    words.forEach(w => {
      html += `<button class="word ${selected.includes(w) ? "picked" : ""}" data-w="${w}">${w}</button>`;
    });
    html += `</div>
      <p>Mistakes left: ${game.mistakes - mistakes}</p>
      <p class="small">${message}</p>
      <button class="btn" id="submit" ${selected.length === 4 ? "" : "disabled"}>Submit</button>
      <button class="btn light" id="clear">Clear</button>`;
    showPopup(html);

    popupBox.querySelectorAll(".word").forEach(b => {
      b.onclick = () => {
        const w = b.dataset.w;
        if (selected.includes(w)) selected = selected.filter(x => x !== w);
        else if (selected.length < 4) selected.push(w);
        message = "";
        draw();
      };
    });
    onClick("clear", () => { selected = []; draw(); });
    onClick("submit", submit);
  }

  function submit() {
    const group = game.groups.find(g => g.words.every(w => selected.includes(w)));
    if (group) {
      solved.push(group);
      words = words.filter(w => !group.words.includes(w));
      message = "Right!";
    } else {
      mistakes++;
      const close = game.groups.some(g => g.words.filter(w => selected.includes(w)).length === 3);
      message = close ? "One away!" : "Wrong!";
    }
    selected = [];
    if (solved.length === game.groups.length || mistakes >= game.mistakes) end();
    else draw();
  }

  function end() {
    const missed = game.groups.filter(g => !solved.includes(g));
    const points = solved.length;
    showPopup(`<div class="card-top cp">${heading}</div>
      ${foundHTML(solved)}
      ${missed.length ? "<p><b>You missed:</b></p>" + foundHTML(missed) : ""}
      <h3>${missed.length ? "Out of mistakes!" : "You got them all!"}</h3>
      <p>Disney moves back ${points}.</p>
      <button class="btn" id="done">Continue</button>`);
    onClick("done", () => done(points));
  }

  draw();
}

// ---------- mini-game: Higher or Lower ----------

function higherLowerGame(game, heading, done) {
  let i = 0;
  let score = 0;

  function show(result) {
    const current = game.items[i];
    const next = game.items[i + 1];
    let html = `<div class="card-top cp">${heading}</div>
      <p class="small">Worldwide box office</p>
      <div class="hl">
        <div class="hl-card"><b>${current.name}</b><div class="money">${current.label}</div></div>
        <div class="vs">vs</div>
        <div class="hl-card"><b>${next.name}</b><div class="money">${result ? next.label : "?"}</div></div>
      </div>`;
    if (!result) {
      html += `<div class="two-buttons">
        <button class="big-choice right-side" id="higher">Higher</button>
        <button class="big-choice left" id="lower">Lower</button>
      </div>`;
    } else {
      html += `<p><b>${result}</b></p><button class="btn" id="next">Next</button>`;
    }
    showPopup(html);
    if (!result) {
      onClick("higher", () => guess(true));
      onClick("lower", () => guess(false));
    } else {
      onClick("next", () => {
        i++;
        if (i >= game.items.length - 1) finish();
        else show();
      });
    }

    function guess(higher) {
      const right = (next.amount > current.amount) === higher;
      if (right) score++;
      show(right ? "Right!" : "Wrong!");
    }
  }

  function finish() {
    showPopup(`<div class="card-top cp">${heading}</div>
      <h3>${score} / ${game.items.length - 1} right</h3>
      <p>${game.after}</p>
      <button class="btn" id="done">Continue</button>`);
    onClick("done", () => done(score));
  }

  show();
}

// ---------- final checkpoint ----------

function finalCheckpoint() {
  const heading = "Checkpoint 4: " + FINAL.title;
  let i = 0;
  let score = 0;
  showPages(heading, FINAL.lesson, () => gameStart(heading, FINAL.pitchIntro, nextLine));

  function nextLine() {
    if (i >= FINAL.pitch.length) {
      disney = Math.max(0, disney - score * 2);
      drawTokens();
      won = disney < LAST;
      showChoice();
      return;
    }
    const line = FINAL.pitch[i];
    pickIdea(`Pitch ${i + 1} / ${FINAL.pitch.length}`, line.q, line.answer, right => {
      if (right) score++;
      i++;
      nextLine();
    }, "Each right card moves Disney back 2.");
  }
}

function showChoice() {
  const c = FINAL.choice;
  showPopup(`<div class="card-top cp">Checkpoint 4: ${FINAL.title}</div>
    <p>${won ? FINAL.win : FINAL.lose}</p>
    <h3>${c.q}</h3>
    ${c.options.map((o, i) => `<button class="choice" data-i="${i}">${o.text}</button>`).join("")}
    <div id="result"></div>`);
  popupBox.querySelectorAll(".choice").forEach(b => {
    b.onclick = () => {
      popupBox.querySelectorAll(".choice").forEach(x => (x.disabled = true));
      b.classList.add("right");
      document.getElementById("result").innerHTML =
        `<p>${c.options[b.dataset.i].reply}</p><button class="btn" id="end-btn">Finish</button>`;
      onClick("end-btn", () => { hidePopup(); endScreen(); });
    };
  });
}

function endScreen() {
  app.innerHTML = `
    <div class="page center-text">
            <h2>${won ? "You beat Disney to the finish." : "Disney got there first."}</h2>
      ${FINAL.closing.map(l => "<p>" + l + "</p>").join("")}
      <button class="btn" onclick="location.reload()">Play again</button>
      <a class="btn light" href="${SOURCES_LINK}" target="_blank">Sources & credits</a>
    </div>`;
}

// ---------- top bar ----------

function showIdeas() {
  if (myIdeas.length === 0) {
    infoPopup("<h3>Key idea cards</h3><p>None yet. You get them at checkpoints.</p>");
    return;
  }
  infoPopup(`<h3>Key idea cards</h3><div class="hand">${myIdeas.map(id =>
    `<div class="idea-card big"><b>${IDEAS[id].name}</b><small>${IDEAS[id].desc}</small></div>`).join("")}</div>`);
}

function showRules() {
  infoPopup("<h3>How to play</h3>" + list(HOW_TO_PLAY));
}

startScreen();
