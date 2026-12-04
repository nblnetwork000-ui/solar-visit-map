const storageKey = "repminder-state-v2";

const dailyItems = [
  {
    id: "daily-walk-45",
    name: "ウォーキング",
    detail: "45分",
    note: "週2回：最後10分 速歩"
  },
  {
    id: "daily-draw-in-morning",
    name: "ドローイン 朝",
    detail: "10呼吸"
  },
  {
    id: "daily-draw-in-night",
    name: "ドローイン 夜",
    detail: "10呼吸"
  }
];

const trainingDays = [

  {

    id: "day-1",

    label: "Day1",

    title: "PUSH＋CORE",

    badge: "最後10分早歩き追加",

    items: [

      ["day1-explosive-push-up", "爆発プッシュアップ", "5〜8 × 3", "手が浮く高さまで。できたらクラップ"],

      ["day1-db-bench-press", "ダンベルベンチプレス", "8〜12 × 4", "片手10〜14kgから。全セット12回で次回+2kg"],

      ["day1-dips", "ディップス", "8〜12 × 3", "深く下ろしすぎない"],

      ["day1-db-fly", "ダンベルフライ", "10〜12 × 3"],

      ["day1-db-shoulder-press", "ダンベルショルダープレス", "8〜12 × 3"],

      ["day1-side-raise", "サイドレイズ", "12〜15 × 2"],

      ["day1-ab-roller-knee", "アブローラー膝コロ", "10〜12 × 3", "最大可動域・戻りもゆっくり"],

      ["day1-hanging-leg-raise", "ハンギングレッグレイズ", "8〜12 × 2", "無理な分はニーレイズで回数+2"],

      ["day1-plank", "プランク", "60秒 × 2"]

    ]

  },

  {

    id: "day-2",

    label: "Day2",

    title: "下半身＋HIIT",

    sections: [

      {

        title: "朝",

        items: [

          ["day2-hanging-knee-raise", "ハンギングニーレイズ", "10〜15 × 3", "代替：仰向け足上げ"]

        ]

      },

      {

        title: "メイン",

        items: [

          ["day2-jump-squat", "ジャンピングスクワット", "8〜10 × 3", "着地は静かに"],

          ["day2-goblet-squat", "ゴブレットスクワット", "10〜12 × 4"],

          ["day2-db-bulgarian-squat", "ダンベルブルガリアンスクワット", "10〜12 × 3 /脚"],

          ["day2-db-romanian-deadlift", "ダンベルルーマニアンデッドリフト", "10〜12 × 3"],

          ["day2-db-hip-thrust", "ダンベルヒップスラスト", "12〜15 × 3", "ベンチ使用"],

          ["day2-burpee", "バーピー", "10 × 3"],

          ["day2-mountain-climber", "マウンテンクライマー", "30秒 × 3"]

        ]

      }

    ]

  },

  {

    id: "day-3",

    label: "Day3",

    title: "PULL＋CORE",

    badge: "最後10分早歩き追加",

    items: [

      ["day3-scapular-pull-up", "スキャプラプルアップ", "8〜10 × 2", "ウォームアップ"],

      ["day3-pull-up", "懸垂", "限界 × 4", "合計回数 前回+1目標。上がらなくなったらネガティブで埋める"],

      ["day3-wide-pull-up", "ワイドグリップ懸垂", "1〜3 × 2", "ネガティブで補う"],

      ["day3-chin-up", "チンアップ（逆手）", "1〜3 × 2", "ネガティブで補う"],

      ["day3-frenchies", "フレンチーズ", "各5秒 × 2周", "上・中・下でキープ"],

      ["day3-one-arm-row", "ワンハンドダンベルロー", "10〜12 × 4 /側", "ベンチに膝。16〜22kg目安"],

      ["day3-db-bent-over-row", "ダンベルベントオーバーロー", "10〜12 × 3"],

      ["day3-db-curl", "ダンベルカール", "10〜12 × 3"],

      ["day3-dead-hang", "デッドハング", "20〜30秒 × 2"],

      ["day3-hanging-knee-raise", "ハンギングニーレイズ", "10〜15 × 3", "余裕が出たらレッグレイズへ"]

    ]

  },

  {

    id: "day-4",

    label: "Day4",

    title: "全身サーキット",

    badge: "6種目 × 4周",

    sections: [

      {

        title: "サーキット",

        items: [

          ["day4-goblet-squat", "ゴブレットスクワット", "12"],

          ["day4-db-floor-press", "ダンベルフロアプレス", "12"],

          ["day4-one-arm-row", "ワンハンドダンベルロー", "10 /側"],

          ["day4-db-romanian-deadlift", "ダンベルルーマニアンデッドリフト", "12"],

          ["day4-explosive-push-up", "爆発プッシュアップ", "6"],

          ["day4-hanging-knee-raise", "ハンギングニーレイズ", "10"]

        ]

      },

      {

        title: "仕上げ",

        items: [

          ["day4-dead-bug", "デッドバグ", "左右10"],

          ["day4-plank", "プランク", "45秒"]

        ]

      }

    ]

  },

  {

    id: "day-5",

    label: "Day5",

    title: "下半身（強度）",

    sections: [

      {

        title: "メイン",

        items: [

          ["day5-goblet-squat", "ゴブレットスクワット", "12〜15 × 4", "24kgで軽い場合は下ろし3秒テンポ"],

          ["day5-db-bulgarian-squat", "ダンベルブルガリアンスクワット", "12 × 3 /脚"],

          ["day5-db-romanian-deadlift", "ダンベルルーマニアンデッドリフト", "12〜15 × 3"],

          ["day5-db-hip-thrust", "ダンベルヒップスラスト", "15 × 2", "ベンチ使用"],

          ["day5-single-leg-calf-raise", "シングルレッグカーフレイズ", "12〜15 × 3 /脚", "ダンベル片手"]

        ]

      },

      {

        title: "週1回追加（腹強化）",

        items: [

          ["day5-negative-standing-rollout", "ネガティブ立ちコロ", "3〜5 × 3"],

          ["day5-ab-roller-knee", "アブローラー膝コロ", "8〜10 × 3"]

        ]

      }

    ]

  },

  {

    id: "day-6",

    label: "Day6",

    title: "上半身補強",

    items: [

      ["day6-pull-up-challenge", "懸垂チャレンジ", "限界 × 2"],

      ["day6-chin-up", "チンアップ（逆手）", "1〜3 × 2", "ニュートラルの代替。バーに平行ハンドルがないため"],

      ["day6-scapular-pull-up", "スキャプラプルアップ", "15 × 2"],

      ["day6-explosive-push-up", "爆発プッシュアップ", "5 × 2", "軽めに感覚維持"],

      ["day6-db-bench-press", "ダンベルベンチプレス", "10〜12 × 3", "Day1より軽め"],

      ["day6-one-arm-row", "ワンハンドダンベルロー", "12〜15 × 3 /側"],

      ["day6-db-shoulder-press", "ダンベルショルダープレス", "10〜12 × 2"],

      ["day6-side-raise", "サイドレイズ", "12〜15 × 2"],

      ["day6-dips", "ディップス", "限界 × 2", "仕上げ"]

    ]

  },

  {

    id: "day-7",

    label: "Day7",

    title: "脂肪燃焼",

    items: [

      ["day7-walk-60", "ウォーキング", "60分"],

      ["day7-stretch", "ストレッチ", ""],

      ["day7-draw-in", "ドローイン", ""]

    ]

  }

];

