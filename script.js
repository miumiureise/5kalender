const LANG_KEY = "calendar-rings-language";
const SUPPORTED_LANGS = ["ja", "de"];
const copy = {
  ja: {
    pageLang: "ja",
    documentTitle: "暦環 - Calendar Rings",
    appHeaderAria: "アプリのヘッダー",
    dateControlsAria: "日付操作",
    calendarsAria: "暦一覧",
    languageAria: "言語",
    languageLabel: "言語",
    langJapanese: "日本語",
    langGerman: "Deutsch",
    kicker: "五つの暦を眺める",
    title: "暦環",
    currentView: "表示中の日時",
    prevDay: "前日",
    nextDay: "翌日",
    today: "今日に戻る",
    prevDayAria: "前日に移動",
    nextDayAria: "翌日に移動",
    tapPromptTitle: "暦をタップ",
    tapPromptText: "それぞれの暦の簡単な説明をここに表示します。",
    todayLabel: "今日",
    yesterdayLabel: "昨日",
    tomorrowLabel: "明日",
    daysBefore: "{count}日前",
    daysAfter: "{count}日後",
    leapMonth: "閏月",
    chineseYear: "年",
    chineseMonth: "月",
    chineseDay: "日",
    chineseWeekday: "曜日",
    errors: {
      generic: "このブラウザでは表示できません",
      chinese: "このブラウザでは中国暦を表示できません"
    },
    calendars: {
      gregory: {
        name: "西暦",
        badge: "CE",
        description: "現在もっとも広く使われている太陽暦です。このアプリでは同じ一日を眺める基準の暦として表示します。"
      },
      holocene: {
        name: "ホロシーン暦",
        badge: "HE",
        description: "西暦年に10000を加える教育的な年代表現です。人類史を長い時間軸で眺めるための遊び心ある見方です。"
      },
      buddhist: {
        name: "仏暦",
        badge: "BE",
        description: "仏教文化圏で使われる年代表現です。ここではブラウザのIntl.DateTimeFormatが対応する範囲で表示します。"
      },
      hebrew: {
        name: "ヘブライ暦",
        badge: "AM",
        description: "ユダヤ教の伝統で用いられる太陰太陽暦です。月名や年の表示はブラウザの標準機能に委ねています。"
      },
      chinese: {
        name: "中国暦",
        badge: "Luni",
        description: "中国暦は太陰太陽暦で、旧正月などの日付を眺める参考になります。Tếtは通常、中国暦の正月と同日ですが、時差や暦計算の違いにより、まれに異なる場合があります。"
      }
    }
  },
  de: {
    pageLang: "de",
    documentTitle: "Kalenderringe - Calendar Rings",
    appHeaderAria: "App-Kopfbereich",
    dateControlsAria: "Datumssteuerung",
    calendarsAria: "Kalenderliste",
    languageAria: "Sprache",
    languageLabel: "Sprache",
    langJapanese: "日本語",
    langGerman: "Deutsch",
    kicker: "Fünf Kalender auf einen Blick",
    title: "Kalenderringe",
    currentView: "Angezeigte Zeit",
    prevDay: "Vorheriger Tag",
    nextDay: "Nächster Tag",
    today: "Zu heute zurückkehren",
    prevDayAria: "Zum vorherigen Tag wechseln",
    nextDayAria: "Zum nächsten Tag wechseln",
    tapPromptTitle: "Kalender antippen",
    tapPromptText: "Hier erscheint eine kurze Beschreibung des gewählten Kalenders.",
    todayLabel: "Heute",
    yesterdayLabel: "Gestern",
    tomorrowLabel: "Morgen",
    daysBefore: "vor {count} Tagen",
    daysAfter: "in {count} Tagen",
    leapMonth: "Schaltmonat",
    chineseYear: "Jahr",
    chineseMonth: "Monat",
    chineseDay: "Tag",
    chineseWeekday: "Wochentag",
    errors: {
      generic: "Dieser Kalender kann in diesem Browser nicht angezeigt werden",
      chinese: "Der chinesische Kalender kann in diesem Browser nicht angezeigt werden"
    },
    calendars: {
      gregory: {
        name: "Gregorianischer Kalender",
        badge: "CE",
        description: "Der heute weltweit verbreitete Sonnenkalender. In dieser App dient er als ruhiger Bezugspunkt für denselben Tag."
      },
      holocene: {
        name: "Holozän-Kalender",
        badge: "HE",
        description: "Eine didaktische Jahreszählung, die zur gregorianischen Jahreszahl 10000 addiert. Sie stellt Menschheitsgeschichte in einen längeren Rahmen."
      },
      buddhist: {
        name: "Buddhistischer Kalender",
        badge: "BE",
        description: "Eine Jahreszählung, die in mehreren buddhistisch geprägten Regionen verwendet wird. Die Anzeige nutzt Intl.DateTimeFormat, soweit der Browser sie unterstützt."
      },
      hebrew: {
        name: "Hebräischer Kalender",
        badge: "AM",
        description: "Ein lunisolarer Kalender aus der jüdischen Tradition. Monatsnamen und Jahresangaben kommen hier aus den Standardfunktionen des Browsers."
      },
      chinese: {
        name: "Chinesischer Kalender",
        badge: "Luni",
        description: "Der chinesische Kalender ist lunisolar und kann als Orientierung für das Datum des Mondneujahrs dienen. Tết fällt normalerweise auf dasselbe Datum wie das chinesische Neujahr. In seltenen Jahren kann das Datum wegen unterschiedlicher Zeitzonen und Berechnungen abweichen."
      }
    }
  }
};

