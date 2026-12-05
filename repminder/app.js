const storageKey = "repminder-state-v2";
const supabaseUrl = "https://qxnptusyazjuvqobqfap.supabase.co";
const supabasePublishableKey = "sb_publishable_fnh-dtGH21SazivkQtkuWw_XOiKuPxd";

const dailyItems = [
  {
    id: "daily-walk-30-45",
    name: "ウォーキング",
    detail: "30〜45分 × 週5日",
    note: "週2回：最後10分速歩。脚・臀部の疲労が強い日は20〜30分の軽歩"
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
    title: "PUSH＋腹筋肥大",
    sections: [
      {
        title: "PUSH",
        items: [
          ["day1-explosive-push-up", "爆発プッシュアップ", "5〜8 × 3", "手が浮く高さまで。できたらクラップ"],
          ["day1-db-bench-press", "ダンベルベンチプレス", "8〜12 × 4", "スタート片手14kg。全セット12回で次回+2kg"],
          ["day1-dips", "ディップス", "8〜12 × 3", "深く下ろしすぎない"],
          ["day1-db-fly", "ダンベルフライ", "10〜12 × 3", "スタート片手8kg"],
          ["day1-db-shoulder-press", "ダンベルショルダープレス", "8〜12 × 3", "スタート片手10kg"],
          ["day1-side-raise", "サイドレイズ", "12〜15 × 2", "スタート片手5kg。反動なしで"],
          ["day1-overhead-extension", "オーバーヘッドエクステンション", "10〜12 × 2", "スタート12kg（ダンベル1個を両手で頭上）"]
        ]
      },
      {
        title: "腹筋",
        items: [
          ["day1-ab-roller-knee", "アブローラー膝コロ", "10〜12 × 3", "最大可動域・戻りもゆっくり"],
          ["day1-hanging-leg-raise", "ハンギングレッグレイズ", "8〜12 × 2", "無理な分はニーレイズで回数+2"],
          ["day1-plank", "プランク", "60秒 × 2"]
        ]
      }
    ]
  },
  {
    id: "day-2",
    label: "Day2",
    title: "PULL＋懸垂＋下腹",
    badge: "自宅Day",
    sections: [
      {
        title: "懸垂",
        items: [
          ["day2-scapular-pull-up", "スキャプラプルアップ", "8〜10 × 2", "ウォームアップ"],
          ["day2-pull-up", "通常懸垂", "できる回数 × 4セット", "合計回数 前回+1目標。上がらなくなったらネガティブで埋める"],
          ["day2-wide-pull-up", "ワイドグリップ懸垂", "1〜3回 × 2セット", "ネガティブで補う"],
          ["day2-chin-up", "チンアップ（逆手）", "1〜3回 × 2セット", "ネガティブで補う"],
          ["day2-frenchies", "フレンチーズ", "各5秒キープ × 2周", "上・中・下でキープ"],
          ["day2-negative-pull-up", "ネガティブ懸垂", "5秒 × 5回 × 2セット"],
          ["day2-dead-hang", "デッドハング", "20〜30秒 × 2"]
        ]
      },
      {
        title: "PULL",
        items: [
          ["day2-one-arm-row", "ワンハンドダンベルロー", "10〜12 × 4 /側", "ベンチに膝。スタート片手18kg"],
          ["day2-db-bent-over-row", "ダンベルベントオーバーロー", "10〜12 × 3", "スタート片手14kgずつ"],
          ["day2-db-curl", "アームバーカール", "10〜12 × 3", "アームバー使用。総重量は下の「前回の重さ」に記録してね"]
        ]
      },
      {
        title: "腹筋",
        items: [
          ["day2-hanging-knee-raise", "ハンギングニーレイズ", "10〜15 × 3", "最後に骨盤を丸める。余裕が出たらレッグレイズへ"]
        ]
      }
    ]
  },
  {
    id: "day-3",
    label: "Day3",
    title: "LEGS",
    badge: "臀部に痛み・強い疲労が残っている場合はブルガリアン／ランジ中止",
    sections: [
      {
        title: "脚メイン",
        items: [
          ["day3-jump-squat", "ジャンピングスクワット", "8〜10 × 3", "着地は静かに"],
          ["day3-goblet-squat", "ゴブレットスクワット", "10〜12 × 4", "スタート20kg（ダンベル1個持ち）。軽ければ24kg＋下ろし3秒テンポ"],
          ["day3-db-bulgarian-squat", "ダンベルブルガリアンスクワット", "10〜12 × 3 /脚", "スタート片手8kgずつ"],
          ["day3-db-romanian-deadlift", "ダンベルルーマニアンデッドリフト", "10〜12 × 3", "スタート片手16kgずつ"]
        ]
      },
      {
        title: "臀部・仕上げ",
        items: [
          ["day3-db-hip-thrust", "ダンベルヒップスラスト", "12〜15 × 2", "ベンチ使用。スタート24kg（ダンベル1個）"],
          ["day3-single-leg-calf-raise", "シングルレッグカーフレイズ", "12〜15 × 3 /脚", "ダンベル片手。スタート10kg"]
        ]
      }
    ]
  },
  {
    id: "day-4",
    label: "Day4",
    title: "RECOVERY",
    badge: "筋トレなし",
    sections: [
      {
        title: "回復",
        items: [
          ["day4-stretch", "ストレッチ", "10分"],
          ["day4-no-strength", "筋トレなし", ""]
        ]
      },
      {
        title: "ドローイン",
        items: [
          ["day4-draw-in-morning", "ドローイン 朝", "10呼吸"],
          ["day4-draw-in-night", "ドローイン 夜", "10呼吸"]
        ]
      }
    ]
  },
  {
    id: "day-5",
    label: "Day5",
    title: "UPPER BODY",
    sections: [
      {
        title: "懸垂",
        items: [
          ["day5-pull-up", "通常懸垂チャレンジ", "限界 × 2セット"],
          ["day5-chin-up", "チンアップ（逆手）", "1〜3回 × 2セット", "ニュートラルの代替。バーに平行ハンドルがないため"],
          ["day5-scapular-pull-up", "スキャプラプルアップ", "15回 × 2セット"],
          ["day5-negative-pull-up", "ネガティブ懸垂", "5秒 × 5回 × 2セット"],
          ["day5-dead-hang", "デッドハング", "20〜30秒 × 2セット"]
        ]
      },
      {
        title: "家でできる",
        items: [
          ["day5-explosive-push-up", "爆発プッシュアップ", "5 × 2", "軽めに感覚維持"],
          ["day5-db-bench-press", "ダンベルベンチプレス", "10〜12回 × 3セット", "Day1より軽め。スタート片手12kg"],
          ["day5-one-arm-row", "ワンハンドダンベルロー", "12〜15回 × 3セット", "スタート片手16kg"],
          ["day5-db-shoulder-press", "ダンベルショルダープレス", "10〜12回 × 2セット", "スタート片手10kg"],
          ["day5-side-raise", "サイドレイズ", "12〜15 × 2", "スタート片手5kg。反動なしで"],
          ["day5-db-curl", "ダンベルカール", "10〜12 × 2", "スタート片手8kg"],
          ["day5-overhead-extension", "オーバーヘッドエクステンション", "10〜12 × 2", "スタート12kg（ダンベル1個を両手で頭上）"]
        ]
      }
    ]
  },
  {
    id: "day-6",
    label: "Day6",
    title: "FULL BODY＋腹筋強化",
    sections: [
      {
        title: "FULL BODY",
        items: [
          ["day6-scapular-pull-up", "スキャプラプルアップ", "8 × 1", "ウォームアップ"],
          ["day6-db-romanian-deadlift", "ダンベルルーマニアンデッドリフト", "10〜12 × 3", "スタート片手16kgずつ"],
          ["day6-db-bulgarian-squat", "ダンベルブルガリアンスクワット", "10 × 2 /脚", "スタート片手8kgずつ"],
          ["day6-db-floor-press", "ダンベルフロアプレス", "12〜15 × 3", "スタート片手12kg"],
          ["day6-pull-up", "懸垂", "限界 × 2"]
        ]
      },
      {
        title: "腹筋",
        items: [
          ["day6-negative-standing-rollout", "ネガティブ立ちコロ", "3〜5 × 3", "立位から限界までゆっくり伸ばす→膝をついて戻る"],
          ["day6-ab-roller-knee", "アブローラー膝コロ", "8〜10 × 2", "最大可動域＋ゆっくり"],
          ["day6-hanging-side-raise", "ハンギングサイドニーレイズ", "8〜10 × 2 /側", "腹斜筋"],
          ["day6-l-sit-hang", "Lシットハング", "10秒 × 2", "キツければ膝曲げ"],
          ["day6-burpee", "バーピー", "8〜10 × 2", "仕上げ。またはタックジャンプ 6〜8 × 2"]
        ]
      }
    ]
  },
  {
    id: "day-7",
    label: "Day7",
    title: "完全回復",
    badge: "筋トレなし",
    sections: [
      {
        title: "ストレッチ",
        items: [
          ["day7-full-body-stretch", "全身ストレッチ", "10〜15分"]
        ]
      },
      {
        title: "休養",
        items: [
          ["day7-no-strength", "筋トレなし", ""]
        ]
      }
    ]
  }
];

