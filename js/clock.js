// Time-zone selection. ZONE_INFO is defined in clock-zone.js.
const zoneByKey = (key) => ZONE_INFO.find((zone) => zone.zoneKey === key);
const searchParams = new URLSearchParams(window.location.search);

let selectedZoneKey = (searchParams.get("zone") || "US-PIT").toUpperCase();
if (!zoneByKey(selectedZoneKey)) selectedZoneKey = "US-PIT";
const selectedZone = zoneByKey(selectedZoneKey);

let selectedZone2Key = (searchParams.get("zone2") || "").toUpperCase();
if (!zoneByKey(selectedZone2Key) || selectedZone2Key === selectedZoneKey)
  selectedZone2Key = "";
const selectedZone2 = selectedZone2Key ? zoneByKey(selectedZone2Key) : null;

const select1 = document.getElementById("zone-select-1");
const select2 = document.getElementById("zone-select-2");
const switchButton = document.getElementById("zone-switch");

function compactZoneLabel(zone) {
  return `${zone.zoneEmoji} ${zone.zoneName}`;
}

select1.innerHTML = ZONE_INFO.map(
  (zone) =>
    `<option value="${zone.zoneKey}">${compactZoneLabel(zone)}</option>`,
).join("");
select2.innerHTML = `<option value="">(none)</option>${ZONE_INFO.map(
  (zone) =>
    `<option value="${zone.zoneKey}">${compactZoneLabel(zone)}</option>`,
).join("")}`;
select1.value = selectedZoneKey;
select2.value = selectedZone2Key;

function updateZoneUrl(primary, secondary) {
  try {
    const currentMode = selectedZone2 ? "dual" : "single";
    const nextMode = secondary ? "dual" : "single";
    if (currentMode === nextMode) {
      sessionStorage.setItem("paphana-clock-skip-next-entrance", "true");
    }
  } catch (_error) {
    // Replaying the entrance is harmless when session storage is unavailable.
  }
  const params = new URLSearchParams(window.location.search);
  params.set("zone", primary);
  if (secondary) params.set("zone2", secondary);
  else params.delete("zone2");
  window.location.search = params.toString();
}

select1.addEventListener("change", () =>
  updateZoneUrl(select1.value, select2.value),
);
select2.addEventListener("change", () =>
  updateZoneUrl(select1.value, select2.value),
);
switchButton.disabled = !selectedZone2;
switchButton.addEventListener("click", () => {
  if (selectedZone2) updateZoneUrl(selectedZone2Key, selectedZoneKey);
});

function getTimeZoneOffsetMinutes(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );
  const utc = Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
    Number(values.second),
  );
  return Math.round((utc - date.getTime()) / 60000);
}

function getDstIndicator(timeZone) {
  try {
    const now = new Date();
    const namePart = new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "long",
    })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName");
    const name = (namePart?.value || "").toLowerCase();
    if (name.includes("daylight") || name.includes("summer"))
      return "DST Active";
    if (name.includes("standard")) return "DST Inactive";
    const offsets = new Set();
    for (let month = 0; month < 12; month += 1) {
      offsets.add(
        getTimeZoneOffsetMinutes(
          new Date(Date.UTC(now.getUTCFullYear(), month, 15, 12)),
          timeZone,
        ),
      );
    }
    if (offsets.size <= 1) return "DST Not Observed";
    return getTimeZoneOffsetMinutes(now, timeZone) === Math.max(...offsets)
      ? "DST Active"
      : "DST Inactive";
  } catch (_error) {
    return "DST Unknown";
  }
}

function setDstIndicator(element, timeZone) {
  const label = getDstIndicator(timeZone);
  element.textContent = label;
  element.classList.toggle("is-active", label === "DST Active");
}

function townName(zone) {
  const separatorIndex = zone.zoneName.indexOf(" - ");
  return separatorIndex >= 0
    ? zone.zoneName.slice(separatorIndex + 3)
    : zone.zoneName;
}

function formatUtcOffset(offsetMinutes) {
  if (offsetMinutes === 0) return "UTC";
  const sign = offsetMinutes > 0 ? "+" : "-";
  const absoluteMinutes = Math.abs(offsetMinutes);
  const hours = Math.floor(absoluteMinutes / 60);
  const minutes = absoluteMinutes % 60;
  return `UTC${sign}${hours}${minutes ? `:${String(minutes).padStart(2, "0")}` : ""}`;
}