const defaultState = {
  reminderTime: "20:00",
  activeDayId: "day-1",
  activeDateKey: getDateKey(),
  doneByDate: {},
  affection: 0,
  affectionVersion: 3,
  affectionAwards: {},
  fullCompletionAwards: {},
  lastCompletionDate: "",
  lastVisitDate: "",
  streak: 0
};

let reminderTimer = null;
let state = loadState();

const dayTabs = document.querySelector("#day-tabs");
const workoutList = document.querySelector("#workout-list");
const workoutTemplate = document.querySelector("#workout-template");
const sectionTemplate = document.querySelector("#section-template");
const doneCount = document.querySelector("#done-count");
const pendingCount = document.querySelector("#pending-count");
const streakCount = document.querySelector("#streak-count");
const reminderTime = document.querySelector("#reminder-time");
const statusPill = document.querySelector("#status-pill");
const notifyButton = document.querySelector("#notify-button");
const saveTimeButton = document.querySelector("#save-time");
const resetButton = document.querySelector("#reset-button");
const workoutTitle = document.querySelector("#workout-title");
const workoutBadge = document.querySelector("#workout-badge");
const mascotLine = document.querySelector("#mascot-line");
const voiceButton = document.querySelector("#voice-button");
const calendarDate = document.querySelector("#calendar-date");
const prevDateButton = document.querySelector("#prev-date");
const nextDateButton = document.querySelector("#next-date");
const todayButton = document.querySelector("#today-button");
const bondTitle = document.querySelector("#bond-title");
const bondStage = document.querySelector("#bond-stage");
const bondFill = document.querySelector("#bond-fill");
const bondNote = document.querySelector("#bond-note");
const brandMark = document.querySelector(".brand-mark");
const mascotFace = document.querySelector("#mascot-face");
const resetAffectionButton = document.querySelector("#reset-affection");
const installPanel = document.querySelector("#install-panel");
const installButton = document.querySelector("#install-button");
const installCopy = document.querySelector("#install-copy");
let selectedVoice = null;
let voiceUnlocked = false;
let mascotAudio = null;
let deferredInstallPrompt = null;

