"use strict";

const rounds = [
  {
    title: "THE HAUNTED HALL", type: "AFFIRMATIVE SENTENCES", background: "assets/images/hall-bg.webp",
    questions: [
      { sentence: "Emma usually ___ to school by bus.", correct: "goes", options: ["goes", "go", "is going", "going", "is go"], markers: ["usually"] },
      { sentence: "Look! The children ___ in the garden now.", correct: "are playing", options: ["play", "plays", "are playing", "is playing", "playing"], markers: ["Look!", "now"] },
      { sentence: "My dad often ___ coffee in the morning.", correct: "drinks", options: ["drink", "is drinking", "drinks", "drinking", "does drink"], markers: ["often"] },
      { sentence: "Listen! Lucy ___ a beautiful song at the moment.", correct: "is singing", options: ["sings", "sing", "are singing", "is singing", "singing"], markers: ["Listen!", "at the moment"] },
      { sentence: "We always ___ dinner together on Sundays.", correct: "have", options: ["are having", "has", "have", "having", "is having"], markers: ["always", "on Sundays"] },
      { sentence: "Tom ___ his new jacket today.", correct: "is wearing", options: ["wears", "wear", "is wearing", "are wearing", "wearing"], markers: ["today"] },
      { sentence: "Sarah sometimes ___ her grandmother after school.", correct: "visits", options: ["visit", "visits", "is visiting", "visiting", "does visits"], markers: ["sometimes"] },
      { sentence: "Be quiet! The baby ___ right now.", correct: "is sleeping", options: ["sleeps", "sleep", "are sleeping", "sleeping", "is sleeping"], markers: ["right now"] },
      { sentence: "Jack and Ben usually ___ football at weekends.", correct: "play", options: ["plays", "are playing", "play", "playing", "is playing"], markers: ["usually", "at weekends"] },
      { sentence: "Look! Our dog ___ in the lake now.", correct: "is swimming", options: ["swims", "swim", "swimming", "is swimming", "are swimming"], markers: ["Look!", "now"] },
      { sentence: "My sister usually ___ her homework after dinner.", correct: "does", options: ["does", "do", "is doing", "doing", "are doing"], markers: ["usually"] },
      { sentence: "Look! The boys ___ their bikes in the park now.", correct: "are riding", options: ["ride", "rides", "are riding", "is riding", "riding"], markers: ["Look!", "now"] },
      { sentence: "Our teacher always ___ us interesting stories.", correct: "tells", options: ["tell", "tells", "is telling", "telling", "are telling"], markers: ["always"] },
      { sentence: "Listen! Someone ___ at the door.", correct: "is knocking", options: ["knocks", "knock", "is knocking", "are knocking", "knocking"], markers: ["Listen!"] },
      { sentence: "I usually ___ my room on Saturday mornings.", correct: "tidy", options: ["tidy", "tidies", "am tidying", "is tidying", "tidying"], markers: ["usually", "on Saturday mornings"] },
      { sentence: "Mia ___ a book in the garden at the moment.", correct: "is reading", options: ["reads", "read", "is reading", "are reading", "reading"], markers: ["at the moment"] },
      { sentence: "Our cat often ___ on my bed during the day.", correct: "sleeps", options: ["sleep", "sleeps", "is sleeping", "sleeping", "are sleeping"], markers: ["often"] },
      { sentence: "Look! The birds ___ over the lake now.", correct: "are flying", options: ["fly", "flies", "are flying", "is flying", "flying"], markers: ["Look!", "now"] },
      { sentence: "My grandparents usually ___ us at the weekend.", correct: "call", options: ["call", "calls", "are calling", "is calling", "calling"], markers: ["usually", "at the weekend"] },
      { sentence: "We ___ for our English test this week.", correct: "are studying", options: ["study", "studies", "are studying", "is studying", "studying"], markers: ["this week"] }
    ]
  },
  {
    title: "THE HAUNTED LIBRARY", type: "NEGATIVE SENTENCES", background: "assets/images/library-bg.webp",
    questions: [
      { sentence: "Emma ___ coffee in the morning because she doesn't like it.", correct: "doesn't drink", options: ["don't drink", "doesn't drink", "isn't drinking", "doesn't drinks", "not drink"], markers: [] },
      { sentence: "Look! The children ___ outside now because it is raining.", correct: "aren't playing", options: ["don't play", "doesn't play", "aren't playing", "isn't playing", "not playing"], markers: ["Look!", "now"] },
      { sentence: "My brother ___ TV on weekdays.", correct: "doesn't watch", options: ["don't watch", "doesn't watch", "isn't watching", "doesn't watches", "not watch"], markers: ["on weekdays"] },
      { sentence: "Listen! The baby ___ at the moment. It is very quiet.", correct: "isn't crying", options: ["doesn't cry", "don't cry", "isn't crying", "aren't crying", "not crying"], markers: ["Listen!", "at the moment"] },
      { sentence: "We ___ to school on Sundays.", correct: "don't go", options: ["doesn't go", "aren't going", "don't go", "not go", "don't goes"], markers: ["on Sundays"] },
      { sentence: "Sarah ___ her school uniform today because it is Saturday.", correct: "isn't wearing", options: ["doesn't wear", "don't wear", "isn't wearing", "aren't wearing", "not wearing"], markers: ["today"] },
      { sentence: "Usually Tom ___ computer games before school.", correct: "doesn't play", options: ["doesn't play", "don't play", "isn't playing", "doesn't plays", "not play"], markers: ["Usually"] },
      { sentence: "Look! The dog ___ now. It is awake.", correct: "isn't sleeping", options: ["doesn't sleep", "don't sleep", "isn't sleeping", "aren't sleeping", "not sleeping"], markers: ["Look!", "now"] },
      { sentence: "My parents ___ meat because they are vegetarians.", correct: "don't eat", options: ["doesn't eat", "aren't eating", "don't eat", "isn't eating", "don't eats"], markers: [] },
      { sentence: "Anna ___ at home this week. She is staying with her grandmother.", correct: "isn't staying", options: ["doesn't stay", "don't stay", "isn't staying", "aren't staying", "not stay"], markers: ["this week"] },
      { sentence: "Ben ___ milk because he doesn't like it.", correct: "doesn't drink", options: ["don't drink", "doesn't drink", "isn't drinking", "doesn't drinks", "not drink"], markers: [] },
      { sentence: "Look! The girls ___ for the bus now. They are walking home.", correct: "aren't waiting", options: ["don't wait", "doesn't wait", "aren't waiting", "isn't waiting", "not waiting"], markers: ["Look!", "now"] },
      { sentence: "We ___ our phones during lessons.", correct: "don't use", options: ["don't use", "doesn't use", "aren't using", "don't uses", "not use"], markers: [] },
      { sentence: "Listen! Dad ___ at the moment. The kitchen is completely quiet.", correct: "isn't cooking", options: ["doesn't cook", "don't cook", "isn't cooking", "aren't cooking", "not cooking"], markers: ["Listen!", "at the moment"] },
      { sentence: "My dog ___ on the sofa because it has its own bed.", correct: "doesn't sleep", options: ["don't sleep", "doesn't sleep", "isn't sleeping", "doesn't sleeps", "not sleep"], markers: [] },
      { sentence: "I ___ my blue jacket today. I'm wearing the black one.", correct: "am not wearing", options: ["don't wear", "doesn't wear", "am not wearing", "isn't wearing", "not wearing"], markers: ["today"] },
      { sentence: "Kate and Leo ___ to school by car. They usually take the bus.", correct: "don't travel", options: ["don't travel", "doesn't travel", "aren't travelling", "don't travels", "not travel"], markers: ["usually"] },
      { sentence: "Look! The students ___ now. They are listening to the teacher.", correct: "aren't talking", options: ["don't talk", "doesn't talk", "aren't talking", "isn't talking", "not talking"], markers: ["Look!", "now"] },
      { sentence: "Sophie ___ cartoons in the evening. She prefers reading.", correct: "doesn't watch", options: ["don't watch", "doesn't watch", "isn't watching", "doesn't watches", "not watch"], markers: ["in the evening"] },
      { sentence: "We ___ at home this month. We're staying at a hotel.", correct: "aren't living", options: ["don't live", "doesn't live", "aren't living", "isn't living", "not living"], markers: ["this month"] }
    ]
  },
  {
    title: "THE GHOST LAB", type: "QUESTIONS", background: "assets/images/lab-bg.webp",
    questions: [
      { sentence: "___ your brother usually walk to school?", correct: "Does", options: ["Is", "Does", "Do", "Are", "Has"], markers: ["usually"] },
      { sentence: "___ Emma doing her homework now?", correct: "Is", options: ["Does", "Do", "Is", "Are", "Has"], markers: ["now"] },
      { sentence: "Where ___ your parents usually go at weekends?", correct: "do", options: ["does", "are", "do", "is", "doing"], markers: ["usually", "at weekends"] },
      { sentence: "What ___ the children doing at the moment?", correct: "are", options: ["do", "does", "is", "are", "be"], markers: ["at the moment"] },
      { sentence: "___ Tom often play football after school?", correct: "Does", options: ["Do", "Is", "Does", "Are", "Has"], markers: ["often"] },
      { sentence: "Look! Why ___ the dog barking now?", correct: "is", options: ["does", "do", "are", "is", "has"], markers: ["Look!", "now"] },
      { sentence: "What time ___ Sarah usually get up on school days?", correct: "does", options: ["is", "do", "does", "are", "doing"], markers: ["usually", "on school days"] },
      { sentence: "___ your friends watching TV right now?", correct: "Are", options: ["Do", "Does", "Is", "Are", "Have"], markers: ["right now"] },
      { sentence: "___ you usually have breakfast before school?", correct: "Do", options: ["Are", "Does", "Do", "Is", "Have"], markers: ["usually"] },
      { sentence: "Listen! ___ Anna singing in her room at the moment?", correct: "Is", options: ["Does", "Is", "Do", "Are", "Has"], markers: ["Listen!", "at the moment"] },
      { sentence: "Where ___ your sister usually do her homework?", correct: "does", options: ["does", "do", "is", "are", "doing"], markers: ["usually"] },
      { sentence: "Look! ___ the boys running to school now?", correct: "Are", options: ["Do", "Does", "Is", "Are", "Have"], markers: ["Look!", "now"] },
      { sentence: "What ___ you usually do after dinner?", correct: "do", options: ["do", "does", "are", "is", "doing"], markers: ["usually"] },
      { sentence: "Why ___ Mia wearing a coat today?", correct: "is", options: ["does", "do", "is", "are", "has"], markers: ["today"] },
      { sentence: "___ your parents often visit your grandparents?", correct: "Do", options: ["Do", "Does", "Are", "Is", "Have"], markers: ["often"] },
      { sentence: "Listen! What ___ the children talking about at the moment?", correct: "are", options: ["do", "does", "is", "are", "be"], markers: ["Listen!", "at the moment"] },
      { sentence: "How often ___ Ben help his parents at home?", correct: "does", options: ["does", "do", "is", "are", "doing"], markers: ["How often"] },
      { sentence: "___ you waiting for someone right now?", correct: "Are", options: ["Do", "Does", "Is", "Are", "Have"], markers: ["right now"] },
      { sentence: "Where ___ your cat usually sleep?", correct: "does", options: ["does", "do", "is", "are", "doing"], markers: ["usually"] },
      { sentence: "Look! What ___ those people carrying?", correct: "are", options: ["do", "does", "is", "are", "be"], markers: ["Look!"] }
    ]
  }
];

