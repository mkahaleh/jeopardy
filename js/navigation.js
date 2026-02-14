/**
 * Jeopardy Kids - D-Pad Navigation System
 * Handles Samsung TV remote control input.
 * Uses a virtual grid map so navigation works correctly even when
 * cells are removed (answered). Finds the nearest focusable neighbor
 * in the requested direction.
 *
 * Samsung TV Remote Key Codes (Tizen):
 *   37 = Left, 38 = Up, 39 = Right, 40 = Down
 *   13 = Enter/OK, 10009 = Back
 */

var Navigation = (function () {
    var currentScreen = null;
    var focusables = [];
    var selectedIndex = 0;
    var gridCols = 1;
    var gridRows = 1;
    var enabled = true;
    var onSelect = null;
    var onBack = null;

    // Tizen key codes
    var KEY = {
        LEFT: 37,
        UP: 38,
        RIGHT: 39,
        DOWN: 40,
        ENTER: 13,
        BACK: 10009,
        BACK_ALT: 8,
        ESC: 27
    };

    function setScreen(screenId, cols, selectCb, backCb) {
        currentScreen = document.getElementById(screenId);
        if (!currentScreen) return;
        gridCols = cols || 1;
        onSelect = selectCb || null;
        onBack = backCb || null;
        refreshFocusables();
        selectedIndex = 0;
        // Find first non-answered focusable
        for (var i = 0; i < focusables.length; i++) {
            if (!focusables[i].classList.contains("answered")) {
                selectedIndex = i;
                break;
            }
        }
        updateFocus();
    }

    function refreshFocusables() {
        if (!currentScreen) {
            focusables = [];
            return;
        }
        // Include ALL focusables (even answered) to preserve grid positions
        focusables = Array.prototype.slice.call(
            currentScreen.querySelectorAll(".focusable")
        );
        gridRows = Math.ceil(focusables.length / gridCols);
    }

    function updateFocus() {
        // Remove old selection within current screen only
        if (currentScreen) {
            var all = currentScreen.querySelectorAll(".selected");
            for (var i = 0; i < all.length; i++) {
                all[i].classList.remove("selected");
            }
        }
        if (focusables[selectedIndex]) {
            focusables[selectedIndex].classList.add("selected");
        }
    }

    function isSkippable(el) {
        return el.classList.contains("answered");
    }

    function moveFocus(direction) {
        if (!enabled || focusables.length === 0) return;

        var row = Math.floor(selectedIndex / gridCols);
        var col = selectedIndex % gridCols;
        var newRow = row;
        var newCol = col;
        var dr = 0, dc = 0;

        switch (direction) {
            case "left":  dc = -1; break;
            case "right": dc = 1;  break;
            case "up":    dr = -1; break;
            case "down":  dr = 1;  break;
        }

        // Search in the requested direction, skipping answered cells
        newRow = row + dr;
        newCol = col + dc;

        while (newRow >= 0 && newRow < gridRows && newCol >= 0 && newCol < gridCols) {
            var idx = newRow * gridCols + newCol;
            if (idx >= 0 && idx < focusables.length && !isSkippable(focusables[idx])) {
                selectedIndex = idx;
                updateFocus();
                SoundManager.navigate();
                return;
            }
            newRow += dr;
            newCol += dc;
        }
        // No valid target found in that direction - stay put
    }

    function handleKey(e) {
        if (!enabled) return;

        var code = e.keyCode;

        switch (code) {
            case KEY.LEFT:
                e.preventDefault();
                moveFocus("left");
                break;
            case KEY.RIGHT:
                e.preventDefault();
                moveFocus("right");
                break;
            case KEY.UP:
                e.preventDefault();
                moveFocus("up");
                break;
            case KEY.DOWN:
                e.preventDefault();
                moveFocus("down");
                break;
            case KEY.ENTER:
                e.preventDefault();
                SoundManager.select();
                if (onSelect && focusables[selectedIndex] && !isSkippable(focusables[selectedIndex])) {
                    onSelect(focusables[selectedIndex], selectedIndex);
                }
                break;
            case KEY.BACK:
            case KEY.BACK_ALT:
            case KEY.ESC:
                e.preventDefault();
                if (onBack) {
                    onBack();
                }
                break;
        }
    }

    // Register Tizen remote keys
    function registerKeys() {
        try {
            if (window.tizen && tizen.tvinputdevice) {
                tizen.tvinputdevice.registerKey("MediaPlayPause");
                tizen.tvinputdevice.registerKey("MediaPlay");
                tizen.tvinputdevice.registerKey("MediaPause");
            }
        } catch (e) {
            // Not running on Tizen - ignore
        }
    }

    document.addEventListener("keydown", handleKey);
    registerKeys();

    return {
        setScreen: setScreen,
        refreshFocusables: refreshFocusables,
        updateFocus: updateFocus,
        setEnabled: function (val) { enabled = val; },
        getSelectedIndex: function () { return selectedIndex; },
        setSelectedIndex: function (idx) {
            if (idx >= 0 && idx < focusables.length) {
                selectedIndex = idx;
                updateFocus();
            }
        },
        KEY: KEY
    };
})();