state.activeDateKey = state.activeDateKey || getDateKey();
applyAffectionVersion();
applyAffectionDrift();
reminderTime.value = state.reminderTime;
calendarDate.value = state.activeDateKey;
renderDayTabs();
render();
initLiveWallpaper();
initMascotVoice();
scheduleReminder();
registerServiceWorker();
initInstallPrompt();

notifyButton.addEventListener("click", async () => {
  if (!("Notification" in window)) {
    updateStatus("このブラウザは通知に未対応です");
    return;
  }

  const permission = await Notification.requestPermission();
  updateStatus(permission === "granted" ? "通知を有効にしました" : "通知が許可されていません");
});

voiceButton.addEventListener("click", () => {
  voiceUnlocked = true;
  speakMascot(getMascotMessage("hello"), "hello");
});

saveTimeButton.addEventListener("click", () => {
  state.reminderTime = reminderTime.value || "20:00";
  saveState();
  scheduleReminder();
  updateStatus(`${state.reminderTime} に通知します`);
});

resetButton.addEventListener("click", () => {
  resetSelectedDateProgress();
  saveState();
  render();
  updateStatus("選択中の日付の完了をリセットしました");
});

calendarDate.addEventListener("change", () => {
  setActiveDate(calendarDate.value || getDateKey());
});

prevDateButton.addEventListener("click", () => {
  shiftActiveDate(-1);
});

nextDateButton.addEventListener("click", () => {
  shiftActiveDate(1);
});

todayButton.addEventListener("click", () => {
  setActiveDate(getDateKey());
});

resetAffectionButton.addEventListener("click", () => {
  if (!window.confirm("好感度を0にリセットしますか？トレーニング記録は残ります。")) return;
  state.affection = 0;
  state.affectionVersion = 3;
  state.affectionAwards = {};
  state.lastVisitDate = getDateKey();
  saveState();
  renderBond();
  const message = "好感度をゼロに戻したよ。今はめちゃくちゃ警戒されてるけど、ここから取り返そ。";
  setMascotLine(message);
  updateStatus("好感度をリセットしました");
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    updateStatus("共有からホーム画面に追加できます");
    setMascotLine("iPhoneなら共有ボタンから、ホーム画面に追加してね。");
    return;
  }

  deferredInstallPrompt.prompt();
  const result = await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.disabled = true;
  installButton.textContent = result.outcome === "accepted" ? "追加済み" : "あとで";
  updateStatus(result.outcome === "accepted" ? "アプリを追加しました" : "追加をキャンセルしました");
});