const characters = [
  {
    id: "sin",
    name: "SIN",
    mood: "静かに見守る",
    profile: "継続すると少しずつ距離が近づくタイプ。",
    voiceLabel: "SIN voice",
    poster: "./assets/SINEDITOR_1080-1920.png",
    video: "./assets/sineditor-live-wallpaper.mp4",
    audioPrefix: "",
    trainingRate: 1,
    giftRate: 0.9,
    levelCurve: 1.08,
    speech: { pitch: 1.32, rate: 0.92 },
    stages: ["拒絶", "まだ嫌い", "警戒解除中", "仲良し", "信頼", "最高の相棒"],
    notes: [
      "マジで嫌われています。まずは1種目だけでも見返してください。",
      "かなり塩対応です。完了記録で少しずつ信用を取り戻してください。",
      "まだ警戒されています。継続すると少しずつ態度がやわらぎます。",
      "少しずつ距離が近づいています。いい流れです。",
      "信頼度が高めです。今日の一歩もちゃんと見ています。",
      "かなり懐いています。継続がしっかり伝わっています。"
    ],
    expressions: ["x_x", "-_-", "._.", "^_^", "^-^", "☆▽☆"]
  },
  {
    id: "mermaid",
    name: "マーメイド",
    mood: "おっとり",
    profile: "おとなしい性格。しんみりした距離感から、少しずつ嬉しそうになっていく。",
    voiceLabel: "mermaid voice",
    poster: "./assets/mermaid-1080-1920.jpg",
    video: "./assets/mermaid-live-wallpaper.mp4",
    audioPrefix: "mermaid",
    trainingRate: 0.98,
    giftRate: 1.18,
    levelCurve: 1,
    speech: { pitch: 1.22, rate: 0.82 },
    stages: ["しんみり", "まだ遠い", "少し安心", "嬉しい", "信頼", "大胆"],
    notes: [
      "しんみりした表情です。まだ距離があります。",
      "少しだけこちらを見ています。焦らず積み上げてください。",
      "声が少しやわらぎました。継続が伝わり始めています。",
      "嬉しそうに見守っています。今日もちゃんと届いています。",
      "かなり心を開いています。静かに近くで応援しています。",
      "最後は大胆です。あなたの継続を、かなり特別に思っています。"
    ],
    expressions: ["..", "._.", "u_u", "^_^", "^-^", "//▽//"]
  },
  {
    id: "lilian",
    name: "リリアン",
    mood: "ハキハキ",
    profile: "元気で距離感はあるタイプ。最初は別々に、最後は一緒にトレーニングしてくれる。",
    voiceLabel: "lilian voice",
    poster: "./assets/lilian-1080-1920.png",
    video: "./assets/lilian-live-wallpaper.mp4",
    audioPrefix: "lilian",
    trainingRate: 1.03,
    giftRate: 1,
    levelCurve: 1.03,
    speech: { pitch: 1.38, rate: 1.05 },
    stages: ["別メニュー", "距離あり", "横で応援", "一緒に準備", "一緒に練習", "大胆ペア"],
    notes: [
      "元気だけど、まだ別々にトレーニングする距離感です。",
      "ハキハキ応援してくれますが、まだ少し線を引いています。",
      "隣で声をかけるくらいには近づいてきました。",
      "一緒に準備運動してくれる距離です。かなり良い流れです。",
      "もう一緒にトレーニングする関係です。継続が効いています。",
      "最後は大胆です。近い距離で全力応援してくれます。"
    ],
    expressions: ["| |", ">_>", "^o^", "\\o/", "o(^-^)o", "!!▽!!"]
  },
  {
    id: "vivi",
    name: "ViVi",
    mood: "明るく元気",
    profile: "ボクっ子で甘えん坊。最初から懐き気味で、継続するほどどんどん距離が近づくタイプ。",
    voiceLabel: "ViVi voice",
    poster: "./assets/vivi-training.webp",
    video: "./assets/vivi-training-live.mp4",
    audioPrefix: "",
    trainingRate: 1.05,
    giftRate: 1.1,
    levelCurve: 1,
    speech: { pitch: 1.3, rate: 1 },
    stages: ["はじめまして", "様子見中", "ちょっと懐いた", "仲良し", "大好き", "最高の相棒"],
    notes: [
      "はじめまして！ボク、ViViだよ。これから一緒にがんばろうね。",
      "少しずつ慣れてきたところ。継続が伝わってきてるよ。",
      "なんだか懐いてきちゃった。今日の一歩もちゃんと見てるよ。",
      "すっかり仲良し！この流れ、とってもいい感じだね。",
      "大好きが増えてるよ。あなたの継続がボクの元気の源だよ。",
      "最高の相棒だね！これからもずっと隣で応援するよ。"
    ],
    expressions: ["._.", "^_^", "^-^", "o(^-^)o", "☆▽☆", "♡▽♡"]
  }
];

const gifts = [
  {
    id: "shell",
    icon: "shell",
    name: "小さな貝殻",
    description: "静かな子に刺さりやすい、きれいな記念品。",
    cost: 20,
    xp: 46,
    fit: { sin: 0.82, mermaid: 1.4, lilian: 0.88, vivi: 1.0 }
  },
  {
    id: "jelly",
    icon: "jelly",
    name: "プロテインゼリー",
    description: "トレーニング後に渡しやすい実用品。",
    cost: 35,
    xp: 86,
    fit: { sin: 0.96, mermaid: 0.92, lilian: 1.32, vivi: 1.0 }
  },
  {
    id: "crystal",
    icon: "crystal",
    name: "光る結晶",
    description: "無機質で特別感のある高価なプレゼント。",
    cost: 80,
    xp: 220,
    fit: { sin: 1.42, mermaid: 1.06, lilian: 0.96, vivi: 1.0 }
  },
  {
    id: "bouquet",
    icon: "bouquet",
    name: "静かな花束",
    description: "落ち着いた距離感で気持ちを伝える贈り物。",
    cost: 50,
    xp: 125,
    fit: { sin: 1.04, mermaid: 1.3, lilian: 0.84, vivi: 1.0 }
  },
  {
    id: "band",
    icon: "band",
    name: "トレーニングバンド",
    description: "一緒に動くきっかけになるスポーティな贈り物。",
    cost: 60,
    xp: 145,
    fit: { sin: 0.92, mermaid: 0.78, lilian: 1.42, vivi: 1.0 }
  },
  {
    id: "ribbon",
    icon: "ribbon",
    name: "黒いリボン",
    description: "静かで特別な雰囲気がある、SIN向けの贈り物。",
    cost: 45,
    xp: 112,
    fit: { sin: 1.36, mermaid: 0.9, lilian: 0.96, vivi: 1.0 }
  },
  {
    id: "music",
    icon: "music",
    name: "小さなオルゴール",
    description: "やさしい音色で、落ち着いた子に届きやすい。",
    cost: 70,
    xp: 172,
    fit: { sin: 1.08, mermaid: 1.34, lilian: 0.88, vivi: 1.0 }
  },
  {
    id: "whistle",
    icon: "whistle",
    name: "応援ホイッスル",
    description: "元気なトレーニング相棒にぴったりの贈り物。",
    cost: 55,
    xp: 136,
    fit: { sin: 0.9, mermaid: 0.82, lilian: 1.38, vivi: 1.0 }
  }
];

