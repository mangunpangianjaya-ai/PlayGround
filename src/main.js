import '@fontsource/cinzel/400.css';
import '@fontsource/cinzel/500.css';
import '@fontsource/cinzel/600.css';
import '@fontsource/eb-garamond/400.css';
import '@fontsource/eb-garamond/500.css';
import '@fontsource/eb-garamond/400-italic.css';
import './style.css';

import * as THREE from 'three';
import { World } from './world/world.js';
import { Player } from './player/player.js';
import { ThirdPersonCamera } from './core/camera.js';
import { InputManager } from './core/input.js';
import { AudioManager } from './core/audio.js';
import { UI } from './ui.js';
import { FX } from './fx.js';
import { Sky } from './world/sky.js';
import { WEAPONS, MATERIALS, ARMOR_TIERS, WEAPON_TIERS, ZONES, ZONE_ORDER, CODEX } from './data.js';
import { clamp, formatNum, loadSave, writeSave, clearSave } from './core/utils.js';

const SAVE_VERSION = 1;
const HUB_SKY = { top: '#0a0b12', bottom: '#3a3f42', moon: '#c8dce6', cloudAmount: 0.9 };
const SKY_PRESETS = {
  forest: { top: '#0c1014', bottom: '#333b3d', moon: '#bfd4df', cloudAmount: 0.95 },
  village: { top: '#090d11', bottom: '#283336', moon: '#a9c3c9', cloudAmount: 1 },
  ruins: { top: '#0f0a16', bottom: '#332d3c', moon: '#d8c3e8', cloudAmount: 0.8 },
  throne: { top: '#09040b', bottom: '#341a24', moon: '#e2a4b2', cloudAmount: 1 },
};
const KILL_CROWNS = { crawler: 6, beast: 14, knight: 24, guardian: 38, lord: 300 };
const MATERIAL_VALUE = { shard: 80, hide: 70, relic: 140, ember: 200, soul: 420 };

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

function defaultState() {
  return {
    version: SAVE_VERSION,
    weapon: 'longsword',
    weapons: ['longsword'],
    upgrades: { weapon: 0, armor: 0 },
    crowns: 140,
    materials: { shard: 0, hide: 0, relic: 0, ember: 0, soul: 0 },
    bonusHealth: 0,
    maxFlasks: 3,
    codex: ['wall', 'vigil', 'abyss'],
    cleared: [],
    stats: { kills: 0, deaths: 0, bosses: 0, contracts: 0, playTime: 0 },
  };
}

function mergeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  const s = raw.state || raw;
  const merged = {
    ...base,
    ...s,
    upgrades: { ...base.upgrades, ...(s.upgrades || {}) },
    materials: { ...base.materials, ...(s.materials || {}) },
    stats: { ...base.stats, ...(s.stats || {}) },
    weapons: Array.from(new Set([...(s.weapons || base.weapons), 'longsword'])),
    codex: Array.from(new Set([...(s.codex || []), ...base.codex])),
    cleared: Array.from(new Set(s.cleared || [])),
  };
  merged.upgrades.weapon = clamp(Math.round(merged.upgrades.weapon || 0), 0, WEAPON_TIERS.length - 1);
  merged.upgrades.armor = clamp(Math.round(merged.upgrades.armor || 0), 0, ARMOR_TIERS.length - 1);
  merged.maxFlasks = clamp(Math.round(merged.maxFlasks || 3), 3, 6);
  merged.crowns = Math.max(0, Math.round(merged.crowns || 0));
  if (!WEAPONS[merged.weapon] || !merged.weapons.includes(merged.weapon)) merged.weapon = 'longsword';
  return merged;
}

