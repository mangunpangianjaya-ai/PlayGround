import * as THREE from 'three';
import { clamp, formatNum } from './core/utils.js';
import { WEAPONS, MATERIALS, ARMOR_TIERS, WEAPON_TIERS, CODEX } from './data.js';

const PORTRAITS = {
  orin: '⚒', lysa: '⚖', mirelle: '✝', aldric: '✠', fire: '✹', board: '✎', gate: '⛩', rift: '◈', lore: '⌘',
  flavor: '❖', boss: '♛',
};

export class UI {
  constructor(game) {
    this.game = game;
    this.camera = null;
    this.el = {};
    for (const id of [
      'hud', 'health-fill', 'health-text', 'stamina-fill', 'focus-fill', 'flask-count', 'crowns-count', 'armor-pip',
      'zone-kicker', 'zone-name', 'contract-line', 'contract-fill', 'minimap', 'lock-reticle', 'enemy-plate',
      'enemy-name', 'enemy-fill', 'prompt', 'prompt-text', 'toast-wrap', 'objective-toast', 'objective-text',
      'damage-layer', 'hitmark', 'weapon-glyph', 'weapon-name', 'weapon-sub', 'modal-root', 'modal', 'modal-content',
      'modal-close', 'dialogue', 'dialogue-name', 'dialogue-text', 'dialogue-portrait', 'dialogue-next',
      'screen-title', 'screen-loading', 'screen-death', 'screen-victory', 'death-sub', 'victory-text', 'victory-stats',
      'fade', 'touch-ui', 'loading-fill', 'loading-text', 'btn-continue', 'btn-start', 'btn-controls',
      'rotate-hint', 'cinematic-bars',
    ]) this.el[id] = document.getElementById(id);
    this.minimap = this.el.minimap;
    this.ctx = this.minimap.getContext('2d');
    this.lastPrompt = null;
    this.dialogueLines = [];
    this.onDialogueDone = null;
    this.onModalAction = null;
    this.dmgPool = [];
    this.objTimeout = null;
    this._bind();
    this.touch = matchMedia('(pointer: coarse)').matches;
  }