// Preserve the repository base path on GitHub Pages and inside an iframe.
const assetUrl = path => window.gameAssetUrl(path);
rounds.forEach(round => { round.background = assetUrl(round.background); });

const ghostImages = [1, 2, 3, 4, 5].map(number => assetUrl(`assets/images/ghost-${number}.png`));
const fogImages = ["fog-left.png", "fog-center.png", "fog-right.png"].map(name => assetUrl(`assets/images/${name}`));
const imageAssets = [
  assetUrl("assets/images/start-bg.webp"),
  ...rounds.map(round => round.background),
  ...ghostImages,
  assetUrl("assets/images/ghost-catcher.png"),
  ...fogImages
];

function createAudio(src) {
  const sound = new Audio();
  sound.preload = "none";
  sound.src = assetUrl(src);
  return sound;
}

const audio = {
  background: createAudio("assets/audio/background.mp3"),
  beam: createAudio("assets/audio/beam.mp3"),
  catch: createAudio("assets/audio/ghost-catch.mp3"),
  correct: createAudio("assets/audio/correct.mp3"),
  wrong: createAudio("assets/audio/wrong.mp3"),
  round: createAudio("assets/audio/round-complete.mp3"),
  victory: createAudio("assets/audio/victory.mp3")
};
audio.background.loop = true;
const sfxPlaybackMultipliers = new WeakMap();