class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.threeCamera = null;
    this.camera = null;
    this.scene = null;
    this.renderer = null;
    this.world = null;
    this.player = null;
    this.ui = null;
    this.fx = null;
    this.audio = null;
    this.input = null;
    this.sky = null;
    this.hemi = null;
    this.sun = null;
    this.state = defaultState();
    this.zoneId = 'hub';
    this.contract = null;
    this.running = false;
    this.mode = 'title';
    this.elapsed = 0;
    this.playTime = 0;
    this.deathScreenShown = false;
    this.victoryShown = false;
    this.bossDefeated = false;
    this.transitioning = false;
    this.lastTime = 0;
    this.hudTimer = 0;
    this.saveExists = Boolean(loadSave());
    this.loadedState = loadSave();
    this._loop = this._loop.bind(this);
  }

  // ------------------------------------------------------------------ boot
  async boot() {
    const loadingText = document.getElementById('loading-text');
    const fill = document.getElementById('loading-fill');
    const setLoading = (pct, text) => {
      if (fill) fill.style.width = `${pct}%`;
      if (text && loadingText) loadingText.textContent = text;
    };

    setLoading(8, 'Kindling the last fires…');
    await nextFrame();

    if (!this._createRenderer()) {
      setLoading(100, 'This vigil requires a browser with WebGL.');
      return;
    }
    this.state = mergeState(this.loadedState);
    this.saveExists = Boolean(this.loadedState);

    setLoading(22, 'Raising the walls of Greystone Keep…');
    await nextFrame();

    this._createScene();
    this._createServices();

    setLoading(42, 'Carving the stones of the keep…');
    await nextFrame();

    this.world = new World(this, this.scene);
    this.world.buildHub();
    this.zoneId = 'hub';
    this.world.zoneId = 'hub';

    setLoading(65, 'Arming a knight of the Vigil…');
    await nextFrame();

    this.player = new Player(this);
    this.world.player = this.player;
    this.player.refreshStats(true);
    this.player.spawn(this.world.spawnPoint.x, this.world.spawnPoint.z);

    this.camera = new ThirdPersonCamera(this.threeCamera, this.world);
    this.camera.mode = 'title';
    this.camera.reset(this.player.position, 0);
    this.threeCamera.position.set(10, 7, 14);
    this.ui.camera = this.threeCamera;

    this.ui.setZone(null, true);
    this.ui.setContract(null);
    this.ui.showPrompt(null);

    setLoading(86, 'Lighting the watchfires…');
    await wait(180);

    this._bindUi();
    this._onResize();

    setLoading(100, 'The gate is open.');
    await wait(320);

    this.ui.hideLoading();
    this.mode = 'title';
    this.running = false;
    this.camera.mode = 'title';
    this.ui.showTitle(this.saveExists);

    this.lastTime = performance.now();
    requestAnimationFrame(this._loop);
  }

  _createRenderer() {
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      console.error('WebGL unavailable', err);
      return false;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.5;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    return true;
  }

  _createScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#08080b');
    this.scene.fog = new THREE.FogExp2(0x22252b, 0.0055);

    this.threeCamera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.08, 900);
    this.threeCamera.position.set(10, 7, 14);

    this.hemi = new THREE.HemisphereLight(0x596070, 0x342818, 0.9);
    this.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xa9c0e0, 1.7);
    this.sun.position.set(-40, 55, 30);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -58;
    this.sun.shadow.camera.right = 58;
    this.sun.shadow.camera.top = 58;
    this.sun.shadow.camera.bottom = -58;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 180;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);

    const fill = new THREE.AmbientLight(0x454b58, 0.38);
    this.ambient = fill;
    this.scene.add(fill);

    // Cool sky-fill from the moon side so unlit facades keep their silhouette.
    this.moonFill = new THREE.DirectionalLight(0x9db4d4, 1.0);
    this.moonFill.position.set(26, 34, -46);
    this.scene.add(this.moonFill);
    this.scene.add(this.moonFill.target);

    this.sky = new Sky(this.scene);
    this.sky.set(HUB_SKY);

    // A cheap procedural environment map gives dark steel something to reflect.
    try {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 256;
      const ctx = c.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#090b12');
      grad.addColorStop(0.38, '#28323b');
      grad.addColorStop(0.49, '#5a5a55');
      grad.addColorStop(0.52, '#3a3229');
      grad.addColorStop(1, '#0b0907');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);
      const glow = ctx.createRadialGradient(128, 96, 2, 128, 96, 80);
      glow.addColorStop(0, 'rgba(205,224,238,0.9)');
      glow.addColorStop(0.25, 'rgba(150,175,200,0.35)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 512, 256);
      const envTex = new THREE.CanvasTexture(c);
      envTex.mapping = THREE.EquirectangularReflectionMapping;
      envTex.colorSpace = THREE.SRGBColorSpace;
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pmrem.fromEquirectangular(envTex).texture;
      this.scene.environmentIntensity = 0.55;
      envTex.dispose();
      pmrem.dispose();
    } catch (err) {
      console.warn('Environment map unavailable', err);
    }
  }

  _createServices() {
    this.audio = new AudioManager();
    this.input = new InputManager(this.canvas);
    this.fx = new FX(this.scene, this.threeCamera);
    this.ui = new UI(this);
    this.ui.camera = this.threeCamera;
    this.input.onEscape = () => this._onEscape();
    this.input.onMouseDown = () => {
      if (this.running && !this.controlsBlocked() && !this._isTouch()) this.input.requestLock();
    };
  }

  _bindUi() {
    const start = document.getElementById('btn-start');
    const cont = document.getElementById('btn-continue');
    const controls = document.getElementById('btn-controls');
    const respawn = document.getElementById('btn-respawn');
    const victory = document.getElementById('btn-victory');

    start?.addEventListener('click', () => {
      this.audio.init();
      this.audio.ui();
      this.newGame();
    });
    cont?.addEventListener('click', () => {
      this.audio.init();
      this.audio.ui();
      this.continueGame();
    });
    controls?.addEventListener('click', () => {
      this.audio.init();
      this.audio.ui();
      this.ui.controlsModal();
    });
    respawn?.addEventListener('click', () => {
      this.audio.ui();
      this.ui.hideDeath();
      this.deathScreenShown = false;
      this.returnToHub(true, 'The Vigil reclaims you. Rise, and remember.');
    });
    victory?.addEventListener('click', () => {
      this.audio.ui();
      this._finishVictory();
    });

    window.addEventListener('resize', () => this._onResize());
    window.addEventListener('orientationchange', () => setTimeout(() => this._onResize(), 220));
  }

  _onResize() {
    if (!this.renderer) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    if (this.threeCamera) {
      this.threeCamera.aspect = w / Math.max(1, h);
      this.threeCamera.updateProjectionMatrix();
    }
  }

  // --------------------------------------------------------------- lifecycle
  newGame() {
    clearSave();
    this.saveExists = false;
    this.state = defaultState();
    this.player.refreshStats(true);
    this.player.setWeapon('longsword', { silent: true });
    this.player.focus = 0;
    this.player.flasks = this.player.maxFlasks;
    this.deathScreenShown = false;
    this.victoryShown = false;
    this.bossDefeated = false;
    this.savedContract = null;
    this.running = true;
    this.mode = 'play';
    this.ui.hideTitle();
    this.ui.showHud(true);
    this.ui.hideDeath();
    this.ui.hideVictory();
    this.audio.init();
    this.audio.setMood('hub');
    this.returnToHub(false, 'Welcome to Greystone Keep, knight. The wall remembers.');
  }

  continueGame() {
    const save = loadSave();
    if (save) this.state = mergeState(save);
    this.saveExists = true;
    this.player.refreshStats(true);
    this.player.setWeapon(this.state.weapon, { silent: true });
    this.player.flasks = this.player.maxFlasks;
    this.deathScreenShown = false;
    this.victoryShown = false;
    this.bossDefeated = false;
    this.running = true;
    this.mode = 'play';
    this.ui.hideTitle();
    this.ui.showHud(true);
    this.ui.hideDeath();
    this.ui.hideVictory();
    this.audio.init();
    this.audio.setMood('hub');
    this.returnToHub(false, 'The Vigil endures.');
  }

  async returnToHub(save = true, message = null) {
    if (this.transitioning) return;
    this.transitioning = true;
    this.input.exitLock();
    this.ui.fadeOut();
    this.ui.showPrompt(null);
    await wait(620);

    this.zoneId = 'hub';
    this.contract = null;
    this.world.buildHub();
    this.player.refreshStats(true);
    this.player.spawn(this.world.spawnPoint.x, this.world.spawnPoint.z);
    this.player.flasks = this.player.maxFlasks;
    this.player.face(this.world.spawnYaw ?? Math.PI);
    this.camera.reset(this.player.position, this.player.yaw);
    this.camera.mode = 'follow';
    this.ui.setZone(null, true);
    this.ui.setContract(null);
    this.ui.showHud(this.running);
    this.ui.hideDeath();
    this.ui.hideVictory();
    this.deathScreenShown = false;
    this.victoryShown = false;
    this.bossDefeated = false;
    this.audio.setMood('hub');
    if (this.running) this.ui.zoneTitle(null, true);
    if (message) this.ui.toast(message, '✠');

    if (save) this.save();
    await wait(60);
    this.ui.fadeIn();
    this.transitioning = false;
    if (this.running && !this._isTouch()) {
      try { this.input.requestLock(); } catch {}
    }
  }

  async startExpedition(zoneId) {
    if (this.transitioning) return;
    const zone = ZONES[zoneId];
    if (!zone) return;
    if (zone.unlock && !this.state.cleared.includes(zone.unlock)) {
      this.ui.toast(`You must first break the contract in ${ZONES[zone.unlock]?.name || 'the previous ground'}.`, '◈');
      return;
    }

    this.ui.closeModal(true);
    this.transitioning = true;
    this.input.exitLock();
    this.ui.fadeOut();
    this.ui.showPrompt(null);
    await wait(650);

    this.zoneId = zoneId;
    this.world.buildZone(zoneId);
    this.world.player = this.player;
    this.contract = this._makeContract(zoneId);
    this.player.refreshStats(true);
    this.player.spawn(this.world.spawnPoint.x, this.world.spawnPoint.z);
    this.player.face(this.world.spawnYaw || 0);
    this.player.flasks = this.player.maxFlasks;
    this.camera.mode = 'follow';
    this.camera.reset(this.player.position, this.player.yaw);
    this.deathScreenShown = false;
    this.victoryShown = false;
    this.bossDefeated = false;
    this.ui.setZone(zone, false);
    this.ui.setContract(this.contract);
    this.ui.showHud(true);
    this.ui.zoneTitle(zone, false);
    this.ui.objectiveToast(zone.contractBrief);
    this.audio.setMood(zone.type === 'throne' ? 'boss' : zone.type);
    this.save();

    await wait(80);
    this.ui.fadeIn();
    this.transitioning = false;
    if (!this._isTouch()) {
      try { this.input.requestLock(); } catch {}
    }
  }

  returnToTitle() {
    this.ui.closeModal(true);
    this.running = false;
    this.mode = 'title';
    this.transitioning = false;
    this.input.exitLock();
    this.ui.showHud(false);
    this.ui.hideDeath();
    this.ui.hideVictory();
    this.ui.setLockReticle(false);
    this.ui.setEnemyPlate(null);
    this.ui.showPrompt(null);
    if (this.zoneId !== 'hub') {
      this.zoneId = 'hub';
      this.contract = null;
      this.world.buildHub();
      this.player.spawn(this.world.spawnPoint.x, this.world.spawnPoint.z);
      this.camera.reset(this.player.position, 0);
    }
    this.player.refreshStats(true);
    this.camera.mode = 'title';
    this.camera.lockTarget = null;
    this.audio.setMood('hub');
    this.save();
    this.ui.showTitle(true);
  }

  save() {
    if (!this.state) return;
    try {
      const payload = { version: SAVE_VERSION, savedAt: Date.now(), state: this.state };
      writeSave(payload);
      this.saveExists = true;
    } catch (err) {
      console.warn('Could not save the vigil', err);
    }
  }

  // ------------------------------------------------------------------ loop
  _loop(now) {
    const raw = (now - this.lastTime) / 1000;
    const dt = clamp(Number.isFinite(raw) ? raw : 0.016, 0, 0.05);
    this.lastTime = now;
    try {
      this._tick(dt);
    } catch (err) {
      console.error('Vigil loop error', err);
    }
    requestAnimationFrame(this._loop);
  }

  _tick(dt) {
    const paused = this.running && (this.ui.isModalOpen() || this.ui.isDialogueOpen());

    if (this.running) {
      this.elapsed += dt;
      this.playTime += dt;
      this.state.stats.playTime = Math.floor(this.playTime);
    }

    if (this.running) {
      const blocked = this.controlsBlocked();
      const look = this.input.consumeLook();
      if (!blocked || this.player.dead) {
        this.camera.onLook(look.x, look.y);
        const wheel = this.input.consumeWheel();
        if (wheel) this.camera.zoom(wheel);
      }

      if (!paused) {
        if (!blocked) {
          this.player.update(dt);
          this.world.update(dt, this.player);
          this._updateInteractions();
        } else if (this.player.dead) {
          this.player.update(dt);
          this.world.update(dt, this.player);
        } else {
          this.ui.showPrompt(null);
        }
        this.camera.update(dt, this.player);
        this.fx.update(dt, this.player.position);
        this._updateHud(dt);
      }
    } else {
      this.camera.update(dt, this.player);
      this.world?.update(dt, this.player);
      this.fx?.update(dt, this.player?.position);
      this.ui?.showPrompt(null);
    }

    this.sky?.update(dt, this.threeCamera);
    this.input.endFrame();
    this.renderer.render(this.scene, this.threeCamera);
  }

  _updateHud(dt) {
    const p = this.player;
    if (!p) return;
    this.hudTimer -= dt;
    this.ui.updateHUD(p, this.contract, this.zoneId, this.zoneId === 'hub');
    if (this.contract) this.ui.setContract(this.contract);

    let plate = null;
    if (p.lockTarget && p.lockTarget.alive && !p.lockTarget.dead) plate = p.lockTarget;
    else if (this.zoneId === 'throne' && this.world.bossTriggered && this.world.boss && !this.world.boss.dead) plate = this.world.boss;
    if (plate) this.ui.setEnemyPlate(plate.name, plate.hp / plate.maxHp);
    else this.ui.setEnemyPlate(null);

    if (this.hudTimer <= 0) {
      this.hudTimer = 0.085;
      this.ui.drawMinimap(this.world, p);
    }
  }

  _updateInteractions() {
    const p = this.player;
    let best = null;
    let bestD = Infinity;
    for (const it of this.world.interactables) {
      const d = Math.hypot(it.pos.x - p.position.x, it.pos.z - p.position.z);
      if (d <= it.radius + 0.35 && d < bestD) { best = it; bestD = d; }
    }
    if (best) {
      this.ui.showPrompt(best.prompt || `Interact with ${best.name}`);
      if (this.input.consume('interact')) this.interactWith(best);
    } else {
      this.ui.showPrompt(null);
    }
  }

  controlsBlocked() {
    return !this.running || this.transitioning || this.deathScreenShown || this.victoryShown
      || this.ui.isModalOpen() || this.ui.isDialogueOpen();
  }

  _onEscape() {
    if (!this.running || this.transitioning) return;
    if (this.ui.isDialogueOpen()) return;
    if (this.ui.isModalOpen()) { this.ui.closeModal(); return; }
    if (!this.player.dead) {
      this.input.exitLock();
      this.ui.pauseModal();
    }
  }

  _isTouch() { return this.input?.touch; }

  // ------------------------------------------------------------ interactions
  interactWith(it) {
    this.audio.ui();
    switch (it.kind) {
      case 'bonfire':
        this.player.health = this.player.maxHealth;
        this.player.stamina = this.player.maxStamina;
        this.player.flasks = this.player.maxFlasks;
        this.player.refreshStats(false);
        this.player.health = this.player.maxHealth;
        this.save();
        this.ui.dialogueSequence('The Last Fire', [
          'The fire has burned since the first wall was laid. It has never gone out.',
          'You rest a while. Wounds close, the flask fills, and for a moment the Abyss is only a story told to children.',
        ], () => this.ui.toast('Rested. Flasks restored. Progress saved.', '✹'), 'fire');
        break;
      case 'smith':
        this.ui.dialogueSequence('Orin the Smith', [
          'Steel remembers every hand that held it. Bring me shards and I will teach this blade to remember you.',
          'The Abyss forges its own weapons, knight. Ours must be better.',
        ], () => this.openForge(), 'orin');
        break;
      case 'merchant':
        this.ui.dialogueSequence('Lysa the Merchant', [
          'Crowns buy steel. Steel buys a tomorrow. I sell both, and I never ask which you need more.',
          'Everything out there wants to kill you. Everything in here only wants your coin. Consider that mercy.',
        ], () => this.openShop(), 'lysa');
        break;
      case 'sister':
        this.ui.dialogueSequence('Sister Mirelle', [
          'The Codex is not a book. It is a memory the wall refuses to lose.',
          'Kneel, knight. The Vigil is long, and even the faithful need mending.',
        ], () => this.openSister(), 'mirelle');
        break;
      case 'captain':
        this.ui.dialogueSequence('Captain Aldric', [
          'Four hundred years of walls, and still the dark finds a seam. It always finds a seam.',
          'Take the contracts. Break the corruption where it nests. And come back — that is an order, not a hope.',
        ], () => this.openContracts('aldric'), 'aldric');
        break;
      case 'expedition':
        this.openContracts(it.id === 'gate' ? 'gate' : 'board');
        break;
      case 'rift':
        this.openRift();
        break;
      case 'lore':
        this.openLore(it);
        break;
      case 'flavor':
        this.speakFlavor(it.name);
        break;
      default:
        this.ui.toast(`${it.name} has nothing more to say.`, '❖');
    }
  }

  speakFlavor(name) {
    const lines = {
      'Wren, Wall-Watcher': [
        'I count the torches each night. Last week there were forty-one. Tonight, forty.',
        'The wall is not stone, you know. It is everyone who chose to stand on it.',
      ],
      'Old Tam': [
        'I was a knight once. Then I was a farmer. Then the farm became the Abyss, and here I am.',
        'You can keep the sword. I have kept the story, and stories are heavier.',
      ],
      'Squire Hal': [
        'I am to polish every helm in the barracks before dawn. There are ninety-one helms. There are four of us.',
        'Do you think they notice? The ones whose helms we polish? I hope they do.',
      ],
    };
    const l = lines[name] || ['The knight regards you for a moment, then returns to the fire.'];
    this.ui.dialogueSequence(name, l, null, 'flavor');
  }

  openLore(it) {
    const entry = CODEX.find((c) => c.id === it.codexId);
    if (!entry) return;
    const isNew = !this.state.codex.includes(entry.id);
    if (isNew) this.state.codex.push(entry.id);
    this.save();
    this.ui.openModal(`
      <div class="kicker">FRAGMENT RECOVERED</div>
      <h2>${entry.title}</h2>
      <div class="subtitle">${isNew ? 'A new page for the Codex of the Vigil' : 'Already written in the Codex'}</div>
      <p style="font-size:16px;line-height:1.7">${entry.text}</p>
      <div class="divider"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button class="btn" data-action="codex">Open the Codex</button>
        <button class="btn ghost" data-action="close">Close</button>
      </div>
    `, (action) => {
      if (action === 'codex') { this.ui.closeModal(true); this.ui.codexModal(); }
    });
    if (isNew) this.ui.toast('Codex fragment recovered.', '⌘');
  }

  // ---------------------------------------------------------------- contracts
  _makeContract(zoneId) {
    const z = ZONES[zoneId];
    return {
      zoneId,
      name: z.contractName,
      brief: z.contractBrief,
      complete: false,
      claimed: false,
      objectives: z.objectives.map((o) => ({ ...o, progress: 0, done: false })),
    };
  }

  _progressContract(type, target, amount = 1) {
    if (!this.contract || this.contract.complete) return;
    let changed = false;
    for (const o of this.contract.objectives) {
      if (o.done || o.type !== type) continue;
      if (o.target && o.target !== target) continue;
      o.progress = Math.min(o.count, o.progress + amount);
      if (o.progress >= o.count) o.done = true;
      changed = true;
    }
    if (!changed) return;
    const complete = this.contract.objectives.every((o) => o.done);
    if (complete && !this.contract.complete) {
      this.contract.complete = true;
      this.ui.objectiveToast('Contract complete. Return through the rift to claim your tithe.');
      this.ui.toast('Contract complete — the rift awaits.', '◈');
      this.audio.bell(146.8);
      this.save();
    }
    this.ui.setContract(this.contract);
  }

  addMaterial(type, count = 1) {
    if (!count) return;
    if (type === 'crowns') {
      this.state.crowns += count;
      this.ui.toast(`+${formatNum(count)} Crowns`, '◉');
      return;
    }
    this.state.materials[type] = (this.state.materials[type] || 0) + count;
    const m = MATERIALS[type];
    if (m) this.ui.toast(`+${count} ${m.name}`, m.glyph);
    this._progressContract('collect', type, count);
  }

  onEnemyKilled(enemy) {
    this.state.stats.kills++;
    if (enemy.isBoss) this.state.stats.bosses++;
    this.state.crowns += KILL_CROWNS[enemy.typeId] || 4;
    this._progressContract('kill', enemy.typeId, 1);
  }

  onBossIntro(boss) {
    this.ui.bossCard(boss.name, 'The first and most devoted subject of the Abyss');
    this.audio.setMood('boss');
    this.camera.shake(0.18);
  }

  onBossKilled() {
    if (this.victoryShown || this.bossDefeated) return;
    this.bossDefeated = true;
    this._progressContract('kill', 'lord', 1);
    setTimeout(() => {
      if (!this.player?.dead && this.running && this.zoneId === 'throne') this._showVictory();
    }, 2800);
  }

  onPlayerHurt() {
    // Reserved for screen-shake and low-health feedback below.
    if (this.player && this.player.health / this.player.maxHealth < 0.25) {
      this.canvas.style.filter = 'saturate(0.72) contrast(1.04)';
      setTimeout(() => { this.canvas.style.filter = ''; }, 420);
    }
  }

  onPlayerDeath() {
    this.input.exitLock();
    this.deathScreenShown = true;
    this.state.stats.deaths++;
    this.audio.setMood('hub');
    const cause = this.zoneId === 'hub' ? 'The Keep is safe. This was a dream.' : 'The Abyss claims another knight.';
    this.ui.showDeath(cause);
    this.ui.setLockReticle(false);
    this.ui.setEnemyPlate(null);
    this.save();
  }

  _showVictory() {
    if (this.victoryShown) return;
    this.victoryShown = true;
    this.input.exitLock();
    this.audio.bell(110);
    const time = this.state.stats.playTime || Math.floor(this.playTime);
    const mins = Math.floor(time / 60);
    const secs = time % 60;
    this.ui.showVictory(`
      <div><b>${mins}:${String(secs).padStart(2, '0')}</b>VIGIL TIME</div>
      <div><b>${this.state.stats.kills}</b>FOES SLAIN</div>
      <div><b>${this.state.stats.deaths}</b>DEATHS</div>
      <div><b>${this.state.stats.contracts + 1}</b>CONTRACTS</div>
    `);
  }

  _finishVictory() {
    if (!this.state.cleared.includes('throne')) {
      this.state.cleared.push('throne');
      const rewards = ZONES.throne.rewards;
      this.state.crowns += rewards.crowns || 0;
      for (const [k, v] of Object.entries(rewards)) {
        if (k === 'crowns') continue;
        this.state.materials[k] = (this.state.materials[k] || 0) + v;
      }
      this.state.stats.contracts++;
    }
    this.ui.hideVictory();
    this.victoryShown = false;
    this.bossDefeated = false;
    this.ui.toast('The Hollow Crown is broken. The Vigil endures.', '♛');
    this.returnToHub(true);
  }

  openRift() {
    if (!this.contract) {
      this.returnToHub(false);
      return;
    }
    if (!this.contract.complete) {
      this.ui.openModal(`
        <div class="kicker">THE RIFT IS OPEN</div>
        <h2>Leave the Hunt?</h2>
        <div class="subtitle">${ZONES[this.zoneId]?.name || 'The wilds'}</div>
        <p>This contract is unfinished. Returning now will abandon it, and it must be taken again at the gate.</p>
        <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:24px">
          <button class="btn ghost" data-action="close">Remain</button>
          <button class="btn danger" data-action="leave">Return to the Keep</button>
        </div>
      `, (action) => {
        if (action === 'leave') { this.ui.closeModal(true); this.returnToHub(true, 'The contract was abandoned. The gate remembers.'); }
      });
      return;
    }

    const z = ZONES[this.zoneId];
    const r = z?.rewards || {};
    const rewardBits = [];
    if (r.crowns) rewardBits.push(`<span style="color:var(--gold-bright)">◉ ${formatNum(r.crowns)} Crowns</span>`);
    for (const [k, v] of Object.entries(r)) {
      if (k === 'crowns' || !v) continue;
      const m = MATERIALS[k];
      if (m) rewardBits.push(`<span style="color:${m.color}">${m.glyph} ${v} ${m.name}</span>`);
    }
    this.ui.openModal(`
      <div class="kicker">CONTRACT COMPLETE</div>
      <h2>${z?.contractName || 'The Tithe'}</h2>
      <div class="subtitle">${z?.name || 'The wilds'} · The rift hums with the weight of what you carried back.</div>
      <p>${z?.contractBrief || ''}</p>
      <div class="divider"></div>
      <div style="display:flex;flex-wrap:wrap;gap:16px;font-family:var(--serif);font-size:12px;letter-spacing:.12em">${rewardBits.join('')}</div>
      <div class="divider"></div>
      <div style="display:flex;gap:12px;justify-content:flex-end">
        <button class="btn ghost" data-action="close">Remain a While</button>
        <button class="btn primary" data-action="claim">Claim the Tithe &amp; Return</button>
      </div>
    `, (action) => {
      if (action === 'claim') { this.ui.closeModal(true); this.claimContract(); }
    });
  }

  claimContract() {
    if (!this.contract?.complete) return;
    const zone = ZONES[this.zoneId];
    if (!zone) return;
    const r = zone.rewards || {};
    this.state.crowns += r.crowns || 0;
    for (const [k, v] of Object.entries(r)) {
      if (k === 'crowns') continue;
      this.state.materials[k] = (this.state.materials[k] || 0) + v;
    }
    if (!this.state.cleared.includes(this.zoneId)) this.state.cleared.push(this.zoneId);
    this.state.stats.contracts++;
    const next = ZONE_ORDER[ZONE_ORDER.indexOf(this.zoneId) + 1];
    this.save();
    const rewardText = `◉ ${formatNum(r.crowns || 0)} Crowns · ${Object.entries(r).filter(([k]) => k !== 'crowns').map(([k, v]) => `${v} ${MATERIALS[k]?.name || k}`).join(' · ')}`;
    this.ui.toast(`Tithe claimed: ${rewardText}`, '◈');
    if (next && !this.state.cleared.includes(next)) {
      setTimeout(() => this.ui.toast(`New hunting ground unlocked: ${ZONES[next].name}`, '✠'), 900);
    }
    this.returnToHub(true, `${zone.name} is cleansed. The wall stands a little longer.`);
  }

  // ------------------------------------------------------------------- modal
  openContracts(source) {
    const cards = ZONE_ORDER.map((id, idx) => {
      const z = ZONES[id];
      const unlocked = !z.unlock || this.state.cleared.includes(z.unlock);
      const cleared = this.state.cleared.includes(id);
      const active = this.zoneId === id;
      const rewards = z.rewards || {};
      const rewardText = [
        rewards.crowns ? `◉ ${formatNum(rewards.crowns)}` : '',
        ...Object.entries(rewards).filter(([k]) => k !== 'crowns' && rewards[k]).map(([k, v]) => `${MATERIALS[k]?.glyph || ''} ${v}`),
      ].filter(Boolean).join(' &nbsp; ');
      return `
        <div style="border:1px solid rgba(201,163,92,${unlocked ? '.25' : '.1'});background:rgba(0,0,0,.22);padding:16px 18px;margin-bottom:12px;${unlocked ? '' : 'opacity:.5'}">
          <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap">
            <div style="flex:1;min-width:220px">
              <div class="kicker">${z.kicker}${cleared ? ' · CLEARED' : ''}${active ? ' · ACTIVE' : ''}</div>
              <div style="font-family:var(--serif);font-size:17px;letter-spacing:.08em;color:#ecdfc1;margin-bottom:3px">${z.name}</div>
              <div style="font-size:13px;font-style:italic;color:var(--parch-dim);margin-bottom:8px">${z.contractName}</div>
              <p style="margin:0 0 8px;font-size:13.5px;line-height:1.45">${unlocked ? z.contractBrief : `Locked — break the contract in ${ZONES[z.unlock]?.name || 'the previous ground'} first.`}</p>
              <div style="font-family:var(--serif);font-size:9px;letter-spacing:.14em;color:var(--gold)">${rewardText}</div>
              <div style="font-size:11px;color:var(--parch-dim);margin-top:4px">${z.recommended}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:150px">
              ${unlocked
                ? `<button class="btn small ${active ? 'ghost' : 'primary'}" data-action="expedition" data-id="${id}">${active ? 'Restart Contract' : cleared ? 'Hunt Again' : 'Take Contract'}</button>`
                : `<button class="btn small" disabled>Sealed</button>`}
            </div>
          </div>
        </div>`;
    }).join('');

    this.ui.openModal(`
      <div class="kicker">${source === 'gate' ? 'THE VIGIL GATE' : source === 'aldric' ? 'CAPTAIN ALDRIC' : 'THE CONTRACT BOARD'}</div>
      <h2>Hunting Contracts</h2>
      <div class="subtitle">Take a contract, complete its objectives, then return through the rift. Death forfeits the contract, not your materials.</div>
      <div style="max-height:55vh;overflow:auto;padding-right:8px">${cards}</div>
      <div class="divider"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <span style="font-family:var(--serif);font-size:10px;letter-spacing:.16em;color:var(--gold)">◉ ${formatNum(this.state.crowns)} CROWNS · ${this.state.cleared.length}/${ZONE_ORDER.length} GROUNDS CLEARED</span>
        <button class="btn ghost small" data-action="close">Close</button>
      </div>
    `, (action, id) => {
      if (action === 'expedition') this.startExpedition(id);
    }, { wide: true });
  }

  openForge() {
    const p = this.player;
    const tier = this.state.upgrades.weapon;
    const nextTier = tier + 1;
    const canTier = nextTier < WEAPON_TIERS.length;
    const tierCost = { crowns: nextTier * 150, shard: Math.ceil(nextTier * 1.5) };
    const armorTier = this.state.upgrades.armor;
    const nextArmor = armorTier + 1;
    const canArmor = nextArmor < ARMOR_TIERS.length;
    const armorCost = { crowns: nextArmor * 190, hide: nextArmor * 2, relic: Math.max(0, nextArmor - 2) };
    const armorDef = ARMOR_TIERS[armorTier];
    const armorNext = ARMOR_TIERS[nextArmor] || armorDef;

    const weaponRows = Object.values(WEAPONS).map((w) => {
      const owned = this.state.weapons.includes(w.id);
      const equipped = this.state.weapon === w.id;
      return `
        <div style="display:flex;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(201,163,92,.1)">
          <div style="width:38px;text-align:center;font-size:22px;color:var(--gold)">${w.glyph}</div>
          <div style="flex:1">
            <div style="font-family:var(--serif);font-size:12px;letter-spacing:.12em;color:${equipped ? 'var(--gold-bright)' : 'var(--parch)'}">${w.name}${equipped ? ' · EQUIPPED' : ''}</div>
            <div style="font-size:12px;color:var(--parch-dim)">${w.type} · DMG ${w.damage} · Heavy ${w.heavy} · ${w.specialName}</div>
          </div>
          ${owned
            ? (equipped ? `<span style="font-family:var(--serif);font-size:9px;letter-spacing:.16em;color:var(--gold)">IN HAND</span>` : `<button class="btn small" data-action="equip" data-id="${w.id}">Equip</button>`)
            : `<button class="btn small primary" data-action="purchase" data-id="${w.id}" ${this.state.crowns < w.cost || (this.state.materials.shard || 0) < w.shards ? 'disabled' : ''}>◉ ${formatNum(w.cost)} · ♦ ${w.shards}</button>`}
        </div>`;
    }).join('');

    const matLine = (mat, cost) => `<span style="color:${MATERIALS[mat]?.color || 'var(--parch)'}">${MATERIALS[mat]?.glyph || ''} ${formatNum(cost)} ${MATERIALS[mat]?.name || mat}</span>`;

    this.ui.openModal(`
      <div class="kicker">THE FORGE OF GREYSTONE</div>
      <h2>Orin the Smith</h2>
      <div class="subtitle">Steel remembers. Shards teach it.</div>
      <div style="display:flex;gap:18px;flex-wrap:wrap;margin-bottom:20px;font-family:var(--serif);font-size:10px;letter-spacing:.12em">
        <span>◉ ${formatNum(this.state.crowns)} CROWNS</span>
        <span style="color:#b58cff">♦ ${this.state.materials.shard || 0} SHARDS</span>
        <span style="color:#c58a5b">❧ ${this.state.materials.hide || 0} HIDES</span>
        <span style="color:#8fd1c3">⚱ ${this.state.materials.relic || 0} RELICS</span>
        <span style="color:#ff9b57">✹ ${this.state.materials.ember || 0} EMBERS</span>
      </div>
      <h3>ARMAMENTS</h3>
      <div style="margin-bottom:18px">${weaponRows}</div>
      <div class="divider"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">
        <div>
          <h3>FORGE THE BLADE</h3>
          <p style="font-size:13px;margin:0 0 8px">${WEAPONS[this.state.weapon]?.name} · <b style="color:var(--gold)">${WEAPON_TIERS[tier]}</b>${canTier ? ` → ${WEAPON_TIERS[nextTier]}` : ' · masterwork'}</p>
          ${canTier
            ? `<div style="font-size:12px;margin-bottom:10px">${matLine('crowns', tierCost.crowns)} · ${matLine('shard', tierCost.shard)}</div>
               <button class="btn small" data-action="forgeWeapon" ${this.state.crowns < tierCost.crowns || (this.state.materials.shard || 0) < tierCost.shard ? 'disabled' : ''}>Reforge (+${18}%)</button>`
            : `<p style="font-size:12px;color:var(--gold)">The blade can remember no more.</p>`}
        </div>
        <div>
          <h3>ARMOR</h3>
          <p style="font-size:13px;margin:0 0 8px">${armorDef.name} · <b style="color:var(--gold)">${Math.round(armorDef.defense * 100)}%</b> ward${canArmor ? ` → ${armorNext.name} · ${Math.round(armorNext.defense * 100)}%` : ' · Aegis'}</p>
          ${canArmor
            ? `<div style="font-size:12px;margin-bottom:10px">${matLine('crowns', armorCost.crowns)}${armorCost.hide ? ` · ${matLine('hide', armorCost.hide)}` : ''}${armorCost.relic ? ` · ${matLine('relic', armorCost.relic)}` : ''}</div>
               <button class="btn small" data-action="forgeArmor" ${this.state.crowns < armorCost.crowns || (this.state.materials.hide || 0) < armorCost.hide || (this.state.materials.relic || 0) < armorCost.relic ? 'disabled' : ''}>Fit Armor</button>`
            : `<p style="font-size:12px;color:var(--gold)">You wear the Abyssal Bulwark.</p>`}
        </div>
      </div>
      <div class="divider"></div>
      <div style="display:flex;justify-content:flex-end"><button class="btn ghost" data-action="close">Leave the Forge</button></div>
    `, (action, id) => this._forgeAction(action, id), { wide: true });
  }

  _forgeAction(action, id) {
    if (action === 'equip') {
      this.player.setWeapon(id);
      this.save();
      this.openForge();
      return;
    }
    if (action === 'purchase') {
      const w = WEAPONS[id];
      if (!w || this.state.weapons.includes(id)) return;
      if (this.state.crowns < w.cost || (this.state.materials.shard || 0) < (w.shards || 0)) { this.ui.toast('Not enough coin or shards.', '⚒'); return; }
      this.state.crowns -= w.cost;
      this.state.materials.shard -= w.shards || 0;
      this.state.weapons.push(id);
      this.player.setWeapon(id);
      this.audio.hit(true);
      this.ui.toast(`${w.name} forged and equipped.`, w.glyph);
      this.save();
      this.openForge();
      return;
    }
    if (action === 'forgeWeapon') {
      const nextTier = this.state.upgrades.weapon + 1;
      if (nextTier >= WEAPON_TIERS.length) return;
      const crowns = nextTier * 150;
      const shards = Math.ceil(nextTier * 1.5);
      if (this.state.crowns < crowns || (this.state.materials.shard || 0) < shards) { this.ui.toast('The forge is hungry. Bring more shards.', '⚒'); return; }
      this.state.crowns -= crowns;
      this.state.materials.shard -= shards;
      this.state.upgrades.weapon = nextTier;
      this.player.setWeapon(this.state.weapon);
      this.player.model.setTier(nextTier);
      this.audio.hit(true);
      this.ui.toast(`${WEAPONS[this.state.weapon].name} reforged: ${WEAPON_TIERS[nextTier]}.`, '⚒');
      this.save();
      this.openForge();
      return;
    }
    if (action === 'forgeArmor') {
      const nextArmor = this.state.upgrades.armor + 1;
      if (nextArmor >= ARMOR_TIERS.length) return;
      const crowns = nextArmor * 190;
      const hide = nextArmor * 2;
      const relic = Math.max(0, nextArmor - 2);
      if (this.state.crowns < crowns || (this.state.materials.hide || 0) < hide || (this.state.materials.relic || 0) < relic) { this.ui.toast('The armor needs more hide and relics.', '⚒'); return; }
      this.state.crowns -= crowns;
      this.state.materials.hide -= hide;
      this.state.materials.relic -= relic;
      this.state.upgrades.armor = nextArmor;
      this.player.refreshStats(false);
      this.player.health = this.player.maxHealth;
      this.audio.hit(true);
      this.ui.toast(`Fitted: ${ARMOR_TIERS[nextArmor].name}.`, '⚒');
      this.save();
      this.openForge();
    }
  }

  openShop() {
    const has = this.state.materials;
    const rows = Object.entries(MATERIAL_VALUE).map(([key, price]) => {
      const m = MATERIALS[key];
      return `
        <div style="display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid rgba(201,163,92,.1)">
          <div style="width:32px;text-align:center;font-size:20px;color:${m.color}">${m.glyph}</div>
          <div style="flex:1">
            <div style="font-family:var(--serif);font-size:11px;letter-spacing:.1em">${m.name}</div>
            <div style="font-size:11px;color:var(--parch-dim)">Held: ${has[key] || 0}</div>
          </div>
          <button class="btn small" data-action="buyMaterial" data-id="${key}" ${this.state.crowns < price ? 'disabled' : ''}>◉ ${formatNum(price)}</button>
        </div>`;
    }).join('');
    const cap = this.state.maxFlasks;
    const capCost = 280 + cap * 60;
    const canCap = cap < 6;

    this.ui.openModal(`
      <div class="kicker">THE MARKET OF GREYSTONE</div>
      <h2>Lysa the Merchant</h2>
      <div class="subtitle">Everything out there wants to kill you. Everything in here only wants your coin.</div>
      <div style="font-family:var(--serif);font-size:11px;letter-spacing:.14em;color:var(--gold);margin-bottom:14px">◉ ${formatNum(this.state.crowns)} CROWNS</div>
      <div style="display:grid;grid-template-columns:1.15fr .85fr;gap:26px">
        <div>
          <h3>SUPPLIES</h3>
          ${rows}
        </div>
        <div>
          <h3>THE VIGIL</h3>
          <div style="border:1px solid rgba(201,163,92,.16);padding:12px;margin-bottom:10px">
            <div style="font-family:var(--serif);font-size:10px;letter-spacing:.12em;color:var(--gold)">FLASK CAPACITY · ${cap}/6</div>
            <p style="font-size:12px;margin:6px 0 8px">A deeper flask means one more breath beyond the wall.</p>
            <button class="btn small" data-action="flaskcap" ${!canCap || this.state.crowns < capCost ? 'disabled' : ''}>${canCap ? `◉ ${formatNum(capCost)} · +1 FLASK` : 'FULLY KINDLED'}</button>
          </div>
          <div style="border:1px solid rgba(201,163,92,.16);padding:12px;margin-bottom:10px">
            <div style="font-family:var(--serif);font-size:10px;letter-spacing:.12em;color:var(--gold)">RESTOCK FLASKS</div>
            <p style="font-size:12px;margin:6px 0 8px">Ember draughts, freshly decanted.</p>
            <button class="btn small" data-action="refill" ${this.state.crowns < 45 ? 'disabled' : ''}>◉ 45 · REFILL</button>
          </div>
          <div style="border:1px solid rgba(201,163,92,.16);padding:12px">
            <div style="font-family:var(--serif);font-size:10px;letter-spacing:.12em;color:var(--gold)">SELL RELICS</div>
            <p style="font-size:12px;margin:6px 0 8px">Lysa pays well for things the Abyss has touched.</p>
            ${['relic', 'ember', 'soul'].map((k) => {
              const m = MATERIALS[k];
              return `<button class="btn small" data-action="sellMaterial" data-id="${k}" ${(this.state.materials[k] || 0) <= 0 ? 'disabled' : ''} style="margin:2px">${m.glyph} ${MATERIAL_VALUE[k] * 2}</button>`;
            }).join('')}
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div style="display:flex;justify-content:flex-end"><button class="btn ghost" data-action="close">Leave the Market</button></div>
    `, (action, id) => this._shopAction(action, id), { wide: true });
  }

  _shopAction(action, id) {
    if (action === 'buyMaterial') {
      const price = MATERIAL_VALUE[id];
      if (!price || this.state.crowns < price) return;
      this.state.crowns -= price;
      this.addMaterial(id, 1);
      this.audio.pickup();
      this.save();
      this.openShop();
      return;
    }
    if (action === 'sellMaterial') {
      if ((this.state.materials[id] || 0) <= 0) return;
      this.state.materials[id]--;
      this.state.crowns += MATERIAL_VALUE[id] * 2;
      this.audio.pickup();
      this.save();
      this.openShop();
      return;
    }
    if (action === 'flaskcap') {
      if (this.state.maxFlasks >= 6) return;
      const cost = 280 + this.state.maxFlasks * 60;
      if (this.state.crowns < cost) return;
      this.state.crowns -= cost;
      this.state.maxFlasks++;
      this.player.refreshStats(false);
      this.player.flasks = this.player.maxFlasks;
      this.ui.toast(`Flask capacity increased to ${this.state.maxFlasks}.`, '✹');
      this.save();
      this.openShop();
      return;
    }
    if (action === 'refill') {
      if (this.state.crowns < 45) return;
      this.state.crowns -= 45;
      this.player.flasks = this.player.maxFlasks;
      this.ui.toast('Flasks restocked.', '✹');
      this.save();
      this.openShop();
    }
  }

  openSister() {
    this.ui.openModal(`
      <div class="kicker">CHAPEL OF THE VIGIL</div>
      <h2>Sister Mirelle</h2>
      <div class="subtitle">The wall remembers. So does the Codex.</div>
      <p>“Kneel, knight. Even the faithful need mending, and the wall asks no price for memory.”</p>
      <div style="display:flex;flex-direction:column;gap:10px;max-width:400px;margin-top:18px">
        <button class="btn" data-action="heal">Receive a Blessing · Free</button>
        <button class="btn" data-action="codex">Study the Codex (${this.state.codex.length}/${CODEX.length})</button>
        <button class="btn ghost" data-action="close">Return to the Keep</button>
      </div>
      <div class="divider"></div>
      <p class="footnote">Blessings restore health and stamina. The Codex preserves every fragment you recover beyond the wall.</p>
    `, (action) => {
      if (action === 'heal') {
        this.player.health = this.player.maxHealth;
        this.player.stamina = this.player.maxStamina;
        this.player.focus = Math.min(100, this.player.focus + 25);
        this.player.model.setFocusReady(this.player.focus >= 100);
        this.audio.heal();
        this.fx.heal(this.player.position);
        this.ui.toast('The blessing settles into your bones.', '✝');
        this.save();
        this.ui.closeModal(true);
      } else if (action === 'codex') {
        this.ui.codexModal();
      }
    });
  }

  // ------------------------------------------------------------- UI callbacks
  onModalOpen() {
    this.input.exitLock();
    this.ui.setLockReticle(false);
  }

  onModalClose() {
    if (!this.running) return;
    setTimeout(() => {
      if (this.running && !this.controlsBlocked() && !this._isTouch()) {
        try { this.input.requestLock(); } catch {}
      }
    }, 50);
  }

  onDialogueOpen() { this.input.exitLock(); }
  onDialogueClose() { this.onModalClose(); }

  applyZoneAtmosphere(zone) {
    if (!zone) return;
    if (this.scene.fog) {
      this.scene.fog.color.set(zone.fog || '#20252a');
      this.scene.fog.density = zone.type === 'forest' ? 0.016 : zone.type === 'village' ? 0.02 : zone.type === 'ruins' ? 0.014 : zone.type === 'throne' ? 0.018 : 0.0055;
    }
    if (zone.sky) this.sky.set(zone.sky);
  }

  applySkyFor(type) {
    if (this.world?.zone?.sky && this.world.zone.type === type) {
      this.sky.set(this.world.zone.sky);
    } else {
      this.sky.set(type === 'hub' ? HUB_SKY : (SKY_PRESETS[type] || HUB_SKY));
    }
  }

  confirmAbandon() {
    this.ui.confirmAbandon();
  }
}

const game = new Game(document.getElementById('game'));
window.__abyssbound = game;
game.boot().catch((err) => {
  console.error('Failed to kindle the vigil', err);
  const text = document.getElementById('loading-text');
  if (text) text.textContent = 'The vigil could not be kindled. Check the console for details.';
});