function renderDayTabs() {
  dayTabs.replaceChildren();

  trainingDays.forEach((day) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-tab";
    button.textContent = day.label;
    button.setAttribute("aria-pressed", String(day.id === state.activeDayId));
    button.addEventListener("click", () => {
      state.activeDayId = day.id;
      saveState();
      renderDayTabs();
      render();
      const message = getMascotMessage("day");
      setMascotLine(message);
      if (voiceUnlocked) speakMascot(message, day.id);
    });
    dayTabs.append(button);
  });
}

function render() {
  const day = getActiveDay();
  const dateKey = getSelectedDateKey();
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  const items = getCurrentItems(day);

  workoutTitle.textContent = `${day.label}：${day.title}`;
  workoutBadge.textContent = `${formatDisplayDate(dateKey)} / ${day.badge || "最新版メニュー"}`;
  workoutList.replaceChildren();

  appendSection("毎日", dailyItems, doneIds);

  getSections(day).forEach((section) => {
    appendSection(section.title, normalizeItems(section.items), doneIds);
  });

  const doneTotal = items.filter((item) => doneIds.has(item.id)).length;
  const pendingTotal = Math.max(items.length - doneTotal, 0);
  doneCount.textContent = doneTotal;
  pendingCount.textContent = pendingTotal;
  streakCount.textContent = state.streak;
  calendarDate.value = dateKey;
  renderBond();
}

function appendSection(title, items, doneIds) {
  const section = sectionTemplate.content.firstElementChild.cloneNode(true);
  section.querySelector("h3").textContent = title;
  const list = section.querySelector(".section-items");

  items.forEach((item) => {
    const node = workoutTemplate.content.firstElementChild.cloneNode(true);
    const isDone = doneIds.has(item.id);
    node.classList.toggle("is-done", isDone);
    node.querySelector(".check-button").setAttribute("aria-label", `${item.name}を完了にする`);
    node.querySelector(".workout-name").textContent = item.name;
    node.querySelector(".workout-detail").textContent = item.detail || "実施";
    node.querySelector(".workout-note").textContent = item.note || "";
    node.querySelector(".workout-note").hidden = !item.note;

    node.querySelector(".check-button").addEventListener("click", () => {
      toggleDone(item.id);
    });

    list.append(node);
  });

  workoutList.append(section);
}

function toggleDone(id) {
  const dateKey = getSelectedDateKey();
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  const wasDone = doneIds.has(id);
  wasDone ? doneIds.delete(id) : doneIds.add(id);
  state.doneByDate[dateKey] = [...doneIds];

  const currentItems = getCurrentItems(getActiveDay());
  const isFullyDone = currentItems.every((item) => doneIds.has(item.id)) && currentItems.length > 0;

  adjustAffection(dateKey, id, wasDone ? -1 : 1);

  if (isFullyDone) {
    adjustAffection(dateKey, "full", 8);
    updateStreak(dateKey);
    const message = getMascotMessage("complete");
    sendReminder(message);
    if (voiceUnlocked) speakMascot(message, "complete");
  } else {
    adjustAffection(dateKey, "full", -8);
  }

  if (!wasDone && !isFullyDone) {
    const message = getMascotMessage("done");
    setMascotLine(message);
    if (voiceUnlocked) speakMascot(message, "done");
  } else if (wasDone) {
    const message = "チェックを外したよ。好感度も少し戻ったみたい。";
    setMascotLine(message);
    updateStatus("完了を取り消しました");
  }

  saveState();
  render();
}