function formatRelativeTime(offsetMinutes) {
  if (offsetMinutes === 0) return "Same time";
  const absoluteMinutes = Math.abs(offsetMinutes);
  const hours = Math.floor(absoluteMinutes / 60);
  const minutes = absoluteMinutes % 60;
  const difference = [];
  if (hours) difference.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  if (minutes)
    difference.push(`${minutes} ${minutes === 1 ? "minute" : "minutes"}`);
  return `${difference.join(" ")} ${offsetMinutes > 0 ? "ahead" : "behind"}`;
}

document.getElementById("zone-emoji").textContent = selectedZone.zoneEmoji;
document.getElementById("zone-name").textContent = selectedZone.zoneName;
setDstIndicator(document.getElementById("zone-dst"), selectedZone.timeZone);
document.getElementById("weather-temp-1-label").textContent =
  townName(selectedZone);
document.getElementById("weather-temp-2-label").textContent = selectedZone2
  ? townName(selectedZone2)
  : "Secondary temperature";

const clock2Section = document.getElementById("clock2-section");
const weatherSection = document.getElementById("weather-section");
const temperatureSide = document.getElementById("temp-side");
if (selectedZone2) {
  document.getElementById("zone2-emoji").textContent = selectedZone2.zoneEmoji;
  document.getElementById("zone2-name").textContent = selectedZone2.zoneName;
  setDstIndicator(document.getElementById("zone2-dst"), selectedZone2.timeZone);
  const now = new Date();
  const relativeOffset =
    getTimeZoneOffsetMinutes(now, selectedZone2.timeZone) -
    getTimeZoneOffsetMinutes(now, selectedZone.timeZone);
  document.getElementById("zone-offset").textContent = "";
  document.getElementById("zone2-offset").textContent =
    formatRelativeTime(relativeOffset);
  clock2Section.classList.remove("display-none");
  weatherSection.classList.add("display-none");
  temperatureSide.classList.remove("display-none");
} else {
  document.getElementById("zone-offset").textContent = formatUtcOffset(
    getTimeZoneOffsetMinutes(new Date(), selectedZone.timeZone),
  );
  document.getElementById("zone2-offset").textContent = "";
  clock2Section.classList.add("display-none");
  weatherSection.classList.remove("display-none");
  temperatureSide.classList.add("display-none");
}

const storage = {
  get(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (_error) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_error) {
      /* Preferences remain session-only. */
    }
  },
};

let useTwelveHour = storage.get("paphana-clock-format", "24") === "12";
let temperatureUnit =
  storage.get("paphana-clock-unit", "C") === "F" ? "F" : "C";
let clockTheme =
  storage.get("paphana-clock-theme", "light") === "dark" ? "dark" : "light";
let showSeconds = storage.get("paphana-clock-seconds", "show") !== "hide";
let animateBars = storage.get("paphana-clock-bars-animation", "on") !== "off";
let animateClockTicks =
  storage.get("paphana-clock-tick-animation", "on") !== "off";

const themeToggle = document.getElementById("clock-theme-toggle");
const barsToggle = document.getElementById("clock-bars-toggle");
const tickToggle = document.getElementById("clock-tick-toggle");
const secondsToggle = document.getElementById("clock-seconds-toggle");
const formatToggle = document.getElementById("clock-format-toggle");
const unitToggle = document.getElementById("clock-unit-toggle");

function renderThemeControl() {
  document.documentElement.dataset.theme = clockTheme;
  document.documentElement.style.colorScheme = clockTheme;
  document.documentElement.style.backgroundColor =
    clockTheme === "dark" ? "#241b25" : "#eee7ed";
  themeToggle.innerHTML =
    clockTheme === "dark"
      ? '<i class="bi bi-sun" aria-hidden="true"></i>'
      : '<i class="bi bi-moon-stars" aria-hidden="true"></i>';
  themeToggle.setAttribute(
    "aria-label",
    clockTheme === "dark" ? "Use light mode" : "Use dark mode",
  );
  themeToggle.setAttribute("aria-pressed", String(clockTheme === "dark"));
}