const defaultState = {
  reminderTime: "20:00",
  activeDayId: "day-1",
  activeCharacterId: "sin",
  activeDateKey: getDateKey(),
  doneByDate: {},
  affection: 1,
  affectionByCharacter: {},
  affectionXpByCharacter: {},
  affectionVersion: 4,
  affectionAwards: {},
  affectionAwardsByCharacter: {},
  fullCompletionAwards: {},
  lastCompletionDate: "",
  lastVisitDate: "",
  lastVisitByCharacter: {},
  loginPoints: 0,
  lastLoginPointDate: "",
  dailyPointAwards: {},
  trainingPointAwards: {},
  sectionPointAwards: {},
  sectionPointAwardsVersion: 0,
  progressRecoveryVersion: 0,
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
const voiceKicker = document.querySelector("#voice-kicker");
const characterTabs = document.querySelector("#character-tabs");
const characterName = document.querySelector("#character-name");
const characterMood = document.querySelector("#character-mood");
const characterProfile = document.querySelector("#character-profile");
const calendarDate = document.querySelector("#calendar-date");
const prevDateButton = document.querySelector("#prev-date");
const nextDateButton = document.querySelector("#next-date");
const todayButton = document.querySelector("#today-button");
const bondTitle = document.querySelector("#bond-title");
const bondStage = document.querySelector("#bond-stage");
const bondFill = document.querySelector("#bond-fill");
const bondXp = document.querySelector("#bond-xp");
const bondNote = document.querySelector("#bond-note");
const pointBalance = document.querySelector("#point-balance");
const giftGrid = document.querySelector("#gift-grid");
const giftNote = document.querySelector("#gift-note");
const brandMark = document.querySelector(".brand-mark");
const startupScreen = document.querySelector("#startup-screen");
const emotionChip = document.querySelector("#emotion-chip");
const resetAffectionButton = document.querySelector("#reset-affection");
const cloudStatus = document.querySelector("#cloud-status");
const cloudLogin = document.querySelector("#cloud-login");
const cloudEmail = document.querySelector("#cloud-email");
const cloudLoginButton = document.querySelector("#cloud-login-button");
const cloudLogoutButton = document.querySelector("#cloud-logout-button");
let selectedVoice = null;
let voiceUnlocked = false;
let mascotAudio = null;
let dialoguePack = null;
let lastDialogueAudioSrc = "";
let characterSwipeStartX = 0;
let characterSwipeStartY = 0;
let characterLastTouchSwipeAt = 0;
let characterMouseSwipeActive = false;
let cloudClient = null;
let cloudUser = null;
let cloudSaveTimer = null;
let isApplyingCloudState = false;

state.activeDateKey = getDateKey();
applyAffectionVersion();
ensureCharacterAffectionState();
applyAffectionDrift();
restoreProgressForVersion48();
migrateSectionPointAwards();
settleDailyPointAwards();
reminderTime.value = state.reminderTime;
calendarDate.value = state.activeDateKey;
renderCharacterTabs();
applyCharacterTheme(false);
renderGifts();
renderDayTabs();
render();
loadDialoguePack();
initLiveWallpaper();
initMascotVoice();
scheduleReminder();
registerServiceWorker();
hideStartupScreen();
initCloudSync();

notifyButton.addEventListener("click", async () => {
  const permission = await requestNotificationPermission();
  if (permission === "unsupported") {
    updateStatus("このブラウザは通知に未対応です");
    return;
  }

  updateStatus(permission === "granted" ? "通知を有効にしました" : "通知が許可されていません");
  if (permission === "granted") {
    showAppNotification("RepMinder", {
      body: "通知テストOK。設定した時刻にリマインドします。",
      tag: "repminder-test"
    });
    scheduleReminder();
  }
});

voiceButton.addEventListener("click", () => {
  voiceUnlocked = true;
  speakMascot(getMascotMessage("tap"), "tap");
});

saveTimeButton.addEventListener("click", async () => {
  state.reminderTime = reminderTime.value || "20:00";
  saveState();
  await scheduleReminder();
  const suffix =
    isNativeApp()
      ? "通知します"
      : "Notification" in window && Notification.permission === "granted"
        ? "通知します"
        : "保存しました";
  updateStatus(`${state.reminderTime} に${suffix}`);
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

window.addEventListener("focus", syncActiveDateToToday);
window.addEventListener("pageshow", syncActiveDateToToday);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) syncActiveDateToToday();
});

resetAffectionButton.addEventListener("click", () => {
  const character = getActiveCharacter();
  if (!window.confirm(`${character.name}の好感度をLv.1にリセットしますか？トレーニング記録は残ります。`)) return;
  setActiveAffection(1);
  setCharacterXp(character.id, 0);
  state.affectionVersion = 4;
  state.affectionAwardsByCharacter[character.id] = {};
  state.lastVisitByCharacter[character.id] = getDateKey();
  saveState();
  renderCharacterTabs();
  renderBond();
  const message = `${character.name}の好感度をLv.1に戻したよ。ここからまた少しずつ取り返そ。`;
  setMascotLine(message);
  updateStatus("好感度をリセットしました");
});

cloudLoginButton.addEventListener("click", async () => {
  const email = cloudEmail.value.trim();
  if (!email || !cloudClient) {
    updateStatus(email ? "クラウド接続を準備できませんでした" : "メールアドレスを入力してください");
    return;
  }

  cloudLoginButton.disabled = true;
  const redirectTo = `${window.location.origin}${window.location.pathname}`;
  const { error } = await cloudClient.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: redirectTo }
  });
  cloudLoginButton.disabled = false;
  if (error) {
    updateStatus("ログインリンクを送れませんでした");
    return;
  }
  cloudStatus.textContent = "メールを確認";
  updateStatus("メールのログインリンクを開いてください");
});

cloudLogoutButton.addEventListener("click", async () => {
  if (!cloudClient) return;
  await cloudClient.auth.signOut();
});

if (window.PointerEvent) {
  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    characterSwipeStartX = event.clientX;
    characterSwipeStartY = event.clientY;
  }, { passive: true });

  window.addEventListener("pointerup", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    handleCharacterSwipe(event.clientX, event.clientY);
  }, { passive: true });
} else {
  window.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    characterSwipeStartX = touch.clientX;
    characterSwipeStartY = touch.clientY;
  }, { passive: true });

  window.addEventListener("touchend", (event) => {
    if (!event.changedTouches.length) return;
    const touch = event.changedTouches[0];
    characterLastTouchSwipeAt = Date.now();
    handleCharacterSwipe(touch.clientX, touch.clientY);
  }, { passive: true });

  window.addEventListener("mousedown", (event) => {
    if (event.button !== 0 || Date.now() - characterLastTouchSwipeAt < 700) return;
    characterMouseSwipeActive = true;
    characterSwipeStartX = event.clientX;
    characterSwipeStartY = event.clientY;
  });

  window.addEventListener("mouseup", (event) => {
    if (!characterMouseSwipeActive || event.button !== 0) return;
    characterMouseSwipeActive = false;
    handleCharacterSwipe(event.clientX, event.clientY);
  });
}

