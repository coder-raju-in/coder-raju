
/* =========================================
   CODER RAJU.in - QUIZ SYSTEM
   Complete Updated Version
   Language + Shuffle + Replay + Resume
========================================= */

(() => {
  "use strict";

  const DATA = window.CODER_RAJU_QUIZ_DATA || {};

  const STORAGE_KEY = "coderRajuQuizData";
  const ROUND_KEY = "coderRajuActiveQuiz";
  const RECENT_KEY = "coderRajuRecentQuestions";

  const categoryNames = {
    gk: { en: "General Knowledge", bn: "সাধারণ জ্ঞান" },
    science: { en: "Science", bn: "বিজ্ঞান" },
    history: { en: "History", bn: "ইতিহাস" },
    geography: { en: "Geography", bn: "ভূগোল" },
    technology: { en: "Technology", bn: "প্রযুক্তি" },
    computer: { en: "Computer & Coding", bn: "কম্পিউটার ও কোডিং" },
    sports: { en: "Sports", bn: "খেলাধুলা" },
    space: { en: "Space", bn: "মহাকাশ" }
  };

  const difficultyPoints = {
    easy: 5,
    medium: 10,
    hard: 20
  };

  let userData = loadUserData();
  let activeRound = loadActiveRound();

  let currentLanguage =
    document.documentElement.lang === "bn" ? "bn" : "en";

  let currentScreen = "none";
  let selectedCategory = "";
  let selectedCount = 10;
  let lastResult = null;

  /* =====================================
     STORAGE
  ===================================== */

  function loadUserData() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      return {
        points: Number(saved?.points) || 0,
        played: Number(saved?.played) || 0,
        history: Array.isArray(saved?.history)
          ? saved.history
          : []
      };
    } catch {
      return { points: 0, played: 0, history: [] };
    }
  }

  function saveUserData() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(userData)
      );
    } catch (error) {
      console.warn("Could not save quiz data.", error);
    }

    updateDashboard();
  }

  function loadActiveRound() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(ROUND_KEY)
      );

      if (
        saved &&
        Array.isArray(saved.questions) &&
        saved.questions.length > 0
      ) {
        return saved;
      }

      return null;
    } catch {
      return null;
    }
  }

  function saveActiveRound() {
    try {
      if (activeRound) {
        localStorage.setItem(
          ROUND_KEY,
          JSON.stringify(activeRound)
        );
      }
    } catch (error) {
      console.warn("Could not save active quiz.", error);
    }
  }

  function clearActiveRound() {
    activeRound = null;

    try {
      localStorage.removeItem(ROUND_KEY);
    } catch (error) {
      console.warn("Could not clear active quiz.", error);
    }
  }

  function getRecentQuestions() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(RECENT_KEY)
      );

      return saved && typeof saved === "object"
        ? saved
        : {};
    } catch {
      return {};
    }
  }

  function saveRecentQuestions(category, ids) {
    try {
      const recent = getRecentQuestions();

      const previous = Array.isArray(recent[category])
        ? recent[category]
        : [];

      recent[category] = [
        ...previous,
        ...ids
      ].slice(-100);

      localStorage.setItem(
        RECENT_KEY,
        JSON.stringify(recent)
      );
    } catch (error) {
      console.warn("Could not save recent questions.", error);
    }
  }

  /* =====================================
     LANGUAGE
  ===================================== */

  function text(en, bn) {
    return currentLanguage === "bn" ? bn : en;
  }

  function updateLanguageButton() {
    const button = document.getElementById(
      "quizLanguageToggle"
    );

    if (!button) return;

    button.textContent =
      currentLanguage === "bn" ? "English" : "বাংলা";
  }

  function setQuizLanguage(language) {
    currentLanguage = language === "bn" ? "bn" : "en";

    if (currentScreen === "start") {
      showStartScreen(selectedCategory);
    } else if (currentScreen === "question") {
      showQuestion();
    } else if (currentScreen === "result" && lastResult) {
      showResult(
        lastResult.correct,
        lastResult.total,
        lastResult.points,
        lastResult.replay
      );
    } else if (currentScreen === "resume") {
      resumeRound();
    }

    updateLanguageButton();
  }

  document.addEventListener(
    "coderRajuLanguageChanged",
    event => {
      const language = event.detail?.language;

      if (language) {
        setQuizLanguage(language);
      }
    }
  );

  /* =====================================
     QUESTION DATA
  ===================================== */

  function getQuestions(category, difficulty) {
    const list = DATA[category];

    if (!Array.isArray(list)) return [];

    return list.filter(question => {
      if (!question) return false;

      const answer = Number(question.answer);

      return (
        question.difficulty === difficulty &&
        typeof question.en === "string" &&
        typeof question.bn === "string" &&
        Array.isArray(question.optionsEn) &&
        Array.isArray(question.optionsBn) &&
        question.optionsEn.length === 4 &&
        question.optionsBn.length === 4 &&
        Number.isInteger(answer) &&
        answer >= 0 &&
        answer <= 3 &&
        question.optionsEn.every(x => typeof x === "string") &&
        question.optionsBn.every(x => typeof x === "string")
      );
    });
  }

  function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [result[i], result[j]] = [
        result[j],
        result[i]
      ];
    }

    return result;
  }

  function getOptionOrder(question) {
    const order = question.optionOrder;

    const valid =
      Array.isArray(order) &&
      order.length === 4 &&
      new Set(order).size === 4 &&
      order.every(value =>
        Number.isInteger(value) &&
        value >= 0 &&
        value <= 3
      );

    if (valid) return order;

    question.optionOrder = shuffle([0, 1, 2, 3]);

    saveActiveRound();

    return question.optionOrder;
  }

  function getCorrectDisplayIndex(question) {
    return getOptionOrder(question).indexOf(
      Number(question.answer)
    );
  }

  /* =====================================
     HTML SAFETY
  ===================================== */

  function escapeHTML(value) {
    return String(value ?? "").replace(
      /[&<>"']/g,
      character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]
    );
  }

  /* =====================================
     MODAL
  ===================================== */

  function createModal() {
    if (document.getElementById("quizPlayModal")) return;

    const modal = document.createElement("div");

    modal.id = "quizPlayModal";

    modal.innerHTML = `
      <div class="quiz-play-box">

        <div class="quiz-modal-topbar">

          <button
            id="quizLanguageToggle"
            type="button"
            aria-label="Change quiz language"
          >বাংলা</button>

          <button
            id="quizClose"
            type="button"
            aria-label="Close quiz"
          >✕</button>

        </div>

        <div id="quizContent"></div>

      </div>
    `;

    Object.assign(modal.style, {
      position: "fixed",
      inset: "0",
      zIndex: "99999",
      background: "rgba(0,0,0,.94)",
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      padding: "12px",
      overflowY: "auto"
    });

    const box = modal.querySelector(".quiz-play-box");

    Object.assign(box.style, {
      width: "100%",
      maxWidth: "760px",
      minHeight: "250px",
      maxHeight: "96dvh",
      overflowY: "auto",
      background: "#102033",
      color: "#ffffff",
      border: "1px solid #00CFFF",
      borderRadius: "16px",
      padding: "20px",
      position: "relative",
      boxSizing: "border-box"
    });

    const topbar = modal.querySelector(
      ".quiz-modal-topbar"
    );

    Object.assign(topbar.style, {
      display: "flex",
      justifyContent: "flex-end",
      gap: "8px",
      marginBottom: "18px"
    });

    const languageButton = modal.querySelector(
      "#quizLanguageToggle"
    );

    Object.assign(languageButton.style, {
      padding: "8px 13px",
      border: "1px solid #00CFFF",
      borderRadius: "8px",
      background: "#243b53",
      color: "#00CFFF",
      cursor: "pointer",
      fontWeight: "bold"
    });

    const closeButton = modal.querySelector("#quizClose");

    Object.assign(closeButton.style, {
      padding: "7px 12px",
      border: "1px solid #ff7777",
      borderRadius: "8px",
      background: "#40252b",
      color: "#ffffff",
      cursor: "pointer",
      fontSize: "17px"
    });

    document.body.appendChild(modal);

    closeButton.addEventListener("click", closeQuiz);

    languageButton.addEventListener("click", () => {
      const nextLanguage =
        currentLanguage === "en" ? "bn" : "en";

      if (typeof window.changeLanguage === "function") {
        window.changeLanguage(nextLanguage);
      } else {
        setQuizLanguage(nextLanguage);
      }
    });

    updateLanguageButton();
  }

  function openModal() {
    createModal();

    const modal = document.getElementById(
      "quizPlayModal"
    );

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeQuiz() {
    const modal = document.getElementById(
      "quizPlayModal"
    );

    if (modal) {
      modal.style.display = "none";
    }

    document.body.style.overflow = "";

    saveActiveRound();

    currentScreen = "none";
  }

  function getContent() {
    return document.getElementById("quizContent");
  }

  /* =====================================
     START SCREEN
  ===================================== */

  function showStartScreen(category) {
    selectedCategory = category;
    currentScreen = "start";

    openModal();

    const content = getContent();

    const name = categoryNames[category] || {
      en: category,
      bn: category
    };

    content.innerHTML = `
      <h2 style="color:#00CFFF">
        ${escapeHTML(text(name.en, name.bn))}
      </h2>

      <p>
        ${text(
          "Choose the number of questions.",
          "কতগুলি প্রশ্ন খেলতে চাও বেছে নাও।"
        )}
      </p>

      <div style="
        display:grid;
        grid-template-columns:repeat(3,1fr);
        gap:10px;
        margin:20px 0;
      ">

        <button class="quiz-count-btn" data-count="10">10</button>
        <button class="quiz-count-btn" data-count="20">20</button>
        <button class="quiz-count-btn" data-count="50">50</button>

      </div>

      <p>
        ${text(
          "Select difficulty",
          "প্রশ্নের কঠিনতার স্তর বেছে নাও"
        )}
      </p>

      <div style="display:grid;gap:10px">

        <button class="quiz-level-btn" data-level="easy">
          ${text("Easy", "সহজ")}
        </button>

        <button class="quiz-level-btn" data-level="medium">
          ${text("Medium", "মাঝারি")}
        </button>

        <button class="quiz-level-btn" data-level="hard">
          ${text("Hard", "কঠিন")}
        </button>

      </div>

      <p id="quizStartMessage"
        style="color:#ffcc66;margin-top:15px">
      </p>
    `;

    styleButtons(content);

    content.querySelectorAll(".quiz-count-btn").forEach(button => {
      button.addEventListener("click", () => {
        selectedCount = Number(button.dataset.count);

        content.querySelectorAll(".quiz-count-btn").forEach(item => {
          const selected = item === button;

          item.style.background =
            selected ? "#00CFFF" : "#243b53";

          item.style.color =
            selected ? "#07111d" : "#ffffff";
        });
      });
    });

    content.querySelectorAll(".quiz-level-btn").forEach(button => {
      button.addEventListener("click", () => {
        startRound(
          category,
          button.dataset.level,
          selectedCount
        );
      });
    });

    const defaultCount = content.querySelector(
      `.quiz-count-btn[data-count="${selectedCount}"]`
    ) || content.querySelector(".quiz-count-btn");

    if (defaultCount) defaultCount.click();

    updateLanguageButton();
  }

  /* =====================================
     START NEW ROUND
  ===================================== */

  function startRound(category, difficulty, requestedCount) {
    const allQuestions = getQuestions(
      category,
      difficulty
    );

    const message = document.getElementById(
      "quizStartMessage"
    );

    if (!allQuestions.length) {
      if (message) {
        message.textContent = text(
          "No questions are available for this difficulty yet.",
          "এই কঠিনতার স্তরে এখনও কোনো প্রশ্ন যোগ করা হয়নি।"
        );
      }

      return;
    }

    const recent = getRecentQuestions();

    const recentIds = Array.isArray(recent[category])
      ? recent[category]
      : [];

    const freshQuestions = allQuestions.filter(
      question => !recentIds.includes(question.id)
    );

    let pool = freshQuestions.length
      ? freshQuestions
      : allQuestions;

    let selected = shuffle(pool).slice(0, requestedCount);

    /*
      If fresh questions are insufficient,
      fill the remaining slots with other questions.
    */

    if (selected.length < requestedCount) {
      const selectedIds = selected.map(q => q.id);

      const remaining = shuffle(
        allQuestions.filter(
          q => !selectedIds.includes(q.id)
        )
      );

      selected = selected.concat(
        remaining.slice(0, requestedCount - selected.length)
      );
    }

    if (!selected.length) return;

    activeRound = {
      category,
      difficulty,
      requestedCount,

      questions: selected.map(question => ({
        id: question.id,
        difficulty: question.difficulty,

        bn: question.bn,
        en: question.en,

        optionsBn: [...question.optionsBn],
        optionsEn: [...question.optionsEn],

        answer: Number(question.answer),

        optionOrder: shuffle([0, 1, 2, 3]),

        explanationBn: question.explanationBn || "",
        explanationEn: question.explanationEn || "",

        selectedAnswer: null,
        answered: false,
        correct: false,
        pointsAwarded: false
      })),

      currentIndex: 0,
      startedAt: Date.now(),
      completed: false
    };

    selectedCategory = category;
    selectedCount = requestedCount;
    lastResult = null;

    saveActiveRound();

    showQuestion();
  }

  /* =====================================
     QUESTION SCREEN
  ===================================== */

  function showQuestion() {
    if (!activeRound) return;

    currentScreen = "question";

    openModal();

    const content = getContent();

    if (!content) return;

    const questions = activeRound.questions;
    const index = activeRound.currentIndex;
    const question = questions[index];

    if (!question) return;

    const total = questions.length;
    const progress = ((index + 1) / total) * 100;

    const questionText = text(
      question.en,
      question.bn
    );

    const optionOrder = getOptionOrder(question);

    const originalOptions =
      currentLanguage === "bn"
        ? question.optionsBn
        : question.optionsEn;

    const options = optionOrder.map(
      originalIndex => originalOptions[originalIndex]
    );

    content.innerHTML = `
      <div style="
        display:flex;
        justify-content:space-between;
        gap:10px;
        flex-wrap:wrap;
      ">

        <strong style="color:#00CFFF">
          ${text("Question", "প্রশ্ন")}
          ${index + 1} / ${total}
        </strong>

        <strong>
          ${text("Points", "পয়েন্ট")}: ${userData.points}
        </strong>

      </div>

      <div style="
        height:8px;
        background:#34495e;
        border-radius:20px;
        margin:15px 0 22px;
        overflow:hidden;
      ">

        <div style="
          height:100%;
          width:${progress}%;
          background:#00CFFF;
        "></div>

      </div>

      <h3 style="line-height:1.6;margin-bottom:20px">
        ${escapeHTML(questionText)}
      </h3>

      <div id="quizOptions" style="display:grid;gap:12px">

        ${options.map((option, i) => `
          <button
            class="quiz-option"
            data-answer="${i}"
            type="button"
            style="
              text-align:left;
              padding:14px;
              border:1px solid #567;
              background:#243b53;
              color:white;
              border-radius:10px;
              font-size:16px;
            "
          >
            ${String.fromCharCode(65 + i)}.
            ${escapeHTML(option)}
          </button>
        `).join("")}

      </div>

      <div id="quizFeedback"
        style="margin-top:18px;line-height:1.6">
      </div>

      <div style="
        display:flex;
        gap:10px;
        justify-content:space-between;
        margin-top:22px;
        flex-wrap:wrap;
      ">

        <button id="quizPrevious" type="button">
          ← ${text("Previous", "আগের প্রশ্ন")}
        </button>

        <button id="quizNext" type="button">
          ${index === total - 1
            ? text("Finish", "শেষ করো")
            : text("Next", "পরের প্রশ্ন")} →
        </button>

      </div>
    `;

    styleButtons(content);

    content.querySelectorAll(".quiz-option").forEach(button => {
      button.addEventListener("click", () => {
        answerQuestion(Number(button.dataset.answer));
      });
    });

    if (question.answered) {
      displaySavedAnswer(question);
    }

    const previousButton = document.getElementById(
      "quizPrevious"
    );

    previousButton.disabled = index === 0;

    previousButton.addEventListener(
      "click",
      previousQuestion
    );

    document.getElementById("quizNext").addEventListener(
      "click",
      nextQuestion
    );

    updateLanguageButton();
  }

  /* =====================================
     ANSWER QUESTION
  ===================================== */

  function answerQuestion(selectedAnswer) {
    if (!activeRound) return;

    const question =
      activeRound.questions[activeRound.currentIndex];

    if (!question || question.answered) return;

    if (
      !Number.isInteger(selectedAnswer) ||
      selectedAnswer < 0 ||
      selectedAnswer > 3
    ) return;

    const optionOrder = getOptionOrder(question);

    const originalSelectedAnswer =
      optionOrder[selectedAnswer];

    question.selectedAnswer = selectedAnswer;
    question.answered = true;

    question.correct =
      originalSelectedAnswer === Number(question.answer);

    if (question.correct && !question.pointsAwarded) {
      const points =
        difficultyPoints[question.difficulty] || 5;

      userData.points += points;
      question.pointsAwarded = true;

      saveUserData();
    }

    saveActiveRound();

    displaySavedAnswer(question);
  }

  /* =====================================
     SHOW ANSWER FEEDBACK
  ===================================== */

  function displaySavedAnswer(question) {
    const content = getContent();

    if (!content) return;

    const buttons = content.querySelectorAll(
      ".quiz-option"
    );

    const correctDisplayIndex =
      getCorrectDisplayIndex(question);

    buttons.forEach((button, index) => {
      button.disabled = true;
      button.style.opacity = "1";

      if (index === correctDisplayIndex) {
        button.style.background = "#176b45";
        button.style.borderColor = "#37d67a";
      } else if (index === question.selectedAnswer) {
        button.style.background = "#8b3030";
        button.style.borderColor = "#ff7777";
      }
    });

    const feedback = document.getElementById(
      "quizFeedback"
    );

    if (!feedback) return;

    const explanation = text(
      question.explanationEn,
      question.explanationBn
    );

    const correctLetter = String.fromCharCode(
      65 + correctDisplayIndex
    );

    if (question.correct) {
      feedback.innerHTML = `
        <strong style="color:#37d67a">
          ✓ ${text("Correct answer!", "সঠিক উত্তর!")}
        </strong>

        <p>
          +${difficultyPoints[question.difficulty] || 5}
          ${text("points", "পয়েন্ট")}
        </p>

        <p>${escapeHTML(explanation)}</p>
      `;
    } else {
      feedback.innerHTML = `
        <strong style="color:#ff7777">
          ✕ ${text("Incorrect answer.", "উত্তরটি ভুল হয়েছে।")}
        </strong>

        <p>
          ${text("Correct answer:", "সঠিক উত্তর:")}
          ${correctLetter}
        </p>

        <p>${escapeHTML(explanation)}</p>
      `;
    }
  }

  /* =====================================
     QUESTION NAVIGATION
  ===================================== */

  function previousQuestion() {
    if (!activeRound) return;

    if (activeRound.currentIndex > 0) {
      activeRound.currentIndex--;

      saveActiveRound();
      showQuestion();
    }
  }

  function nextQuestion() {
    if (!activeRound) return;

    const current =
      activeRound.questions[activeRound.currentIndex];

    if (!current.answered) {
      const feedback = document.getElementById(
        "quizFeedback"
      );

      if (feedback) {
        feedback.textContent = text(
          "Please select an answer first.",
          "আগে একটি উত্তর বেছে নাও।"
        );
      }

      return;
    }

    if (
      activeRound.currentIndex <
      activeRound.questions.length - 1
    ) {
      activeRound.currentIndex++;

      saveActiveRound();
      showQuestion();
    } else {
      finishRound();
    }
  }

  /* =====================================
     FINISH QUIZ
  ===================================== */

  function finishRound() {
    if (!activeRound || activeRound.completed) return;

    const finishedRound = activeRound;

    finishedRound.completed = true;

    const correctCount =
      finishedRound.questions.filter(q => q.correct).length;

    const total = finishedRound.questions.length;

    const ids = finishedRound.questions.map(q => q.id);

    saveRecentQuestions(finishedRound.category, ids);

    userData.played++;

    const earnedPoints =
      finishedRound.questions.reduce(
        (sum, q) => {
          return sum + (
            q.pointsAwarded
              ? difficultyPoints[q.difficulty] || 5
              : 0
          );
        },
        0
      );

    userData.history.unshift({
      category: finishedRound.category,
      difficulty: finishedRound.difficulty,
      total,
      correct: correctCount,
      points: earnedPoints,
      date: new Date().toISOString()
    });

    userData.history = userData.history.slice(0, 50);

    saveUserData();

    const replaySettings = {
      category: finishedRound.category,
      difficulty: finishedRound.difficulty,
      count: finishedRound.requestedCount
    };

    clearActiveRound();

    showResult(
      correctCount,
      total,
      earnedPoints,
      replaySettings
    );
  }

  /* =====================================
     RESULT SCREEN
  ===================================== */

  function showResult(
    correctCount,
    total,
    earnedPoints,
    replaySettings
  ) {
    currentScreen = "result";

    lastResult = {
      correct: correctCount,
      total,
      points: earnedPoints,
      replay: replaySettings || lastResult?.replay
    };

    const content = getContent();

    if (!content) return;

    content.innerHTML = `
      <div style="text-align:center;padding:20px 5px">

        <div style="font-size:55px">🏆</div>

        <h2 style="color:#00CFFF">
          ${text("Quiz Completed!", "কুইজ সম্পন্ন হয়েছে!")}
        </h2>

        <h3 style="font-size:28px;margin:18px 0">
          ${correctCount} / ${total}
        </h3>

        <p>
          ${text("Correct answers", "সঠিক উত্তর")}
        </p>

        <h2 style="color:#37d67a;margin:18px 0">
          +${earnedPoints} ${text("Points", "পয়েন্ট")}
        </h2>

        <div style="
          display:flex;
          justify-content:center;
          gap:12px;
          flex-wrap:wrap;
          margin-top:25px;
        ">

          <button id="quizPlayAgain" type="button">
            ${text("Play Again", "আবার খেলুন")}
          </button>

          <button id="quizDone" type="button">
            ${text("Close", "বন্ধ করুন")}
          </button>

        </div>

      </div>
    `;

    styleButtons(content);

    const playAgain = document.getElementById(
      "quizPlayAgain"
    );

    Object.assign(playAgain.style, {
      background: "#00CFFF",
      color: "#07111d",
      fontWeight: "bold"
    });

    playAgain.addEventListener("click", () => {
      if (!lastResult?.replay) return;

      const settings = lastResult.replay;

      startRound(
        settings.category,
        settings.difficulty,
        settings.count
      );
    });

    document.getElementById("quizDone").addEventListener(
      "click",
      closeQuiz
    );

    updateLanguageButton();
  }

  /* =====================================
     RESUME QUIZ
  ===================================== */

  function resumeRound() {
    if (!activeRound || activeRound.completed) return;

    currentScreen = "resume";

    openModal();

    const content = getContent();

    content.innerHTML = `
      <h2 style="color:#00CFFF">
        ${text(
          "Unfinished Quiz Found",
          "অসমাপ্ত কুইজ পাওয়া গেছে"
        )}
      </h2>

      <p style="line-height:1.7;margin:15px 0">
        ${text(
          "You have an unfinished quiz. Continue from where you stopped?",
          "তোমার একটি কুইজ অসমাপ্ত রয়েছে। আগের জায়গা থেকে চালিয়ে যাবে?"
        )}
      </p>

      <button id="quizResume" type="button">
        ${text("Continue Quiz", "কুইজ চালিয়ে যাও")}
      </button>

      <button id="quizNew" type="button">
        ${text("Start New Quiz", "নতুন কুইজ শুরু করো")}
      </button>
    `;

    styleButtons(content);

    document.getElementById("quizResume").addEventListener(
      "click",
      showQuestion
    );

    document.getElementById("quizNew").addEventListener(
      "click",
      () => {
        clearActiveRound();
        closeQuiz();
      }
    );

    updateLanguageButton();
  }

  /* =====================================
     DASHBOARD
  ===================================== */

  function updateDashboard() {
    const points = document.getElementById(
      "quizTotalPoints"
    );

    const played = document.getElementById(
      "quizPlayed"
    );

    const level = document.getElementById(
      "quizLevel"
    );

    if (points) {
      points.textContent = userData.points;
    }

    if (played) {
      played.textContent = userData.played;
    }

    if (level) {
      level.textContent =
        Math.floor(userData.points / 100) + 1;
    }
  }

  /* =====================================
     BUTTON STYLES
  ===================================== */

  function styleButtons(parent) {
    parent.querySelectorAll(
      ".quiz-count-btn, .quiz-level-btn, " +
      "#quizPrevious, #quizNext, #quizDone, " +
      "#quizPlayAgain, #quizResume, #quizNew"
    ).forEach(button => {
      Object.assign(button.style, {
        padding: "12px 16px",
        border: "1px solid #00CFFF",
        borderRadius: "9px",
        background: "#243b53",
        color: "#ffffff",
        cursor: "pointer",
        fontSize: "15px"
      });
    });
  }

  /* =====================================
     INITIALIZE
  ===================================== */

  function initializeQuiz() {
    createModal();

    currentLanguage =
      document.documentElement.lang === "bn" ? "bn" : "en";

    updateDashboard();

    if (
      activeRound &&
      Array.isArray(activeRound.questions)
    ) {
      activeRound.questions.forEach(question => {
        getOptionOrder(question);
      });

      saveActiveRound();
    }

    document.querySelectorAll(".quiz-start-btn").forEach(button => {
      button.addEventListener("click", () => {
        const category = button.dataset.category;

        if (category && categoryNames[category]) {
          selectedCount = 10;
          showStartScreen(category);
        }
      });
    });

    updateLanguageButton();

    if (activeRound && !activeRound.completed) {
      setTimeout(resumeRound, 300);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeQuiz
    );
  } else {
    initializeQuiz();
  }

})();