function renderPreferenceControls() {
  document.body.classList.toggle("clock-bars-paused", !animateBars);
  barsToggle.innerHTML = animateBars
    ? '<i class="bi bi-pause" aria-hidden="true"></i>'
    : '<i class="bi bi-play-fill" aria-hidden="true"></i>';
  barsToggle.setAttribute(
    "aria-label",
    animateBars ? "Pause decorative bars" : "Animate decorative bars",
  );
  barsToggle.setAttribute("aria-pressed", String(animateBars));
  tickToggle.innerHTML = animateClockTicks
    ? '<i class="bi bi-arrow-repeat" aria-hidden="true"></i>'
    : '<i class="bi bi-dash-circle" aria-hidden="true"></i>';
  tickToggle.setAttribute(
    "aria-label",
    animateClockTicks
      ? "Disable clock digit animation"
      : "Enable clock digit animation",
  );
  tickToggle.setAttribute("aria-pressed", String(animateClockTicks));
  document.getElementById("clock-format-label").textContent = useTwelveHour
    ? "12"
    : "24";
  formatToggle.setAttribute(
    "aria-label",
    useTwelveHour ? "Use 24-hour time" : "Use 12-hour time",
  );
  formatToggle.setAttribute("aria-pressed", String(useTwelveHour));
  document.getElementById("clock-unit-label").textContent =
    temperatureUnit === "C" ? "°C" : "°F";
  unitToggle.setAttribute(
    "aria-label",
    temperatureUnit === "C" ? "Use Fahrenheit" : "Use Celsius",
  );
  unitToggle.setAttribute("aria-pressed", String(temperatureUnit === "F"));
  secondsToggle.setAttribute(
    "aria-label",
    showSeconds ? "Hide seconds" : "Show seconds",
  );
  secondsToggle.setAttribute("aria-pressed", String(showSeconds));
  applySecondsVisibility();
}

function applySecondsVisibility() {
  [
    "clock-second-colon",
    "clock-second",
    "clock2-second-colon",
    "clock2-second",
  ].forEach((id) => {
    document.getElementById(id).classList.toggle("display-none", !showSeconds);
  });
}

themeToggle.addEventListener("click", () => {
  clockTheme = clockTheme === "dark" ? "light" : "dark";
  storage.set("paphana-clock-theme", clockTheme);
  renderThemeControl();
});

barsToggle.addEventListener("click", () => {
  animateBars = !animateBars;
  storage.set("paphana-clock-bars-animation", animateBars ? "on" : "off");
  renderPreferenceControls();
});

tickToggle.addEventListener("click", () => {
  animateClockTicks = !animateClockTicks;
  storage.set(
    "paphana-clock-tick-animation",
    animateClockTicks ? "on" : "off",
  );
  renderPreferenceControls();
});

secondsToggle.addEventListener("click", () => {
  showSeconds = !showSeconds;
  storage.set("paphana-clock-seconds", showSeconds ? "show" : "hide");
  previousPrimary = { hour: null, minute: null, second: null };
  previousSecondary = { hour: null, minute: null, second: null };
  renderPreferenceControls();
  setClock();
});

formatToggle.addEventListener("click", () => {
  useTwelveHour = !useTwelveHour;
  storage.set("paphana-clock-format", useTwelveHour ? "12" : "24");
  previousPrimary = { hour: null, minute: null, second: null };
  previousSecondary = { hour: null, minute: null, second: null };
  renderPreferenceControls();
  setClock();
  renderWeatherUpdatedTime();
});

unitToggle.addEventListener("click", () => {
  temperatureUnit = temperatureUnit === "C" ? "F" : "C";
  storage.set("paphana-clock-unit", temperatureUnit);
  renderPreferenceControls();
  renderWeather();
});

renderThemeControl();
renderPreferenceControls();

const primaryClock = {
  date: document.getElementById("clock-date"),
  hour: document.getElementById("clock-hour"),
  minute: document.getElementById("clock-minute"),
  second: document.getElementById("clock-second"),
  period: document.getElementById("clock-period"),
  daySide: document.getElementById("clock-dayside"),
};
const secondaryClock = {
  date: document.getElementById("clock2-date"),
  hour: document.getElementById("clock2-hour"),
  minute: document.getElementById("clock2-minute"),
  second: document.getElementById("clock2-second"),
  period: document.getElementById("clock2-period"),
  daySide: document.getElementById("clock2-dayside"),
};

let previousPrimary = { hour: null, minute: null, second: null };
let previousSecondary = { hour: null, minute: null, second: null };
const solarTimes = {
  primary: { sunrise: null, sunset: null },
  secondary: { sunrise: null, sunset: null },
};

function animateClockBox(element, previousValue, nextValue) {
  if (previousValue === nextValue) return;
  if (previousValue === null || !animateClockTicks) {
    element.textContent = nextValue;
    return;
  }
  const roller = document.createElement("span");
  roller.className = "clock-roller";
  [previousValue, nextValue].forEach((value) => {
    const line = document.createElement("span");
    line.className = "clock-line";
    line.textContent = value;
    roller.appendChild(line);
  });
  element.replaceChildren(roller);
  void roller.offsetHeight;
  roller.classList.add("clock-animate-up");
  roller.addEventListener(
    "transitionend",
    () => {
      element.textContent = nextValue;
    },
    { once: true },
  );
}