function getActiveDay() {
  return trainingDays.find((day) => day.id === state.activeDayId) || trainingDays[0];
}

function getCurrentItems(day) {
  return [...dailyItems, ...getSections(day).flatMap((section) => normalizeItems(section.items))];
}

function getSections(day) {
  return day.sections || [{ title: "メイン", items: day.items }];
}

function normalizeItems(items) {
  return items.map(([id, name, detail, note]) => ({ id, name, detail, note }));
}

function setActiveDate(dateKey) {
  state.activeDateKey = dateKey;
  saveState();
  render();
  const message = `${formatDisplayDate(dateKey)}にジャンプしたよ。記録したい日を選んでね。`;
  setMascotLine(message);
  updateStatus(formatDisplayDate(dateKey));
}

function shiftActiveDate(offset) {
  const date = parseDateKey(getSelectedDateKey());
  date.setDate(date.getDate() + offset);
  setActiveDate(getDateKey(date));
}

function getSelectedDateKey() {
  return state.activeDateKey || getDateKey();
}

function resetSelectedDateProgress() {
  const dateKey = getSelectedDateKey();
  const currentItems = getCurrentItems(getActiveDay());

  currentItems.forEach((item) => {
    adjustAffection(dateKey, item.id, -1);
  });
  adjustAffection(dateKey, "full", -8);

  state.doneByDate[dateKey] = [];
}

function renderBond() {
  const affection = clampAffection(state.affection);
  const stage = getBondStage(affection);
  const expression = getMascotExpression(affection);
  state.affection = affection;

  bondTitle.textContent = `好感度 ${affection}`;
  bondStage.textContent = stage;
  bondFill.style.width = `${affection}%`;
  bondNote.textContent = getBondNote(affection);
  mascotFace.textContent = expression.face;
  brandMark.classList.remove("is-shy", "is-happy", "is-love");
  brandMark.classList.add(expression.className);
}

function adjustAffection(dateKey, awardKey, amount) {
  state.affectionAwards = state.affectionAwards || {};
  const key = `${dateKey}:${awardKey}`;

  if (amount > 0) {
    if (state.affectionAwards[key]) return;
    state.affectionAwards[key] = true;
    state.affection = clampAffection((state.affection ?? 0) + amount);
    return;
  }

  if (amount < 0) {
    if (!state.affectionAwards[key]) return;
    delete state.affectionAwards[key];
    state.affection = clampAffection((state.affection ?? 0) + amount);
  }
}

function applyAffectionVersion() {
  if (state.affectionVersion === 3) return;

  state.affection = 0;
  state.affectionVersion = 3;
  state.affectionAwards = {};
  state.lastVisitDate = getDateKey();
  saveState();
}

function applyAffectionDrift() {
  state.affection = clampAffection(state.affection ?? 0);
  state.affectionAwards = state.affectionAwards || {};
  state.fullCompletionAwards = state.fullCompletionAwards || {};

  const todayKey = getDateKey();
  if (!state.lastVisitDate) {
    state.lastVisitDate = todayKey;
    saveState();
    return;
  }

  const awayDays = diffDateKeys(state.lastVisitDate, todayKey);
  if (awayDays > 0) {
    const noLoginPenalty = Math.max(awayDays - 1, 0) * 4;
    const unfinishedPenalty = isDateFullyComplete(state.lastVisitDate) ? 0 : 3;
    state.affection = clampAffection(state.affection - noLoginPenalty - unfinishedPenalty);
    state.lastVisitDate = todayKey;
    saveState();
  }
}

function isDateFullyComplete(dateKey) {
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  const items = getCurrentItems(getActiveDay());
  return items.length > 0 && items.every((item) => doneIds.has(item.id));
}

function getBondStage(affection) {
  if (affection >= 90) return "最高の相棒";
  if (affection >= 75) return "信頼";
  if (affection >= 55) return "仲良し";
  if (affection >= 30) return "警戒解除中";
  if (affection >= 15) return "まだ嫌い";
  return "拒絶";
}