  _bind() {
    this.el['modal-close'].addEventListener('click', () => this.closeModal());
    this.el['dialogue-next'].addEventListener('click', () => this.advanceDialogue());
    this.el['modal-content'].addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      this.game.audio.ui();
      if (action === 'close') { this.closeModal(); return; }
      this.onModalAction?.(action, id, btn);
    });
  }

  // -------------------- screens --------------------
  setLoading(pct, text) {
    this.el['loading-fill'].style.width = `${pct}%`;
    if (text) this.el['loading-text'].textContent = text;
  }
  hideLoading() { this.el['screen-loading'].classList.add('hidden'); }
  showTitle(hasSave) {
    this.el['screen-title'].classList.remove('hidden');
    this.el['screen-loading'].classList.add('hidden');
    this.el['hud'].classList.add('hidden');
    this.el['btn-continue'].classList.toggle('hidden', !hasSave);
    this.el['btn-start'].textContent = hasSave ? 'New Vigil' : 'Start Game';
  }
  hideTitle() { this.el['screen-title'].classList.add('hidden'); }
  showHud(v) {
    this.el.hud.classList.toggle('hidden', !v);
    this.el['touch-ui'].classList.toggle('hidden', !(v && this.touch));
  }
  showDeath(sub) {
    this.el['death-sub'].textContent = sub || 'The Abyss claims another knight.';
    this.el['screen-death'].classList.remove('hidden');
    this.setCinematic(false);
  }
  hideDeath() { this.el['screen-death'].classList.add('hidden'); }
  showVictory(stats) {
    this.el['screen-victory'].classList.remove('hidden');
    this.el['hud'].classList.add('hidden');
    this.el['victory-text'].innerHTML = 'The crown is broken. The Hollow King is unmade, and for the first time in four hundred years the Abysslands are <em>quiet</em>. Beyond the wall, the fog withdraws a little. In Greystone Keep, the bells ring until dawn, and the Vigil adds a new name to the gatehouse — yours.<br><br>The Abyss is not gone. It is only waiting. But humanity has learned, again, that it can wait too.';
    this.el['victory-stats'].innerHTML = stats;
  }
  hideVictory() { this.el['screen-victory'].classList.add('hidden'); }
  setCinematic(on) { this.el['cinematic-bars'].classList.toggle('on', on); }

  // -------------------- HUD --------------------
  updateHUD(player, contract, zoneId, isHub) {
    if (!player) return;
    const hpPct = clamp(player.health / player.maxHealth, 0, 1) * 100;
    this.el['health-fill'].style.width = hpPct + '%';
    this.el['health-text'].textContent = `${Math.max(0, Math.ceil(player.health))} / ${Math.round(player.maxHealth)}`;
    this.el['stamina-fill'].style.width = clamp(player.stamina / player.maxStamina, 0, 1) * 100 + '%';
    this.el['focus-fill'].style.width = clamp(player.focus / 100, 0, 1) * 100 + '%';
    this.el['flask-count'].textContent = player.flasks;
    this.el['crowns-count'].textContent = formatNum(this.game.state.crowns);
    this.el['armor-pip'].innerHTML = `ARMOR <b>${roman(this.game.state.upgrades.armor + 1)}</b>`;
    const w = WEAPONS[this.game.state.weapon] || WEAPONS.longsword;
    this.el['weapon-glyph'].textContent = w.glyph;
    this.el['weapon-name'].textContent = w.name;
    this.el['weapon-sub'].textContent = `${w.type} · ${WEAPON_TIERS[this.game.state.upgrades.weapon]} · ${Math.round(this.game.state.upgrades.weapon * 18)}% forged`;
  }

  setZone(zone, isHub) {
    if (isHub) {
      this.el['zone-kicker'].textContent = 'THE LAST BASTION';
      this.el['zone-name'].textContent = 'Greystone Keep';
      this.el['contract-line'].textContent = 'A moment of peace behind the walls.';
      this.el['contract-fill'].style.width = '0%';
    } else {
      this.el['zone-kicker'].textContent = zone.kicker;
      this.el['zone-name'].textContent = zone.name;
      this.el['contract-line'].textContent = zone.contractName;
      this.el['contract-fill'].style.width = '0%';
    }
  }

  setContract(contract) {
    if (!contract) {
      this.el['contract-line'].textContent = 'No contract taken.';
      this.el['contract-fill'].style.width = '0%';
      return;
    }
    const o = contract.objectives;
    if (contract.complete) {
      this.el['contract-line'].textContent = 'Contract complete — return through the rift.';
      this.el['contract-fill'].style.width = '100%';
    } else {
      const active = o.find(x => !x.done) || o[0];
      this.el['contract-line'].textContent = `${active.label}  ${active.progress}/${active.count}`;
      const total = o.reduce((a, x) => a + x.progress, 0);
      const max = o.reduce((a, x) => a + x.count, 0);
      this.el['contract-fill'].style.width = clamp(total / max, 0, 1) * 100 + '%';
    }
  }

  toast(text, icon = '✦') {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `${icon ? `<span style="color:var(--gold);margin-right:8px">${icon}</span>` : ''}${text}`;
    this.el['toast-wrap'].appendChild(t);
    while (this.el['toast-wrap'].children.length > 3) this.el['toast-wrap'].firstChild.remove();
    setTimeout(() => { t.classList.add('fade'); setTimeout(() => t.remove(), 520); }, 2400);
  }

  objectiveToast(text) {
    this.el['objective-text'].textContent = text;
    const o = this.el['objective-toast'];
    o.classList.remove('hidden');
    clearTimeout(this.objTimeout);
    this.objTimeout = setTimeout(() => o.classList.add('hidden'), 3200);
  }

  zoneTitle(zone, isHub) {
    const t = document.createElement('div');
    t.style.cssText = 'position:absolute;top:32%;left:50%;transform:translateX(-50%);text-align:center;pointer-events:none;z-index:22;animation:objIn .8s ease both;';
    t.innerHTML = `
      <div style="font-family:var(--serif);font-size:10px;letter-spacing:.5em;color:var(--gold)">${isHub ? 'THE LAST BASTION' : zone.kicker}</div>
      <div style="font-family:var(--serif);font-size:clamp(28px,4vw,48px);letter-spacing:.14em;color:#efe1c2;text-shadow:0 4px 40px #000;margin:8px 0">${isHub ? 'Greystone Keep' : zone.name}</div>
      <div style="font-family:var(--body);font-style:italic;font-size:15px;color:#b8aa8c;max-width:560px">${isHub ? 'Home, for as long as the walls hold.' : zone.recommended}</div>`;
    document.getElementById('app').appendChild(t);
    setTimeout(() => { t.style.transition = 'opacity 1.2s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 1300); }, 2600);
  }

  bossCard(name, subtitle) {
    const t = document.createElement('div');
    t.style.cssText = 'position:absolute;left:50%;top:26%;transform:translateX(-50%);text-align:center;z-index:23;pointer-events:none;animation:objIn .9s ease both;max-width:94vw;';
    t.innerHTML = `<div style="font-family:var(--serif);font-size:9px;letter-spacing:.5em;color:#c0446a">ABYSS LORD</div>
      <div style="font-family:var(--serif);font-size:clamp(22px,3.2vw,38px);letter-spacing:.1em;color:#f0d7c4;text-shadow:0 0 40px rgba(192,68,106,.5),0 4px 30px #000;margin:8px 0;white-space:nowrap">${name}</div>
      <div style="font-family:var(--body);font-style:italic;color:#b99da4;font-size:14px;max-width:560px;margin:0 auto">${subtitle || ''}</div>`;
    document.getElementById('app').appendChild(t);
    setTimeout(() => { t.style.transition = 'opacity 1.2s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 1400); }, 3000);
  }

  weaponCard() {
    const w = WEAPONS[this.game.state.weapon];
    this.toast(`${w.name} equipped · ${WEAPON_TIERS[this.game.state.upgrades.weapon]}`, w.glyph);
  }

  damageNumber(worldPos, amount, { crit = false, player = false, heal = false } = {}) {
    if (!this.camera) return;
    const v = worldPos.clone();
    v.y += 0.4;
    v.project(this.camera);
    if (v.z > 1 || v.z < -1) return;
    const x = (v.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
    if (x < -80 || x > window.innerWidth + 80 || y < -80 || y > window.innerHeight + 80) return;
    const d = document.createElement('div');
    d.className = 'dmg-num ' + (player ? 'player' : crit ? 'crit' : heal ? 'heal' : '');
    d.style.left = x + 'px'; d.style.top = y + 'px';
    d.textContent = heal ? '+' + Math.round(amount) : Math.round(amount);
    d.style.setProperty('--dx', (Math.random() - .5) * 40 + 'px');
    this.el['damage-layer'].appendChild(d);
    setTimeout(() => d.remove(), 1150);
  }

  parryText() {
    const d = document.createElement('div');
    d.className = 'dmg-num parry';
    d.style.left = '50%'; d.style.top = '44%';
    d.textContent = 'PARRY';
    this.el['damage-layer'].appendChild(d);
    setTimeout(() => d.remove(), 1000);
  }

  hitmark() {
    const h = this.el.hitmark;
    h.classList.remove('hidden');
    h.style.animation = 'none';
    void h.offsetWidth;
    h.style.animation = 'hitPop .18s ease-out';
    clearTimeout(this._hitTimeout);
    this._hitTimeout = setTimeout(() => h.classList.add('hidden'), 180);
  }

  showPrompt(text, key = null) {
    if (this.lastPrompt === text) return;
    this.lastPrompt = text;
    if (!text) { this.el.prompt.classList.add('hidden'); return; }
    this.el['prompt-text'].textContent = text;
    this.el.prompt.querySelector('kbd').textContent = key || (this.touch ? 'TAP E' : 'E');
    this.el.prompt.classList.remove('hidden');
  }

  setLockReticle(visible) {
    this.el['lock-reticle'].classList.toggle('hidden', !visible);
  }

  setEnemyPlate(name, ratio) {
    if (!name) { this.el['enemy-plate'].classList.add('hidden'); return; }
    this.el['enemy-plate'].classList.remove('hidden');
    this.el['enemy-name'].textContent = name;
    this.el['enemy-fill'].style.width = clamp(ratio, 0, 1) * 100 + '%';
  }

  enemySlain(enemy) {
    if (enemy.isBoss) return;
    this.toast(`${enemy.name} slain`, '☠');
  }

  // -------------------- modal --------------------
  openModal(html, onAction = null, { wide = false } = {}) {
    this.onModalAction = onAction;
    this.el['modal-content'].innerHTML = html;
    this.el['modal-root'].classList.remove('hidden');
    this.el.modal.style.width = wide ? 'min(1020px, 96vw)' : 'min(880px, 96vw)';
    this.el['modal-content'].scrollTop = 0;
    this.game.onModalOpen?.();
  }

  closeModal(silent = false) {
    if (this.el['modal-root'].classList.contains('hidden')) return;
    this.el['modal-root'].classList.add('hidden');
    this.onModalAction = null;
    this.game.onModalClose?.(silent);
  }

  isModalOpen() { return !this.el['modal-root'].classList.contains('hidden'); }

  // -------------------- dialogue --------------------
  dialogueSequence(npcName, lines, onDone, portrait = 'flavor') {
    this.dialogueLines = lines.slice();
    this.dialogueName = npcName;
    this.onDialogueDone = onDone;
    this.el['dialogue-name'].textContent = npcName;
    this.el['dialogue-portrait'].textContent = PORTRAITS[portrait] || '✠';
    this.el.dialogue.classList.remove('hidden');
    this._showLine();
    this.game.onDialogueOpen?.();
  }

  _showLine() {
    const line = this.dialogueLines[0];
    this.el['dialogue-text'].innerHTML = line || '';
    this.el['dialogue-next'].textContent = this.dialogueLines.length > 1 ? 'Continue' : 'Close';
  }

  advanceDialogue() {
    this.game.audio.ui();
    this.dialogueLines.shift();
    if (!this.dialogueLines.length) {
      this.el.dialogue.classList.add('hidden');
      const cb = this.onDialogueDone;
      this.onDialogueDone = null;
      this.game.onDialogueClose?.();
      cb?.();
    } else {
      this._showLine();
    }
  }

  isDialogueOpen() { return !this.el.dialogue.classList.contains('hidden'); }

  // -------------------- menus --------------------
  controlsModal() {
    this.openModal(`
      <div class="kicker">THE KNIGHT'S CREED</div>
      <h2>How to Play</h2>
      <div class="subtitle">Hunt beyond the wall. Return with something worth keeping.</div>
      <div class="controls-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:22px 36px">
        <div>
          <h3>ON FOOT</h3>
          <p style="line-height:2"><b>W A S D</b> — Move<br><b>Shift</b> — Sprint<br><b>Mouse</b> — Look<br><b>Space</b> — Dodge roll<br><b>Q / Tab</b> — Lock on<br><b>E</b> — Interact</p>
        </div>
        <div>
          <h3>IN BATTLE</h3>
          <p style="line-height:2"><b>Left Mouse</b> — Light attack (chain 3)<br><b>F</b> — Heavy attack<br><b>Right Mouse</b> — Guard / parry<br><b>V</b> — Vigil Art (full focus)<br><b>R</b> — Drink flask<br><b>1 2 3</b> — Switch weapons</p>
        </div>
      </div>
      <div class="divider"></div>
      <p><b>Stamina</b> governs every action. <b>Guard</b> drains it, and a guard raised at the last instant becomes a <span style="color:var(--gold-bright)">parry</span> that staggers your enemy. <b>Focus</b> builds as you land and take blows; at full focus, unleash your weapon's Vigil Art.</p>
      <p><b>Contracts</b> are taken at the gate. Complete the objective, then return through the rift to claim your reward. Death sends you back to Greystone Keep — your materials remain, your pride may not.</p>
      <p class="footnote">Touch controls appear automatically on phones and tablets. Drag the right side of the screen to look.</p>
      <div style="text-align:right;margin-top:18px"><button class="btn" data-action="close">Return</button></div>
    `);
  }

  codexModal() {
    const entries = CODEX.map(c => `
      <div style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid rgba(201,163,92,.12)">
        <div style="font-family:var(--serif);font-size:12px;letter-spacing:.16em;color:var(--gold);margin-bottom:4px">${c.icon} ${c.title.toUpperCase()}</div>
        <p style="margin:0;font-size:14px">${c.text}</p>
      </div>`).join('');
    this.openModal(`
      <div class="kicker">FRAGMENTS RECOVERED</div>
      <h2>The Codex of the Vigil</h2>
      <div class="subtitle">${this.game.state.codex.length} of ${CODEX.length} fragments recovered</div>
      <div style="max-height:52vh;overflow:auto;padding-right:12px">${entries}</div>
      <div style="text-align:right;margin-top:14px"><button class="btn" data-action="close">Close</button></div>
    `, null, { wide: true });
  }

  pauseModal() {
    const inZone = this.game.zoneId !== 'hub';
    this.openModal(`
      <div class="kicker">THE VIGIL WAITS</div>
      <h2>Paused</h2>
      <div class="subtitle">${inZone ? 'The wilds hold their breath.' : 'The fires of Greystone burn low.'}</div>
      <div style="display:flex;flex-direction:column;gap:10px;max-width:340px">
        <button class="btn" data-action="resume">Resume the Vigil</button>
        <button class="btn" data-action="controls">How to Play</button>
        <button class="btn" data-action="codex">Open the Codex</button>
        <button class="btn" data-action="mute">${this.game.audio.muted ? 'Unmute Sound' : 'Mute Sound'}</button>
        ${inZone ? '<button class="btn danger" data-action="abandon">Abandon Expedition</button>' : ''}
        <button class="btn ghost" data-action="title">Return to Title</button>
      </div>
      <div class="divider"></div>
      <p class="footnote">Progress is saved whenever you rest, trade, or return to the Keep.</p>
    `, (action) => {
      if (action === 'resume') this.closeModal();
      else if (action === 'controls') this.controlsModal();
      else if (action === 'codex') this.codexModal();
      else if (action === 'mute') { this.game.audio.toggleMute(); this.pauseModal(); }
      else if (action === 'abandon') this.game.confirmAbandon();
      else if (action === 'title') this.game.returnToTitle();
    });
  }

  confirmAbandon() {
    this.openModal(`
      <div class="kicker">THE RIFT IS OPEN</div>
      <h2>Abandon the Hunt?</h2>
      <p>You will return to Greystone Keep. Materials you have gathered are kept, but this contract will be lost and must be taken again.</p>
      <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:24px">
        <button class="btn ghost" data-action="close">Remain</button>
        <button class="btn danger" data-action="confirm">Abandon Expedition</button>
      </div>
    `, (action) => {
      if (action === 'confirm') { this.closeModal(true); this.game.returnToHub(false); }
    });
  }

  // -------------------- minimap --------------------
  drawMinimap(world, player) {
    if (!this.ctx || !world || !player) return;
    const c = this.ctx;
    const W = this.minimap.width, H = this.minimap.height;
    c.clearRect(0, 0, W, H);
    c.save();
    const cx = W / 2, cy = H / 2;
    const isHub = world.zoneId === 'hub';
    const scale = isHub ? (W * 0.42) / 42 : (W * 0.44) / 72;
    // background
    c.fillStyle = 'rgba(8,8,7,.72)';
    c.beginPath(); c.arc(cx, cy, W / 2 - 1, 0, 7); c.fill();
    // zone disc
    c.fillStyle = isHub ? 'rgba(70,62,48,.5)' : 'rgba(38,40,42,.55)';
    c.beginPath(); c.arc(cx, cy, isHub ? 34 * scale : 71 * scale, 0, 7); c.fill();
    c.strokeStyle = 'rgba(201,163,92,.3)';
    c.lineWidth = 1;
    c.beginPath(); c.arc(cx, cy, isHub ? 34 * scale : 71 * scale, 0, 7); c.stroke();
    // buildings / obstacles
    c.fillStyle = 'rgba(12,11,9,.55)';
    for (const o of world.obstacles) {
      const x = cx + o.x * scale, y = cy + o.z * scale;
      const r = Math.max(1, o.r * scale);
      c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    }
    // rift
    if (world.rift) {
      c.fillStyle = '#c9a6ff';
      c.beginPath();
      const rx = cx + 0 * scale, ry = cy + 46 * scale;
      c.moveTo(rx, ry - 5); c.lineTo(rx + 4, ry); c.lineTo(rx, ry + 5); c.lineTo(rx - 4, ry); c.closePath(); c.fill();
    }
    if (isHub) {
      // npc dots
      c.fillStyle = 'rgba(201,163,92,.75)';
      for (const it of world.interactables) {
        if (!['smith', 'merchant', 'sister', 'captain', 'expedition', 'bonfire'].includes(it.kind)) continue;
        c.beginPath(); c.arc(cx + it.pos.x * scale, cy + it.pos.z * scale, 2, 0, 7); c.fill();
      }
      // gate
      c.fillStyle = '#d9c9a3';
      c.fillRect(cx - 4, cy - 34 * scale - 3, 8, 4);
    } else {
      // enemies
      for (const e of world.enemies) {
        if (e.dead) continue;
        const d = Math.hypot(e.position.x - player.position.x, e.position.z - player.position.z);
        if (e.isBoss) {
          c.fillStyle = '#e2586e';
          c.beginPath(); c.arc(cx + e.position.x * scale, cy + e.position.z * scale, 4.5, 0, 7); c.fill();
          c.strokeStyle = 'rgba(226,88,110,.5)'; c.beginPath(); c.arc(cx + e.position.x * scale, cy + e.position.z * scale, 7 + Math.sin(performance.now() / 300) * 1.5, 0, 7); c.stroke();
        } else if (d < 34) {
          c.fillStyle = e.state === 'idle' ? 'rgba(190,100,100,.55)' : '#d05050';
          c.beginPath(); c.arc(cx + e.position.x * scale, cy + e.position.z * scale, 2, 0, 7); c.fill();
        }
      }
      // relic pickups
      for (const p of world.pickups) {
        if (p.big) {
          c.fillStyle = '#8fd1c3';
          c.beginPath(); c.arc(cx + p.obj.position.x * scale, cy + p.obj.position.z * scale, 2.5, 0, 7); c.fill();
        }
      }
    }
    // player arrow
    const px = cx + player.position.x * scale, py = cy + player.position.z * scale;
    const yaw = player.yaw;
    c.save();
    c.translate(px, py);
    c.rotate(-yaw + Math.PI);
    c.fillStyle = '#f0d49a';
    c.shadowColor = '#f0d49a'; c.shadowBlur = 8;
    c.beginPath(); c.moveTo(0, -6); c.lineTo(4.5, 5); c.lineTo(0, 2.5); c.lineTo(-4.5, 5); c.closePath(); c.fill();
    c.restore();
    // frame
    c.strokeStyle = 'rgba(201,163,92,.4)'; c.lineWidth = 1;
    c.beginPath(); c.arc(cx, cy, W / 2 - 2, 0, 7); c.stroke();
    // compass
    c.fillStyle = 'rgba(201,163,92,.65)'; c.font = '8px Cinzel, serif'; c.textAlign = 'center'; c.fillText('N', cx, 12);
    c.restore();
  }

  fadeOut(instant = false) {
    this.el.fade.classList.toggle('instant', instant);
    this.el.fade.classList.add('on');
  }
  fadeIn() {
    this.el.fade.classList.remove('instant');
    this.el.fade.classList.remove('on');
  }
}

function roman(n) {
  const map = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  return map[Math.min(map.length - 1, Math.max(0, n - 1))];
}
