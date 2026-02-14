/**
 * Jeopardy Kids - Sound System
 * Lightweight synthesized sounds using Web Audio API.
 * Zero external audio files required.
 */

var SoundManager = (function () {
    var ctx = null;

    function getCtx() {
        if (!ctx) {
            try {
                ctx = new (window.AudioContext || window.webkitAudioContext)();
            } catch (e) {
                return null;
            }
        }
        return ctx;
    }

    function playTone(freq, duration, type, volume) {
        var c = getCtx();
        if (!c) return;
        var osc = c.createOscillator();
        var gain = c.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freq, c.currentTime);
        gain.gain.setValueAtTime(volume || 0.3, c.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(c.currentTime);
        osc.stop(c.currentTime + duration);
        // Disconnect after playback to free resources on Tizen
        osc.onended = function () {
            osc.disconnect();
            gain.disconnect();
        };
    }

    function playNotes(notes, interval) {
        notes.forEach(function (n, i) {
            setTimeout(function () {
                playTone(n.freq, n.dur || 0.2, n.type || "sine", n.vol || 0.25);
            }, i * (interval || 150));
        });
    }

    return {
        navigate: function () {
            playTone(800, 0.06, "sine", 0.12);
        },

        select: function () {
            playTone(600, 0.1, "sine", 0.2);
            setTimeout(function () { playTone(900, 0.1, "sine", 0.2); }, 80);
        },

        reveal: function () {
            playNotes([
                { freq: 400, dur: 0.12 },
                { freq: 600, dur: 0.12 },
                { freq: 800, dur: 0.2 }
            ], 100);
        },

        correct: function () {
            playNotes([
                { freq: 523, dur: 0.15, vol: 0.3 },
                { freq: 659, dur: 0.15, vol: 0.3 },
                { freq: 784, dur: 0.15, vol: 0.3 },
                { freq: 1047, dur: 0.35, vol: 0.35 }
            ], 120);
        },

        incorrect: function () {
            playTone(300, 0.3, "sine", 0.15);
            setTimeout(function () { playTone(250, 0.4, "sine", 0.12); }, 200);
        },

        dailyDouble: function () {
            playNotes([
                { freq: 392, dur: 0.15, vol: 0.3 },
                { freq: 392, dur: 0.15, vol: 0.3 },
                { freq: 523, dur: 0.15, vol: 0.3 },
                { freq: 392, dur: 0.15, vol: 0.3 },
                { freq: 523, dur: 0.15, vol: 0.3 },
                { freq: 659, dur: 0.4, vol: 0.35 }
            ], 140);
        },

        fanfare: function () {
            playNotes([
                { freq: 523, dur: 0.2, vol: 0.3 },
                { freq: 659, dur: 0.2, vol: 0.3 },
                { freq: 784, dur: 0.2, vol: 0.3 },
                { freq: 1047, dur: 0.15, vol: 0.3 },
                { freq: 784, dur: 0.15, vol: 0.3 },
                { freq: 1047, dur: 0.5, vol: 0.35 }
            ], 160);
        },

        timerWarn: function () {
            playTone(880, 0.08, "square", 0.1);
        },

        init: function () {
            var c = getCtx();
            if (c && c.state === "suspended") {
                c.resume();
            }
        }
    };
})();