const $ = id => document.getElementById(id);
const elements = {
  game: $("game"), backdrop: $("backdrop"), start: $("startScreen"), intro: $("introScreen"), play: $("playScreen"), message: $("messageScreen"),
  introRound: $("introRound"), introTitle: $("introTitle"), introType: $("introType"), introButton: $("introButton"),
  score: $("scoreValue"), question: $("questionValue"), lives: $("livesValue"), sentence: $("sentence"), ghostField: $("ghostField"),
  catcher: $("catcher"), effectsLayer: $("effectsLayer"), feedback: $("feedback"), crosshair: $("crosshair"),
  aimPivot: $("aimPivot"), muzzleAnchor: $("muzzleAnchor"), ambientParticles: $("ambientParticles"),
  howModal: $("howModal"), musicButton: $("musicButton"), sfxButton: $("sfxButton"), homeButton: $("homeButton"), topControls: $("topControls"), musicVolume: $("musicVolumeSlider"), sfxVolume: $("sfxVolumeSlider"),
  messageKicker: $("messageKicker"), messageTitle: $("messageTitle"), messageText: $("messageText"), messageStats: $("messageStats"), messageButtons: $("messageButtons"),
  loading: $("loadingScreen"), modeButtons: [...document.querySelectorAll(".mode-button")]
};

const state = {
  currentRound: 0, currentQuestion: 0, score: 0, lives: 3, wrongGhostsCaught: 0,
  inputLocked: false, roundStartScore: 0, musicVolume: .35, sfxVolume: .25, musicMuted: false, sfxMuted: false, audioStarted: false, audioUnlocked: false, musicRequested: false,
  nextTimer: null, gameplayTimers: new Set(), gameplayVersion: 0, screen: "start"
};

try {
  ["music", "sfx"].forEach(category => {
    const savedVolume = localStorage.getItem(`grammarGhost${category}Volume`);
    const savedMuted = localStorage.getItem(`grammarGhost${category}Muted`);
    const volume = Number(savedVolume);
    if (savedVolume !== null && Number.isFinite(volume) && volume >= 0 && volume <= 1) state[`${category}Volume`] = volume;
    if (savedMuted === "true" || savedMuted === "false") state[`${category}Muted`] = savedMuted === "true";
  });
} catch (_) {
  // Storage can be unavailable in privacy-restricted iframe contexts.
}

