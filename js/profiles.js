/**
 * Jeopardy Kids - Player Profile Manager
 * Stores profiles in localStorage. Each profile tracks:
 *   name, avatar, totalStars, gamesPlayed, bestScore
 * Max 6 profiles (fits TV grid nicely).
 */

var Profiles = (function () {
    var STORAGE_KEY = "jeopardy_kids_profiles";
    var ACTIVE_KEY = "jeopardy_kids_active";
    var MAX_PROFILES = 6;

    var AVATARS = [
        "\uD83E\uDD81", "\uD83D\uDC3B", "\uD83E\uDD8A", "\uD83D\uDC36",
        "\uD83D\uDC31", "\uD83D\uDC30", "\uD83E\uDD84", "\uD83D\uDC2C",
        "\uD83E\uDD89", "\uD83D\uDC28", "\uD83D\uDC3C", "\uD83D\uDC27"
    ];

    var NAMES = [
        "Alex", "Sam", "Max", "Zoe",
        "Mia", "Leo", "Ava", "Eli",
        "Ivy", "Ben", "Lily", "Jack"
    ];

    function loadAll() {
        try {
            var data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            return [];
        }
    }

    function saveAll(profiles) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
        } catch (e) {
            // Storage full or unavailable
        }
    }

    function getActiveId() {
        try {
            return localStorage.getItem(ACTIVE_KEY) || null;
        } catch (e) {
            return null;
        }
    }

    function setActiveId(id) {
        try {
            if (id) {
                localStorage.setItem(ACTIVE_KEY, id);
            } else {
                localStorage.removeItem(ACTIVE_KEY);
            }
        } catch (e) {
            // Ignore
        }
    }

    function generateId() {
        return "p_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    }

    return {
        AVATARS: AVATARS,
        NAMES: NAMES,
        MAX_PROFILES: MAX_PROFILES,

        getAll: function () {
            return loadAll();
        },

        getActive: function () {
            var id = getActiveId();
            if (!id) return null;
            var profiles = loadAll();
            for (var i = 0; i < profiles.length; i++) {
                if (profiles[i].id === id) return profiles[i];
            }
            return null;
        },

        setActive: function (id) {
            setActiveId(id);
        },

        create: function (name, avatar) {
            var profiles = loadAll();
            if (profiles.length >= MAX_PROFILES) return null;
            var profile = {
                id: generateId(),
                name: name,
                avatar: avatar,
                totalStars: 0,
                gamesPlayed: 0,
                bestScore: 0
            };
            profiles.push(profile);
            saveAll(profiles);
            setActiveId(profile.id);
            return profile;
        },

        updateAfterGame: function (starsEarned) {
            var id = getActiveId();
            if (!id) return;
            var profiles = loadAll();
            for (var i = 0; i < profiles.length; i++) {
                if (profiles[i].id === id) {
                    profiles[i].totalStars += starsEarned;
                    profiles[i].gamesPlayed += 1;
                    if (starsEarned > profiles[i].bestScore) {
                        profiles[i].bestScore = starsEarned;
                    }
                    saveAll(profiles);
                    return profiles[i];
                }
            }
            return null;
        },

        deleteProfile: function (id) {
            var profiles = loadAll();
            var filtered = [];
            for (var i = 0; i < profiles.length; i++) {
                if (profiles[i].id !== id) filtered.push(profiles[i]);
            }
            saveAll(filtered);
            if (getActiveId() === id) {
                setActiveId(null);
            }
        },

        hasProfiles: function () {
            return loadAll().length > 0;
        },

        isFull: function () {
            return loadAll().length >= MAX_PROFILES;
        }
    };
})();