if (startupScreen) {
  startupScreen.addEventListener("click", () => {
    hideStartupScreen(true);
  });
}

function renderCharacterTabs() {
  characterTabs.replaceChildren();

  characters.forEach((character) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "character-tab";
    button.innerHTML = `<span>${character.name}</span><small>Lv.${getCharacterAffection(character.id)}</small>`;
    button.setAttribute("aria-label", character.name);
    button.setAttribute("aria-pressed", String(character.id === state.activeCharacterId));
    button.addEventListener("click", () => {
      state.activeCharacterId = character.id;
      saveState();
      renderCharacterTabs();
      applyCharacterTheme(true);
      renderBond();
    });
    characterTabs.append(button);
  });
}

function applyCharacterTheme(announce = true) {
  const character = getActiveCharacter();
  characterName.textContent = character.name;
  characterMood.textContent = character.mood;
  characterProfile.textContent = character.profile;
  voiceKicker.textContent = character.voiceLabel;

  if (character.poster) {
    document.documentElement.style.setProperty("--fallback-bg", `url("${character.poster}")`);
  }

  setVideoAsset(document.querySelector(".live-wallpaper"), character);
  setVideoAsset(document.querySelector(".brand-mark video"), character);
  playLiveWallpapers();

  if (announce) {
    const message = getMascotMessage("default");
    setMascotLine(message);
    updateStatus(`${character.name}に切り替えました`);
    if (voiceUnlocked) speakMascot(message, "hello");
  }
  renderGifts();
}

function switchCharacterByOffset(offset) {
  const currentIndex = characters.findIndex((character) => character.id === getActiveCharacter().id);
  const nextIndex = (currentIndex + offset + characters.length) % characters.length;
  state.activeCharacterId = characters[nextIndex].id;
  saveState();
  renderCharacterTabs();
  applyCharacterTheme(true);
  renderBond();
}

function handleCharacterSwipe(endX, endY) {
  const dx = endX - characterSwipeStartX;
  const dy = endY - characterSwipeStartY;
  if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.45) return;
  switchCharacterByOffset(dx < 0 ? 1 : -1);
}

function setVideoAsset(video, character) {
  if (!video) return;
  const source = video.querySelector("source") || document.createElement("source");
  if (!source.parentNode) {
    source.type = "video/mp4";
    video.append(source);
  }

  if (source.getAttribute("src") !== character.video) {
    source.setAttribute("src", character.video);
    video.load();
  }

  if (character.poster) {
    video.setAttribute("poster", character.poster);
  } else {
    video.removeAttribute("poster");
  }
}

function getActiveCharacter() {
  return characters.find((character) => character.id === state.activeCharacterId) || characters[0];
}

function renderGifts() {
  const character = getActiveCharacter();
  state.loginPoints = Math.max(0, Math.round(Number(state.loginPoints) || 0));
  pointBalance.textContent = `${state.loginPoints} pt`;
  giftNote.textContent = `${character.name}にプレゼントできます。毎日・PUSH・腹筋など、各セクション達成ごとに翌日以降10pt確定します。`;
  giftGrid.replaceChildren();

  gifts.forEach((gift) => {
    const effect = calculateGiftEffect(gift, character);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gift-button";
    button.disabled = state.loginPoints < gift.cost || getCharacterAffection(character.id) >= 100;
    button.innerHTML = `
      <span class="gift-copy">
        <strong>${gift.name}</strong>
        <small>${gift.description}</small>
        <small>${effect.label} ${effect.bonusText} / +${effect.totalXp} EXP</small>
      </span>
      <span class="gift-side">
        <span class="gift-icon" aria-hidden="true">${getGiftIcon(gift.icon)}</span>
        <span class="gift-cost">${gift.cost}pt</span>
      </span>
    `;
    button.addEventListener("click", () => {
      giveGift(gift.id);
    });
    giftGrid.append(button);
  });
}

function getGiftIcon(icon) {
  const icons = {
    shell: "◇",
    jelly: "●",
    crystal: "✦",
    bouquet: "✿",
    band: "∞",
    ribbon: "◆",
    music: "♪",
    whistle: "!"
  };
  return icons[icon] || "＋";
}

function giveGift(giftId) {
  const gift = gifts.find((item) => item.id === giftId);
  if (!gift || state.loginPoints < gift.cost) {
    updateStatus("ポイントが足りません");
    return;
  }

  const character = getActiveCharacter();
  if (getCharacterAffection(character.id) >= 100) {
    updateStatus("好感度は最大です");
    return;
  }

  const effect = calculateGiftEffect(gift, character);
  state.loginPoints -= gift.cost;
  const result = addAffectionXp(character.id, effect.totalXp);
  saveState();
  render();
  renderGifts();
  const levelText = result.levelsGained > 0 ? ` Lv.${getCharacterAffection(character.id)}に上がったよ。` : "";
  const levelDialogue = result.levelsGained > 0 ? pickDialogue("support", { eventKey: "level_up" }) : null;
  const message =
    levelDialogue?.text || `${gift.name}を${character.name}にプレゼントしたよ。${effect.label}で+${effect.totalXp} EXP。${levelText}`;
  setMascotLine(message);
  updateStatus("プレゼントしました");
}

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
  renderCharacterTabs();
  renderBond();
  renderGifts();
}