function getBondNote(affection) {
  if (affection >= 90) return "かなり懐いています。継続がしっかり伝わっています。";
  if (affection >= 75) return "信頼度が高めです。今日の一歩もちゃんと見ています。";
  if (affection >= 55) return "少しずつ距離が近づいています。いい流れです。";
  if (affection >= 30) return "まだ警戒されています。継続すると少しずつ態度がやわらぎます。";
  if (affection >= 15) return "かなり塩対応です。完了記録で少しずつ信用を取り戻してください。";
  return "マジで嫌われています。まずは1種目だけでも見返してください。";
}

function getMascotExpression(affection) {
  if (affection >= 90) return { face: "☆▽☆", className: "is-love" };
  if (affection >= 75) return { face: "^-^", className: "is-love" };
  if (affection >= 55) return { face: "^_^", className: "is-happy" };
  if (affection >= 30) return { face: "._.", className: "is-shy" };
  if (affection >= 15) return { face: "-_-", className: "is-shy" };
  return { face: "x_x", className: "is-shy" };
}

function clampAffection(value) {
  return Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
}

function updateStreak(dateKey) {
  if (state.lastCompletionDate === dateKey) return;

  const yesterday = parseDateKey(dateKey);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getDateKey(yesterday);
  state.streak = state.lastCompletionDate === yesterdayKey ? state.streak + 1 : 1;
  state.lastCompletionDate = dateKey;
}

function scheduleReminder() {
  window.clearTimeout(reminderTimer);
  const [hours, minutes] = state.reminderTime.split(":").map(Number);
  const target = new Date();
  target.setHours(hours, minutes, 0, 0);

  if (target <= new Date()) {
    target.setDate(target.getDate() + 1);
  }

  reminderTimer = window.setTimeout(() => {
    const currentItems = getCurrentItems(getActiveDay());
    const doneIds = new Set(state.doneByDate[getSelectedDateKey()] || []);
    const remaining = currentItems.filter((item) => !doneIds.has(item.id)).length;
    if (remaining > 0) {
      const message = `${getActiveDay().label}の筋トレが${remaining}件残っています。`;
      sendReminder(message);
      if (voiceUnlocked) speakMascot(message, "reminder");
    }
    scheduleReminder();
  }, target.getTime() - Date.now());
}

function sendReminder(message) {
  setMascotLine(message);

  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("RepMinder", {
      body: message,
      icon: "./icons/icon-192.svg"
    });
    return;
  }

  updateStatus(message);
}

function updateStatus(message) {
  statusPill.textContent = message;
  window.setTimeout(() => {
    statusPill.textContent = "今日のメニュー";
  }, 3600);
}

function loadState() {
  try {
    const savedState = JSON.parse(localStorage.getItem(storageKey)) || {};
    const nextState = { ...defaultState, ...savedState };

    if (savedState.affectionVersion !== defaultState.affectionVersion) {
      nextState.affection = 0;
      nextState.affectionVersion = defaultState.affectionVersion;
      nextState.affectionAwards = {};
      nextState.lastVisitDate = getDateKey();
    }

    return nextState;
  } catch {
    return defaultState;
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function initLiveWallpaper() {
  const videos = document.querySelectorAll(".live-wallpaper, .brand-mark video");
  const playVideos = () => {
    videos.forEach((video) => {
      video.play().catch(() => {});
    });
  };

  playVideos();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) playVideos();
  });
  document.addEventListener("pointerdown", playVideos, { once: true });
}

function initMascotVoice() {
  setMascotLine(getMascotMessage("default"));

  if ("speechSynthesis" in window) {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      selectedVoice = null;
      getCuteJapaneseVoice();
    });
  }
}

