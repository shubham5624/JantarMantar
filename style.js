/* ============================================
   STUDENT PROTEST SIMULATOR - STYLE.CSS
   Pure CSS, no frameworks, no external deps
   ============================================ */

/* ---- CSS Variables ---- */
:root {
    --bg-dark: #1a1a2e;
    --bg-panel: #16213e;
    --accent-orange: #ff6b35;
    --accent-yellow: #f7b731;
    --accent-green: #20bf6b;
    --accent-red: #eb3b5a;
    --accent-blue: #3867d6;
    --accent-purple: #8854d0;
    --text-light: #f5f6fa;
    --text-muted: #a4b0be;
    --border-radius: 12px;
    --shadow: 0 4px 15px rgba(0,0,0,0.3);
    --shadow-lg: 0 8px 30px rgba(0,0,0,0.4);
}

/* ---- Reset & Base ---- */
*, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: var(--bg-dark);
    color: var(--text-light);
    user-select: none;
    -webkit-user-select: none;
    touch-action: none;
}

/* ---- Screen Management ---- */
.screen {
    display: none;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
    overflow: hidden;
}

.screen.active {
    display: flex;
}

/* ---- Start Screen ---- */
#startScreen {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
}

.title-container {
    text-align: center;
    margin-bottom: 30px;
    animation: titlePulse 2s ease-in-out infinite;
}

@keyframes titlePulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.02); }
}

.game-title {
    font-size: clamp(1.5rem, 5vw, 3rem);
    font-weight: 900;
    color: var(--accent-yellow);
    text-shadow: 3px 3px 0 var(--accent-red), 6px 6px 0 rgba(0,0,0,0.3);
    margin-bottom: 10px;
    letter-spacing: 2px;
}

.subtitle {
    font-size: clamp(0.9rem, 2.5vw, 1.3rem);
    color: var(--text-muted);
    margin: 5px 0;
}

.menu-buttons {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    max-width: 300px;
}

.btn {
    padding: 14px 28px;
    font-size: 1.1rem;
    font-weight: 700;
    border: none;
    border-radius: var(--border-radius);
    cursor: pointer;
    transition: all 0.2s ease;
    text-transform: uppercase;
    letter-spacing: 1px;
    box-shadow: var(--shadow);
    width: 100%;
}

.btn:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
}

.btn:active {
    transform: translateY(0);
}

.btn-primary {
    background: linear-gradient(135deg, var(--accent-orange), var(--accent-red));
    color: white;
}

.btn-secondary {
    background: var(--bg-panel);
    color: var(--text-light);
    border: 2px solid var(--accent-blue);
}

.high-score-display {
    margin-top: 20px;
    font-size: 1.2rem;
    color: var(--accent-yellow);
    font-weight: bold;
}

/* ---- How To / Credits Screens ---- */
#howToScreen, #creditsScreen {
    background: var(--bg-dark);
    overflow-y: auto;
}

#howToScreen h2, #creditsScreen h2 {
    font-size: 2rem;
    color: var(--accent-yellow);
    margin-bottom: 20px;
}

.instructions {
    max-width: 600px;
    width: 100%;
    margin-bottom: 20px;
}

.inst-section {
    background: var(--bg-panel);
    border-radius: var(--border-radius);
    padding: 15px;
    margin-bottom: 15px;
    border-left: 4px solid var(--accent-orange);
}

.inst-section h3 {
    color: var(--accent-yellow);
    margin-bottom: 10px;
    font-size: 1.1rem;
}

.inst-section p {
    color: var(--text-muted);
    margin: 5px 0;
    font-size: 0.95rem;
}

kbd {
    background: #2d3436;
    border: 1px solid #636e72;
    border-radius: 4px;
    padding: 2px 8px;
    font-family: monospace;
    font-size: 0.85rem;
    color: var(--accent-yellow);
}

.credits-content {
    text-align: center;
    max-width: 500px;
    line-height: 2;
    color: var(--text-muted);
    margin-bottom: 20px;
}

/* ---- Game Screen ---- */
#gameScreen {
    padding: 0;
    background: #2d5016;
}

/* ---- HUD ---- */
.hud {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 100;
    pointer-events: none;
}

.hud-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 8px 12px;
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(4px);
    flex-wrap: wrap;
    gap: 8px;
}

