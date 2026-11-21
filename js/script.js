/* ==========================================================
   Portfolio script — Assignment 3

   1. Configuration
   2. Helpers
   3. State management (one object, saved in localStorage)
   4. Theme (light / dark)
   5. Visitor name and greeting
   6. Session: visit counter and time-on-site timer
   7. Projects: filter and sort
   8. Contact form
========================================================== */

(function () {
  "use strict";


  /* ========================================================
     1. Configuration
  ======================================================== */

  const CONFIG = {
    storageKey: "portfolioState"
  };


  /* ========================================================
     2. Helpers
  ======================================================== */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  // localStorage can throw (private browsing, blocked storage, full quota),
  // so every read and write is wrapped and never crashes the page.
  const store = {
    read(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (error) {
        return fallback;
      }
    },
    write(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    }
  };


  /* ========================================================
     3. State management
     All remembered information lives in one object. Values read
     from localStorage are validated, so corrupted or edited data
     falls back to a safe default instead of breaking the page.
  ======================================================== */

  // 2 to 30 characters: letters (any language), spaces, - ' .
  const NAME_PATTERN = /^[\p{L}][\p{L}\p{M}\s'’.-]{1,29}$/u;

  function isValidName(value) {
    return typeof value === "string" && NAME_PATTERN.test(value.trim());
  }

  const ALLOWED_VALUES = {
    theme: ["light", "dark"],
    category: ["all", "web", "database"],
    level: ["all", "beginner", "advanced"],
    sort: ["newest", "oldest", "az", "za"],
    repoSort: ["updated", "stars", "name"]
  };

  const DEFAULT_STATE = {
    theme: null,          // null = follow the visitor's system preference
    visitorName: "",
    visits: 0,
    category: "all",
    level: "all",
    sort: "newest",
    repoSort: "updated"
  };

  function loadState() {
    const saved = store.read(CONFIG.storageKey, {});
    const state = Object.assign({}, DEFAULT_STATE);

    if (!saved || typeof saved !== "object") {
      return state;
    }

    if (isValidName(saved.visitorName)) {
      state.visitorName = saved.visitorName.trim();
    }

    if (Number.isInteger(saved.visits) && saved.visits >= 0) {
      state.visits = saved.visits;
    }

    Object.keys(ALLOWED_VALUES).forEach(function (key) {
      if (ALLOWED_VALUES[key].includes(saved[key])) {
        state[key] = saved[key];
      }
    });

    return state;
  }

  const state = loadState();

  function setState(changes) {
    Object.assign(state, changes);
    store.write(CONFIG.storageKey, state);
  }


  /* ========================================================
     4. Theme (light / dark)
  ======================================================== */

  const themeButton = $("#themeButton");
  const systemDark = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : { matches: false };

  function currentTheme() {
    return state.theme || (systemDark.matches ? "dark" : "light");
  }

  function applyTheme() {
    const isDark = currentTheme() === "dark";
    document.documentElement.classList.toggle("dark-mode", isDark);
    themeButton.textContent = isDark ? "Light Mode" : "Dark Mode";
  }

  themeButton.addEventListener("click", function () {
    setState({ theme: currentTheme() === "dark" ? "light" : "dark" });
    applyTheme();
  });

  // Until the visitor chooses a theme, follow system changes live
  if (systemDark.addEventListener) {
    systemDark.addEventListener("change", function () {
      if (!state.theme) {
        applyTheme();
      }
    });
  }


  /* ========================================================
     5. Visitor name and greeting
  ======================================================== */

  const greeting = $("#greeting");
  const visitorForm = $("#visitorForm");
  const visitorInput = $("#visitorName");
  const visitorMessage = $("#visitorMessage");
  const clearVisitor = $("#clearVisitor");

  function timeOfDay() {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "morning";
    }

    return hour < 18 ? "afternoon" : "evening";
  }

  function renderVisitor() {
    const name = state.visitorName;

    greeting.textContent = name
      ? "Good " + timeOfDay() + ", " + name + "! Welcome to my portfolio."
      : "Good " + timeOfDay() + "! Welcome to my portfolio.";

    // Show the form for new visitors, the "change name" link for known ones
    visitorForm.hidden = Boolean(name);
    clearVisitor.hidden = !name;

    // Other features (project messages, contact form) can react to this
    document.dispatchEvent(new CustomEvent("visitorchange"));
  }

  visitorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = visitorInput.value.trim().replace(/\s+/g, " ");

    if (!name) {
      visitorMessage.textContent = "Please type your name first.";
      return;
    }

    if (!isValidName(name)) {
      visitorMessage.textContent =
        "Use 2 to 30 letters (spaces, hyphens and apostrophes are fine).";
      return;
    }

    visitorMessage.textContent = "";
    visitorInput.value = "";
    setState({ visitorName: name });
    renderVisitor();
  });

  clearVisitor.addEventListener("click", function () {
    setState({ visitorName: "" });
    renderVisitor();
    visitorInput.focus();
  });


  /* ========================================================
     6. Session: visit counter and time-on-site timer
  ======================================================== */

  const visitCount = $("#visitCount");
  const visitDivider = $("#visitDivider");
  const sessionTimer = $("#sessionTimer");

  // Count one visit per browser session, so refreshing does not inflate it
  function countVisit() {
    let alreadyCounted = false;

    try {
      alreadyCounted = sessionStorage.getItem("portfolioVisitCounted") === "1";
      sessionStorage.setItem("portfolioVisitCounted", "1");
    } catch (error) {
      alreadyCounted = true; // storage blocked: do not guess
    }

    if (!alreadyCounted) {
      setState({ visits: state.visits + 1 });
    }

    if (state.visits < 1) {
      visitCount.hidden = true;
      visitDivider.hidden = true;
      return;
    }

    visitCount.textContent =
      state.visits === 1 ? "First visit" : "Visit #" + state.visits;
  }

  function formatDuration(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");

    return hours > 0 ? hours + ":" + minutes + ":" + seconds : minutes + ":" + seconds;
  }

  // The time is calculated from the start timestamp, not by adding 1 each
  // second, so it stays correct even if the browser throttles the interval.
  const sessionStart = Date.now();
  let timerId = null;

  function updateTimer() {
    sessionTimer.textContent =
      formatDuration(Math.floor((Date.now() - sessionStart) / 1000));
  }

  function startTimer() {
    if (timerId === null) {
      updateTimer();
      timerId = setInterval(updateTimer, 1000);
    }
  }

  function stopTimer() {
    clearInterval(timerId);
    timerId = null;
  }

  // Do not update the page while the tab is hidden (saves CPU and battery)
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopTimer();
    } else {
      startTimer();
    }
  });


  /* ========================================================
     7. Projects: filter and sort
     (Assignment 2 version — replaced in the next commit)
  ======================================================== */

  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");
  const noProjectsMessage = $("#noProjectsMessage");

  filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const selectedCategory = button.dataset.filter;
      let visibleProjects = 0;

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      projectCards.forEach(function (card) {
        const matches =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;

        card.hidden = !matches;

        if (matches) {
          visibleProjects++;
        }
      });

      noProjectsMessage.hidden = visibleProjects !== 0;
    });

  });


  /* ========================================================
     8. Contact form
     (Assignment 2 version — replaced in a later commit)
  ======================================================== */

  const contactForm = $("#contactForm");
  const formMessage = $("#formMessage");

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();

    formMessage.classList.remove("success", "error");

    if (!name || !email || !message) {
      formMessage.textContent = "Please fill in all fields before submitting.";
      formMessage.classList.add("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.classList.add("error");
      return;
    }

    formMessage.textContent =
      "Thank you, " + name + "! Your form has been validated successfully.";
    formMessage.classList.add("success");
    contactForm.reset();

  });


  /* ========================================================
     Start the page
  ======================================================== */

  applyTheme();
  renderVisitor();
  countVisit();
  startTimer();

})();