function getMascotMessage(type) {
  const day = getActiveDay();
  const dateKey = getSelectedDateKey();
  const currentItems = getCurrentItems(day);
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  const remaining = currentItems.filter((item) => !doneIds.has(item.id)).length;

  if (type === "hello") {
    return `おかえり。${day.label}、一緒にやろ。残り${remaining}個、無理なくいこ。`;
  }

  if (type === "day") {
    return `${day.label}は${day.title}だよ。今日もちゃんと見てるからね。`;
  }

  if (type === "done") {
    return `いい感じ。あと${remaining}個。ちょっとずつでも、ちゃんと進んでるよ。`;
  }

  if (type === "complete") {
    return `全部完了。えらすぎ。今日はもう、胸張っていいよ。`;
  }

  return `今日も一緒にやろ。まずは${day.label}から、ゆっくりで大丈夫。`;
}

function setMascotLine(message) {
  mascotLine.textContent = message;
}

function speakMascot(message, voiceKey = "hello") {
  setMascotLine(message);

  const audioSrc = getMascotAudioSrc(voiceKey);
  if (audioSrc) {
    if (mascotAudio) {
      mascotAudio.pause();
      mascotAudio.currentTime = 0;
    }
    mascotAudio = new Audio(audioSrc);
    mascotAudio.volume = 0.92;
    mascotAudio.play().catch(() => {
      speakWithSystemVoice(message);
    });
    return;
  }

  speakWithSystemVoice(message);
}

function speakWithSystemVoice(message) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    updateStatus("このブラウザは音声読み上げに未対応です");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = "ja-JP";
  utterance.pitch = 1.32;
  utterance.rate = 0.92;
  utterance.volume = 0.95;
  utterance.voice = getCuteJapaneseVoice();

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function getMascotAudioSrc(voiceKey) {
  const audioMap = {
    hello: "./assets/voice-hello.m4a",
    done: "./assets/voice-done.m4a",
    complete: "./assets/voice-complete.m4a",
    reminder: "./assets/voice-reminder.m4a",
    "day-1": "./assets/voice-day-1.m4a",
    "day-2": "./assets/voice-day-2.m4a",
    "day-3": "./assets/voice-day-3.m4a",
    "day-4": "./assets/voice-day-4.m4a",
    "day-5": "./assets/voice-day-5.m4a",
    "day-6": "./assets/voice-day-6.m4a",
    "day-7": "./assets/voice-day-7.m4a"
  };
  return audioMap[voiceKey] || audioMap.hello;
}

function getCuteJapaneseVoice() {
  const voices = window.speechSynthesis.getVoices();
  const japaneseVoices = voices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith("ja"));
  selectedVoice =
    selectedVoice ||
    japaneseVoices.find((voice) => /kyoko|otoya|siri|female|haruka|nanami|ichiro/i.test(voice.name)) ||
    japaneseVoices[0] ||
    null;
  return selectedVoice;
}

function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function diffDateKeys(fromKey, toKey) {
  const from = parseDateKey(fromKey);
  const to = parseDateKey(toKey);
  return Math.round((to.getTime() - from.getTime()) / 86400000);
}

function formatDisplayDate(dateKey) {
  const date = parseDateKey(dateKey);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = ["日", "月", "火", "水", "木", "金", "土"][date.getDay()];
  return `${month}/${day}(${weekday})`;
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js");
  }
}

function initInstallPrompt() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);

  if (isStandalone) {
    installPanel.hidden = true;
    return;
  }

  if (isIos) {
    installCopy.textContent = "共有ボタンから「ホーム画面に追加」でアプリ化できます。";
    installButton.textContent = "手順";
    return;
  }

  installCopy.textContent = "対応ブラウザなら、このボタンからスマホに追加できます。";
  installButton.disabled = true;
  installButton.textContent = "準備中";

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.disabled = false;
    installButton.textContent = "追加";
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installButton.disabled = true;
    installButton.textContent = "追加済み";
    installCopy.textContent = "ホーム画面からRepMinderを開けます。";
  });
}