const calendarOrder = ["gregory", "holocene", "buddhist", "hebrew", "chinese"];
let language = loadLanguage();
let dayOffset = 0;
let selectedCalendar = null;

const elements = {
  mainTime: document.querySelector("#mainTime"),
  relativeLabel: document.querySelector("#relativeLabel"),
  calendarGrid: document.querySelector("#calendarGrid"),
  descriptionTitle: document.querySelector("#descriptionTitle"),
  descriptionText: document.querySelector("#descriptionText"),
  prevDay: document.querySelector("#prevDay"),
  nextDay: document.querySelector("#nextDay"),
  todayButton: document.querySelector("#todayButton"),
  langButtons: document.querySelectorAll(".lang-button")
};

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    return "ja";
  }
  return "ja";
}

function saveLanguage(nextLanguage) {
  try {
    localStorage.setItem(LANG_KEY, nextLanguage);
  } catch {
    // Private browsing or storage restrictions should not break the toy.
  }
}

function translate(key, lang = language) {
  const selected = copy[lang] || copy.ja;
  return selected[key] ?? copy.ja[key] ?? "";
}

function calendarInfo(id, lang = language) {
  return copy[lang]?.calendars?.[id] ?? copy.ja.calendars[id];
}

function errorMessage(type = "generic") {
  return copy[language]?.errors?.[type] ?? copy.ja.errors[type] ?? copy.ja.errors.generic;
}

function shiftedNow() {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  return date;
}

function localeFor(lang, calendar) {
  const base = lang === "de" ? "de-DE" : "ja-JP";
  return calendar ? `${base}-u-ca-${calendar}` : base;
}