function appendSection(title, items, doneIds) {
  const section = sectionTemplate.content.firstElementChild.cloneNode(true);
  const sectionDoneCount = items.filter((item) => doneIds.has(item.id)).length;
  section.querySelector(".section-title").textContent = title;
  section.querySelector(".section-count").textContent = `${sectionDoneCount}/${items.length}`;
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

function syncActiveDateToToday() {
  const todayKey = getDateKey();
  if (state.activeDateKey === todayKey) return;
  setActiveDate(todayKey);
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
  const affection = clampAffection(getActiveAffection());
  const progress = getLevelProgress(getActiveCharacter().id);
  const stage = getBondStage(affection);
  const expression = getMascotExpression(affection);
  setActiveAffection(affection);

  bondTitle.textContent = `好感度 Lv.${affection}`;
  bondStage.textContent = stage;
  bondFill.style.width = `${progress.percent}%`;
  bondXp.textContent =
    affection >= 100 ? "EXP MAX" : `EXP ${progress.xp} / ${progress.required}（次のLvまで ${progress.remaining}）`;
  bondNote.textContent = getBondNote(affection);
  brandMark.classList.remove("is-shy", "is-happy", "is-love");
  brandMark.classList.add(expression.className);
}

function adjustAffection(dateKey, awardKey, amount) {
  const character = getActiveCharacter();
  const awards = getCharacterAwards(character.id);
  const key = `${dateKey}:${awardKey}`;

  if (amount > 0) {
    if (awards[key]) return;
    const xp = calculateTrainingXp(amount, character);
    awards[key] = { xp };
    addAffectionXp(character.id, xp);
    return;
  }

  if (amount < 0) {
    if (!awards[key]) return;
    const xp = typeof awards[key] === "object" ? awards[key].xp : calculateTrainingXp(Math.abs(amount), character);
    delete awards[key];
    removeAffectionXp(character.id, xp);
  }
}

function applyAffectionVersion() {
  if (state.affectionVersion === defaultState.affectionVersion) return;

  state.affection = clampAffection(state.affection);
  if (state.affectionByCharacter) {
    Object.keys(state.affectionByCharacter).forEach((characterId) => {
      state.affectionByCharacter[characterId] = clampAffection(state.affectionByCharacter[characterId]);
    });
  }
  if (state.affectionXpByCharacter) {
    Object.keys(state.affectionXpByCharacter).forEach((characterId) => {
      state.affectionXpByCharacter[characterId] = Math.max(
        0,
        Math.round(Number(state.affectionXpByCharacter[characterId]) || 0)
      );
    });
  }
  state.affectionVersion = defaultState.affectionVersion;
  state.lastVisitDate = getDateKey();
  saveState();
}

function ensureCharacterAffectionState() {
  state.activeCharacterId = getActiveCharacter().id;
  state.affectionByCharacter = state.affectionByCharacter || {};
  state.affectionXpByCharacter = state.affectionXpByCharacter || {};
  state.affectionAwardsByCharacter = state.affectionAwardsByCharacter || {};
  state.lastVisitByCharacter = state.lastVisitByCharacter || {};

  characters.forEach((character) => {
    if (state.affectionByCharacter[character.id] === undefined) {
      state.affectionByCharacter[character.id] = character.id === "sin" ? clampAffection(state.affection) : 1;
    } else {
      state.affectionByCharacter[character.id] = clampAffection(state.affectionByCharacter[character.id]);
    }

    if (state.affectionXpByCharacter[character.id] === undefined) {
      state.affectionXpByCharacter[character.id] = 0;
    } else {
      state.affectionXpByCharacter[character.id] = Math.max(
        0,
        Math.round(Number(state.affectionXpByCharacter[character.id]) || 0)
      );
    }

    if (!state.affectionAwardsByCharacter[character.id]) {
      state.affectionAwardsByCharacter[character.id] =
        character.id === "sin" && state.affectionAwards ? { ...state.affectionAwards } : {};
    }

    if (!state.lastVisitByCharacter[character.id]) {
      state.lastVisitByCharacter[character.id] = state.lastVisitDate || getDateKey();
    }
  });

  state.affection = getActiveAffection();
}

function getActiveAffection() {
  return getCharacterAffection(getActiveCharacter().id);
}

function setActiveAffection(value) {
  setCharacterAffection(getActiveCharacter().id, value);
}

function getCharacterAffection(characterId) {
  state.affectionByCharacter = state.affectionByCharacter || {};
  return clampAffection(state.affectionByCharacter[characterId] ?? 1);
}

function setCharacterAffection(characterId, value) {
  state.affectionByCharacter = state.affectionByCharacter || {};
  state.affectionByCharacter[characterId] = clampAffection(value);
  if (state.affectionByCharacter[characterId] >= 100) {
    state.affectionXpByCharacter = state.affectionXpByCharacter || {};
    state.affectionXpByCharacter[characterId] = 0;
  }
  if (characterId === getActiveCharacter().id) {
    state.affection = state.affectionByCharacter[characterId];
  }
}

function getCharacterXp(characterId) {
  state.affectionXpByCharacter = state.affectionXpByCharacter || {};
  return Math.max(0, Math.round(Number(state.affectionXpByCharacter[characterId]) || 0));
}

function setCharacterXp(characterId, value) {
  state.affectionXpByCharacter = state.affectionXpByCharacter || {};
  state.affectionXpByCharacter[characterId] = Math.max(0, Math.round(Number(value) || 0));
}

function getCharacterAwards(characterId) {
  state.affectionAwardsByCharacter = state.affectionAwardsByCharacter || {};
  state.affectionAwardsByCharacter[characterId] = state.affectionAwardsByCharacter[characterId] || {};
  return state.affectionAwardsByCharacter[characterId];
}

function applyAffectionDrift() {
  ensureCharacterAffectionState();
  state.fullCompletionAwards = state.fullCompletionAwards || {};

  const todayKey = getDateKey();
  characters.forEach((character) => {
    const lastVisitDate = state.lastVisitByCharacter[character.id] || todayKey;
    const awayDays = diffDateKeys(lastVisitDate, todayKey);

    if (getCharacterAffection(character.id) >= 100) {
      state.lastVisitByCharacter[character.id] = todayKey;
      return;
    }

    if (awayDays > 0) {
      const noLoginPenalty = getAbsencePenalty(awayDays);
      const unfinishedPenalty = awayDays >= 2 && !isDateFullyComplete(lastVisitDate) ? 1 : 0;
      setCharacterAffection(
        character.id,
        getCharacterAffection(character.id) - noLoginPenalty - unfinishedPenalty
      );
    }

    state.lastVisitByCharacter[character.id] = todayKey;
  });
  state.lastVisitDate = todayKey;
  state.affection = getActiveAffection();
  saveState();
}

function getAbsencePenalty(awayDays) {
  const missedDays = Math.max(awayDays - 1, 0);
  if (missedDays <= 1) return 0;
  if (missedDays <= 3) return 1;
  if (missedDays <= 7) return 2;
  if (missedDays <= 14) return 3;
  return 5;
}

function settleDailyPointAwards() {
  const todayKey = getDateKey();
  state.loginPoints = Math.max(0, Math.round(Number(state.loginPoints) || 0));
  state.dailyPointAwards = state.dailyPointAwards || {};
  state.sectionPointAwards = state.sectionPointAwards || {};
  let dailyAwardedCount = 0;
  let sectionAwardedCount = 0;

  Object.keys(state.doneByDate || {}).forEach((dateKey) => {
    if (dateKey >= todayKey) return;

    if (!state.dailyPointAwards[dateKey] && isDailyItemsComplete(dateKey)) {
      state.dailyPointAwards[dateKey] = true;
      state.loginPoints += 10;
      dailyAwardedCount += 1;
    }

    getCompletedTrainingSectionKeys(dateKey).forEach((sectionKey) => {
      const awardKey = `${dateKey}:${sectionKey}`;
      if (state.sectionPointAwards[awardKey]) return;
      state.sectionPointAwards[awardKey] = true;
      state.loginPoints += 10;
      sectionAwardedCount += 1;
    });
  });

  const totalAwardedPoints = (dailyAwardedCount + sectionAwardedCount) * 10;
  if (totalAwardedPoints > 0) {
    saveState();
    window.setTimeout(() => {
      setMascotLine(`昨日までの達成分で${totalAwardedPoints}pt確定したよ。プレゼントに使えるね。`);
      updateStatus(`${totalAwardedPoints}pt 獲得しました`);
      renderGifts();
    }, 600);
  }
}

function isDailyItemsComplete(dateKey) {
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  return dailyItems.every((item) => doneIds.has(item.id));
}

function getCompletedTrainingSectionKeys(dateKey) {
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  const completedKeys = [];

  trainingDays.forEach((day) => {
    getSections(day).forEach((section, sectionIndex) => {
      const items = normalizeItems(section.items);
      if (items.length > 0 && items.every((item) => doneIds.has(item.id))) {
        completedKeys.push(`${day.id}:${sectionIndex}`);
      }
    });
  });

  return completedKeys;
}

function migrateSectionPointAwards() {
  if ((state.sectionPointAwardsVersion || 0) >= 1) return;

  state.sectionPointAwards = state.sectionPointAwards || {};
  state.trainingPointAwards = state.trainingPointAwards || {};

  Object.entries(state.trainingPointAwards).forEach(([dateKey, wasAwarded]) => {
    if (!wasAwarded) return;
    getCompletedTrainingSectionKeys(dateKey).forEach((sectionKey) => {
      state.sectionPointAwards[`${dateKey}:${sectionKey}`] = true;
    });
  });

  state.sectionPointAwardsVersion = 1;
  saveState();
}

function restoreProgressForVersion48() {
  if ((state.progressRecoveryVersion || 0) >= 1) return;

  const sinLevel = 33;
  setCharacterAffection("sin", sinLevel);
  setCharacterXp("sin", 63);
  setCharacterAffection("mermaid", 1);
  setCharacterXp("mermaid", 0);
  setCharacterAffection("lilian", 1);
  setCharacterXp("lilian", 0);

  const todayKey = getDateKey();
  state.lastVisitByCharacter = state.lastVisitByCharacter || {};
  characters.forEach((character) => {
    state.lastVisitByCharacter[character.id] = todayKey;
  });
  state.affection = getActiveAffection();
  state.progressRecoveryVersion = 1;
  saveState();
}

function calculateTrainingXp(amount, character) {
  const baseXp = amount >= 8 ? 1150 : Math.abs(amount) * 140;
  return Math.max(1, Math.round(baseXp * character.trainingRate));
}

function calculateGiftXp(gift, character) {
  return calculateGiftEffect(gift, character).totalXp;
}

function calculateGiftEffect(gift, character) {
  const fit = gift.fit[character.id] || 1;
  const baseXp = Math.max(1, Math.round(gift.xp * character.giftRate));
  const bonusXp = Math.round(baseXp * (fit - 1));
  const totalXp = Math.max(1, baseXp + bonusXp);
  const label = getGiftAffinityLabel(fit);
  const bonusText = bonusXp > 0 ? `ボーナス +${bonusXp}` : bonusXp < 0 ? `相性減少 ${bonusXp}` : "ボーナスなし";

  return { baseXp, bonusXp, totalXp, fit, label, bonusText };
}

function getGiftAffinityLabel(fit) {
  if (fit >= 1.25) return "相性◎";
  if (fit >= 1.08) return "相性○";
  if (fit >= 0.96) return "相性ふつう";
  if (fit >= 0.86) return "相性△";
  return "相性×";
}

function requiredXpForLevel(level, characterId) {
  if (level >= 100) return 0;

  const character = characters.find((item) => item.id === characterId) || characters[0];
  const curve = character.levelCurve || 1;
  return Math.round((26 + Math.pow(level, 1.72) * 2.6) * curve);
}

function getLevelProgress(characterId) {
  const level = getCharacterAffection(characterId);
  const required = requiredXpForLevel(level, characterId);
  const xp = level >= 100 ? 0 : Math.min(getCharacterXp(characterId), required);
  const percent = level >= 100 ? 100 : Math.round((xp / required) * 100);

  return {
    level,
    xp,
    required,
    remaining: Math.max(required - xp, 0),
    percent
  };
}

function addAffectionXp(characterId, xpAmount) {
  let level = getCharacterAffection(characterId);
  let xp = getCharacterXp(characterId) + Math.max(0, Math.round(Number(xpAmount) || 0));
  let levelsGained = 0;

  while (level < 100) {
    const required = requiredXpForLevel(level, characterId);
    if (xp < required) break;
    xp -= required;
    level += 1;
    levelsGained += 1;
  }

  if (level >= 100) xp = 0;
  setCharacterAffection(characterId, level);
  setCharacterXp(characterId, xp);
  return { level, xp, levelsGained };
}

function removeAffectionXp(characterId, xpAmount) {
  let level = getCharacterAffection(characterId);
  let xp = getCharacterXp(characterId);
  let remaining = Math.max(0, Math.round(Number(xpAmount) || 0));

  while (remaining > xp && level > 1) {
    remaining -= xp;
    level -= 1;
    xp = requiredXpForLevel(level, characterId);
  }

  xp = Math.max(0, xp - remaining);
  setCharacterAffection(characterId, level);
  setCharacterXp(characterId, xp);
}

function isDateFullyComplete(dateKey) {
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  const items = getCurrentItems(getActiveDay());
  return items.length > 0 && items.every((item) => doneIds.has(item.id));
}

function getBondStage(affection) {
  const dialogue = pickDialogue("login", { eventKey: "" });
  if (dialogue?.stage) return dialogue.stage;
  return getStageValue(getActiveCharacter().stages, affection);
}

function getBondNote(affection) {
  const dialogue = pickDialogue("login", { eventKey: "" });
  if (dialogue?.relationship) return dialogue.relationship;
  return getStageValue(getActiveCharacter().notes, affection);
}

function getMascotExpression(affection) {
  const className = affection >= 75 ? "is-love" : affection >= 55 ? "is-happy" : "is-shy";
  return { className };
}

function getStageValue(values, affection) {
  if (affection >= 90) return values[5];
  if (affection >= 75) return values[4];
  if (affection >= 55) return values[3];
  if (affection >= 30) return values[2];
  if (affection >= 15) return values[1];
  return values[0];
}

function clampAffection(value) {
  return Math.max(1, Math.min(100, Math.round(Number(value) || 1)));
}

function updateStreak(dateKey) {
  if (state.lastCompletionDate === dateKey) return;

  const yesterday = parseDateKey(dateKey);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getDateKey(yesterday);
  state.streak = state.lastCompletionDate === yesterdayKey ? state.streak + 1 : 1;
  state.lastCompletionDate = dateKey;
}

async function scheduleReminder() {
  window.clearTimeout(reminderTimer);
  const [hours, minutes] = state.reminderTime.split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return;

  const target = getNextReminderTarget(hours, minutes);
  await scheduleNativeReminder(hours, minutes);
  scheduleBackgroundReminder(target);

  reminderTimer = window.setTimeout(() => {
    const currentItems = getCurrentItems(getActiveDay());
    const doneIds = new Set(state.doneByDate[getSelectedDateKey()] || []);
    const remaining = currentItems.filter((item) => !doneIds.has(item.id)).length;
    if (remaining > 0) {
      const message = getMascotMessage("reminder");
      sendReminder(message);
      if (voiceUnlocked) speakMascot(message, "reminder");
    }
    scheduleReminder();
  }, target.getTime() - Date.now());
}

function getNextReminderTarget(hours, minutes) {
  const target = new Date();
  target.setHours(hours, minutes, 0, 0);

  if (target <= new Date()) {
    target.setDate(target.getDate() + 1);
  }

  return target;
}

async function scheduleBackgroundReminder(target) {
  if (isNativeApp()) return;
  if (!("serviceWorker" in navigator) || !("Notification" in window)) return;
  if (Notification.permission !== "granted") return;

  try {
    const registration = await navigator.serviceWorker.ready;
    const controller = navigator.serviceWorker.controller || registration.active;
    if (!controller) return;
    controller.postMessage({
      type: "SCHEDULE_REMINDER",
      reminderAt: target.getTime(),
      reminderTime: state.reminderTime,
      title: "RepMinder",
      body: "筋トレメニューの時間です。今日の残りを確認しよ。",
      icon: "./icons/app-icon-v36-192.png",
      badge: "./icons/app-icon-v36-180.png"
    });
  } catch {}
}

async function scheduleNativeReminder(hours, minutes) {
  const localNotifications = getLocalNotificationsPlugin();
  if (!localNotifications) return false;

  const permission = await requestNativeNotificationPermission();
  if (permission !== "granted") return false;

  try {
    await localNotifications.cancel({ notifications: [{ id: 1001 }] });
  } catch {}

  try {
    await localNotifications.schedule({
      notifications: [
        {
          id: 1001,
          title: "RepMinder",
          body: "筋トレメニューの時間です。今日の残りを確認しよ。",
          schedule: {
            on: { hour: hours, minute: minutes },
            repeats: true,
            every: "day",
            allowWhileIdle: true
          },
          sound: "default",
          iconColor: "#8df4ff"
        }
      ]
    });
    return true;
  } catch {
    return false;
  }
}

function sendReminder(message) {
  setMascotLine(message);

  if ("Notification" in window && Notification.permission === "granted") {
    showAppNotification("RepMinder", {
      body: message,
      tag: "repminder-reminder",
      renotify: true
    }).then((shown) => {
      if (!shown) updateStatus(message);
    });
    return;
  }

  updateStatus(message);
}

async function requestNotificationPermission() {
  const nativePermission = await requestNativeNotificationPermission();
  if (nativePermission) return nativePermission;

  if (!("Notification" in window)) return "unsupported";
  if (Notification.permission !== "default") return Notification.permission;
  return Notification.requestPermission();
}

async function showAppNotification(title, options = {}) {
  const localNotifications = getLocalNotificationsPlugin();
  if (localNotifications) {
    const permission = await requestNativeNotificationPermission();
    if (permission !== "granted") return false;

    try {
      await localNotifications.schedule({
        notifications: [
          {
            id: Date.now() % 2147483647,
            title,
            body: options.body || "",
            schedule: { at: new Date(Date.now() + 1000), allowWhileIdle: true },
            sound: "default",
            iconColor: "#8df4ff"
          }
        ]
      });
      return true;
    } catch {
      return false;
    }
  }

  const notificationOptions = {
    icon: "./icons/app-icon-v36-192.png",
    badge: "./icons/app-icon-v36-180.png",
    ...options
  };

  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification(title, notificationOptions);
      return true;
    } catch {}
  }

  try {
    new Notification(title, notificationOptions);
    return true;
  } catch {
    return false;
  }
}

