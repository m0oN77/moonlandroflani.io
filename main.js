(function () {
  var phases = {
    intro: document.getElementById("phase-intro"),
    loader: document.getElementById("phase-loader"),
    chaos: document.getElementById("phase-chaos"),
    main: document.getElementById("phase-main"),
  };

  var bar = document.querySelector("#phase-loader .bar span");
  var loaderLog = document.getElementById("loader-log");
  var chaosLayer = document.getElementById("chaos-layer");
  var foundEl = document.getElementById("found-count");
  var modal = document.getElementById("meme-modal");
  var modalTitle = document.getElementById("meme-modal-title");
  var modalBody = document.getElementById("meme-modal-body");
  var modalTag = document.getElementById("meme-modal-tag");
  var modalClose = document.getElementById("meme-modal-close");
  var toast = document.getElementById("toast");

  var TOTAL = 6;
  var found = new Set();

  function showPhase(name) {
    Object.keys(phases).forEach(function (key) {
      if (phases[key]) phases[key].classList.toggle("is-active", key === name);
    });
    if (phases.main) phases.main.classList.toggle("is-active", name === "main");
  }

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-on");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      toast.classList.remove("is-on");
    }, 2400);
  }

  function updateCounter() {
    if (foundEl) foundEl.textContent = String(found.size);
    if (found.size >= TOTAL) {
      showToast("Все локальные мемы найдены. Ты легенда сервера и если хочешь роль еблан то напиши в лс муну слово: ты еблан?.");
    }
  }

  function openMeme(id, title, body, tag) {
    if (found.has(id)) {
      showToast("Уже находили эту пасхалку.");
      openModal(title, body, tag);
      return;
    }
    found.add(id);
    updateCounter();
    showToast("Пасхалка +" + found.size + "/" + TOTAL);
    openModal(title, body, tag);
  }

  function openModal(title, body, tag) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modalTag.textContent = tag || "";
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  /* -------- intro -------- */
  document.getElementById("btn-start-scan").addEventListener("click", function () {
    showPhase("loader");
    runLoader();
  });

  function runLoader() {
    var pct = 0;
    var logs = [
      "Сжимаем мысли…",
      "Проверка легендарности…",
      "Загрузка несуществующего DLC…",
      "Спорим с интернетом…",
      "Открываем секретный каталог мемов…",
    ];
    var logI = 0;
    if (loaderLog) loaderLog.textContent = "";

    var iv = setInterval(function () {
      pct += Math.random() * 14 + 6;
      if (pct > 100) pct = 100;
      if (bar) bar.style.width = pct + "%";
      if (loaderLog && Math.random() > 0.45 && logI < logs.length) {
        loaderLog.textContent += logs[logI++] + "\n";
      }
      if (pct >= 100) {
        clearInterval(iv);
        setTimeout(function () {
          runChaos();
        }, 380);
      }
    }, 220);
  }

  var chaosPhrases = [
    "ДОБРО ПОЖАЛОВАТЬ В ПИЗДЕЦ™",
    "ТЫ ТОЧНО НЕ ЕБЛАН?",
    "ЛОКАЛЬНЫЙ РОФЛАН ЗАГРУЖЕН",
    "MOUSE5 НЕ СПАСЁТ",
    "ИЩИ РОФЛАНЫ",
    "ЭТО НЕ БАГ ЭТО ФИЧА",
    "КАЗАХИ СВЕРХЛЮДИ",
    "ПОЧЕМУ РОБИН ГУД ГРАБИЛ БОГАТЫХ",
    "ALT+F4 = НОВЫЙ УРОВЕНЬ",
    "ПЯТЬ КЛИКОВ ПО ПУСТОТЕ",
  ];

  function runChaos() {
    showPhase("chaos");
    chaosLayer.innerHTML = "";
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var count = reduced ? 10 : 42;
    var i;
    for (i = 0; i < count; i++) {
      var el = document.createElement("div");
      el.className = "chaos-msg";
      el.textContent = chaosPhrases[Math.floor(Math.random() * chaosPhrases.length)];
      el.style.left = Math.random() * 92 + 4 + "%";
      el.style.top = Math.random() * 88 + 6 + "%";
      el.style.color =
        "hsl(" + Math.floor(Math.random() * 360) + ",85%," + (55 + Math.random() * 18) + "%)";
      el.style.transform = "rotate(" + (Math.random() * 40 - 20).toFixed(1) + "deg)";
      chaosLayer.appendChild(el);
    }

    var ms = reduced ? 2200 : 4200;
    setTimeout(function () {
      showPhase("main");
      showToast("Охота началась. Ищи локальные отсылки.");
    }, ms);
  }

  /* -------- easter eggs -------- */

  document.getElementById("hit-letter").addEventListener("click", function (e) {
    e.preventDefault();
    openMeme(
      "m",
      "Буква L",
      "Это была спрятанная L в MoonLand а должна была быть M ну ладно. ну тыпа мун гей.",
      "#ян лох"
    );
  });

  document.getElementById("hit-pixel").addEventListener("click", function () {
    openMeme(
      "pixel",
      "Хитбокс калила",
      "Это был один невидимый квадратик. ну тыпа хитбокс калила ",
      "#хитбокс калила"
    );
  });

  document.getElementById("hit-year").addEventListener("dblclick", function () {
    openMeme(
      "year",
      "даблклик типо тап тап iдгар",
      "Даблклик ну тыпа iдгар.",
      "#iдгар #баблквас"
    );
  });

  document.getElementById("hit-footer").addEventListener("click", function () {
    openMeme(
      "footer",
      "Гули не спят",
      "Ты кликнул по «локальные рофлы». Дальше ищи комбо на гароу, слово мемасик и консоль memehub().",
      "#гуль #zxc"
    );
  });

  var garouCombo = ["q", "1", "2", "3"];
  var garouIdx = 0;
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    var ok = false;
    if (garouIdx === 0) {
      ok = e.key.toLowerCase() === "q";
    } else {
      ok = e.key === garouCombo[garouIdx];
    }

    if (ok) {
      garouIdx++;
      if (garouIdx >= garouCombo.length) {
        garouIdx = 0;
        openMeme(
          "garou",
          "Комбо Гароу",
          "камбушечка каюта Q → 1 → 2 → 3 как делает каждый гароу юзер.",
          "#tsb #nobrainhero"
        );
      }
    } else {
      garouIdx = e.key.toLowerCase() === "q" ? 1 : 0;
    }
  });

  var cheatBuf = "";
  document.addEventListener("keydown", function (e) {
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      cheatBuf = (cheatBuf + e.key.toLowerCase()).slice(-32);
      if (cheatBuf.includes("мемасик")) {
        cheatBuf = "";
        openMeme(
          "type",
          "Набранный мемасик",
          "Ты ввёл слово-триггер. красаучик",
          "#красаучик #мама рыла раму"
        );
      }
    }
  });

  window.memehub = function () {
    openMeme(
      "console",
      "Первый этап программиста",
      "Ты ввел memehub() — классика для тех, кто не боится F12. ты теперь программист и ты прогаешь memehub()",
      "#console"
    );
  };

  updateCounter();
})();