function supportsCalendar(calendar, lang) {
  try {
    const formatter = new Intl.DateTimeFormat(localeFor(lang, calendar), {
      calendar,
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    return formatter.resolvedOptions().calendar === calendar;
  } catch {
    return false;
  }
}

function formatWithCalendar(date, calendar, options = {}) {
  if (!supportsCalendar(calendar, language)) {
    return errorMessage(options.chinese ? "chinese" : "generic");
  }

  try {
    return new Intl.DateTimeFormat(localeFor(language, calendar), {
      calendar,
      weekday: "short",
      year: "numeric",
      month: "long",
      day: "numeric",
      ...options.formatOptions
    }).format(date);
  } catch {
    return errorMessage(options.chinese ? "chinese" : "generic");
  }
}

function formatMainTime(date) {
  return new Intl.DateTimeFormat(localeFor(language), {
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(date);
}

function formatGregorian(date) {
  return new Intl.DateTimeFormat(localeFor(language), {
    era: "short",
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function formatHolocene(date) {
  const year = date.getFullYear() + 10000;
  const monthDay = new Intl.DateTimeFormat(localeFor(language), {
    weekday: "short",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);

  return language === "de" ? `${monthDay}, ${year} HE` : `${year} HE ${monthDay}`;
}

function chineseParts(date) {
  if (!supportsCalendar("chinese", language)) {
    return null;
  }

  try {
    const formatter = new Intl.DateTimeFormat(localeFor(language, "chinese"), {
      calendar: "chinese",
      weekday: "short",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    return formatter.formatToParts(date);
  } catch {
    return null;
  }
}

function formatChinese(date) {
  const parts = chineseParts(date);
  if (!parts) {
    return errorMessage("chinese");
  }

  const formatter = new Intl.DateTimeFormat(localeFor(language, "chinese"), {
    calendar: "chinese",
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const formatted = formatter.format(date);
  const relatedYear = parts.find((part) => part.type === "relatedYear" || part.type === "year")?.value;
  const yearName = parts.find((part) => part.type === "yearName")?.value;
  const month = parts.find((part) => part.type === "month")?.value || "";
  const day = parts.find((part) => part.type === "day")?.value;
  const weekday = parts.find((part) => part.type === "weekday")?.value;
  const isLeap = /閏|leap|bis|Schalt/i.test(month) || parts.some((part) => /閏|leap|bis|Schalt/i.test(part.value));
  const labels = {
    year: translate("chineseYear"),
    month: translate("chineseMonth"),
    day: translate("chineseDay"),
    weekday: translate("chineseWeekday")
  };
  const structuredParts = [
    relatedYear || yearName ? `${labels.year}: ${[relatedYear, yearName].filter(Boolean).join(" ")}` : "",
    month ? `${labels.month}: ${month}` : "",
    day ? `${labels.day}: ${day}` : "",
    weekday ? `${labels.weekday}: ${weekday}` : ""
  ].filter(Boolean);
  const structured = structuredParts.length ? ` (${structuredParts.join(" / ")})` : "";

  return isLeap ? `${formatted}${structured} (${translate("leapMonth")})` : `${formatted}${structured}`;
}

function calendarValue(id, date) {
  if (id === "gregory") {
    return formatGregorian(date);
  }
  if (id === "holocene") {
    return formatHolocene(date);
  }
  if (id === "buddhist") {
    return formatWithCalendar(date, "buddhist");
  }
  if (id === "hebrew") {
    return formatWithCalendar(date, "hebrew");
  }
  return formatChinese(date);
}

function relativeText() {
  if (dayOffset === 0) return translate("todayLabel");
  if (dayOffset === -1) return translate("yesterdayLabel");
  if (dayOffset === 1) return translate("tomorrowLabel");
  return dayOffset < 0
    ? translate("daysBefore").replace("{count}", Math.abs(dayOffset))
    : translate("daysAfter").replace("{count}", dayOffset);
}

function applyLanguage() {
  document.documentElement.lang = translate("pageLang");
  document.title = translate("documentTitle");
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translate(key);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    const key = node.dataset.i18nAria;
    node.setAttribute("aria-label", translate(key));
  });
  elements.langButtons.forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderCalendars(date) {
  elements.calendarGrid.innerHTML = "";

  calendarOrder.forEach((id) => {
    const info = calendarInfo(id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "calendar-card";
    card.dataset.calendar = id;
    card.setAttribute("aria-label", info.name);
    card.innerHTML = `
      <p class="calendar-name"></p>
      <span class="calendar-badge"></span>
      <p class="calendar-value"></p>
    `;
    card.querySelector(".calendar-name").textContent = info.name;
    card.querySelector(".calendar-badge").textContent = info.badge;
    card.querySelector(".calendar-value").textContent = calendarValue(id, date);
    card.addEventListener("click", () => selectCalendar(id));
    elements.calendarGrid.append(card);
  });
}

function selectCalendar(id) {
  selectedCalendar = id;
  const info = calendarInfo(id);
  elements.descriptionTitle.textContent = info.name;
  elements.descriptionText.textContent = info.description;
}

function render() {
  const date = shiftedNow();
  applyLanguage();
  elements.mainTime.textContent = formatMainTime(date);
  elements.mainTime.dateTime = date.toISOString();
  elements.relativeLabel.textContent = relativeText();
  renderCalendars(date);

  if (selectedCalendar) {
    selectCalendar(selectedCalendar);
  }
}

elements.prevDay.addEventListener("click", () => {
  dayOffset -= 1;
  render();
});

elements.nextDay.addEventListener("click", () => {
  dayOffset += 1;
  render();
});

elements.todayButton.addEventListener("click", () => {
  dayOffset = 0;
  render();
});

elements.langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.lang;
    saveLanguage(language);
    render();
  });
});

render();
setInterval(render, 1000);