function isNativeApp() {
  return Boolean(window.Capacitor?.isNativePlatform?.());
}

function getLocalNotificationsPlugin() {
  return window.Capacitor?.Plugins?.LocalNotifications || null;
}

async function requestNativeNotificationPermission() {
  const localNotifications = getLocalNotificationsPlugin();
  if (!localNotifications) return "";

  try {
    const current = await localNotifications.checkPermissions();
    if (current.display === "granted") return "granted";
    const requested = await localNotifications.requestPermissions();
    return requested.display === "granted" ? "granted" : "denied";
  } catch {
    return "denied";
  }
}

function updateStatus(message) {
  statusPill.textContent = message;
  window.setTimeout(() => {
    statusPill.textContent = "今日のメニュー";
  }, 3600);
}

function hideStartupScreen(force = false) {
  if (!startupScreen) return;
  window.setTimeout(() => {
    startupScreen.classList.add("is-hidden");
    startupScreen.setAttribute("aria-hidden", "true");
  }, force ? 0 : 5000);
}

function loadState() {
  try {
    const savedState = JSON.parse(localStorage.getItem(storageKey)) || {};
    const nextState = { ...defaultState, ...savedState };

    if (savedState.affectionVersion !== defaultState.affectionVersion) {
      nextState.affection = Math.max(1, Math.round(Number(savedState.affection) || 1));
      nextState.affectionVersion = defaultState.affectionVersion;
      nextState.lastVisitDate = getDateKey();

      if (savedState.affectionByCharacter) {
        nextState.affectionByCharacter = { ...savedState.affectionByCharacter };
        Object.keys(nextState.affectionByCharacter).forEach((characterId) => {
          nextState.affectionByCharacter[characterId] = Math.max(
            1,
            Math.round(Number(nextState.affectionByCharacter[characterId]) || 1)
          );
        });
      }

      if (savedState.affectionXpByCharacter) {
        nextState.affectionXpByCharacter = { ...savedState.affectionXpByCharacter };
        Object.keys(nextState.affectionXpByCharacter).forEach((characterId) => {
          nextState.affectionXpByCharacter[characterId] = Math.max(
            0,
            Math.round(Number(nextState.affectionXpByCharacter[characterId]) || 0)
          );
        });
      }
    }

    return nextState;
  } catch {
    return defaultState;
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
  if (!isApplyingCloudState) queueCloudSave();
}

async function initCloudSync() {
  if (!window.supabase?.createClient) {
    cloudStatus.textContent = "接続エラー";
    return;
  }

  cloudClient = window.supabase.createClient(supabaseUrl, supabasePublishableKey);
  cloudClient.auth.onAuthStateChange((_event, session) => {
    window.setTimeout(() => handleCloudSession(session), 0);
  });

  const { data } = await cloudClient.auth.getSession();
  await handleCloudSession(data.session);
}

async function handleCloudSession(session) {
  const nextUser = session?.user || null;
  if (!nextUser) {
    cloudUser = null;
    cloudStatus.textContent = "未ログイン";
    cloudLogin.hidden = false;
    cloudLogoutButton.hidden = true;
    return;
  }

  const isSameUser = cloudUser?.id === nextUser.id;
  cloudUser = nextUser;
  cloudStatus.textContent = "同期中";
  cloudLogin.hidden = true;
  cloudLogoutButton.hidden = false;
  if (!isSameUser) await pullCloudState();
}

async function pullCloudState() {
  if (!cloudClient || !cloudUser) return;

  const { data, error } = await cloudClient
    .from("repminder_states")
    .select("state, updated_at")
    .eq("user_id", cloudUser.id)
    .maybeSingle();

  if (error) {
    cloudStatus.textContent = "同期エラー";
    return;
  }

  if (!data?.state) {
    await saveCloudState();
    cloudStatus.textContent = "同期済み";
    return;
  }

  isApplyingCloudState = true;
  state = { ...defaultState, ...data.state, activeDateKey: getDateKey() };
  applyAffectionVersion();
  ensureCharacterAffectionState();
  restoreProgressForVersion48();
  migrateSectionPointAwards();
  localStorage.setItem(storageKey, JSON.stringify(state));
  reminderTime.value = state.reminderTime;
  calendarDate.value = state.activeDateKey;
  renderCharacterTabs();
  applyCharacterTheme(false);
  renderDayTabs();
  render();
  isApplyingCloudState = false;
  cloudStatus.textContent = "同期済み";
  updateStatus("クラウドから進捗を復元しました");
}

function queueCloudSave() {
  if (!cloudClient || !cloudUser) return;
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = window.setTimeout(saveCloudState, 700);
}

async function saveCloudState() {
  if (!cloudClient || !cloudUser) return;
  cloudStatus.textContent = "同期中";
  const { error } = await cloudClient.from("repminder_states").upsert({
    user_id: cloudUser.id,
    state,
    updated_at: new Date().toISOString()
  });
  cloudStatus.textContent = error ? "同期エラー" : "同期済み";
}

function initLiveWallpaper() {
  playLiveWallpapers();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) playLiveWallpapers();
  });
  document.addEventListener("pointerdown", playLiveWallpapers, { once: true });
}

