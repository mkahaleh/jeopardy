/**
 * Jeopardy Kids - Game Engine
 * Core game logic: board generation, clue flow, scoring, Daily Double, and final screen.
 * Optimized for Samsung TV Tizen 6 performance.
 */

var Game = (function () {
    // --- State ---
    var score = 0;
    var answered = 0;
    var totalClues = 0;
    var boardState = [];       // [cat][row] = { clue, answered, dailyDouble }
    var currentClue = null;
    var currentCatIdx = -1;
    var currentRowIdx = -1;
    var timerInterval = null;
    var timerRemaining = 0;
    var TIMER_SECONDS = 15;
    var dailyDoubleIdx = -1;
    var dailyDoubleRow = -1;
    var isDailyDoubleActive = false;
    var BOARD_COLS = 5;
    var gameCategories = [];   // 5 randomly selected from CATEGORIES pool each game

    // --- DOM Cache (populated once) ---
    var screens = {};
    var dom = {};

    // Reusable element for HTML escaping
    var escapeDiv = null;

    function cacheDom() {
        screens.title = document.getElementById("screen-title");
        screens.howto = document.getElementById("screen-howto");
        screens.board = document.getElementById("screen-board");
        screens.clue = document.getElementById("screen-clue");
        screens.result = document.getElementById("screen-result");
        screens.final = document.getElementById("screen-final");

        dom.board = document.getElementById("game-board");
        dom.scoreDisplay = document.getElementById("score-display");
        dom.progressDisplay = document.getElementById("progress-display");
        dom.clueCategory = document.getElementById("clue-category");
        dom.clueStars = document.getElementById("clue-stars");
        dom.clueText = document.getElementById("clue-text");
        dom.clueAnswers = document.getElementById("clue-answers");
        dom.timerBar = document.getElementById("timer-bar");
        dom.resultContainer = document.getElementById("result-container");
        dom.resultIcon = document.getElementById("result-icon");
        dom.resultMessage = document.getElementById("result-message");
        dom.resultAnswer = document.getElementById("result-answer");
        dom.resultScore = document.getElementById("result-score");
        dom.finalTitle = document.getElementById("final-title");
        dom.finalStars = document.getElementById("final-stars");
        dom.finalScore = document.getElementById("final-score");
        dom.finalMessage = document.getElementById("final-message");

        escapeDiv = document.createElement("div");
    }

    // --- Screen Management ---
    function showScreen(name) {
        Object.keys(screens).forEach(function (key) {
            screens[key].classList.remove("active");
        });
        if (screens[name]) {
            screens[name].classList.add("active");
        }
    }

    // --- Shuffle helper ---
    function shuffle(arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = a[i];
            a[i] = a[j];
            a[j] = tmp;
        }
        return a;
    }

    // --- Build Board ---
    function buildBoard() {
        score = 0;
        answered = 0;

        // Pick 5 random categories from the full pool
        gameCategories = shuffle(CATEGORIES).slice(0, BOARD_COLS);

        totalClues = gameCategories.length * 3;
        boardState = [];

        // Pick a random Daily Double position
        dailyDoubleIdx = Math.floor(Math.random() * gameCategories.length);
        dailyDoubleRow = Math.floor(Math.random() * 3);

        // Build state
        for (var c = 0; c < gameCategories.length; c++) {
            boardState[c] = [];
            for (var r = 0; r < 3; r++) {
                var cluePool = gameCategories[c].clues[r];
                var clue = cluePool[Math.floor(Math.random() * cluePool.length)];
                boardState[c][r] = {
                    clue: clue,
                    answered: false,
                    dailyDouble: (c === dailyDoubleIdx && r === dailyDoubleRow)
                };
            }
        }

        renderBoard();
        updateScoreDisplay();
    }

    function renderBoard() {
        var html = "";

        // Category headers
        for (var c = 0; c < gameCategories.length; c++) {
            html += '<div class="board-category">' +
                '<span class="category-icon">' + gameCategories[c].icon + '</span>' +
                '<span class="category-label">' + gameCategories[c].name + '</span>' +
                '</div>';
        }

        // Clue cells (rows of stars)
        var starLabels = ["\u2B50", "\u2B50\u2B50", "\u2B50\u2B50\u2B50"];
        for (var r = 0; r < 3; r++) {
            for (var c = 0; c < gameCategories.length; c++) {
                var cls = "board-cell focusable";
                if (boardState[c][r].answered) cls += " answered";
                html += '<div class="' + cls + '" data-cat="' + c + '" data-row="' + r + '">' +
                    '<span class="cell-stars">' + starLabels[r] + '</span>' +
                    '</div>';
            }
        }

        dom.board.innerHTML = html;
    }

    function updateScoreDisplay() {
        dom.scoreDisplay.textContent = score + " \u2B50";
        dom.progressDisplay.textContent = answered + " / " + totalClues;
    }

    // --- Mark cell as answered in DOM ---
    function markCellAnswered(catIdx, rowIdx) {
        var cell = dom.board.querySelector(
            '.board-cell[data-cat="' + catIdx + '"][data-row="' + rowIdx + '"]'
        );
        if (cell) {
            cell.classList.add("answered");
        }
    }

    // --- Navigation Handlers ---
    function setupTitleNav() {
        showScreen("title");
        Navigation.setScreen("screen-title", 1, function (el) {
            SoundManager.init();
            var action = el.getAttribute("data-action");
            if (action === "play") {
                startGame();
            } else if (action === "how-to") {
                setupHowToNav();
            }
        }, function () {
            // Back on title exits the app (Tizen certification requirement)
            exitApp();
        });
    }

    function exitApp() {
        try {
            if (window.tizen && tizen.application) {
                tizen.application.getCurrentApplication().exit();
            }
        } catch (e) {
            // Not running on Tizen - ignore
        }
    }

    function setupHowToNav() {
        showScreen("howto");
        Navigation.setScreen("screen-howto", 1, function (el) {
            var action = el.getAttribute("data-action");
            if (action === "back") {
                setupTitleNav();
            }
        }, function () {
            setupTitleNav();
        });
    }

    function startGame() {
        buildBoard();
        setupBoardNav();
    }

    function setupBoardNav() {
        showScreen("board");
        Navigation.setScreen("screen-board", BOARD_COLS, function (el) {
            var catIdx = parseInt(el.getAttribute("data-cat"), 10);
            var rowIdx = parseInt(el.getAttribute("data-row"), 10);
            if (boardState[catIdx][rowIdx].answered) return;
            selectClue(catIdx, rowIdx);
        }, function () {
            setupTitleNav();
        });
    }

    // --- Clue Flow ---
    function selectClue(catIdx, rowIdx) {
        currentCatIdx = catIdx;
        currentRowIdx = rowIdx;
        currentClue = boardState[catIdx][rowIdx].clue;
        var isDd = boardState[catIdx][rowIdx].dailyDouble;

        if (isDd) {
            showDailyDouble(function () {
                showClue(catIdx, rowIdx, true);
            });
        } else {
            showClue(catIdx, rowIdx, false);
        }
    }

    function showDailyDouble(callback) {
        isDailyDoubleActive = true;
        Navigation.setEnabled(false);
        SoundManager.dailyDouble();

        var overlay = document.createElement("div");
        overlay.className = "daily-double-overlay";
        overlay.innerHTML = '<div class="daily-double-text">DAILY DOUBLE!</div>' +
            '<div class="daily-double-sub">Double the stars!</div>';
        document.body.appendChild(overlay);

        requestAnimationFrame(function () {
            overlay.classList.add("visible");
        });

        setTimeout(function () {
            overlay.classList.remove("visible");
            setTimeout(function () {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
                isDailyDoubleActive = false;
                Navigation.setEnabled(true);
                callback();
            }, 300);
        }, 2200);
    }

    function showClue(catIdx, rowIdx, isDd) {
        var stars = rowIdx + 1;
        var cat = gameCategories[catIdx];

        dom.clueCategory.textContent = cat.icon + " " + cat.name;

        var starStr = "";
        for (var i = 0; i < stars; i++) starStr += "\u2B50";
        if (isDd) starStr += " x2";
        dom.clueStars.textContent = starStr;

        dom.clueText.textContent = currentClue.clue;

        // Shuffle answers
        var answers = shuffle([currentClue.answer].concat(currentClue.decoys));

        var html = "";
        for (var a = 0; a < answers.length; a++) {
            html += '<div class="answer-btn focusable" data-answer="' +
                escapeAttr(answers[a]) + '">' + escapeHtml(answers[a]) + '</div>';
        }
        dom.clueAnswers.innerHTML = html;

        showScreen("clue");

        // Timer
        dom.timerBar.style.transform = "scaleX(1)";
        dom.timerBar.classList.remove("warning");
        timerRemaining = TIMER_SECONDS * 10;

        Navigation.setScreen("screen-clue", 2, function (el) {
            var chosen = el.getAttribute("data-answer");
            submitAnswer(chosen, isDd);
        }, function () {
            // Back from clue = skip (counts as unanswered, return to board)
            clearInterval(timerInterval);
            submitAnswer(null, isDd);
        });

        startTimer(isDd);
    }

    function startTimer(isDd) {
        clearInterval(timerInterval);
        timerInterval = setInterval(function () {
            timerRemaining--;
            var pct = timerRemaining / (TIMER_SECONDS * 10);
            dom.timerBar.style.transform = "scaleX(" + Math.max(0, pct) + ")";

            if (pct < 0.3 && !dom.timerBar.classList.contains("warning")) {
                dom.timerBar.classList.add("warning");
            }

            if (timerRemaining === 30) {
                SoundManager.timerWarn();
            }

            if (timerRemaining <= 0) {
                clearInterval(timerInterval);
                submitAnswer(null, isDd);
            }
        }, 100);
    }

    function submitAnswer(chosen, isDd) {
        clearInterval(timerInterval);
        Navigation.setEnabled(false);

        var isCorrect = (chosen === currentClue.answer);
        var stars = currentRowIdx + 1;
        if (isDd) stars *= 2;

        // Highlight correct/incorrect answers
        var btns = dom.clueAnswers.querySelectorAll(".answer-btn");
        for (var i = 0; i < btns.length; i++) {
            var btnAnswer = btns[i].getAttribute("data-answer");
            if (btnAnswer === currentClue.answer) {
                btns[i].classList.add("correct");
            } else if (btnAnswer === chosen) {
                btns[i].classList.add("incorrect");
            }
        }

        if (isCorrect) {
            score += stars;
            SoundManager.correct();
        } else {
            SoundManager.incorrect();
        }

        // Mark as answered
        boardState[currentCatIdx][currentRowIdx].answered = true;
        answered++;
        markCellAnswered(currentCatIdx, currentRowIdx);

        // Show result after brief delay to see highlighting
        setTimeout(function () {
            showResult(isCorrect, stars);
        }, 1200);
    }

    function showResult(isCorrect, stars) {
        // Reset animation state
        dom.resultContainer.classList.remove("animate-in");

        if (isCorrect) {
            dom.resultIcon.textContent = "\uD83C\uDF89";
            dom.resultMessage.textContent = getCorrectMessage();
            dom.resultMessage.className = "result-message correct";
            dom.resultAnswer.textContent = "";
            dom.resultScore.textContent = "+" + stars + " \u2B50";
        } else {
            dom.resultIcon.textContent = "\uD83D\uDE0A";
            dom.resultMessage.textContent = getIncorrectMessage();
            dom.resultMessage.className = "result-message incorrect";
            dom.resultAnswer.textContent = "The answer was: " + currentClue.answer;
            dom.resultScore.textContent = "";
        }

        showScreen("result");
        updateScoreDisplay();

        // Double rAF to ensure the browser processes the class removal
        // before re-adding, so the transition replays reliably on Tizen WebKit
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                dom.resultContainer.classList.add("animate-in");
            });
        });

        // Auto-advance
        setTimeout(function () {
            Navigation.setEnabled(true);
            if (answered >= totalClues) {
                showFinalScreen();
            } else {
                setupBoardNav();
            }
        }, 2500);
    }

    // --- Encouraging messages ---
    var correctMessages = [
        "Great Job!", "Amazing!", "You Got It!", "Super Star!",
        "Wonderful!", "You Rock!", "Brilliant!", "Way To Go!"
    ];
    var incorrectMessages = [
        "Good Try!", "Almost!", "Nice Effort!", "Keep Going!",
        "So Close!", "You'll Get It!", "Don't Give Up!"
    ];

    function getCorrectMessage() {
        return correctMessages[Math.floor(Math.random() * correctMessages.length)];
    }

    function getIncorrectMessage() {
        return incorrectMessages[Math.floor(Math.random() * incorrectMessages.length)];
    }

    // --- Final Screen ---
    function showFinalScreen() {
        var maxScore = 0;
        for (var r = 0; r < 3; r++) {
            maxScore += (r + 1) * gameCategories.length;
        }
        // Account for daily double (one clue worth double)
        maxScore += (dailyDoubleRow + 1);

        var pct = Math.round((score / maxScore) * 100);

        var title, message, starDisplay;

        if (pct >= 80) {
            title = "SUPERSTAR!";
            message = "You are a Jeopardy champion! Incredible job!";
            starDisplay = "\u2B50\u2B50\u2B50\u2B50\u2B50";
        } else if (pct >= 60) {
            title = "GREAT JOB!";
            message = "You really know your stuff! Keep learning!";
            starDisplay = "\u2B50\u2B50\u2B50\u2B50";
        } else if (pct >= 40) {
            title = "WELL DONE!";
            message = "Nice playing! You are getting better every time!";
            starDisplay = "\u2B50\u2B50\u2B50";
        } else if (pct >= 20) {
            title = "GOOD TRY!";
            message = "Keep playing and you will learn so much more!";
            starDisplay = "\u2B50\u2B50";
        } else {
            title = "NICE EFFORT!";
            message = "Every game makes you smarter! Play again!";
            starDisplay = "\u2B50";
        }

        dom.finalTitle.textContent = title;
        dom.finalStars.textContent = starDisplay;
        dom.finalScore.textContent = "You earned " + score + " stars!";
        dom.finalMessage.textContent = message;

        showScreen("final");
        SoundManager.fanfare();

        Navigation.setScreen("screen-final", 1, function (el) {
            var action = el.getAttribute("data-action");
            if (action === "play-again") {
                startGame();
            } else if (action === "main-menu") {
                setupTitleNav();
            }
        }, function () {
            setupTitleNav();
        });
    }

    // --- Helpers ---
    function escapeHtml(str) {
        escapeDiv.textContent = str;
        return escapeDiv.innerHTML;
    }

    function escapeAttr(str) {
        return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;")
                  .replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    // --- Init ---
    function init() {
        cacheDom();
        setupTitleNav();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

    return {
        start: startGame,
        getScore: function () { return score; }
    };
})();
