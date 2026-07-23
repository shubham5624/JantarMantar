/* ============================================
   STUDENT PROTEST SIMULATOR - SCRIPT.JS
   Pure vanilla JavaScript, no frameworks
   Object-oriented, modular, 60 FPS target
   ============================================ */

// ============================================
// GAME CONFIGURATION & CONSTANTS
// ============================================
const CONFIG = {
    PLAYER_SPEED: 4,
    PLAYER_MAX_HEALTH: 100,
    PLAYER_MAX_STAMINA: 100,
    STAMINA_REGEN: 0.3,
    PROJECTILE_SPEED: 6,
    PROJECTILE_DAMAGE: { paper: 8, book: 15, sheet: 10, placard: 12, loudspeaker: 20, chalk: 6, tomato: 14 },
    PROJECTILE_COST: { paper: 0, book: 5, sheet: 3, placard: 4, loudspeaker: 10, chalk: 2, tomato: 4 },
    SPECIAL_COOLDOWN: { meme: 8000, shield: 12000, wave: 15000, hashtag: 10000 },
    SPECIAL_DAMAGE: { meme: 50, wave: 30, hashtag: 40 },
    SHIELD_DURATION: 4000,
    ENEMY_SPEED: { constable: 1.2, riot: 0.9, water: 0.7, lathi: 1.5, drone: 2.0, teargas: 1.0 },
    ENEMY_HEALTH: { constable: 20, riot: 35, water: 40, lathi: 25, drone: 15, teargas: 30 },
    ENEMY_DAMAGE: { constable: 5, riot: 8, water: 6, lathi: 10, drone: 4, teargas: 7 },
    ENEMY_SCORE: { constable: 10, riot: 20, water: 25, lathi: 15, drone: 12, teargas: 18 },
    BOSS_HEALTH: { minister: 300, pm: 500 },
    BOSS_DAMAGE: { minister: 15, pm: 20 },
    MAX_SUPPORT: 100,
    MAX_PRESSURE: 100,
    SUPPORT_PER_ENEMY: 2,
    PRESSURE_PER_WAVE: 5,
    PRESSURE_DECAY: 0.02,
    WANTED_LEVELS: [0, 20, 40, 60, 80, 100],
    LEVELS: [
        { name: "College Gate", bg: "bg-college", enemyCount: 5, spawnRate: 3000, boss: false },
        { name: "Road Blockade", bg: "bg-road", enemyCount: 8, spawnRate: 2500, boss: false },
        { name: "University Campus", bg: "bg-campus", enemyCount: 12, spawnRate: 2200, boss: true, bossType: "minister" },
        { name: "City Square", bg: "bg-square", enemyCount: 15, spawnRate: 2000, boss: false },
        { name: "Parliament Road", bg: "bg-parliament", enemyCount: 20, spawnRate: 1800, boss: true, bossType: "pm" }
    ],
    COLLECTIBLE_SPAWN_RATE: 5000,
    STUDENT_DIALOGUES: ["We want jobs!", "No more surprise exams!", "Education is not DLC!", "Paper leak again?", "Hostel food buff needed!", "Fee hike = No hike!", "Grade inflation now!", "WiFi > Water supply!", "Library hours extended!", "Free attendance please!"],
    POLICE_DIALOGUES: ["Move back!", "Section 144 activated!", "No gathering!", "Orders from above!", "Disperse immediately!", "This is your last warning!", "Lathi charge ready!", "Curfew imposed!"],
    BOSS_MINISTER_DIALOGUES: ["You should study instead!", "More exams!", "Study harder!", "Attendance compulsory!", "Surprise syllabus!", "No holidays!", "Back to class!", "Exam pattern changed!"],
    BOSS_PM_DIALOGUES: ["Everything is under control!", "Development loading...", "Masterstroke activated!", "Everything is historic!", "Announcement coming soon!", "Double engine government!", "Vikas is happening!", "Sab changa si!"],
    PARTICLE_LIFETIME: 1000,
    SCREEN_WIDTH: window.innerWidth,
    SCREEN_HEIGHT: window.innerHeight
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
const Utils = {
    dist(x1, y1, x2, y2) { return Math.sqrt((x2-x1)**2 + (y2-y1)**2); },
    rand(min, max) { return Math.random() * (max-min) + min; },
    randInt(min, max) { return Math.floor(Math.random() * (max-min+1)) + min; },
    choice(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    clamp(v, min, max) { return Math.max(min, Math.min(max, v)); },
    angle(x1, y1, x2, y2) { return Math.atan2(y2-y1, x2-x1); },
    circCol(x1, y1, r1, x2, y2, r2) { return Utils.dist(x1,y1,x2,y2) < r1+r2; },
    lerp(a, b, t) { return a + (b-a)*t; },
    fmtTime(ms) { return Math.ceil(ms/1000) + "s"; },
    makeEl(tag, cls, parent) { const e = document.createElement(tag); if(cls)e.className=cls; if(parent)parent.appendChild(e); return e; },
    remEl(e) { if(e && e.parentNode) e.parentNode.removeChild(e); }
};

// ============================================
// PARTICLE SYSTEM
// ============================================
class Particle {
    constructor(x, y, type, opts={}) {
        this.x=x; this.y=y; this.type=type; this.life=opts.life||1000; this.maxLife=this.life;
        this.vx=opts.vx||Utils.rand(-2,2); this.vy=opts.vy||Utils.rand(-3,-1);
        this.color=opts.color||"#fff"; this.emoji=opts.emoji||""; this.scale=opts.scale||1;
        this.rot=opts.rot||0; this.rotSpd=opts.rotSpd||0; this.el=null; this.create();
    }
    create() {
        const layer = document.getElementById("particlesLayer");
        this.el = Utils.makeEl("div", "particle", layer);
        if(this.type==="emoji"){ this.el.className="particle particle-emoji"; this.el.textContent=this.emoji; this.el.style.fontSize=(14*this.scale)+"px"; }
        else if(this.type==="confetti"){ this.el.className="particle particle-confetti"; this.el.style.backgroundColor=this.color; }
        else if(this.type==="paper"){ this.el.className="particle particle-paper"; }
        else if(this.type==="text"){ this.el.className="damage-number damage-"+(this.color||"enemy"); this.el.textContent=this.emoji; this.el.style.fontSize=(16*this.scale)+"px"; }
        this.updatePos();
    }
    updatePos() { if(this.el){ this.el.style.left=this.x+"px"; this.el.style.top=this.y+"px"; if(this.rot!==0) this.el.style.transform=`rotate(${this.rot}deg) scale(${this.scale})`; } }
    update(dt) {
        this.life-=dt; this.x+=this.vx; this.y+=this.vy; this.vy+=0.05; this.rot+=this.rotSpd;
        const a=this.life/this.maxLife; if(this.el){ this.el.style.opacity=a; this.updatePos(); }
        return this.life>0;
    }
    destroy() { Utils.remEl(this.el); }
}

// ============================================
// SPEECH BUBBLE
// ============================================
class SpeechBubble {
    constructor(x, y, text, duration=2000) {
        this.x=x; this.y=y; this.text=text; this.dur=duration; this.el=null; this.create();
    }
    create() {
        const layer = document.getElementById("speechLayer");
        this.el = Utils.makeEl("div", "speech-bubble", layer);
        this.el.textContent = this.text;
        this.el.style.left = this.x + "px";
        this.el.style.top = (this.y-40) + "px";
    }
    update(dt) {
        this.dur -= dt;
        if(this.el) {
            this.el.style.top = (this.y-40) + "px";
            this.el.style.left = this.x + "px";
            this.el.style.opacity = Math.min(1, this.dur/500);
        }
        return this.dur > 0;
    }
    destroy() { Utils.remEl(this.el); }
}

// ============================================
// PROJECTILE
// ============================================
class Projectile {
    constructor(x, y, angle, type, dmg, isPlayer=true) {
        this.x=x; this.y=y; this.angle=angle; this.type=type; this.dmg=dmg; this.isPlayer=isPlayer;
        this.speed=CONFIG.PROJECTILE_SPEED; this.life=2000; this.r=8; this.el=null;
        this.vx=Math.cos(angle)*this.speed; this.vy=Math.sin(angle)*this.speed; this.create();
    }
    create() {
        const layer = document.getElementById("entitiesLayer");
        this.el = Utils.makeEl("div", "projectile proj-"+this.type, layer);
        const emojis = { paper:"✈️", book:"📚", sheet:"📄", placard:"📢", loudspeaker:"🔊", chalk:"🖊️", tomato:"🍅", lathi:"🏏", water:"💧", teargas:"☁️", exam:"📋", speech:"🎤", billboard:"🪧", selfie:"🤳" };
        this.el.textContent = emojis[this.type] || "⚪";
    }
    update(dt) {
        this.life -= dt; this.x += this.vx; this.y += this.vy;
        if(this.x<0||this.x>CONFIG.SCREEN_WIDTH||this.y<0||this.y>CONFIG.SCREEN_HEIGHT) this.life=0;
        if(this.el){ this.el.style.left=this.x+"px"; this.el.style.top=this.y+"px"; this.el.style.transform=`translate(-50%,-50%) rotate(${this.angle}rad)`; }
        return this.life > 0;
    }
    destroy() { Utils.remEl(this.el); }
}

// ============================================
// COLLECTIBLE
// ============================================
class Collectible {
    constructor(x, y, type) {
        this.x=x; this.y=y; this.type=type; this.r=15; this.life=15000; this.el=null; this.create();
    }
    create() {
        const layer = document.getElementById("entitiesLayer");
        this.el = Utils.makeEl("div", "collectible", layer);
        const body = Utils.makeEl("div", "collectible-body", this.el);
        const emojis = { book:"📚", tea:"☕", water:"💧", followers:"📱", microphone:"🎤", constitution:"📜", placard:"🪧", health:"❤️", stamina:"⚡" };
        body.textContent = emojis[this.type] || "⭐";
    }
    update(dt) {
        this.life -= dt;
        if(this.el){ this.el.style.left=this.x+"px"; this.el.style.top=this.y+"px"; this.el.style.opacity=Math.min(1,this.life/2000); }
        return this.life > 0;
    }
    destroy() { Utils.remEl(this.el); }
}

// ============================================
// ENEMY
// ============================================
class Enemy {
    constructor(x, y, type) {
        this.x=x; this.y=y; this.type=type; this.health=CONFIG.ENEMY_HEALTH[type]; this.maxHealth=this.health;
        this.speed=CONFIG.ENEMY_SPEED[type]; this.dmg=CONFIG.ENEMY_DAMAGE[type]; this.score=CONFIG.ENEMY_SCORE[type];
        this.r=18; this.atkCd=0; this.atkInt=Utils.randInt(1500,3000); this.stunned=0; this.el=null; this.hpBar=null; this.lastSpeech=0;
        this.create();
    }
    create() {
        const layer = document.getElementById("entitiesLayer");
        this.el = Utils.makeEl("div", "entity police police-"+this.type, layer);
        const body = Utils.makeEl("div", "police-body", this.el);
        const emojis = { constable:"👮", riot:"🛡️", water:"💦", lathi:"🏏", drone:"🚁", teargas:"☁️" };
        body.textContent = emojis[this.type] || "👮";
        this.hpBar = Utils.makeEl("div", "bar-container", this.el);
        this.hpBar.style.cssText = "position:absolute;top:-8px;left:50%;transform:translateX(-50%);width:30px;height:4px;";
        const bar = Utils.makeEl("div", "bar bar-health", this.hpBar);
        bar.style.height="100%"; bar.style.width="100%";
    }
    update(dt, player, projectiles) {
        if(this.stunned>0){ this.stunned-=dt; return true; }
        const dist = Utils.dist(this.x,this.y,player.x,player.y);
        const ang = Utils.angle(this.x,this.y,player.x,player.y);
        if(dist>30){ this.x+=Math.cos(ang)*this.speed; this.y+=Math.sin(ang)*this.speed; }
        this.atkCd -= dt;
        if(this.atkCd<=0 && dist<60){ this.atkCd=this.atkInt; this.attack(player,projectiles); }
        this.lastSpeech -= dt;
        if(this.lastSpeech<=0 && Math.random()<0.001){ this.lastSpeech=5000; Game.addSpeechBubble(this.x,this.y-30,Utils.choice(CONFIG.POLICE_DIALOGUES)); }
        if(this.el){ this.el.style.left=this.x+"px"; this.el.style.top=this.y+"px"; }
        if(this.hpBar){ const bar=this.hpBar.querySelector(".bar"); if(bar) bar.style.width=(this.health/this.maxHealth*100)+"%"; }
        return this.health > 0;
    }
    attack(player, projectiles) {
        const ang = Utils.angle(this.x,this.y,player.x,player.y);
        let pt = "lathi"; if(this.type==="water")pt="water"; else if(this.type==="teargas")pt="teargas"; else if(this.type==="drone")pt="water";
        const proj = new Projectile(this.x,this.y,ang,pt,this.dmg,false);
        proj.speed=3; proj.vx=Math.cos(ang)*proj.speed; proj.vy=Math.sin(ang)*proj.speed;
        projectiles.push(proj);
    }
    takeDmg(amt) {
        this.health -= amt;
        if(this.el){ this.el.style.filter="brightness(2)"; setTimeout(()=>{if(this.el)this.el.style.filter="";},100); }
        return this.health <= 0;
    }
    destroy() { Utils.remEl(this.el); }
}

// ============================================
// BOSS
// ============================================
class Boss {
    constructor(x, y, type) {
        this.x=x; this.y=y; this.type=type; this.health=CONFIG.BOSS_HEALTH[type]; this.maxHealth=this.health;
        this.dmg=CONFIG.BOSS_DAMAGE[type]; this.speed=1.0; this.r=30; this.atkCd=0; this.atkInt=2000;
        this.phase=1; this.stunned=0; this.el=null; this.lastSpeech=0; this.tgt={x:x,y:y}; this.moveT=0;
        this.create();
    }
    create() {
        const layer = document.getElementById("entitiesLayer");
        this.el = Utils.makeEl("div", "entity boss boss-"+this.type, layer);
        const body = Utils.makeEl("div", "boss-body", this.el);
        body.textContent = this.type==="minister" ? "👨‍🏫" : "👔";
    }
    update(dt, player, projectiles) {
        if(this.stunned>0){ this.stunned-=dt; return true; }
        this.phase = this.health>this.maxHealth*0.5 ? 1 : 2;
        this.moveT -= dt;
        if(this.moveT<=0){ this.moveT=Utils.randInt(2000,4000); this.tgt.x=Utils.rand(100,CONFIG.SCREEN_WIDTH-100); this.tgt.y=Utils.rand(100,CONFIG.SCREEN_HEIGHT-100); }
        const ang = Utils.angle(this.x,this.y,this.tgt.x,this.tgt.y);
        const dist = Utils.dist(this.x,this.y,this.tgt.x,this.tgt.y);
        if(dist>10){ this.x+=Math.cos(ang)*this.speed*(this.phase===2?1.5:1); this.y+=Math.sin(ang)*this.speed*(this.phase===2?1.5:1); }
        this.x=Utils.clamp(this.x,50,CONFIG.SCREEN_WIDTH-50); this.y=Utils.clamp(this.y,50,CONFIG.SCREEN_HEIGHT-50);
        this.atkCd -= dt;
        if(this.atkCd<=0){ this.atkCd=this.atkInt/(this.phase===2?1.5:1); this.attack(player,projectiles); }
        this.lastSpeech -= dt;
        if(this.lastSpeech<=0){ this.lastSpeech=Utils.randInt(3000,6000); const d=this.type==="minister"?CONFIG.BOSS_MINISTER_DIALOGUES:CONFIG.BOSS_PM_DIALOGUES; Game.addSpeechBubble(this.x,this.y-50,Utils.choice(d)); }
        if(this.el){ this.el.style.left=this.x+"px"; this.el.style.top=this.y+"px"; }
        return this.health > 0;
    }
    attack(player, projectiles) {
        const ang = Utils.angle(this.x,this.y,player.x,player.y);
        if(this.type==="minister"){
            for(let i=-1;i<=1;i++){ const pa=ang+i*0.3; const p=new Projectile(this.x,this.y,pa,"exam",this.dmg,false); p.speed=4; p.vx=Math.cos(pa)*p.speed; p.vy=Math.sin(pa)*p.speed; projectiles.push(p); }
            if(Math.random()<0.3){ Game.addSpeechBubble(this.x,this.y-50,"SURPRISE SYLLABUS!"); Game.triggerShake(0.3); }
        } else {
            if(Math.random()<0.4){ Game.addSpeechBubble(this.x,this.y-50,"*long speech*"); player.stunned=2000; Game.addStunEffect(player.x,player.y); }
            else { for(let i=0;i<3;i++){ const pa=ang+(i-1)*0.5; const p=new Projectile(this.x,this.y,pa,"billboard",this.dmg,false); p.speed=3.5; p.vx=Math.cos(pa)*p.speed; p.vy=Math.sin(pa)*p.speed; projectiles.push(p); } }
            if(this.health<this.maxHealth*0.3 && Math.random()<0.2){ Game.addSpeechBubble(this.x,this.y-50,"MASTERSTROKE!"); Game.triggerShake(0.5); }
        }
    }
    takeDmg(amt) {
        this.health -= amt;
        if(this.el){ this.el.style.filter="brightness(2) hue-rotate(90deg)"; setTimeout(()=>{if(this.el)this.el.style.filter="";},150); }
        return this.health <= 0;
    }
    destroy() { Utils.remEl(this.el); }
}

// ============================================
// STUDENT FOLLOWER
// ============================================
class StudentFollower {
    constructor(x, y, idx) {
        this.x=x; this.y=y; this.idx=idx; this.r=14; this.el=null; this.offAng=(idx*0.8)+Utils.rand(0,0.5); this.offDist=40+(idx*8); this.create();
    }
    create() {
        const layer = document.getElementById("entitiesLayer");
        this.el = Utils.makeEl("div", "entity student-follower", layer);
        const body = Utils.makeEl("div", "student-body", this.el);
        const hats = ["🎓","📚","✏️","📝","🖊️"];
        body.textContent = hats[this.idx % hats.length];
    }
    update(dt, player) {
        this.offAng += 0.02;
        const tx = player.x + Math.cos(this.offAng)*this.offDist;
        const ty = player.y + Math.sin(this.offAng)*this.offDist;
        this.x = Utils.lerp(this.x, tx, 0.1); this.y = Utils.lerp(this.y, ty, 0.1);
        if(this.el){ this.el.style.left=this.x+"px"; this.el.style.top=this.y+"px"; }
    }
    destroy() { Utils.remEl(this.el); }
}

// ============================================
// PLAYER
// ============================================
class Player {
    constructor(x, y) {
        this.x=x; this.y=y; this.r=20; this.speed=CONFIG.PLAYER_SPEED; this.health=CONFIG.PLAYER_MAX_HEALTH;
        this.maxHealth=CONFIG.PLAYER_MAX_HEALTH; this.stamina=CONFIG.PLAYER_MAX_STAMINA; this.maxStamina=CONFIG.PLAYER_MAX_STAMINA;
        this.vx=0; this.vy=0; this.facing=0; this.stunned=0; this.shielded=0; this.invinc=0; this.el=null; this.shieldEl=null;
        this.weapon="paper"; this.lastShot=0; this.shotInt=300; this.create();
    }
    create() {
        const layer = document.getElementById("entitiesLayer");
        this.el = Utils.makeEl("div", "entity player", layer);
        const body = Utils.makeEl("div", "player-body", this.el); body.textContent = "😤";
        const hat = Utils.makeEl("div", "player-hat", this.el); hat.textContent = "🎓";
    }
    update(dt, keys, mx, my) {
        if(this.stunned>0){ this.stunned-=dt; if(this.el) this.el.style.opacity=0.5+Math.sin(Date.now()/100)*0.3; return; }
        if(this.el) this.el.style.opacity=1;
        this.vx=0; this.vy=0;
        if(keys["w"]||keys["arrowup"]) this.vy=-this.speed;
        if(keys["s"]||keys["arrowdown"]) this.vy=this.speed;
        if(keys["a"]||keys["arrowleft"]) this.vx=-this.speed;
        if(keys["d"]||keys["arrowright"]) this.vx=this.speed;
        if(this.vx!==0 && this.vy!==0){ this.vx*=0.707; this.vy*=0.707; }
        this.x+=this.vx; this.y+=this.vy;
        this.x=Utils.clamp(this.x,this.r,CONFIG.SCREEN_WIDTH-this.r);
        this.y=Utils.clamp(this.y,this.r,CONFIG.SCREEN_HEIGHT-this.r);
        if(mx!==null&&my!==null) this.facing=Utils.angle(this.x,this.y,mx,my);
        else if(this.vx!==0||this.vy!==0) this.facing=Math.atan2(this.vy,this.vx);
        if(this.stamina<this.maxStamina) this.stamina+=CONFIG.STAMINA_REGEN;
        if(this.shielded>0){ this.shielded-=dt; if(this.shielded<=0) this.remShield(); }
        if(this.invinc>0) this.invinc-=dt;
        if(this.el){ this.el.style.left=this.x+"px"; this.el.style.top=this.y+"px"; }
        if(this.shieldEl){ this.shieldEl.style.left=this.x+"px"; this.shieldEl.style.top=this.y+"px"; }
    }
    canShoot() {
        const now = Date.now();
        if(now-this.lastShot<this.shotInt) return false;
        const cost = CONFIG.PROJECTILE_COST[this.weapon]||0;
        if(this.stamina<cost) return false;
        return true;
    }
    shoot(tx, ty) {
        if(!this.canShoot()) return null;
        const cost = CONFIG.PROJECTILE_COST[this.weapon]||0;
        this.stamina -= cost; this.lastShot = Date.now();
        const ang = Utils.angle(this.x,this.y,tx,ty);
        const dmg = CONFIG.PROJECTILE_DAMAGE[this.weapon]||8;
        const sd = 25; const sx=this.x+Math.cos(ang)*sd; const sy=this.y+Math.sin(ang)*sd;
        return new Projectile(sx,sy,ang,this.weapon,dmg,true);
    }
    takeDmg(amt) {
        if(this.invinc>0) return false;
        if(this.shielded>0){ Game.addSpeechBubble(this.x,this.y-40,"🛡️ Constitution Protected!"); return false; }
        this.health -= amt; this.invinc = 500;
        Game.triggerHitFlash(); Game.triggerShake(0.2);
        if(this.el){ this.el.style.filter="brightness(3) saturate(0)"; setTimeout(()=>{if(this.el)this.el.style.filter="";},200); }
        Game.spawnDmgNum(this.x,this.y,amt,"player");
        return this.health <= 0;
    }
    heal(amt) { this.health=Math.min(this.maxHealth,this.health+amt); Game.spawnDmgNum(this.x,this.y,amt,"heal"); }
    addShield() {
        this.shielded = CONFIG.SHIELD_DURATION;
        if(!this.shieldEl){ const layer=document.getElementById("entitiesLayer"); this.shieldEl=Utils.makeEl("div","shield-effect",layer); }
    }
    remShield() { Utils.remEl(this.shieldEl); this.shieldEl=null; }
    setWeapon(w) { if(CONFIG.PROJECTILE_DAMAGE[w]!==undefined) this.weapon=w; }
    destroy() { Utils.remEl(this.el); this.remShield(); }
}

// ============================================
// MAIN GAME
// ============================================
class Game {
    constructor() {
        this.state="menu"; this.player=null; this.enemies=[]; this.projectiles=[]; this.collectibles=[];
        this.particles=[]; this.speechBubbles=[]; this.followers=[]; this.boss=null;
        this.keys={}; this.mx=null; this.my=null; this.score=0;
        this.highScore=parseInt(localStorage.getItem("sps_highscore")||"0");
        this.day=1; this.level=0; this.wave=1; this.support=0; this.pressure=0; this.wanted=1;
        this.spawnT=0; this.colT=0; this.waveT=0; this.waveActive=false; this.spawned=0; this.killed=0;
        this.specCd={meme:0,shield:0,wave:0,hashtag:0};
        this.lastT=0; this.acc=0; this.FIXED=1000/60;
        this.mobile={up:false,down:false,left:false,right:false,attack:false,special:false};
        this.init();
    }
    init() {
        this.setupEvents(); this.updateHSDisplay(); this.setupMobile();
    }
    setupEvents() {
        document.getElementById("btnStart").addEventListener("click",()=>this.start());
        document.getElementById("btnHowTo").addEventListener("click",()=>this.show("howToScreen"));
        document.getElementById("btnCredits").addEventListener("click",()=>this.show("creditsScreen"));
        document.getElementById("btnBackHowTo").addEventListener("click",()=>this.show("startScreen"));
        document.getElementById("btnBackCredits").addEventListener("click",()=>this.show("startScreen"));
        document.getElementById("btnPlayAgain").addEventListener("click",()=>this.start());
        document.getElementById("btnMenu").addEventListener("click",()=>this.show("startScreen"));
        document.getElementById("btnVictoryPlay").addEventListener("click",()=>this.start());
        document.getElementById("btnVictoryMenu").addEventListener("click",()=>this.show("startScreen"));
        document.getElementById("btnResume").addEventListener("click",()=>this.resume());
        document.getElementById("btnRestart").addEventListener("click",()=>this.start());
        document.getElementById("btnQuit").addEventListener("click",()=>{this.state="menu";this.show("startScreen");});
        document.addEventListener("keydown",(e)=>{
            this.keys[e.key.toLowerCase()]=true;
            if(e.key==="1") this.player?.setWeapon("book");
            if(e.key==="2") this.player?.setWeapon("sheet");
            if(e.key==="3") this.player?.setWeapon("placard");
            if(e.key==="4") this.player?.setWeapon("loudspeaker");
            if(e.key==="5") this.player?.setWeapon("chalk");
            if(e.key==="6") this.player?.setWeapon("tomato");
            if(e.key.toLowerCase()==="q") this.useSpecial("meme");
            if(e.key.toLowerCase()==="e") this.useSpecial("shield");
            if(e.key.toLowerCase()==="r") this.useSpecial("wave");
            if(e.key.toLowerCase()==="f") this.useSpecial("hashtag");
            if(e.key==="Escape"){ if(this.state==="playing") this.pause(); else if(this.state==="paused") this.resume(); }
            if(e.key===" ") this.player?.setWeapon("paper");
        });
        document.addEventListener("keyup",(e)=>{ this.keys[e.key.toLowerCase()]=false; });
        document.addEventListener("mousemove",(e)=>{ this.mx=e.clientX; this.my=e.clientY; });
        document.addEventListener("mousedown",(e)=>{ if(this.state==="playing"&&e.button===0) this.playerShoot(e.clientX,e.clientY); });
        document.addEventListener("touchstart",(e)=>{ if(this.state==="playing"){ const t=e.touches[0]; this.mx=t.clientX; this.my=t.clientY; } });
        window.addEventListener("resize",()=>{ CONFIG.SCREEN_WIDTH=window.innerWidth; CONFIG.SCREEN_HEIGHT=window.innerHeight; });
    }
    setupMobile() {
        const sb=(id,key)=>{
            const b=document.getElementById(id); if(!b) return;
            b.addEventListener("touchstart",(e)=>{e.preventDefault();this.mobile[key]=true;});
            b.addEventListener("touchend",(e)=>{e.preventDefault();this.mobile[key]=false;});
            b.addEventListener("mousedown",(e)=>{e.preventDefault();this.mobile[key]=true;});
            b.addEventListener("mouseup",(e)=>{e.preventDefault();this.mobile[key]=false;});
        };
        sb("btnUp","up"); sb("btnDown","down"); sb("btnLeft","left"); sb("btnRight","right");
        const ba=document.getElementById("btnAttack");
        if(ba){ ba.addEventListener("touchstart",(e)=>{e.preventDefault();if(this.state==="playing")this.playerShoot(this.player.x+100,this.player.y);}); ba.addEventListener("mousedown",(e)=>{e.preventDefault();if(this.state==="playing")this.playerShoot(this.player.x+100,this.player.y);}); }
        const bs=document.getElementById("btnSpecial");
        if(bs){ bs.addEventListener("touchstart",(e)=>{e.preventDefault();this.useSpecial("meme");}); bs.addEventListener("mousedown",(e)=>{e.preventDefault();this.useSpecial("meme");}); }
    }
    show(id) { document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active")); document.getElementById(id).classList.add("active"); }
    updateHSDisplay() { const el=document.getElementById("highScoreDisplay"); if(el)el.textContent=this.highScore; }
    start() {
        this.cleanup(); this.state="playing"; this.score=0; this.day=1; this.level=0; this.wave=1;
        this.support=0; this.pressure=0; this.wanted=1; this.killed=0; this.specCd={meme:0,shield:0,wave:0,hashtag:0};
        this.player = new Player(CONFIG.SCREEN_WIDTH/2, CONFIG.SCREEN_HEIGHT/2);
        this.setBg(); this.startWave(); this.show("gameScreen"); this.lastT=performance.now(); requestAnimationFrame((t)=>this.loop(t));
    }
    cleanup() {
        this.enemies.forEach(e=>e.destroy()); this.projectiles.forEach(p=>p.destroy()); this.collectibles.forEach(c=>c.destroy());
        this.particles.forEach(p=>p.destroy()); this.speechBubbles.forEach(s=>s.destroy()); this.followers.forEach(f=>f.destroy());
        if(this.boss) this.boss.destroy(); if(this.player) this.player.destroy();
        this.enemies=[]; this.projectiles=[]; this.collectibles=[]; this.particles=[]; this.speechBubbles=[]; this.followers=[]; this.boss=null; this.player=null;
        document.getElementById("entitiesLayer").innerHTML=""; document.getElementById("particlesLayer").innerHTML=""; document.getElementById("speechLayer").innerHTML="";
        document.getElementById("bossHud").classList.add("hidden"); document.getElementById("pauseMenu").classList.add("hidden");
    }
    setBg() { const bg=document.getElementById("bgLayer"); bg.className="bg-layer "+CONFIG.LEVELS[this.level].bg; }
    startWave() { this.waveActive=true; this.spawned=0; const lc=CONFIG.LEVELS[this.level]; this.announce(`Day ${this.day} - Wave ${this.wave}`); if(lc.boss&&this.wave===3) this.spawnBoss(lc.bossType); }
    announce(text) { const el=document.getElementById("waveAnnounce"); el.textContent=text; el.classList.remove("hidden"); setTimeout(()=>el.classList.add("hidden"),2000); }
    spawnBoss(type) { const x=Utils.rand(100,CONFIG.SCREEN_WIDTH-100); const y=Utils.rand(100,CONFIG.SCREEN_HEIGHT-100); this.boss=new Boss(x,y,type); const hud=document.getElementById("bossHud"); hud.classList.remove("hidden"); document.getElementById("bossName").textContent=type==="minister"?"👨‍🏫 Education Minister Dharam Prashad":"👔 PM Modi Ji Supreme"; Game.triggerShake(0.5); Game.addBubble(x,y-60,type==="minister"?"You should study!":"Everything is under control!"); }
    spawnEnemy() {
        const lc=CONFIG.LEVELS[this.level]; if(this.spawned>=lc.enemyCount*this.wave) return;
        let x,y; const edge=Utils.randInt(0,3);
        switch(edge){ case 0:x=Utils.rand(0,CONFIG.SCREEN_WIDTH);y=-30;break; case 1:x=CONFIG.SCREEN_WIDTH+30;y=Utils.rand(0,CONFIG.SCREEN_HEIGHT);break; case 2:x=Utils.rand(0,CONFIG.SCREEN_WIDTH);y=CONFIG.SCREEN_HEIGHT+30;break; case 3:x=-30;y=Utils.rand(0,CONFIG.SCREEN_HEIGHT);break; }
        const types=["constable"]; if(this.level>=1){types.push("riot");types.push("lathi");} if(this.level>=2)types.push("water"); if(this.level>=3)types.push("teargas"); if(this.level>=4)types.push("drone");
        const type=Utils.choice(types); const e=new Enemy(x,y,type); this.enemies.push(e); this.spawned++;
    }
    spawnCol() { const x=Utils.rand(50,CONFIG.SCREEN_WIDTH-50); const y=Utils.rand(50,CONFIG.SCREEN_HEIGHT-50); const types=["book","tea","water","followers","microphone","constitution","placard","health","stamina"]; const type=Utils.choice(types); this.collectibles.push(new Collectible(x,y,type)); }
    playerShoot(tx,ty){ if(!this.player) return; const p=this.player.shoot(tx,ty); if(p){ this.projectiles.push(p); for(let i=0;i<3;i++) this.particles.push(new Particle(this.player.x,this.player.y,"paper",{vx:Utils.rand(-1,1),vy:Utils.rand(-2,0),life:500})); } }
    useSpecial(type) { if(!this.player||this.state!=="playing") return; const now=Date.now(); const cd=CONFIG.SPECIAL_COOLDOWN[type]; if(now-this.specCd[type]<cd) return; this.specCd[type]=now; if(type==="meme") this.memeBlast(); else if(type==="shield") this.constShield(); else if(type==="wave") this.unityWave(); else if(type==="hashtag") this.hashAttack(); }
    memeBlast() {
        const dmg=CONFIG.SPECIAL_DAMAGE.meme; this.enemies.forEach(e=>{e.takeDmg(dmg);Game.spawnDmgNum(e.x,e.y,dmg,"enemy");}); if(this.boss){this.boss.takeDmg(dmg);Game.spawnDmgNum(this.boss.x,this.boss.y,dmg,"enemy");}
        const eff=Utils.makeEl("div","meme-blast",document.getElementById("particlesLayer")); eff.textContent="😂"; eff.style.left=this.player.x+"px"; eff.style.top=this.player.y+"px"; setTimeout(()=>Utils.remEl(eff),800);
        for(let i=0;i<10;i++) this.particles.push(new Particle(this.player.x,this.player.y,"emoji",{emoji:Utils.choice(["😂","🤣","😆","🤪","😜"]),vx:Utils.rand(-3,3),vy:Utils.rand(-4,-1),life:1000}));
        Game.triggerShake(0.3); Game.addBubble(this.player.x,this.player.y-40,"VIRAL MEME BLAST!");
    }
    constShield() { this.player.addShield(); Game.addBubble(this.player.x,this.player.y-40,"📜 Constitution Shield!"); for(let i=0;i<8;i++) this.particles.push(new Particle(this.player.x,this.player.y,"emoji",{emoji:"⭐",vx:Utils.rand(-2,2),vy:Utils.rand(-3,-1),life:800})); }
    unityWave() {
        const dmg=CONFIG.SPECIAL_DAMAGE.wave; this.enemies.forEach(e=>{e.takeDmg(dmg);const ang=Utils.angle(this.player.x,this.player.y,e.x,e.y);e.x+=Math.cos(ang)*80;e.y+=Math.sin(ang)*80;Game.spawnDmgNum(e.x,e.y,dmg,"enemy");});
        if(this.boss){this.boss.takeDmg(dmg);Game.spawnDmgNum(this.boss.x,this.boss.y,dmg,"enemy");}
        const wave=Utils.makeEl("div","unity-wave",document.getElementById("particlesLayer")); wave.style.left=this.player.x+"px"; wave.style.top=this.player.y+"px"; wave.style.width="100px"; wave.style.height="100px"; setTimeout(()=>Utils.remEl(wave),1000);
        Game.addBubble(this.player.x,this.player.y-40,"STUDENT UNITY WAVE!"); Game.triggerShake(0.4);
    }
    hashAttack() {
        const dmg=CONFIG.SPECIAL_DAMAGE.hashtag; const tags=["#StudentProtest","#EducationReform","#NoMoreExams","#WeWantJobs","#StudyRights"];
        for(let i=0;i<5;i++){ const ang=(Math.PI*2/5)*i; const h=Utils.makeEl("div","hashtag-attack",document.getElementById("particlesLayer")); h.textContent=tags[i]; h.style.left=this.player.x+"px"; h.style.top=this.player.y+"px"; h.animate([{transform:`translate(-50%,-50%) scale(0.5)`,opacity:1},{transform:`translate(calc(-50% + ${Math.cos(ang)*200}px), calc(-50% + ${Math.sin(ang)*200}px)) scale(1.2)`,opacity:1},{transform:`translate(calc(-50% + ${Math.cos(ang)*400}px), calc(-50% + ${Math.sin(ang)*400}px)) scale(1)`,opacity:0}],{duration:1000,easing:"ease-out"}); setTimeout(()=>Utils.remEl(h),1000); }
        this.enemies.forEach(e=>{ if(Utils.dist(this.player.x,this.player.y,e.x,e.y)<200){e.takeDmg(dmg);Game.spawnDmgNum(e.x,e.y,dmg,"enemy");} });
        if(this.boss&&Utils.dist(this.player.x,this.player.y,this.boss.x,this.boss.y)<200) this.boss.takeDmg(dmg);
        Game.addBubble(this.player.x,this.player.y-40,"TRENDING HASHTAG ATTACK!");
    }
    pause() { this.state="paused"; document.getElementById("pauseMenu").classList.remove("hidden"); }
    resume() { this.state="playing"; document.getElementById("pauseMenu").classList.add("hidden"); this.lastT=performance.now(); requestAnimationFrame((t)=>this.loop(t)); }
    gameOver(reason) {
        this.state="gameover"; if(this.score>this.highScore){this.highScore=this.score;localStorage.setItem("sps_highscore",this.highScore);}
        document.getElementById("gameOverTitle").textContent="💀 Game Over"; document.getElementById("gameOverReason").textContent=reason;
        document.getElementById("finalDay").textContent=this.day; document.getElementById("finalScore").textContent=this.score;
        document.getElementById("finalStudents").textContent=this.followers.length; document.getElementById("finalHighScore").textContent=this.highScore;
        this.show("gameOverScreen");
    }
    victory() {
        this.state="victory"; if(this.score>this.highScore){this.highScore=this.score;localStorage.setItem("sps_highscore",this.highScore);}
        for(let i=0;i<50;i++) this.particles.push(new Particle(Utils.rand(0,CONFIG.SCREEN_WIDTH),Utils.rand(0,CONFIG.SCREEN_HEIGHT/2),"confetti",{color:`hsl(${Utils.rand(0,360)},80%,60%)`,vx:Utils.rand(-2,2),vy:Utils.rand(1,4),life:2000}));
        document.getElementById("victoryDay").textContent=this.day; document.getElementById("victoryScore").textContent=this.score; document.getElementById("victoryStudents").textContent=this.followers.length;
        this.show("victoryScreen");
    }
    collectItem(type) {
        switch(type){ case"health":this.player.heal(20);break; case"stamina":this.player.stamina=Math.min(this.player.maxStamina,this.player.stamina+30);break; case"book":this.score+=25;break; case"tea":this.player.heal(10);this.player.stamina=Math.min(this.player.maxStamina,this.player.stamina+20);break; case"water":this.player.heal(5);break; case"followers":this.addFollower();break; case"microphone":this.support=Math.min(CONFIG.MAX_SUPPORT,this.support+5);break; case"constitution":this.player.addShield();break; case"placard":this.score+=15;this.support=Math.min(CONFIG.MAX_SUPPORT,this.support+3);break; }
        Game.addBubble(this.player.x,this.player.y-40,"+"+type+"!");
    }
    addFollower() { const f=new StudentFollower(this.player.x+Utils.rand(-30,30),this.player.y+Utils.rand(-30,30),this.followers.length); this.followers.push(f); Game.addBubble(this.player.x,this.player.y-40,"+1 Student!"); }
    completeWave() {
        this.waveActive=false; this.wave++;
        if(this.wave>3){ this.wave=1; this.level++; this.day++; if(this.level>=CONFIG.LEVELS.length){ if(this.support>=CONFIG.MAX_SUPPORT*0.8){this.victory();return;} this.level=0; } this.setBg(); this.announce(`Day ${this.day} - ${CONFIG.LEVELS[this.level].name}`); }
        else { this.announce(`Wave ${this.wave} Incoming!`); }
        if(this.player) this.player.heal(15); this.pressure=Math.max(0,this.pressure-10);
        setTimeout(()=>{ if(this.state==="playing") this.startWave(); },3000);
    }
    update(dt) {
        if(this.state!=="playing") return;
        const keys={...this.keys}; if(this.mobile.up)keys["w"]=true; if(this.mobile.down)keys["s"]=true; if(this.mobile.left)keys["a"]=true; if(this.mobile.right)keys["d"]=true;
        if(this.player) {
            this.player.update(dt,keys,this.mx,this.my);
            if(this.player.health<=0){ this.gameOver("You got arrested!"); return; }
        }
        this.followers.forEach(f=>f.update(dt,this.player));
        this.spawnT-=dt; if(this.spawnT<=0&&this.waveActive){ this.spawnT=CONFIG.LEVELS[this.level].spawnRate; this.spawnEnemy(); }
        this.colT-=dt; if(this.colT<=0){ this.colT=CONFIG.COLLECTIBLE_SPAWN_RATE; this.spawnCol(); }
        this.enemies=this.enemies.filter(e=>{
            const alive=e.update(dt,this.player,this.projectiles);
            if(!alive){ this.score+=e.score; this.support=Math.min(CONFIG.MAX_SUPPORT,this.support+CONFIG.SUPPORT_PER_ENEMY); this.killed++;
                for(let i=0;i<5;i++) this.particles.push(new Particle(e.x,e.y,"emoji",{emoji:Utils.choice(["💥","⭐","✨"]),vx:Utils.rand(-2,2),vy:Utils.rand(-3,-1),life:600}));
                e.destroy();
                if(this.killed>=CONFIG.LEVELS[this.level].enemyCount*this.wave) this.completeWave();
            } return alive;
        });
        if(this.boss){
            const alive=this.boss.update(dt,this.player,this.projectiles);
            if(!alive){ this.score+=500; this.support=Math.min(CONFIG.MAX_SUPPORT,this.support+20);
                for(let i=0;i<20;i++) this.particles.push(new Particle(this.boss.x,this.boss.y,"emoji",{emoji:Utils.choice(["🎉","🏆","⭐","✨","🎊"]),vx:Utils.rand(-4,4),vy:Utils.rand(-5,-2),life:1500}));
                this.boss.destroy(); this.boss=null; document.getElementById("bossHud").classList.add("hidden"); Game.triggerShake(0.5); Game.addBubble(this.player.x,this.player.y-40,"BOSS DEFEATED!"); this.completeWave();
            } else { const bar=document.getElementById("bossHealthBar"); if(bar) bar.style.width=(this.boss.health/this.boss.maxHealth*100)+"%"; }
        }
        this.projectiles=this.projectiles.filter(p=>{
            const alive=p.update(dt); if(!alive){p.destroy();return false;}
            if(p.isPlayer){
                for(const e of this.enemies){ if(Utils.circCol(p.x,p.y,p.r,e.x,e.y,e.r)){ e.takeDmg(p.dmg); Game.spawnDmgNum(e.x,e.y,p.dmg,"enemy"); for(let i=0;i<3;i++) this.particles.push(new Particle(p.x,p.y,"emoji",{emoji:"💥",vx:Utils.rand(-1,1),vy:Utils.rand(-2,0),life:300})); p.destroy(); return false; } }
                if(this.boss&&Utils.circCol(p.x,p.y,p.r,this.boss.x,this.boss.y,this.boss.r)){ this.boss.takeDmg(p.dmg); Game.spawnDmgNum(this.boss.x,this.boss.y,p.dmg,"enemy"); p.destroy(); return false; }
            } else {
                if(this.player&&Utils.circCol(p.x,p.y,p.r,this.player.x,this.player.y,this.player.r)){ const dead=this.player.takeDmg(p.dmg); if(dead) this.gameOver("You got arrested!"); p.destroy(); return false; }
            } return true;
        });
        this.collectibles=this.collectibles.filter(c=>{
            const alive=c.update(dt); if(!alive){c.destroy();return false;}
            if(this.player&&Utils.circCol(c.x,c.y,c.r,this.player.x,this.player.y,this.player.r)){ this.collectItem(c.type); for(let i=0;i<4;i++) this.particles.push(new Particle(c.x,c.y,"emoji",{emoji:"✨",vx:Utils.rand(-1,1),vy:Utils.rand(-2,-0.5),life:600})); c.destroy(); return false; } return true;
        });
        this.particles=this.particles.filter(p=>{const alive=p.update(dt); if(!alive)p.destroy(); return alive;});
        this.speechBubbles=this.speechBubbles.filter(b=>{const alive=b.update(dt); if(!alive)b.destroy(); return alive;});
        this.pressure=Math.min(CONFIG.MAX_PRESSURE,this.pressure+CONFIG.PRESSURE_DECAY);
        this.wanted=1; for(let i=CONFIG.WANTED_LEVELS.length-1;i>=0;i--){ if(this.pressure>=CONFIG.WANTED_LEVELS[i]){this.wanted=i+1;break;} }
        if(this.support>=CONFIG.MAX_SUPPORT){ this.victory(); return; }
        if(this.pressure>=CONFIG.MAX_PRESSURE){ this.gameOver("Government pressure too high!"); return; }
        if(Math.random()<0.0005&&this.player){ Game.addBubble(this.player.x+Utils.rand(-50,50),this.player.y-50,Utils.choice(CONFIG.STUDENT_DIALOGUES)); }
        this.updateHUD();
    }
    updateHUD() {
        if(!this.player) return;
        const hp=this.player.health/this.player.maxHealth*100; document.getElementById("healthBar").style.width=hp+"%"; document.getElementById("healthValue").textContent=Math.ceil(this.player.health);
        const st=this.player.stamina/this.player.maxStamina*100; document.getElementById("staminaBar").style.width=st+"%"; document.getElementById("staminaValue").textContent=Math.ceil(this.player.stamina);
        const sp=this.support/CONFIG.MAX_SUPPORT*100; document.getElementById("supportBar").style.width=sp+"%"; document.getElementById("supportValue").textContent=Math.ceil(sp)+"%";
        const pr=this.pressure/CONFIG.MAX_PRESSURE*100; document.getElementById("pressureBar").style.width=pr+"%"; document.getElementById("pressureValue").textContent=Math.ceil(pr)+"%";
        document.getElementById("dayDisplay").textContent=this.day; document.getElementById("levelName").textContent=CONFIG.LEVELS[this.level]?.name||"";
        document.getElementById("wantedStars").textContent="⭐".repeat(Math.min(5,this.wanted));
        document.getElementById("scoreDisplay").textContent=this.score; document.getElementById("studentCount").textContent=1+this.followers.length;
        const now=Date.now();
        const updCd=(id,key,tot)=>{ const rem=Math.max(0,tot-(now-this.specCd[key])); const el=document.getElementById(id); const tel=document.getElementById(id+"Time"); if(rem<=0){el.classList.add("ready");tel.textContent="READY";}else{el.classList.remove("ready");tel.textContent=Utils.fmtTime(rem);} };
        updCd("cdMeme","meme",CONFIG.SPECIAL_COOLDOWN.meme); updCd("cdShield","shield",CONFIG.SPECIAL_COOLDOWN.shield); updCd("cdWave","wave",CONFIG.SPECIAL_COOLDOWN.wave); updCd("cdHashtag","hashtag",CONFIG.SPECIAL_COOLDOWN.hashtag);
    }
    loop(timestamp) {
        if(this.state!=="playing") return;
        const dt=Math.min(timestamp-this.lastT,50); this.lastT=timestamp; this.acc+=dt;
        while(this.acc>=this.FIXED){ this.update(this.FIXED); this.acc-=this.FIXED; }
        requestAnimationFrame((t)=>this.loop(t));
    }
}

// ============================================
// STATIC GAME METHODS
// ============================================
Game.addSpeechBubble = function(x,y,text){ if(GAME_INSTANCE){ const b=new SpeechBubble(x,y,text); GAME_INSTANCE.speechBubbles.push(b); } };
Game.addBubble = Game.addSpeechBubble;
Game.spawnDmgNum = function(x,y,amt,type){ if(GAME_INSTANCE){ const p=new Particle(x,y,"text",{emoji:(type==="heal"?"+":"-")+amt,color:type,scale:1.2,vy:-2,life:800}); GAME_INSTANCE.particles.push(p); } };
Game.triggerShake = function(d=0.3){ const el=document.getElementById("screenShake"); el.classList.add("active"); setTimeout(()=>el.classList.remove("active"),d*1000); };
Game.triggerHitFlash = function(){ const el=document.getElementById("hitFlash"); el.classList.add("active"); setTimeout(()=>el.classList.remove("active"),200); };
Game.addStunEffect = function(x,y){ const el=Utils.makeEl("div","stun-effect",document.getElementById("particlesLayer")); el.textContent="😵"; el.style.left=x+"px"; el.style.top=y+"px"; setTimeout(()=>Utils.remEl(el),2000); };

// ============================================
// INIT
// ============================================
let GAME_INSTANCE = null;
document.addEventListener("DOMContentLoaded", () => { GAME_INSTANCE = new Game(); });