function playLiveWallpapers() {
  document.querySelectorAll(".live-wallpaper, .brand-mark video").forEach((video) => {
    video.play().catch(() => {});
  });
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

function loadDialoguePack() {
  fetch("./assets/dialogue-pack.json")
    .then((response) => (response.ok ? response.json() : null))
    .then((pack) => {
      if (!pack || !pack.characters) return;
      dialoguePack = pack;
      renderBond();
      setMascotLine(getMascotMessage("login"));
    })
    .catch(() => {});
}

function pickDialogue(context = "login", options = {}) {
  if (!dialoguePack) return null;

  const characterName = getDialogueCharacterName(getActiveCharacter().id);
  const characterNode = dialoguePack.characters[characterName];
  if (!characterNode) return null;

  const score = clampDialogueScore(getActiveAffection());
  const affinityNode = characterNode.affinity_lines[String(score)] || characterNode.affinity_lines["1"];
  if (!affinityNode) return null;

  const eventKey = options.eventKey || getCurrentEventKey();
  const seasonKey = options.seasonKey || getCurrentSeasonKey();
  let candidates = null;

  if (eventKey && characterNode.special_lines?.[eventKey]?.[affinityNode.stage_key]) {
    candidates = characterNode.special_lines[eventKey][affinityNode.stage_key].lines;
  } else if (seasonKey && characterNode.special_lines?.[seasonKey]?.[affinityNode.stage_key]) {
    candidates = characterNode.special_lines[seasonKey][affinityNode.stage_key].lines;
  } else {
    candidates = affinityNode.lines_by_context?.[context] || affinityNode.lines_by_context?.login;
  }

  if (!candidates || candidates.length === 0) return null;
  const index = Math.floor(Math.random() * candidates.length);
  const text = candidates[index];
  const audioSrc =
    eventKey && characterNode.special_lines?.[eventKey]?.[affinityNode.stage_key]
      ? getDialogueAudioSrc(characterName, "special", { specialKey: eventKey, stageKey: affinityNode.stage_key, index })
      : seasonKey && characterNode.special_lines?.[seasonKey]?.[affinityNode.stage_key]
        ? getDialogueAudioSrc(characterName, "special", { specialKey: seasonKey, stageKey: affinityNode.stage_key, index })
        : getDialogueAudioSrc(characterName, "normal", { score, context, index });

  return {
    character: characterName,
    score,
    stage: affinityNode.stage_name,
    stageKey: affinityNode.stage_key,
    expression: affinityNode.expression,
    relationship: affinityNode.relationship,
    audioSrc,
    text
  };
}

function getDialogueCharacterName(characterId) {
  if (characterId === "mermaid") return "マーメイド";
  if (characterId === "lilian") return "リリアン";
  return "SIN";
}

function getDialogueAudioSrc(characterName, type, options) {
  const characterId =
    characterName === "マーメイド" ? "mermaid" : characterName === "リリアン" ? "lilian" : "sin";

  if (type === "special") {
    return `./assets/dialogue-voices/${characterId}/s-${options.specialKey}-${options.stageKey}-${options.index}.m4a`;
  }

  return `./assets/dialogue-voices/${characterId}/a-${options.score}-${options.context}-${options.index}.m4a`;
}

function clampDialogueScore(value) {
  return Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
}

function getDialogueContext(type) {
  if (type === "tap") return "tap";
  if (type === "done" || type === "complete" || type === "reminder" || type === "day") return "support";
  if (type === "idle") return "idle";
  return "login";
}

function getCurrentSeasonKey(date = new Date()) {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

function getCurrentEventKey(date = new Date()) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (month === 1 && day <= 3) return "new_year";
  if (month === 2 && day === 14) return "valentine";
  if (month === 3 && day === 14) return "white_day";
  if (month === 10 && day === 31) return "halloween";
  if (month === 12 && day === 25) return "christmas";
  return "";
}

function getMascotMessage(type) {
  const dialogue = pickDialogue(getDialogueContext(type), {
    eventKey: type === "level_up" ? "level_up" : ""
  });
  if (dialogue) {
    lastDialogueAudioSrc = dialogue.audioSrc;
    return dialogue.text;
  }

  lastDialogueAudioSrc = "";

  const day = getActiveDay();
  const dateKey = getSelectedDateKey();
  const currentItems = getCurrentItems(day);
  const doneIds = new Set(state.doneByDate[dateKey] || []);
  const remaining = currentItems.filter((item) => !doneIds.has(item.id)).length;
  const character = getActiveCharacter();

  if (character.id === "mermaid") {
    if (type === "hello") {
      return `……おかえりなさい。${day.label}、そっと一緒に進も。残り${remaining}個だよ。`;
    }

    if (type === "day") {
      return `${day.label}は${day.title}だね。焦らなくていいから、ゆっくり進も。`;
    }

    if (type === "done") {
      return `うん……できたね。あと${remaining}個。少しずつ、あなたのこと見直してるよ。`;
    }

    if (type === "complete") {
      return "全部できたんだ……すごい。今日は、少しだけ近くにいてもいい？";
    }

    if (type === "reminder") {
      return `まだ${remaining}個残ってるみたい。無理しないで、でも一緒に進も。`;
    }

    return `……おかえりなさい。今日も、そっと一緒にがんばろうね。`;
  }

  if (character.id === "lilian") {
    if (type === "hello") {
      return `おかえり！${day.label}、今日はちょっと距離置きつつだけど応援するよ。残り${remaining}個！`;
    }

    if (type === "day") {
      return `${day.label}は${day.title}！まずは別々にスタート、調子が出たら一緒にいこ！`;
    }

    if (type === "done") {
      return `よし、できた！あと${remaining}個。その一個、ちゃんと見てたからね！`;
    }

    if (type === "complete") {
      return "全部クリア！すごいじゃん！ねえ、次はもっと近くで一緒にやろ！";
    }

    if (type === "reminder") {
      return `まだ${remaining}個残ってるよ！焦らなくていいけど、ここから一緒に動こ！`;
    }

    return "おかえり！今日も元気にいこ。まだ距離はあるけど、応援は全力だから！";
  }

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

  if (type === "reminder") {
    return `${day.label}の筋トレが${remaining}件残っています。`;
  }

  return `今日も一緒にやろ。まずは${day.label}から、ゆっくりで大丈夫。`;
}

function setMascotLine(message) {
  mascotLine.textContent = message;
  setEmotionChip(detectEmotion(message));
}

function setEmotionChip(emotion) {
  if (!emotionChip) return;
  emotionChip.textContent = emotion;
  emotionChip.dataset.emotion = emotion;
}

function detectEmotion(message) {
  const text = String(message || "");

  if (/大好き|愛|相棒|隣にいる|そばにいます|抱きしめ|独り占め|守りたく|味方|特別/.test(text)) {
    return "愛情";
  }

  if (/照れ|恥ず|顔を見る|心の中|触れられる|近くにいて|近い距離/.test(text)) {
    return "恥ずかしい";
  }

  if (/驚|えっ|おっ|まさか|急に|びっくり|意外/.test(text)) {
    return "驚き";
  }

  if (/怒|騒がしい|雑|離れて|拒絶|許可しない|異議は認めません|警戒/.test(text)) {
    return "怒り";
  }

  if (/悲|泣|寂|しんみり|遠い|怖|伏せ|乱れて|冷却中/.test(text)) {
    return "悲しみ";
  }

  if (/楽しい|楽しく|わくわく|元気|燃えて|気合い|勝利|テンポ|スタート|いける/.test(text)) {
    return "楽しみ";
  }

  if (/嬉|よかった|できた|いい感じ|すごい|褒め|クリア|完了|明るく|まぶしい|大丈夫/.test(text)) {
    return "嬉しい";
  }

  return "楽しみ";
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
  const speech = getActiveCharacter().speech || {};
  utterance.lang = "ja-JP";
  utterance.pitch = speech.pitch || 1.32;
  utterance.rate = speech.rate || 0.92;
  utterance.volume = 0.95;
  utterance.voice = getCuteJapaneseVoice();

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function getMascotAudioSrc(voiceKey) {
  if (lastDialogueAudioSrc) return lastDialogueAudioSrc;

  const character = getActiveCharacter();
  const baseVoiceKey = voiceKey && voiceKey.startsWith("day-") ? "hello" : voiceKey;
  const sinAudioMap = {
    hello: "./assets/voice-hello.m4a",
    tap: "./assets/voice-tap.m4a",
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

  if (!character.audioPrefix) {
    return sinAudioMap[voiceKey] || sinAudioMap.hello;
  }

  const characterAudioMap = {
    hello: `./assets/voice-${character.audioPrefix}-hello.m4a`,
    tap: `./assets/voice-${character.audioPrefix}-tap.m4a`,
    done: `./assets/voice-${character.audioPrefix}-done.m4a`,
    complete: `./assets/voice-${character.audioPrefix}-complete.m4a`,
    reminder: `./assets/voice-${character.audioPrefix}-reminder.m4a`
  };
  return characterAudioMap[baseVoiceKey] || characterAudioMap.hello;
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
    navigator.serviceWorker.register("./sw.js").then((registration) => {
      registration.update().catch(() => {});
      return navigator.serviceWorker.ready;
    }).then(() => {
      scheduleReminder();
    }).catch(() => {});

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      scheduleReminder();
    });
  }
}