function saveAudioPreference() {
  try {
    ["music", "sfx"].forEach(category => {
      localStorage.setItem(`grammarGhost${category}Volume`, String(state[`${category}Volume`]));
      localStorage.setItem(`grammarGhost${category}Muted`, String(state[`${category}Muted`]));
    });
  } catch (_) {
    // Audio still works normally when storage is blocked.
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function showScreen(name) {
  [elements.start, elements.intro, elements.play, elements.message].forEach(screen => screen.classList.remove("active"));
  elements[name].classList.add("active");
  state.screen = name;
  elements.game.classList.toggle("is-playing", name === "play");
  elements.game.classList.remove("screen-shake");
  elements.homeButton.hidden = name === "start";
  (name === "play" ? elements.play.querySelector(".hud") : elements.game).append(elements.topControls);
}

function setBackground(path) {
  if (elements.backdrop.src !== path) elements.backdrop.src = path;
}

function unlockAudio() {
  if (state.audioUnlocked) return;
  state.audioUnlocked = true;

}

function startAudio() {
  recoverAudio(audio.background);
  unlockAudio();
  state.musicRequested = true;
  if (state.musicMuted || state.musicVolume === 0) return;
  if (!state.audioStarted) {
    state.audioStarted = true;
    audio.background.play().catch(() => { state.audioStarted = false; });
  } else if (audio.background.paused && !state.musicMuted) {
    audio.background.play().catch(() => {});
  }
}

function playSound(name, playbackRate = 1, volumeMultiplier = 1) {
  if (state.sfxMuted || state.sfxVolume === 0) return;
  unlockAudio();
  const source = audio[name];
  if (!source) return;
  recoverAudio(source);
  try { source.pause(); source.currentTime = 0; } catch (_) {}
  source.playbackRate = playbackRate;
  sfxPlaybackMultipliers.set(source, volumeMultiplier);
  source.volume = state.sfxVolume * .25 * volumeMultiplier * .50;
  source.play().catch(() => {});
}

function updateAudio() {
  audio.background.volume = state.musicMuted ? 0 : state.musicVolume * .25 * .50;
  Object.entries(audio).forEach(([name, sound]) => {
    if (name !== "background") sound.volume = state.sfxMuted ? 0 : state.sfxVolume * .25 * (sfxPlaybackMultipliers.get(sound) ?? 1) * .50;
  });
  ["music", "sfx"].forEach(category => {
    const silent = state[`${category}Muted`] || state[`${category}Volume`] === 0;
    const label = `${silent ? "Unmute" : "Mute"} ${category === "music" ? "music" : "sound effects"}`;
    const button = elements[`${category}Button`];
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", String(silent));
    button.title = label;
    elements[`${category}Volume`].value = String(state[`${category}Volume`]);
  });
}

function toggleMute(category) {
  const silent = state[`${category}Muted`] || state[`${category}Volume`] === 0;
  state[`${category}Muted`] = !silent;
  if (silent && state[`${category}Volume`] === 0) state[`${category}Volume`] = category === "music" ? .35 : .25;
  updateAudio();
  saveAudioPreference();
  if (category === "music" && !state.musicMuted) startAudio();
}

function cancelGameplayTimer(timer) {
  if (!timer) return;
  clearTimeout(timer.id);
  state.gameplayTimers.delete(timer);
}
function armGameplayTimer(timer) {
  timer.deadline = performance.now() + timer.remaining;
  timer.id = setTimeout(() => {
    state.gameplayTimers.delete(timer);
    timer.callback();
  }, timer.remaining);
}
function gameplayTimeout(callback, delay) {
  const timer = { callback, remaining: delay, id: null };
  state.gameplayTimers.add(timer);
  if (!artworkBusy) armGameplayTimer(timer);
  return timer;
}
function pauseGameplayTimers() {
  state.gameplayTimers.forEach(timer => {
    if (timer.id !== null) {
      clearTimeout(timer.id);
      timer.remaining = Math.max(0, timer.deadline - performance.now());
      timer.id = null;
    }
  });
}
function resumeGameplayTimers() {
  state.gameplayTimers.forEach(timer => { if (timer.id === null) armGameplayTimer(timer); });
}

function resetGameState() {
  if (recoveryJob) { recoveryJob.cancel(); recoveryJob = null; }
  modePending = false;
  elements.game.removeAttribute("aria-busy");
  state.gameplayTimers.forEach(timer => clearTimeout(timer.id));
  state.gameplayTimers.clear();
  cancelGameplayTimer(state.nextTimer);
  state.nextTimer = null;
  state.gameplayVersion += 1;
  state.currentQuestion = 0;
  state.score = 0;
  state.roundStartScore = 0;
  state.lives = 3;
  state.wrongGhostsCaught = 0;
  state.inputLocked = false;
  elements.ghostField.replaceChildren();
  elements.effectsLayer.replaceChildren();
  elements.feedback.className = "feedback";
  elements.feedback.textContent = "";
  elements.catcher.classList.remove("firing");
  elements.catcher.style.removeProperty("--aim-x");
  elements.crosshair.style.removeProperty("left");
  elements.crosshair.style.removeProperty("top");
  elements.game.classList.remove("victory-glow", "screen-shake");
  elements.howModal.hidden = true;
  elements.messageButtons.replaceChildren();
  Object.entries(audio).forEach(([name, sound]) => {
    if (name !== "background") { try { sound.pause(); sound.currentTime = 0; } catch (_) {} }
  });
  updateHud();
}

let modePending = false;
async function startMode(roundIndex) {
  if (modePending || recoveryJob) return;
  resetGameState();
  state.currentRound = roundIndex;
  modePending = true;
  startAudio();
  preloadSharedAudio();
  // Fog preloads use the shared cache, but never block critical readiness.
  fogImages.forEach(src => cacheImage(src).catch(() => {}));
  const requiredImages = [rounds[roundIndex].background, ...ghostImages,
    assetUrl("assets/images/ghost-catcher.png")];
  elements.game.setAttribute("aria-busy", "true");
  recoverArtwork(async () => {
    await Promise.all(requiredImages.map(src => cacheImage(src)));
    if (!modePending) throw new Error("Mode cancelled");
    elements.play.querySelectorAll("img[data-src]").forEach(image => {
      image.src = assetUrl(image.dataset.src);
      image.removeAttribute("data-src");
    });
    setBackground(rounds[roundIndex].background);
    await Promise.all([validateImage(elements.backdrop), validateImage(elements.play.querySelector('.catcher-image'))]);
  }, () => {
    retryImage(elements.backdrop);
    const catcher = elements.play.querySelector('.catcher-image');
    if (catcher.hasAttribute('src')) retryImage(catcher);
  }, () => {
    modePending = false;
    elements.game.removeAttribute("aria-busy");
    showIntro();
  });
}

function showIntro() {
  cancelGameplayTimer(state.nextTimer);
  const round = rounds[state.currentRound];
  state.lives = 3;
  state.wrongGhostsCaught = 0;
  state.inputLocked = false;
  setBackground(round.background);
  elements.introRound.textContent = `${round.questions.length} ${["STATEMENTS", "NEGATIVES", "QUESTIONS"][state.currentRound]}`;
  elements.introTitle.textContent = round.title;
  elements.introType.textContent = round.type;
  elements.introButton.textContent = "START HUNTING";
  showScreen("intro");
}

function beginRound() {
  if (artworkBusy || state.screen === "play") return;
  startAudio();
  state.roundStartScore = state.score;
  state.currentQuestion = 0;
  state.lives = 3;
  showScreen("play");
  renderQuestion();
}

function sentenceWithBlank(sentence) {
  return escapeHtml(sentence).replace("___", '<span class="blank">___</span>');
}

function completedSentence(question) {
  let result = escapeHtml(question.sentence).replace("___", `<span class="answer-fill">${escapeHtml(question.correct)}</span>`);
  [...question.markers].sort((a, b) => b.length - a.length).forEach(marker => {
    const safe = escapeHtml(marker);
    result = result.replace(safe, `<mark>${safe}</mark>`);
  });
  return `${result} <span class="answer-fill">✓</span>`;
}

function updateHud() {
  elements.question.previousElementSibling.textContent = ["STATEMENT", "NEGATIVE", "QUESTION"][state.currentRound];
  elements.score.textContent = state.score.toLocaleString("en-US");
  elements.question.textContent = `${state.currentQuestion + 1} / ${rounds[state.currentRound].questions.length}`;
  elements.lives.textContent = [0, 1, 2].map(index => index < state.lives ? "♥" : "♡").join(" ");
  elements.lives.setAttribute("aria-label", `${state.lives} ${state.lives === 1 ? "life" : "lives"}`);
}

function renderQuestion() {
  cancelGameplayTimer(state.nextTimer);
  state.inputLocked = false;
  state.wrongGhostsCaught = 0;
  elements.feedback.className = "feedback";
  elements.ghostField.replaceChildren();
  elements.effectsLayer.replaceChildren();
  const question = rounds[state.currentRound].questions[state.currentQuestion];
  elements.sentence.innerHTML = sentenceWithBlank(question.sentence);
  updateHud();

  const options = shuffle(question.options);
  options.forEach((option, index) => {
    const zone = document.createElement("div");
    zone.className = "ghost-zone";
    const ghost = document.createElement("button");
    ghost.type = "button";
    ghost.className = "ghost";
    ghost.dataset.answer = option;
    ghost.dataset.correct = String(option === question.correct);
    ghost.dataset.ghostIndex = String(index);
    ghost.style.setProperty("--float-time", `${3.7 + index * .37}s`);
    ghost.style.setProperty("--float-delay", `${index * -.71}s`);
    ghost.style.setProperty("--text-top", index === 1 ? "56%" : "62%");
    ghost.setAttribute("aria-label", `Answer: ${option}`);
    const image = document.createElement("img");
    image.src = ghostImages[index];
    image.alt = "";
    image.draggable = false;
    watchCritical(image);
    const answer = document.createElement("span");
    answer.className = "ghost-answer";
    answer.textContent = option;
    ghost.append(image, answer);
    ghost.addEventListener("click", event => targetGhost(ghost, event));
    zone.append(ghost);
    elements.ghostField.append(zone);
  });
  recoverDisplayed([...elements.ghostField.querySelectorAll('img')]);
}

function ghostAimPoint(ghost) {
  // Aim at the visual torso centre, not at the answer plate.
  // Each PNG has slightly different transparent margins, so use a small
  // per-character calibration based on the rendered image box.
  const image = ghost.querySelector("img");
  const rect = (image || ghost).getBoundingClientRect();
  const index = Number(ghost.dataset.ghostIndex || 0);

  const aimProfiles = [
    { x: 0.50, y: 0.47 }, // ghost 1
    { x: 0.50, y: 0.45 }, // ghost 2 (taller)
    { x: 0.50, y: 0.49 }, // ghost 3 (round)
    { x: 0.50, y: 0.46 }, // ghost 4
    { x: 0.50, y: 0.47 }  // ghost 5
  ];
  const profile = aimProfiles[index] || aimProfiles[0];

  return {
    x: rect.left + rect.width * profile.x,
    y: rect.top + rect.height * profile.y
  };
}

function beamPoints(ghost) {
  const effectsRect = elements.effectsLayer.getBoundingClientRect();
  const muzzleRect = elements.muzzleAnchor.getBoundingClientRect();
  const target = ghostAimPoint(ghost);
  return {
    startX: muzzleRect.left + muzzleRect.width * .5 - effectsRect.left,
    startY: muzzleRect.top + muzzleRect.height * .5 - effectsRect.top,
    endX: target.x - effectsRect.left,
    endY: target.y - effectsRect.top
  };
}

function fireBeam(ghost, broken = false) {
  const { startX, startY, endX, endY } = beamPoints(ghost);
  const dx = endX - startX;
  const dy = endY - startY;
  const beam = document.createElement("div");
  beam.className = `shot-beam${broken ? " broken" : ""}`;
  beam.style.left = `${startX}px`;
  beam.style.top = `${startY}px`;
  beam.style.width = `${Math.hypot(dx, dy)}px`;
  beam.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
  elements.effectsLayer.append(beam);
  beam.addEventListener("animationend", () => beam.remove(), { once: true });

  const flash = document.createElement("i");
  flash.className = "muzzle-burst";
  flash.style.left = `${startX}px`;
  flash.style.top = `${startY}px`;
  elements.effectsLayer.append(flash);
  flash.addEventListener("animationend", () => flash.remove(), { once: true });
  playSound("beam");
}

function createImpact(ghost, badTarget = false) {
  const effectsRect = elements.effectsLayer.getBoundingClientRect();
  const target = ghostAimPoint(ghost);
  const x = target.x - effectsRect.left;
  const y = target.y - effectsRect.top;
  const variant = badTarget ? " correct-hit" : "";
  const flash = document.createElement("i");
  flash.className = `hit-flash${variant}`;
  flash.style.left = `${x}px`;
  flash.style.top = `${y}px`;
  elements.effectsLayer.append(flash);
  flash.addEventListener("animationend", () => flash.remove(), { once: true });

  const ring = document.createElement("i");
  ring.className = `hit-ring${variant}`;
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  elements.effectsLayer.append(ring);
  ring.addEventListener("animationend", () => ring.remove(), { once: true });

  const sparkCount = 28 + Math.floor(Math.random() * 7);
  for (let index = 0; index < sparkCount; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 70 + Math.random() * 70;
    const spark = document.createElement("i");
    spark.className = `hit-spark${variant}`;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    const elongated = index % 2 === 0;
    spark.style.setProperty("--spark-w", `${elongated ? 24 + Math.random() * 22 : 7 + Math.random() * 6}px`);
    spark.style.setProperty("--spark-h", `${elongated ? 3 + Math.random() * 3 : 7 + Math.random() * 6}px`);
    spark.style.setProperty("--spark-angle", `${angle}rad`);
    spark.style.setProperty("--spark-x", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--spark-y", `${Math.sin(angle) * distance}px`);
    spark.style.setProperty("--spark-duration", `${.75 + Math.random() * .30}s`);
    elements.effectsLayer.append(spark);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
  }
}

function snapCatcherToTarget(ghost) {
  const pivotRect = elements.aimPivot.getBoundingClientRect();
  const ghostRect = ghost.getBoundingClientRect();
  const pivotX = pivotRect.left + pivotRect.width * .5;
  const pivotY = pivotRect.top + pivotRect.height * .5;
  const targetX = ghostRect.left + ghostRect.width * .5;
  const targetY = ghostRect.top + ghostRect.height * .5;
  const rotation = Math.atan2(targetY - pivotY, targetX - pivotX) * 180 / Math.PI + 90;
  elements.catcher.classList.add("firing");
  elements.catcher.style.setProperty("--aim-x", `${rotation}deg`);
}

function showFeedback(text, kind = "") {
  elements.feedback.className = `feedback ${kind}`;
  elements.feedback.textContent = text;
  void elements.feedback.offsetWidth;
  elements.feedback.classList.add("show");
}

function targetGhost(ghost, pointerEvent = null) {
  if (artworkBusy || state.inputLocked || ghost.classList.contains("locked")) return;
  startAudio();
  ghost.classList.add("locked");
  const isCorrect = ghost.dataset.correct === "true";
  if (isCorrect) state.inputLocked = true;
  const gameplayVersion = state.gameplayVersion;
  requestAnimationFrame(() => {
    if (gameplayVersion !== state.gameplayVersion) return;
    fireBeam(ghost, isCorrect);
    createImpact(ghost, isCorrect);
    gameplayTimeout(() => elements.catcher.classList.remove("firing"), 90);
    if (isCorrect) rejectCorrectGhost(ghost);
    else catchWrongGhost(ghost);
  });
}

function catchWrongGhost(ghost) {
  const ghostRect = ghost.getBoundingClientRect();
  const catcherRect = elements.catcher.getBoundingClientRect();
  ghost.style.setProperty("--catch-x", `${catcherRect.left + catcherRect.width / 2 - ghostRect.left - ghostRect.width / 2}px`);
  ghost.style.setProperty("--catch-y", `${catcherRect.top + catcherRect.height * .25 - ghostRect.top - ghostRect.height / 2}px`);
  gameplayTimeout(() => ghost.classList.add("caught"), 90);
  gameplayTimeout(() => playSound("catch", 1.06), 270);
  gameplayTimeout(() => {
    state.score += 100;
    state.wrongGhostsCaught += 1;
    updateHud();
    showFeedback("+100");
    if (state.wrongGhostsCaught === 4) completeQuestion();
  }, 720);
}

function rejectCorrectGhost(ghost) {
  state.inputLocked = true;
  state.lives -= 1;
  updateHud();
  playSound("wrong", 1, .30);
  ghost.classList.add("rejected");
  elements.game.classList.remove("screen-shake");
  void elements.game.offsetWidth;
  elements.game.classList.add("screen-shake");
  showFeedback("WRONG TARGET!", "wrong");
  gameplayTimeout(() => {
    ghost.classList.remove("locked", "rejected");
    elements.game.classList.remove("screen-shake");
    if (state.lives <= 0) showGameOver();
    else state.inputLocked = false;
  }, 760);
}

function completeQuestion() {
  state.inputLocked = true;
  const correctGhost = elements.ghostField.querySelector('[data-correct="true"]');
  correctGhost?.classList.add("survivor", "locked");
  playSound("correct", 1, .30);
  showFeedback("CORRECT!", "correct");
  const question = rounds[state.currentRound].questions[state.currentQuestion];
  gameplayTimeout(() => { elements.sentence.innerHTML = completedSentence(question); }, 480);
  state.nextTimer = gameplayTimeout(advanceQuestion, 2980);
}

function advanceQuestion() {
  if (state.currentQuestion < rounds[state.currentRound].questions.length - 1) {
    state.currentQuestion += 1;
    renderQuestion();
  } else {
    showRoundComplete();
  }
}

function configureMessage({ kicker = "", title, text = "", stats = [], buttons = [] }) {
  elements.messageKicker.textContent = kicker;
  elements.messageTitle.textContent = title;
  elements.messageText.textContent = text;
  elements.messageStats.replaceChildren();
  stats.forEach(stat => {
    const chip = document.createElement("div");
    chip.className = "stat-chip";
    const label = document.createElement("span");
    label.textContent = stat.label;
    const value = document.createElement("strong");
    value.textContent = stat.value;
    chip.append(label, value);
    elements.messageStats.append(chip);
  });
  elements.messageButtons.replaceChildren();
  buttons.forEach(config => {
    const button = document.createElement("button");
    button.className = `button ${config.kind || "secondary"}`;
    button.textContent = config.label;
    button.addEventListener("click", config.action);
    elements.messageButtons.append(button);
  });
  showScreen("message");
}

function showGameOver() {
  state.inputLocked = true;
  configureMessage({
    kicker: rounds[state.currentRound].title,
    title: "GAME OVER",
    text: "Try this round again!",
    stats: [{ label: "SCORE", value: state.score.toLocaleString("en-US") }],
    buttons: [
      { label: "RESTART ROUND", kind: "primary", action: restartRound },
      { label: "HOME", action: goHome }
    ]
  });
}

function restartRound() {
  resetGameState();
  beginRound();
}

function showRoundComplete() {
  playSound(state.currentRound === 2 ? "victory" : "round", 1, .30);
  if (state.currentRound === 2) elements.game.classList.add("victory-glow");
  configureMessage({
    kicker: rounds[state.currentRound].title,
    title: ["THE HALL IS CLEAR!", "THE LIBRARY IS CLEAR!", "THE LAB IS CLEAR!"][state.currentRound],
    text: `${rounds[state.currentRound].type} COMPLETE`,
    stats: [
      { label: "SCORE", value: state.score.toLocaleString("en-US") },
      { label: "COMPLETED", value: `${rounds[state.currentRound].questions.length} / ${rounds[state.currentRound].questions.length}` }
    ],
    buttons: [
      { label: "PLAY AGAIN", kind: "primary", action: restartRound },
      { label: "HOME", action: goHome }
    ]
  });
}

function goHome() {
  resetGameState();
  state.currentRound = 0;
  setBackground(assetUrl("assets/images/start-bg.webp"));
  showScreen("start");
  recoverDisplayed([elements.backdrop, ...document.querySelectorAll('.menu-ghost')]);
}

function createSparkles() {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 26; i += 1) {
    const spark = document.createElement("i");
    spark.className = "spark";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${Math.random() * 100}%`;
    spark.style.setProperty("--time", `${3 + Math.random() * 4}s`);
    spark.style.setProperty("--delay", `${-Math.random() * 6}s`);
    fragment.append(spark);
  }
  $("sparkles").append(fragment);
}

function createAmbientParticles() {
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 16; index += 1) {
    const particle = document.createElement("i");
    particle.className = "ambient-particle";
    particle.style.left = `${3 + Math.random() * 94}%`;
    particle.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    particle.style.setProperty("--duration", `${10 + Math.random() * 12}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 18}s`);
    particle.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
    particle.style.setProperty("--peak", `${.18 + Math.random() * .3}`);
    fragment.append(particle);
  }
  elements.ambientParticles.append(fragment);
}

// Critical artwork uses displayed elements. Recovery never reconstructs a question.
const imageCache = new Map();
const decodedImages = new Set();
const displayedImagesValidated = new Set();
const elementValidation = new WeakMap();
const IMAGE_TIMEOUT_MS = 4500;
const AUDIO_TIMEOUT_MS = 6000;
let artworkBusy = false;
let recoveryJob = null;
let audioPreloaded = false;
const recoveryPanel = document.createElement('div');
recoveryPanel.className = 'resource-recovery panel';
recoveryPanel.hidden = true;
recoveryPanel.setAttribute('role', 'status');
const recoveryText = document.createElement('p');
const recoveryRetry = document.createElement('button');
recoveryRetry.className = 'button secondary';
recoveryRetry.textContent = 'TRY AGAIN';
recoveryPanel.append(recoveryText, recoveryRetry);
elements.game.append(recoveryPanel);
recoveryRetry.addEventListener('click', () => { if (recoveryJob) recoveryJob.run(); });

function validateImage(image, displayed = true) {
  const src = image.src;
  if (image.complete && image.naturalWidth > 0 && decodedImages.has(src) && (!displayed || displayedImagesValidated.has(src))) return Promise.resolve();
  const cached = elementValidation.get(image);
  if (cached && cached.src === src) return cached.promise;
  const promise = new Promise((resolve, reject) => {
    let done = false;
    const finish = error => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      image.removeEventListener('load', loaded);
      image.removeEventListener('error', failed);
      if (error) { elementValidation.delete(image); imageCache.delete(src); reject(error); }
      else { decodedImages.add(src); if (displayed) displayedImagesValidated.add(src); resolve(); }
    };
    const failed = () => finish(new Error('Artwork unavailable'));
    const loaded = () => {
      if (!image.naturalWidth) return failed();
      Promise.resolve(typeof image.decode === 'function' && (!decodedImages.has(src) || (displayed && !displayedImagesValidated.has(src))) ? image.decode() : undefined)
        .then(() => finish(), failed);
    };
    const timer = setTimeout(() => finish(new Error('Artwork timed out')), IMAGE_TIMEOUT_MS);
    image.addEventListener('load', loaded);
    image.addEventListener('error', failed);
    if (image.complete) { if (image.naturalWidth) loaded(); else Promise.resolve().then(failed); }
  });
  elementValidation.set(image, { src, promise });
  return promise;
}

function cacheImage(src) {
  if (imageCache.has(src)) return imageCache.get(src);
  const image = new Image();
  image.src = src;
  const promise = validateImage(image, false).then(() => src);
  imageCache.set(src, promise);
  promise.catch(() => imageCache.delete(src));
  return promise;
}

function retryImage(image) {
  if (image.complete && image.naturalWidth > 0 && decodedImages.has(image.src)) return;
  elementValidation.delete(image);
  const src = image.src;
  image.removeAttribute('src');
  image.src = src;
}

function recoverArtwork(work, retryWork, onReady) {
  if (recoveryJob) recoveryJob.cancel();
  let cancelled = false;
  let running = false;
  let notice;
  let retryNeeded = false;
  const version = state.gameplayVersion;
  const job = {
    cancel() { cancelled = true; clearTimeout(notice); recoveryPanel.hidden = true; artworkBusy = false; },
    async run() {
      if (running || cancelled) return;
      running = true;
      artworkBusy = true;
      pauseGameplayTimers();
      recoveryRetry.hidden = true;
      notice = setTimeout(() => {
        if (cancelled) return;
        recoveryText.textContent = 'Loading artwork…';
        recoveryPanel.hidden = false;
      }, 1200);
      try {
        if (retryNeeded) retryWork();
        let succeeded = false;
        for (let attempt = 0; attempt < 2; attempt++) {
          try { await work(); succeeded = true; break; }
          catch (error) { if (cancelled || version !== state.gameplayVersion) return; retryNeeded = true; if (attempt === 0) retryWork(); }
        }
        if (!succeeded) throw new Error('Artwork unavailable');
        if (cancelled || version !== state.gameplayVersion) return;
        artworkBusy = false;
        resumeGameplayTimers();
        recoveryPanel.hidden = true;
        recoveryJob = null;
        onReady();
      } catch (error) {
        if (cancelled || version !== state.gameplayVersion) return;
        recoveryText.textContent = 'Artwork could not load. Your progress is saved here. Try again.';
        recoveryRetry.hidden = false;
        recoveryPanel.hidden = false;
      } finally { clearTimeout(notice); running = false; }
    }
  };
  recoveryJob = job;
  job.run();
}

function watchCritical(image) {
  image.addEventListener('error', () => {
    elementValidation.delete(image);
    decodedImages.delete(image.src);
    displayedImagesValidated.delete(image.src);
    imageCache.delete(image.src);
    if (!image.isConnected || recoveryJob) return;
    recoverDisplayed([image]);
  });
}

function recoverDisplayed(images, ready = () => {}) {
  recoverArtwork(
    () => Promise.all(images.map(image => validateImage(image))),
    () => images.forEach(retryImage),
    ready
  );
}

const audioRetried = new WeakSet();
function recoverAudio(sound) {
  // At most one explicit retry of a failed shared media object, on later use.
  if (!sound.error || audioRetried.has(sound)) return;
  audioRetried.add(sound);
  try { sound.load(); } catch (_) {}
}
function preloadSharedAudio() {
  if (audioPreloaded) return;
  audioPreloaded = true;
  Object.entries(audio).forEach(([name, sound]) => {
    sound.preload = 'auto';
    try { if (sound.readyState < HTMLMediaElement.HAVE_CURRENT_DATA && sound.paused) sound.load(); } catch (_) {}
    preloadAudio(name, sound); // Optional: never part of the mode-entry barrier.
  });
}

function preloadGame() {
  const images = [elements.backdrop, ...document.querySelectorAll('.menu-ghost')];
  images.forEach(watchCritical);
  recoverDisplayed(images, () => { showStartScreen(); window.gameReady = true; });
}

function preloadAudio(name, sound) {
  return new Promise(resolve => {
    let finished = false;
    const finish = status => {
      if (finished) return;
      finished = true;
      clearTimeout(timeoutId);
      sound.removeEventListener("canplay", ready);
      sound.removeEventListener("error", failed);
      const method = status === "loaded" ? "log" : "warn";
      console[method](`[preload] audio ${status}: ${name} (${sound.src})`);
      resolve(status);
    };
    const ready = () => finish("loaded");
    const failed = () => finish("error");
    const timeoutId = setTimeout(() => finish("timeout"), AUDIO_TIMEOUT_MS);
    if (sound.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return finish("loaded");
    sound.addEventListener("canplay", ready, { once: true });
    sound.addEventListener("error", failed, { once: true });
  });
}

function showStartScreen() {
  if (!elements.modeButtons[0].disabled) return;
  elements.modeButtons.forEach(button => {
    button.disabled = false;
    button.setAttribute("aria-disabled", "false");
  });
  elements.loading.classList.add("loaded");
  elements.loading.addEventListener("transitionend", () => elements.loading.remove(), { once: true });
  setTimeout(() => elements.loading.remove(), 350);
}

function handlePointerMove(event) {
  if (state.screen !== "play") return;
  const rect = elements.game.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  elements.crosshair.style.left = `${x}px`;
  elements.crosshair.style.top = `${y}px`;

  // Aim the catcher geometrically at the actual pointer, not by a tiny +/-7 degree approximation.
  const pivotRect = elements.aimPivot.getBoundingClientRect();
  const pivotX = pivotRect.left + pivotRect.width * .5;
  const pivotY = pivotRect.top + pivotRect.height * .5;
  const dx = event.clientX - pivotX;
  const dy = pivotY - event.clientY;
  let rotation = Math.atan2(dx, dy) * 180 / Math.PI;
  rotation = Math.max(-42, Math.min(42, rotation));
  elements.catcher.style.setProperty("--aim-x", `${rotation}deg`);
}

elements.modeButtons.forEach(button => {
  button.addEventListener("click", () => startMode(Number(button.dataset.round)));
});
$("howButton").addEventListener("click", () => { elements.howModal.hidden = false; $("closeHowButton").focus(); });
$("closeHowButton").addEventListener("click", () => { elements.howModal.hidden = true; $("howButton").focus(); });
elements.howModal.addEventListener("click", event => { if (event.target === elements.howModal) elements.howModal.hidden = true; });
elements.introButton.addEventListener("click", beginRound);
elements.homeButton.addEventListener("click", goHome);
["music", "sfx"].forEach(category => {
  elements[`${category}Button`].addEventListener("click", () => toggleMute(category));
  elements[`${category}Volume`].addEventListener("input", event => {
    state[`${category}Volume`] = Number(event.target.value);
    state[`${category}Muted`] = state[`${category}Volume`] === 0;
    updateAudio();
    saveAudioPreference();
    if (category === "music" && !state.musicMuted) startAudio();
  });
});
elements.game.addEventListener("pointermove", handlePointerMove, { passive: true });
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && state.musicRequested && !state.musicMuted) startAudio();
});
window.addEventListener("focus", () => {
  if (state.musicRequested && !state.musicMuted && audio.background.paused) startAudio();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !elements.howModal.hidden) elements.howModal.hidden = true;
});

createSparkles();
createAmbientParticles();
document.querySelectorAll(".fog-puff").forEach(image => {
  image.addEventListener("error", () => { image.hidden = true; }, { once: true });
  if (image.hasAttribute("src") && image.complete && image.naturalWidth === 0) image.hidden = true;
});
watchCritical(elements.play.querySelector(".catcher-image"));
updateAudio();
preloadGame();

window.gameCanUpdate = () => state.screen === "start" && state.score === 0 && !modePending && !artworkBusy;