.hud-left, .hud-right {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 140px;
}

.hud-center {
    text-align: center;
    flex: 1;
}

.day-display {
    font-size: 1.3rem;
    font-weight: bold;
    color: var(--accent-yellow);
    text-shadow: 2px 2px 0 rgba(0,0,0,0.5);
}

.level-name {
    font-size: 0.9rem;
    color: var(--text-muted);
}

.stat-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.75rem;
}

.stat-label {
    min-width: 70px;
    color: var(--text-light);
    font-weight: 600;
}

.bar-container {
    flex: 1;
    height: 14px;
    background: rgba(0,0,0,0.5);
    border-radius: 7px;
    overflow: hidden;
    min-width: 80px;
    border: 1px solid rgba(255,255,255,0.1);
}

.bar {
    height: 100%;
    border-radius: 7px;
    transition: width 0.3s ease;
}

.bar-health { background: linear-gradient(90deg, #eb3b5a, #ff6b6b); }
.bar-stamina { background: linear-gradient(90deg, #f7b731, #ffd93d); }
.bar-support { background: linear-gradient(90deg, #20bf6b, #26de81); }
.bar-pressure { background: linear-gradient(90deg, #eb3b5a, #ff4757); }
.bar-boss { background: linear-gradient(90deg, #8854d0, #a55eea); }

.stat-value {
    min-width: 35px;
    text-align: right;
    color: var(--text-light);
    font-weight: bold;
    font-size: 0.8rem;
}

.hud-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 12px;
    background: rgba(0,0,0,0.5);
    font-size: 0.8rem;
    flex-wrap: wrap;
    gap: 6px;
}

.wanted-level {
    color: var(--accent-yellow);
    font-weight: bold;
}

.score-display {
    display: flex;
    gap: 15px;
    color: var(--text-light);
}

.special-cooldowns {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.cooldown {
    color: var(--text-muted);
    font-size: 0.7rem;
}

.cooldown.ready {
    color: var(--accent-green);
    font-weight: bold;
}

/* ---- Game World ---- */
.game-world {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
}

.game-layer {
    position: relative;
    width: 100%;
    height: 100%;
}

.bg-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
}

.entities-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10;
}

.particles-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 20;
    pointer-events: none;
}

.speech-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 30;
    pointer-events: none;
}

/* ---- Entity Styles ---- */
.entity {
    position: absolute;
    transform: translate(-50%, -50%);
    will-change: transform, left, top;
    transition: none;
}

/* Player */
.player {
    width: 40px;
    height: 40px;
    z-index: 50;
}

.player-body {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #ff6b35, #ff8c42);
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 0 15px rgba(255,107,53,0.5), 0 4px 8px rgba(0,0,0,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    animation: playerBounce 0.5s ease-in-out infinite alternate;
}

@keyframes playerBounce {
    0% { transform: scale(1) translateY(0); }
    100% { transform: scale(1.05) translateY(-3px); }
}

.player-hat {
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 16px;
}

/* Student Followers */
.student-follower {
    width: 28px;
    height: 28px;
    z-index: 45;
}

.student-body {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #3867d6, #4b7bec);
    border-radius: 50%;
    border: 2px solid #fff;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
}

/* Police Enemies */
.police {
    width: 36px;
    height: 36px;
    z-index: 40;
}

.police-body {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #2d3436, #636e72);
    border-radius: 8px;
    border: 2px solid #b2bec3;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
}

.police-constable .police-body { background: linear-gradient(135deg, #0984e3, #74b9ff); }
.police-riot .police-body { background: linear-gradient(135deg, #2d3436, #636e72); border-color: #ff7675; }
.police-water .police-body { background: linear-gradient(135deg, #00b894, #55efc4); }
.police-lathi .police-body { background: linear-gradient(135deg, #e17055, #fab1a0); }
.police-drone .police-body { background: linear-gradient(135deg, #6c5ce7, #a29bfe); border-radius: 50%; }
.police-teargas .police-body { background: linear-gradient(135deg, #fdcb6e, #ffeaa7); }

/* Bosses */
.boss {
    width: 60px;
    height: 60px;
    z-index: 55;
}

.boss-body {
    width: 100%;
    height: 100%;
    border-radius: 12px;
    border: 3px solid #ffd700;
    box-shadow: 0 0 20px rgba(255,215,0,0.4), 0 4px 12px rgba(0,0,0,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    animation: bossPulse 1s ease-in-out infinite alternate;
}

@keyframes bossPulse {
    0% { box-shadow: 0 0 20px rgba(255,215,0,0.4); }
    100% { box-shadow: 0 0 35px rgba(255,215,0,0.7); }
}

.boss-minister .boss-body { background: linear-gradient(135deg, #e84393, #fd79a8); }
.boss-pm .boss-body { background: linear-gradient(135deg, #00cec9, #81ecec); }

/* Projectiles */
.projectile {
    position: absolute;
    z-index: 35;
    pointer-events: none;
}

.proj-paper { font-size: 18px; }
.proj-book { font-size: 20px; }
.proj-sheet { font-size: 16px; }
.proj-placard { font-size: 22px; }
.proj-loudspeaker { font-size: 20px; }
.proj-chalk { font-size: 14px; }
.proj-tomato { font-size: 18px; }

/* Collectibles */
.collectible {
    width: 24px;
    height: 24px;
    z-index: 25;
    animation: collectibleFloat 1.5s ease-in-out infinite alternate;
}

@keyframes collectibleFloat {
    0% { transform: translate(-50%, -50%) translateY(0); }
    100% { transform: translate(-50%, -50%) translateY(-8px); }
}

.collectible-body {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
}

/* Speech Bubbles */
.speech-bubble {
    position: absolute;
    background: white;
    color: #2d3436;
    padding: 6px 12px;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: bold;
    white-space: nowrap;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    z-index: 60;
    animation: bubblePop 0.3s ease-out;
    max-width: 200px;
    text-align: center;
}

.speech-bubble::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid white;
}

@keyframes bubblePop {
    0% { transform: translate(-50%, -100%) scale(0); opacity: 0; }
    50% { transform: translate(-50%, -100%) scale(1.1); }
    100% { transform: translate(-50%, -100%) scale(1); opacity: 1; }
}

/* Particles */
.particle {
    position: absolute;
    pointer-events: none;
    z-index: 25;
}

.particle-emoji {
    font-size: 16px;
}

.particle-confetti {
    width: 8px;
    height: 8px;
    border-radius: 2px;
}

.particle-paper {
    width: 6px;
    height: 8px;
    background: white;
    border-radius: 1px;
}

/* ---- Boss HUD ---- */
.boss-hud {
    position: absolute;
    top: 80px;
    left: 50%;
    transform: translateX(-50%);
    width: 300px;
    z-index: 100;
    text-align: center;
    background: rgba(0,0,0,0.7);
    padding: 10px 15px;
    border-radius: var(--border-radius);
    border: 2px solid #ffd700;
}

.boss-name {
    color: #ffd700;
    font-weight: bold;
    font-size: 1rem;
    margin-bottom: 5px;
}

.boss-bar-container {
    height: 18px;
}

/* ---- Wave Announcement ---- */
.wave-announce {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 2.5rem;
    font-weight: 900;
    color: var(--accent-yellow);
    text-shadow: 3px 3px 0 var(--accent-red), 6px 6px 0 rgba(0,0,0,0.5);
    z-index: 200;
    text-align: center;
    animation: waveAnnounce 2s ease-out forwards;
    white-space: nowrap;
}

@keyframes waveAnnounce {
    0% { transform: translate(-50%, -50%) scale(0) rotate(-10deg); opacity: 0; }
    20% { transform: translate(-50%, -50%) scale(1.2) rotate(5deg); opacity: 1; }
    80% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
    100% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
}

/* ---- Pause Menu ---- */
.pause-menu {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.8);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    z-index: 300;
}

.pause-menu h2 {
    font-size: 2rem;
    color: var(--accent-yellow);
    margin-bottom: 10px;
}

.pause-menu .btn {
    max-width: 250px;
}

/* ---- Game Over / Victory Screens ---- */
#gameOverScreen, #victoryScreen {
    background: var(--bg-dark);
}

#gameOverScreen h2 {
    font-size: 2.5rem;
    color: var(--accent-red);
    margin-bottom: 10px;
}

#victoryScreen h2 {
    font-size: 2.5rem;
    color: var(--accent-green);
    margin-bottom: 10px;
}

.final-stats {
    background: var(--bg-panel);
    border-radius: var(--border-radius);
    padding: 20px 30px;
    margin: 20px 0;
    text-align: center;
    line-height: 2;
    font-size: 1.1rem;
}

.final-stats span {
    color: var(--accent-yellow);
    font-weight: bold;
}

/* ---- Screen Effects ---- */
.screen-shake {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 250;
}

.screen-shake.active {
    animation: shake 0.3s ease-in-out;
}

@keyframes shake {
    0%, 100% { transform: translate(0, 0); }
    10% { transform: translate(-5px, -3px); }
    20% { transform: translate(5px, 3px); }
    30% { transform: translate(-4px, 2px); }
    40% { transform: translate(4px, -2px); }
    50% { transform: translate(-3px, 3px); }
    60% { transform: translate(3px, -3px); }
    70% { transform: translate(-2px, 2px); }
    80% { transform: translate(2px, -2px); }
    90% { transform: translate(-1px, 1px); }
}

.hit-flash {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(235, 59, 90, 0.3);
    pointer-events: none;
    z-index: 240;
    opacity: 0;
    transition: opacity 0.1s;
}

.hit-flash.active {
    opacity: 1;
    animation: hitFlashAnim 0.2s ease-out forwards;
}

@keyframes hitFlashAnim {
    0% { opacity: 1; }
    100% { opacity: 0; }
}

.slow-motion {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 230;
}

/* ---- Mobile Controls ---- */
.mobile-controls {
    display: none;
    position: absolute;
    bottom: 20px;
    left: 0;
    width: 100%;
    padding: 0 20px;
    z-index: 150;
    justify-content: space-between;
    align-items: flex-end;
    pointer-events: none;
}

.mobile-dpad {
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: auto;
}

.dpad-mid {
    display: flex;
    gap: 10px;
}

.dpad-btn, .mobile-btn {
    width: 55px;
    height: 55px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.5);
    background: rgba(0,0,0,0.5);
    color: white;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}

.dpad-btn:active, .mobile-btn:active {
    background: rgba(255,255,255,0.2);
    transform: scale(0.95);
}

.mobile-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    pointer-events: auto;
}

.mobile-btn {
    width: 65px;
    height: 65px;
    font-size: 1.5rem;
}

/* ---- Utility Classes ---- */
.hidden {
    display: none !important;
}

/* ---- Responsive ---- */
@media (max-width: 768px) {
    .hud-top {
        padding: 5px 8px;
    }

    .stat-label {
        min-width: 50px;
        font-size: 0.65rem;
    }

    .bar-container {
        min-width: 50px;
        height: 10px;
    }

    .day-display {
        font-size: 1rem;
    }

    .level-name {
        font-size: 0.75rem;
    }

    .hud-bottom {
        font-size: 0.7rem;
    }

    .special-cooldowns {
        display: none;
    }

    .mobile-controls {
        display: flex;
    }

    .game-title {
        font-size: 1.5rem;
    }

    .wave-announce {
        font-size: 1.5rem;
    }

    .boss-hud {
        width: 200px;
        top: 60px;
    }
}

@media (max-width: 480px) {
    .hud-left, .hud-right {
        min-width: 100px;
    }

    .stat-bar {
        font-size: 0.65rem;
    }

    .wanted-level {
        font-size: 0.7rem;
    }

    .score-display {
        font-size: 0.7rem;
        gap: 8px;
    }
}

/* ---- Background Themes ---- */
.bg-college {
    background: linear-gradient(180deg, #87CEEB 0%, #98D8C8 30%, #7CB342 30%, #558B2F 100%);
}

.bg-road {
    background: linear-gradient(180deg, #87CEEB 0%, #B0BEC5 30%, #78909C 30%, #546E7A 100%);
}

.bg-campus {
    background: linear-gradient(180deg, #90CAF9 0%, #A5D6A7 30%, #66BB6A 30%, #43A047 100%);
}

.bg-square {
    background: linear-gradient(180deg, #81D4FA 0%, #FFE0B2 30%, #FFCC80 30%, #FFB74D 100%);
}

.bg-parliament {
    background: linear-gradient(180deg, #B39DDB 0%, #FFCDD2 30%, #EF9A9A 30%, #E57373 100%);
}

/* ---- Special Effect Animations ---- */
@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
}

@keyframes fadeOut {
    0% { opacity: 1; }
    100% { opacity: 0; }
}

@keyframes slideUp {
    0% { transform: translateY(0); opacity: 1; }
    100% { transform: translateY(-50px); opacity: 0; }
}

/* ---- Damage Numbers ---- */
.damage-number {
    position: absolute;
    font-weight: bold;
    font-size: 1rem;
    z-index: 60;
    pointer-events: none;
    animation: damageFloat 0.8s ease-out forwards;
    text-shadow: 1px 1px 0 rgba(0,0,0,0.5);
}

.damage-player { color: #ff6b6b; }
.damage-enemy { color: #ffd700; }
.damage-heal { color: #26de81; }

@keyframes damageFloat {
    0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    50% { transform: translate(-50%, -80%) scale(1.2); opacity: 1; }
    100% { transform: translate(-50%, -120%) scale(0.8); opacity: 0; }
}

/* ---- Constitution Shield Effect ---- */
.shield-effect {
    position: absolute;
    width: 80px;
    height: 80px;
    border: 3px solid #ffd700;
    border-radius: 50%;
    background: rgba(255, 215, 0, 0.1);
    z-index: 48;
    pointer-events: none;
    animation: shieldPulse 1s ease-in-out infinite;
}

@keyframes shieldPulse {
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
    50% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

/* ---- Unity Wave Effect ---- */
.unity-wave {
    position: absolute;
    border: 3px solid #20bf6b;
    border-radius: 50%;
    background: rgba(32, 191, 107, 0.15);
    z-index: 48;
    pointer-events: none;
    animation: waveExpand 1s ease-out forwards;
}

@keyframes waveExpand {
    0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
    100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
}

/* ---- Meme Blast Effect ---- */
.meme-blast {
    position: absolute;
    width: 120px;
    height: 120px;
    z-index: 48;
    pointer-events: none;
    animation: memeExplode 0.8s ease-out forwards;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40px;
}

@keyframes memeExplode {
    0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 1; }
    50% { transform: translate(-50%, -50%) scale(1.5) rotate(180deg); opacity: 1; }
    100% { transform: translate(-50%, -50%) scale(2) rotate(360deg); opacity: 0; }
}

/* ---- Hashtag Attack Effect ---- */
.hashtag-attack {
    position: absolute;
    font-size: 24px;
    font-weight: 900;
    color: #3867d6;
    z-index: 48;
    pointer-events: none;
    animation: hashtagFly 1s ease-out forwards;
    text-shadow: 2px 2px 0 rgba(0,0,0,0.3);
}

@keyframes hashtagFly {
    0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
    50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
    100% { transform: translate(-50%, -150%) scale(1); opacity: 0; }
}

/* ---- Stun Effect ---- */
.stun-effect {
    position: absolute;
    font-size: 20px;
    z-index: 60;
    pointer-events: none;
    animation: stunSpin 1s linear infinite;
}

@keyframes stunSpin {
    0% { transform: translate(-50%, -100%) rotate(0deg); }
    100% { transform: translate(-50%, -100%) rotate(360deg); }
}

/* ---- Barricade ---- */
.barricade {
    position: absolute;
    width: 60px;
    height: 20px;
    background: linear-gradient(180deg, #8D6E63, #6D4C41);
    border: 2px solid #5D4037;
    border-radius: 4px;
    z-index: 30;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
}

/* ---- Tear Gas Cloud ---- */
.teargas-cloud {
    position: absolute;
    width: 80px;
    height: 80px;
    background: radial-gradient(circle, rgba(253, 203, 110, 0.6) 0%, rgba(253, 203, 110, 0) 70%);
    border-radius: 50%;
    z-index: 28;
    pointer-events: none;
    animation: gasExpand 2s ease-out forwards;
}

@keyframes gasExpand {
    0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
    100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
}

/* ---- Water Cannon Stream ---- */
.water-stream {
    position: absolute;
    height: 8px;
    background: linear-gradient(90deg, rgba(0, 184, 148, 0.8), rgba(0, 184, 148, 0.2));
    border-radius: 4px;
    z-index: 32;
    pointer-events: none;
    transform-origin: left center;
}
