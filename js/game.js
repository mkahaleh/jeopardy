/**
 * Jeopardy Kids - Game Engine
 * Core game logic: profiles, board generation, clue flow, scoring, Daily Double, final screen.
 * Optimized for Samsung TV Tizen 6 performance.
 */

var Game = (function () {
    // --- State ---
    var score = 0;
    var answered = 0;
    var totalClues = 0;
    var boardState = [];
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
    var gameCategories = [];
    var chosenAvatar = "";

    // --- DOM Cache ---
    var screens = {};
    var dom = {};
    var escapeDiv = null;

    function cacheDom() {
        screens.profiles = document.getElementById("screen-profiles");
        screens.avatar = document.getElementById("screen-avatar");
        screens.name = document.getElementById("screen-name");
        screens.title = document.getElementById("screen-title");
        screens.howto = document.getElementById("screen-howto");
        screens.board = document.getElementById("screen-board");
        screens.clue = document.getElementById("screen-clue");
        screens.result = document.getElementById("screen-result");
        screens.final = document.getElementById("screen-final");

        dom.profilesGrid = document.getElementById("profiles-grid");
        dom.avatarGrid = document.getElementById("avatar-grid");
        dom.nameGrid = document.getElementById("name-grid");
        dom.chosenAvatar = document.getElementById("chosen-avatar");
        dom.titlePlayer = document.getElementById("title-player");
        dom.boardAvatar = document.getElementById("board-avatar");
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
        dom.finalStats = document.getElementById("final-stats");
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

    // --- Shuffle ---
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

    // ========================================================
    //  PROFILE SCREENS
    // ========================================================

    function setupProfileSelectNav() {
        renderProfilesGrid();
        showScreen("profiles");
        var cols = 3;
        Navigation.setScreen("screen-profiles", cols, function (el) {
            SoundManager.init();
            var pid = el.getAttribute("data-profile-id");
            if (pid === "new") {
                setupAvatarPickNav();
            } else {
                Profiles.setActive(pid);
                setupTitleNav();
            }
        }, function () {
            exitApp();
        });
    }

    function renderProfilesGrid() {
        var profiles = Profiles.getAll();
        var html = "";

        for (var i = 0; i < profiles.length; i++) {
            var p = profiles[i];
            html += '<div class="profile-card focusable" data-profile-id="' + escapeAttr(p.id) + '">' +
                '<span class="profile-avatar">' + p.avatar + '</span>' +
                '<span class="profile-name">' + escapeHtml(p.name) + '</span>' +
                '<span class="profile-stats">' + p.totalStars + ' \u2B50  \u00B7  ' + p.gamesPlayed + ' games</span>' +
                '</div>';
        }

        if (!Profiles.isFull()) {
            html += '<div class="profile-card new-player focusable" data-profile-id="new">' +
                '<span class="profile-avatar">+</span>' +
                '<span class="profile-name">New Player</span>' +
                '<span class="profile-stats"></span>' +
                '</div>';
        }

        dom.profilesGrid.innerHTML = html;
    }

    // --- Avatar Pick ---
    function setupAvatarPickNav() {
        renderAvatarGrid();
        showScreen("avatar");
        Navigation.setScreen("screen-avatar", 4, function (el) {
            chosenAvatar = el.getAttribute("data-avatar");
            setupNamePickNav();
        }, function () {
            setupProfileSelectNav();
        });
    }

    function renderAvatarGrid() {
        var avatars = Profiles.AVATARS;
        var html = "";
        for (var i = 0; i < avatars.length; i++) {
            html += '<div class="avatar-option focusable" data-avatar="' + avatars[i] + '">' +
                avatars[i] + '</div>';
        }
        dom.avatarGrid.innerHTML = html;
    }

    // --- Name Pick ---
    function setupNamePickNav() {
        dom.chosenAvatar.textContent = chosenAvatar;
        renderNameGrid();
        showScreen("name");
        Navigation.setScreen("screen-name", 4, function (el) {
            var name = el.getAttribute("data-name");
            var profile = Profiles.create(name, chosenAvatar);
            if (profile) {
                SoundManager.correct();
                setupTitleNav();
            }
        }, function () {
            setupAvatarPickNav();
        });
    }

    function renderNameGrid() {
        var names = Profiles.NAMES;
        var html = "";
        for (var i = 0; i < names.length; i++) {
            html += '<div class="name-option focusable" data-name="' + escapeAttr(names[i]) + '">' +
                escapeHtml(names[i]) + '</div>';
        }
        dom.nameGrid.innerHTML = html;
    }

    // ========================================================
    //  TITLE SCREEN
    // ========================================================

    function setupTitleNav() {
        updateTitlePlayer();
        showScreen("title");
        Navigation.setScreen("screen-title", 1, function (el) {
            SoundManager.init();
            var action = el.getAttribute("data-action");
            if (action === "play") {
                startGame();
            } else if (action === "switch-player") {
                setupProfileSelectNav();
            } else if (action === "how-to") {
                setupHowToNav();
            }
        }, function () {
            exitApp();
        });
    }

    function updateTitlePlayer() {
        var p = Profiles.getActive();
        if (p) {
            dom.titlePlayer.innerHTML =
                '<span class="title-player-avatar">' + p.avatar + '</span>' +
                '<span class="title-player-name">' + escapeHtml(p.name) + '</span>' +
                '<span class="title-player-stars">' + p.totalStars + ' \u2B50</span>';
        } else {
            dom.titlePlayer.innerHTML = '';
        }
    }

    function exitApp() {
        try {
            if (window.tizen && tizen.application) {
                tizen.application.getCurrentApplication().exit();
            }
        } catch (e) {}
    }

    function setupHowToNav() {
        showScreen("howto");
        Navigation.setScreen("screen-howto", 1, function (el) {
            if (el.getAttribute("data-action") === "back") {
                setupTitleNav();
            }
        }, function () {
            setupTitleNav();
        });
    }

    // ========================================================
    //  GAME BOARD
    // ========================================================

    function startGame() {
        buildBoard();
        setupBoardNav();
    }

    function buildBoard() {
        score = 0;
        answered = 0;
        gameCategories = shuffle(CATEGORIES).slice(0, BOARD_COLS);
        totalClues = gameCategories.length * 3;
        boardState = [];
        dailyDoubleIdx = Math.floor(Math.random() * gameCategories.length);
        dailyDoubleRow = Math.floor(Math.random() * 3);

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

        // Show player avatar on board
        var p = Profiles.getActive();
        dom.boardAvatar.textContent = p ? p.avatar : "";
    }

    function renderBoard() {
        var html = "";
        for (var c = 0; c < gameCategories.length; c++) {
            html += '<div class="board-category">' +
                '<span class="category-icon">' + gameCategories[c].icon + '</span>' +
                '<span class="category-label">' + gameCategories[c].name + '</span>' +
                '</div>';
        }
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

    function markCellAnswered(catIdx, rowIdx) {
        var cell = dom.board.querySelector(
            '.board-cell[data-cat="' + catIdx + '"][data-row="' + rowIdx + '"]'
        );
        if (cell) cell.classList.add("answered");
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

    // ========================================================
    //  CLUE FLOW
    // ========================================================

    function selectClue(catIdx, rowIdx) {
        currentCatIdx = catIdx;
        currentRowIdx = rowIdx;
        currentClue = boardState[catIdx][rowIdx].clue;
        var isDd = boardState[catIdx][rowIdx].dailyDouble;
        if (isDd) {
            showDailyDouble(function () { showClue(catIdx, rowIdx, true); });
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
        requestAnimationFrame(function () { overlay.classList.add("visible"); });
        setTimeout(function () {
            overlay.classList.remove("visible");
            setTimeout(function () {
                if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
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

        var answers = shuffle([currentClue.answer].concat(currentClue.decoys));
        var html = "";
        for (var a = 0; a < answers.length; a++) {
            html += '<div class="answer-btn focusable" data-answer="' +
                escapeAttr(answers[a]) + '">' + escapeHtml(answers[a]) + '</div>';
        }
        dom.clueAnswers.innerHTML = html;

        showScreen("clue");
        dom.timerBar.style.transform = "scaleX(1)";
        dom.timerBar.classList.remove("warning");
        timerRemaining = TIMER_SECONDS * 10;

        Navigation.setScreen("screen-clue", 2, function (el) {
            submitAnswer(el.getAttribute("data-answer"), isDd);
        }, function () {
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
            if (timerRemaining === 30) SoundManager.timerWarn();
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

        var btns = dom.clueAnswers.querySelectorAll(".answer-btn");
        for (var i = 0; i < btns.length; i++) {
            var ba = btns[i].getAttribute("data-answer");
            if (ba === currentClue.answer) btns[i].classList.add("correct");
            else if (ba === chosen) btns[i].classList.add("incorrect");
        }

        if (isCorrect) { score += stars; SoundManager.correct(); }
        else { SoundManager.incorrect(); }

        boardState[currentCatIdx][currentRowIdx].answered = true;
        answered++;
        markCellAnswered(currentCatIdx, currentRowIdx);

        setTimeout(function () { showResult(isCorrect, stars); }, 1200);
    }

    // ========================================================
    //  RESULT & FINAL
    // ========================================================

    function showResult(isCorrect, stars) {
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
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                dom.resultContainer.classList.add("animate-in");
            });
        });
        setTimeout(function () {
            Navigation.setEnabled(true);
            if (answered >= totalClues) showFinalScreen();
            else setupBoardNav();
        }, 2500);
    }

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

    function showFinalScreen() {
        // Save to profile
        var updated = Profiles.updateAfterGame(score);

        var maxScore = 0;
        for (var r = 0; r < 3; r++) {
            maxScore += (r + 1) * gameCategories.length;
        }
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

        // Show cumulative profile stats
        if (updated) {
            dom.finalStats.textContent = updated.avatar + " " + updated.name +
                "  \u00B7  Total: " + updated.totalStars + " \u2B50  \u00B7  Best: " +
                updated.bestScore + " \u2B50  \u00B7  Games: " + updated.gamesPlayed;
        } else {
            dom.finalStats.textContent = "";
        }

        showScreen("final");
        SoundManager.fanfare();

        Navigation.setScreen("screen-final", 1, function (el) {
            var action = el.getAttribute("data-action");
            if (action === "play-again") startGame();
            else if (action === "main-menu") setupTitleNav();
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
        // If there's an active profile, go straight to title. Otherwise show profile select.
        var active = Profiles.getActive();
        if (active) {
            setupTitleNav();
        } else {
            setupProfileSelectNav();
        }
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