function getClockParts(date, timeZone) {
  const options = {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: useTwelveHour,
  };
  if (!useTwelveHour) options.hourCycle = "h23";
  const parts = new Intl.DateTimeFormat("en-US", options).formatToParts(date);
  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );
  return {
    hour: values.hour.padStart(2, "0"),
    minute: values.minute.padStart(2, "0"),
    second: values.second.padStart(2, "0"),
    period: values.dayPeriod || "",
  };
}

function minuteOfDay(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );
  return Number(values.hour) * 60 + Number(values.minute);
}

function solarMinute(isoValue) {
  const match = /T(\d{2}):(\d{2})/.exec(isoValue || "");
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function isDaylight(date, timeZone, solar) {
  const nowMinute = minuteOfDay(date, timeZone);
  const sunriseMinute = solarMinute(solar.sunrise);
  const sunsetMinute = solarMinute(solar.sunset);
  if (sunriseMinute !== null && sunsetMinute !== null) {
    return nowMinute >= sunriseMinute && nowMinute < sunsetMinute;
  }
  return nowMinute >= 360 && nowMinute < 1080;
}

function updateClock(clock, previous, zone, solar, showSeconds) {
  const now = new Date();
  const parts = getClockParts(now, zone.timeZone);
  animateClockBox(clock.hour, previous.hour, parts.hour);
  animateClockBox(clock.minute, previous.minute, parts.minute);
  if (showSeconds) animateClockBox(clock.second, previous.second, parts.second);
  previous.hour = parts.hour;
  previous.minute = parts.minute;
  previous.second = parts.second;
  clock.period.textContent = parts.period;
  clock.date.textContent = new Intl.DateTimeFormat("en-US", {
    timeZone: zone.timeZone,
    dateStyle: "full",
  }).format(now);
  const daylight = isDaylight(now, zone.timeZone, solar);
  clock.daySide.className = daylight ? "bi bi-sun" : "bi bi-moon-stars";
  clock.daySide.setAttribute("aria-label", daylight ? "Daytime" : "Nighttime");
}

function setClock() {
  updateClock(
    primaryClock,
    previousPrimary,
    selectedZone,
    solarTimes.primary,
    showSeconds,
  );
  if (selectedZone2)
    updateClock(
      secondaryClock,
      previousSecondary,
      selectedZone2,
      solarTimes.secondary,
      showSeconds,
    );
}

setClock();
setInterval(setClock, 1000);

let primaryWeather = null;
let secondaryWeather = null;
let weatherUpdatedAt = null;

function formatTemperature(celsius) {
  const value =
    temperatureUnit === "C" ? Number(celsius) : (Number(celsius) * 9) / 5 + 32;
  const rounded = Math.round(value * 10) / 10;
  return `${rounded}<small>°${temperatureUnit}</small>`;
}

function renderWeatherUpdatedTime() {
  if (!weatherUpdatedAt) return;
  const options = {
    timeZone: selectedZone.timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: useTwelveHour,
  };
  if (!useTwelveHour) options.hourCycle = "h23";
  document.getElementById("weather-last-updated").textContent =
    `Updated ${new Intl.DateTimeFormat("en-US", options).format(weatherUpdatedAt)}`;
}

function windDirectionName(degrees) {
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  const normalized = ((Number(degrees) % 360) + 360) % 360;
  return directions[Math.round(normalized / 22.5) % directions.length];
}

function renderWeather() {
  if (primaryWeather) {
    document.getElementById("weather-temp").innerHTML = formatTemperature(
      primaryWeather.temperature_2m,
    );
    document.getElementById("weather-temp-1").innerHTML = formatTemperature(
      primaryWeather.temperature_2m,
    );
    document.getElementById("temp-primary").innerHTML = formatTemperature(
      primaryWeather.temperature_2m,
    );
    document.getElementById("weather-feel-like").innerHTML =
      `Feels like ${formatTemperature(primaryWeather.apparent_temperature)}`;
    document.getElementById("weather-humidity").innerHTML =
      `${primaryWeather.relative_humidity_2m}<small>%</small>`;
    document.getElementById("weather-rain").innerHTML =
      `${primaryWeather.rain} <small>mm</small>`;
    document.getElementById("weather-cloud").innerHTML =
      `${primaryWeather.cloud_cover}<small>%</small>`;
    document.getElementById("weather-wind-speed").innerHTML =
      `${primaryWeather.wind_speed_10m} <small>km/h</small> @ ${windDirectionName(primaryWeather.wind_direction_10m)}`;
    document.getElementById("weather-wind-direction").textContent = "";
  }
  if (secondaryWeather) {
    document.getElementById("weather-temp-2").innerHTML = formatTemperature(
      secondaryWeather.temperature_2m,
    );
    document.getElementById("temp-secondary").innerHTML = formatTemperature(
      secondaryWeather.temperature_2m,
    );
  }
}

function playWeatherEntrance() {
  const weatherColumn = document.querySelector(".clock-weather-column");
  weatherColumn.classList.remove("is-weather-loaded");
  void weatherColumn.offsetWidth;
  weatherColumn.classList.add("is-weather-loaded");
}

function weatherUrl(zone, fields) {
  return (
    `https://api.open-meteo.com/v1/forecast?latitude=${zone.lat}&longitude=${zone.long}` +
    `&current=${fields}&daily=sunrise,sunset&timezone=${encodeURIComponent(zone.timeZone)}&forecast_days=1`
  );
}

const WEATHER_CACHE_MAX_AGE = 15 * 60 * 1000;
const WEATHER_CACHE_PREFIX = "paphana-clock-weather-v1:";
const CURRENT_WEATHER_FIELDS =
  "temperature_2m,relative_humidity_2m,apparent_temperature,rain,cloud_cover,wind_speed_10m,wind_direction_10m";

function readWeatherCache(zone) {
  try {
    const cached = JSON.parse(
      localStorage.getItem(`${WEATHER_CACHE_PREFIX}${zone.zoneKey}`),
    );
    const age = Date.now() - cached?.updatedAt;
    if (
      !cached?.current ||
      !Number.isFinite(cached.updatedAt) ||
      age < 0 ||
      age >= WEATHER_CACHE_MAX_AGE
    ) {
      return null;
    }
    return cached;
  } catch (_error) {
    return null;
  }
}

function writeWeatherCache(zone, weather) {
  try {
    localStorage.setItem(
      `${WEATHER_CACHE_PREFIX}${zone.zoneKey}`,
      JSON.stringify(weather),
    );
  } catch (_error) {
    // Weather still works when persistent storage is unavailable.
  }
}

async function getWeatherForZone(zone) {
  const cached = readWeatherCache(zone);
  if (cached) return cached;

  const response = await fetch(weatherUrl(zone, CURRENT_WEATHER_FIELDS));
  if (!response.ok)
    throw new Error(
      `Weather request failed for ${zone.zoneKey} (${response.status})`,
    );
  const data = await response.json();
  const weather = {
    current: data.current,
    sunrise: data.daily?.sunrise?.[0] || null,
    sunset: data.daily?.sunset?.[0] || null,
    updatedAt: Date.now(),
  };
  writeWeatherCache(zone, weather);
  return weather;
}

async function fetchWeather() {
  try {
    const primaryData = await getWeatherForZone(selectedZone);
    primaryWeather = primaryData.current;
    solarTimes.primary.sunrise = primaryData.sunrise;
    solarTimes.primary.sunset = primaryData.sunset;
    weatherUpdatedAt = new Date(primaryData.updatedAt);

    if (selectedZone2) {
      const secondaryData = await getWeatherForZone(selectedZone2);
      secondaryWeather = secondaryData.current;
      solarTimes.secondary.sunrise = secondaryData.sunrise;
      solarTimes.secondary.sunset = secondaryData.sunset;
    }
    renderWeatherUpdatedTime();
    renderWeather();
    playWeatherEntrance();
    setClock();
  } catch (error) {
    console.error("Weather Error:", error);
    document.getElementById("weather-last-updated").textContent =
      "Weather unavailable";
  }
}

fetchWeather();
setInterval(fetchWeather, 60 * 60 * 1000);

function initializeFooter() {
  const copyright = document.getElementById("copyright");
  copyright.innerHTML = `&copy; ${new Date().getFullYear()} Paphana Yiwsiw`;
}

initializeFooter();

let shouldPlayEntrance = true;
try {
  shouldPlayEntrance = sessionStorage.getItem("paphana-clock-skip-next-entrance") !== "true";
  sessionStorage.removeItem("paphana-clock-skip-next-entrance");
} catch (_error) {
  // Play the animation when session storage is unavailable.
}

if (shouldPlayEntrance) {
  requestAnimationFrame(() => document.body.classList.add("site-ready"));
}
