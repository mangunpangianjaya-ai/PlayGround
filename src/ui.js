import * as THREE from 'three'

const $ = (id) => document.getElementById(id)
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e }

export class UI {
  constructor(game) {
    this.game = game
    this.modals = []
    this.toastCount = 0
    this.minimapT = 0
    this.reticlePos = new THREE.Vector3()
    this.dmgPool = []
    this.muted = false
    this.ready = true

    this.el = {
      hud: $('hud'), hpFill: $('hp-fill'), hpLag: $('hp-lag'), hpText: $('hp-text'),
      stamFill: $('stam-fill'), stamText: $('stam-text'), flaskRow: $('flask-row'),
      flaskCount: $('flask-count'), essence: $('ui-essence'), gold: $('ui-gold'),
      charLevel: $('char-level'), questCard: $('quest-card'), questTitle: $('quest-title'),
      questObjective: $('quest-objective'), questHint: $('quest-hint'), questCount: $('quest-count'),
      questProgress: $('quest-progress'), bossBar: $('boss-bar'), bossFill: $('boss-fill'),
      bossTitle: $('boss-title'), bossSub: $('boss-sub'), bossPhase: $('boss-phase'),
      interact: $('interact-prompt'), interactLabel: $('interact-label'), interactHint: $('interact-hint'),
      reticle: $('lock-reticle'), toasts: $('toasts'), dmg: $('damage-numbers'),
      zoneBanner: $('zone-banner'), zoneName: $('zone-name'), zoneSub: $('zone-sub'), zoneKicker: $('zone-kicker'),
      minimap: $('minimap'), minimapZone: $('minimap-zone'),
      enemyCry: $('enemy-cry'), subtitle: $('subtitle'),
      weaponName: $('weapon-name'), weaponType: $('weapon-type'), weaponDmg: $('weapon-dmg'),
      weaponUp: $('weapon-up'), armorUp: $('armor-up'), damageFlash: $('damage-flash'),
      shop: $('shop'), shopTitle: $('shop-title'), shopKicker: $('shop-kicker'), shopList: $('shop-list'),
      shopGold: $('shop-gold'), shopEssence: $('shop-essence'), shopMats: $('shop-mats'), shopNote: $('shop-note'),
      dialogue: $('dialogue'), dlgTitle: $('dlg-title'), dlgText: $('dlg-text'), dlgOptions: $('dlg-options'),
      shrine: $('shrine-panel'), death: $('death'), victory: $('victory'), pause: $('pause'),
      character: $('character'), mobile: $('mobile-controls'),
      fade: $('fade'), loading: $('loading'), intro: $('intro-screen'), title: $('title-screen'),
      touchInteract: document.querySelector('.tb-interact'),
      zoneBannerKicker: $('zone-kicker')
    }
    this.mctx = this.el.minimap.getContext('2d')
    this.cryTimer = 0
    this.subTimer = 0
    this.flashTimer = 0
    this.stamFlash = 0
    this.buildFlasks()

    // generic modal closers
    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.closeModal($(btn.dataset.close))
        this.game.audio.ui()
        this.game.refreshMenuState()
      })
    })
    this.el.dialogue.addEventListener('pointerdown', (e) => { if (e.target === this.el.dialogue) this.closeDialogue() })
    $('btn-pause').addEventListener('click', () => this.game.openPause())
    $('btn-resume').addEventListener('click', () => this.game.closePause())
    $('btn-controls').addEventListener('click', () => $('controls-list').classList.toggle('hidden'))
    $('btn-mute').addEventListener('click', () => {
      this.muted = !this.muted
      this.game.audio.setEnabled(!this.muted)
      $('btn-mute').textContent = this.muted ? 'Sound: Off' : 'Sound: On'
      this.game.audio.ui()
    })
    $('btn-quit').addEventListener('click', () => this.game.returnToTitle())
    $('btn-respawn').addEventListener('click', () => this.game.respawn())
    $('btn-victory-continue').addEventListener('click', () => this.game.victoryReturn())
    $('btn-victory-stay').addEventListener('click', () => this.game.victoryStay())
    $('btn-rest').addEventListener('click', () => this.game.restAtShrine())
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        if (this.el.shop.classList.contains('hidden') && this.el.shrine.classList.contains('hidden') && this.el.character.classList.contains('hidden') && this.el.dialogue.classList.contains('hidden')) {
          // pause handled by game
        } else {
          e.preventDefault()
          e.stopImmediatePropagation()
          this.closeAllPanels()
          this.game.refreshMenuState()
        }
      }
    })
  }

  // ------------------------------------------------------------ basics
  buildFlasks() {
    this.el.flaskRow.innerHTML = ''
    for (let i = 0; i < 7; i++) this.el.flaskRow.appendChild(el('span', 'flask'))
  }
  show(id) { $(id).classList.remove('hidden') }
  hide(id) { $(id).classList.add('hidden') }
  hideAllHUD() { this.el.hud.classList.add('hidden'); this.el.mobile.classList.add('hidden') }
  showHUD() { this.el.hud.classList.remove('hidden') }
  showLoading(v) { this.el.loading.style.opacity = v ? '1' : '0'; if (!v) setTimeout(() => this.el.loading.classList.add('hidden'), 700) }
  setTitleVisible(v) { this.el.title.classList.toggle('hidden', !v) }

  toast(text, kind = '') {
    const t = el('div', 'toast ' + kind, text)
    this.el.toasts.appendChild(t)
    while (this.el.toasts.children.length > 4) this.el.toasts.firstChild.remove()
    setTimeout(() => { t.classList.add('fade'); setTimeout(() => t.remove(), 600) }, kind === 'danger' ? 2600 : 3600)
  }

  subtitle(text, duration = 4) {
    this.el.subtitle.textContent = text
    this.el.subtitle.classList.add('show')
    this.subTimer = duration
  }

  enemyCry(text) {
    if (!text) { this.el.enemyCry.classList.remove('show'); return }
    this.el.enemyCry.textContent = text
    this.el.enemyCry.classList.add('show')
    this.cryTimer = 2.1
  }

  flashStamina() {
    this.el.stamFill.parentElement.classList.add('flash')
    this.stamFlash = 0.35
    this.toast('Not enough stamina', 'danger')
  }

  damageFlash(alpha) {
    this.el.damageFlash.style.opacity = String(alpha)
    this.flashTimer = 0.3
  }

  zoneBanner(name, sub, kicker = 'NOW ENTERING') {
    this.el.zoneName.textContent = name
    this.el.zoneSub.textContent = sub
    this.el.zoneKicker.textContent = kicker
    this.el.zoneBanner.classList.remove('hidden')
    this.el.zoneBanner.style.animation = 'none'
    void this.el.zoneBanner.offsetWidth
    this.el.zoneBanner.style.animation = ''
    setTimeout(() => this.el.zoneBanner.classList.add('hidden'), 5200)
  }

  // ------------------------------------------------------------ HUD
  updateHUD(p) {
    const hpPct = Math.max(0, Math.min(1, p.hp / p.maxHp))
    this.el.hpFill.style.width = (hpPct * 100) + '%'
    this.el.hpLag.style.width = (Math.max(hpPct, p.hpLag) * 100) + '%'
    this.el.hpText.textContent = `${Math.ceil(p.hp)} / ${Math.round(p.maxHp)}`
    this.el.stamFill.style.width = (Math.max(0, p.stam / p.maxStam) * 100) + '%'
    this.el.stamText.textContent = Math.round(p.stam)
    this.el.essence.textContent = p.essence
    this.el.gold.textContent = p.gold
    this.el.charLevel.textContent = 'LV ' + p.stats.level
    this.el.flaskCount.textContent = p.flasks
    this.el.weaponName.textContent = p.weaponDef.name
    this.el.weaponType.textContent = p.weaponDef.label
    this.el.weaponDmg.textContent = 'DMG ' + Math.round(p.weaponDef.dmg * p.dmgMult)
    this.el.weaponUp.textContent = '+' + (p.weaponLevel - 1)
    this.el.armorUp.textContent = 'ARMOR +' + (p.armorLevel - 1)
    const flasks = this.el.flaskRow.children
    for (let i = 0; i < flasks.length; i++) {
      flasks[i].className = 'flask ' + (i < p.flasks ? 'filled' : 'empty')
    }
    if (this.stamFlash > 0) { this.stamFlash -= 1 / 60; if (this.stamFlash <= 0) this.el.stamFill.parentElement.classList.remove('flash') }
  }

  updateQuest(quest, progress, ready, index) {
    if (!quest) {
      this.el.questTitle.textContent = 'ALL CONTRACTS FULFILLED'
      this.el.questObjective.textContent = 'The Black Chapel is silent. The Bastion endures.'
      this.el.questCount.textContent = ''
      this.el.questProgress.style.width = '100%'
      this.el.questCard.classList.add('ready')
      return
    }
    this.el.questTitle.textContent = quest.title
    this.el.questCount.textContent = `${Math.min(progress, quest.count)} / ${quest.count}`
    if (ready) {
      this.el.questObjective.textContent = 'Contract complete. Return to the Contract Board in the Bastion to claim your reward.'
      this.el.questHint.textContent = 'The board waits by the fountain in the central plaza.'
      this.el.questCard.classList.add('ready')
    } else {
      this.el.questObjective.textContent = quest.objective
      this.el.questHint.textContent = quest.hint || ''
      this.el.questCard.classList.remove('ready')
    }
    this.el.questProgress.style.width = Math.min(100, (progress / quest.count) * 100) + '%'
  }

  showBoss(name, sub) {
    this.el.bossTitle.textContent = name
    this.el.bossSub.textContent = sub
    this.el.bossBar.classList.remove('hidden')
    this.el.bossFill.style.width = '100%'
    this.el.bossPhase.textContent = ''
  }
  setBossHp(frac) { this.el.bossFill.style.width = Math.max(0, frac * 100) + '%' }
  bossPhase(text) {
    this.el.bossPhase.textContent = text
    this.enemyCry(text)
  }
  hideBoss() { this.el.bossBar.classList.add('hidden') }

  showInteract(it) {
    this.el.interact.classList.remove('hidden')
    this.el.interactLabel.textContent = it.label
    this.el.interactHint.textContent = it.hint || ''
    if (this.el.touchInteract) this.el.touchInteract.classList.add('show')
  }
  hideInteract() {
    this.el.interact.classList.add('hidden')
    if (this.el.touchInteract) this.el.touchInteract.classList.remove('show')
  }

  // ------------------------------------------------------------ damage numbers / reticle
  project(pos) {
    const v = pos.clone().project(this.game.camera)
    if (v.z > 1) return null
    const w = window.innerWidth, h = window.innerHeight
    return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, on: v.z < 1 }
  }

  damageNumber(worldPos, amount, crit = false) {
    const p = this.project(worldPos)
    if (!p) return
    const d = el('div', 'dmg-num' + (crit ? ' crit' : ''), crit ? `${Math.round(amount)}!` : `${Math.round(amount)}`)
    d.style.left = p.x + 'px'
    d.style.top = p.y + 'px'
    this.el.dmg.appendChild(d)
    setTimeout(() => d.remove(), 950)
  }

  updateReticle(target) {
    if (!target || target.dead) { this.el.reticle.classList.add('hidden'); return }
    const p = this.project(this.reticlePos.set(target.pos.x, target.pos.y + (target.def.barY || 2) * 0.7, target.pos.z))
    if (!p || !p.on) { this.el.reticle.classList.add('hidden'); return }
    this.el.reticle.classList.remove('hidden')
    this.el.reticle.style.left = p.x + 'px'
    this.el.reticle.style.top = p.y + 'px'
  }

  // ------------------------------------------------------------ minimap
  updateMinimap(game) {
    this.minimapT += 1
    if (this.minimapT % 6 !== 0) return
    const ctx = this.mctx
    const S = 360, C = S / 2, R = 168
    ctx.clearRect(0, 0, S, S)
    ctx.save()
    ctx.beginPath(); ctx.arc(C, C, R, 0, Math.PI * 2); ctx.clip()
    // background
    const grd = ctx.createRadialGradient(C, C, 20, C, C, R)
    grd.addColorStop(0, game.world.zone === 'fortress' ? '#15161b' : '#10161a')
    grd.addColorStop(1, '#07090c')
    ctx.fillStyle = grd; ctx.fillRect(0, 0, S, S)
    const p = game.player.pos
    const range = game.world.zone === 'fortress' ? 62 : 150
    const scale = (R * 0.92) / range
    const map = (x, z) => [C + (x - p.x) * scale, C + (z - p.z) * scale]
    // grid
    ctx.strokeStyle = 'rgba(201,168,106,0.05)'; ctx.lineWidth = 1
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(C + i * 40, 0); ctx.lineTo(C + i * 40, S); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(0, C + i * 40); ctx.lineTo(S, C + i * 40); ctx.stroke()
    }
    if (game.world.zone === 'fortress') {
      // walls
      ctx.strokeStyle = 'rgba(201,168,106,0.28)'; ctx.lineWidth = 3
      const a = map(-47, -47), b = map(47, 47)
      ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1])
      // buildings
      ctx.fillStyle = 'rgba(201,168,106,0.13)'
      for (const c of game.world.colliders) {
        if (c.type !== 'box' || c.hx < 2.5) continue
        const [x, y] = map(c.x - c.hx, c.z - c.hz)
        ctx.fillRect(x, y, c.hx * 2 * scale, c.hz * 2 * scale)
      }
      ctx.fillStyle = 'rgba(140,190,230,0.5)'
      const f = map(0, 0); ctx.beginPath(); ctx.arc(f[0], f[1], 3, 0, 7); ctx.fill()
    } else {
      // road
      if (game.world.roadPoints && game.world.roadPoints.length) {
        ctx.strokeStyle = 'rgba(170,165,150,0.16)'; ctx.lineWidth = 3
        ctx.beginPath()
        for (let i = 0; i < game.world.roadPoints.length; i += 3) {
          const [x, y] = map(game.world.roadPoints[i], game.world.roadPoints[i + 2])
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      // landmarks
      if (game.world.landmarks) {
        for (const key of Object.keys(game.world.landmarks)) {
          const lm = game.world.landmarks[key]
          const [x, y] = map(lm.x, lm.z)
          if (x < 0 || x > S || y < 0 || y > S) continue
          const isQuest = game.questMarker && Math.hypot(lm.x - game.questMarker.x, lm.z - game.questMarker.z) < 8
          ctx.fillStyle = isQuest ? 'rgba(230,190,110,0.95)' : 'rgba(160,170,180,0.4)'
          ctx.beginPath(); ctx.arc(x, y, isQuest ? 6 : 3.5, 0, 7); ctx.fill()
          if (isQuest) {
            ctx.strokeStyle = 'rgba(230,190,110,0.6)'; ctx.lineWidth = 1.5
            ctx.beginPath(); ctx.arc(x, y, 10 + Math.sin(Date.now() * 0.004) * 2, 0, 7); ctx.stroke()
          }
        }
      }
      // enemies
      for (const e of game.enemies) {
        if (e.dead) continue
        const [x, y] = map(e.pos.x, e.pos.z)
        if (x < 0 || x > S || y < 0 || y > S) continue
        ctx.fillStyle = e.type === 'lord' ? '#ff4630' : e.type === 'guardian' ? '#c090ff' : 'rgba(210,70,55,0.85)'
        ctx.beginPath(); ctx.arc(x, y, e.type === 'lord' ? 5 : 2.6, 0, 7); ctx.fill()
      }
    }
    // player arrow
    ctx.save()
    ctx.translate(C, C)
    ctx.rotate(-game.player.yaw + Math.PI)
    ctx.fillStyle = '#e8d3a8'
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(6, 7); ctx.lineTo(0, 4); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill()
    ctx.restore()
    ctx.restore()
    // rim
    ctx.strokeStyle = 'rgba(201,168,106,0.25)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(C, C, R, 0, Math.PI * 2); ctx.stroke()
    this.el.minimapZone.textContent = game.world.zone === 'fortress' ? 'THE BASTION' : 'THE ABYSSLANDS'
  }

  // ------------------------------------------------------------ modal plumbing
  openModal(id) {
    this.closeAllPanels(true)
    $(id).classList.remove('hidden')
    this.game.audio.ui()
  }
  closeModal(node) {
    if (node) node.classList.add('hidden')
    else this.closeAllPanels()
  }
  closeAllPanels(silent = false) {
    for (const id of ['dialogue', 'shop', 'shrine-panel', 'character', 'pause']) $(id).classList.add('hidden')
    if (!silent) this.game.refreshMenuState()
  }
  closeDialogue() { this.el.dialogue.classList.add('hidden'); this.game.refreshMenuState() }

  dialogue({ title, text, options = [] }) {
    this.closeAllPanels(true)
    this.el.dlgTitle.textContent = title
    this.el.dlgText.textContent = text
    this.el.dlgOptions.innerHTML = ''
    options.forEach(o => {
      const b = el('button', 'btn ' + (o.primary ? 'primary' : 'ghost') + ' small', o.label)
      b.addEventListener('click', () => {
        this.game.audio.ui()
        if (o.action) o.action()
        if (o.keepOpen) return
        this.closeDialogue()
      })
      this.el.dlgOptions.appendChild(b)
    })
    this.el.dialogue.classList.remove('hidden')
    this.game.refreshMenuState()
  }

  // ------------------------------------------------------------ shop
  shopItems(mode) {
    const g = this.game, p = g.player
    if (mode === 'merchant') {
      return [
        { name: 'Refill Flasks', desc: 'Restore all empty flasks. The Abbey sends what it can.', cost: '25 gold', ok: p.gold >= 25 && p.flasks < p.maxFlasks, buy: () => g.buyFlaskRefill() },
        { name: 'Reinforce Flask', desc: 'Increase flask capacity by one (max 7).', cost: '130 gold', ok: p.gold >= 130 && p.maxFlasks < 7, buy: () => g.buyFlaskCapacity() },
        { name: 'Sell Abyss Materials', desc: 'Sell all monster materials for coin. Chitin 12g, Hide 22g, Steel 40g, Core 100g.', cost: '—', ok: (p.materials.chitin + p.materials.hide + p.materials.steel + p.materials.core) > 0, buy: () => g.sellMaterials() },
        { name: 'Wardraught', desc: 'Bitter herbal tonic. Permanently restores a sliver of vigor (+4 max health).', cost: '70 gold', ok: p.gold >= 70, buy: () => g.buyWardraught() }
      ]
    }
    const wc = g.weaponUpgradeCost()
    const ac = g.armorUpgradeCost()
    const items = [
      { name: 'Temper Weapon', desc: wc.max ? 'Weapon is already at its final temper.' : `Raise weapon rank to +${p.weaponLevel}. Requires ${this.matText(wc.mats)}.`, cost: wc.max ? '—' : `${wc.gold} gold`, ok: !wc.max && g.canAfford(wc), buy: () => g.upgradeWeapon() },
      { name: 'Reforge Armor', desc: ac.max ? 'Armor is already at its final temper.' : `Raise armor rank to +${p.armorLevel}. Requires ${this.matText(ac.mats)}.`, cost: ac.max ? '—' : `${ac.gold} gold`, ok: !ac.max && g.canAfford(ac), buy: () => g.upgradeArmor() }
    ]
    for (const key of Object.keys(g.weapons)) {
      const w = g.weapons[key]
      items.push({
        name: 'Reforge: ' + w.name, desc: w.desc + (p.weapon === key ? ' (Equipped)' : ''),
        cost: 'Free', ok: p.weapon !== key, buy: () => g.switchWeapon(key)
      })
    }
    return items
  }
  matText(mats) {
    if (!mats) return 'nothing'
    return Object.entries(mats).map(([k, v]) => `${v} ${({ chitin: 'chitin', hide: 'hide', steel: 'steel', core: 'core' })[k]}`).join(', ')
  }

  openShop(mode) {
    const g = this.game, p = g.player
    this.shopMode = mode
    this.openModal('shop')
    this.el.shopKicker.textContent = mode === 'merchant' ? 'THE NIGHT MARKET' : 'THE FORGE'
    this.el.shopTitle.textContent = mode === 'merchant' ? 'Ysolde the Merchant' : 'Harlan the Smith'
    this.renderShop()
    this.el.shopNote.textContent = mode === 'merchant'
      ? '"Coin for the living, prayers for the dead. What will it be, knight?"'
      : '"Steel remembers every hand that shaped it. Bring me what the Abyss leaves behind."'
  }
  renderShop() {
    const g = this.game, p = g.player
    this.el.shopList.innerHTML = ''
    const items = this.shopItems(this.shopMode)
    for (const it of items) {
      const row = el('div', 'shop-item')
      const info = el('div')
      info.appendChild(el('div', 'si-name', it.name))
      info.appendChild(el('div', 'si-desc', it.desc))
      row.appendChild(info)
      const right = el('div', 'si-cost' + (it.ok ? '' : ' no'), it.cost)
      const b = el('button', '', 'Acquire')
      b.disabled = !it.ok
      b.addEventListener('click', () => { g.audio.ui(); it.buy(); this.renderShop(); g.ui.updateHUD(g.player) })
      const wrap = el('div'); wrap.style.display = 'flex'; wrap.style.flexDirection = 'column'; wrap.style.gap = '6px'; wrap.style.alignItems = 'flex-end'
      wrap.appendChild(right); wrap.appendChild(b)
      row.appendChild(wrap)
      this.el.shopList.appendChild(row)
    }
    this.el.shopGold.textContent = p.gold
    this.el.shopEssence.textContent = p.essence
    this.el.shopMats.innerHTML = ''
    const names = { chitin: 'Crawler Chitin', hide: 'Beast Hide', steel: 'Fallen Steel', core: 'Guardian Core' }
    for (const k of Object.keys(names)) this.el.shopMats.appendChild(el('li', '', `<span>${names[k]}</span><b>${p.materials[k]}</b>`))
  }

  // ------------------------------------------------------------ shrine
  openShrine() {
    this.openModal('shrine-panel')
    this.renderShrine()
  }
  renderShrine() {
    const g = this.game, p = g.player
    const d = g.shrineData()
    $('shrine-level').textContent = p.stats.level
    $('shrine-essence').textContent = p.essence
    $('shrine-cost').textContent = d.cost
    const box = $('shrine-options')
    box.innerHTML = ''
    const stats = [
      ['vigor', 'Vigor', '+16 maximum health', p.stats.vigor],
      ['endurance', 'Endurance', '+11 maximum stamina', p.stats.endurance],
      ['strength', 'Strength', '+5.5% weapon damage', p.stats.strength]
    ]
    for (const [key, name, desc, cur] of stats) {
      const b = el('button', 'stat-btn')
      b.innerHTML = `<b>${name}</b><span>${desc}</span><em>Current: ${cur}</em>`
      b.disabled = !d.canLevel
      b.addEventListener('click', () => { g.audio.ui(); g.levelUp(key); this.renderShrine(); g.ui.updateHUD(p) })
      box.appendChild(b)
    }
    $('btn-rest').disabled = false
  }

  // ------------------------------------------------------------ character
  openCharacter() {
    this.openModal('character')
    this.renderCharacter()
  }
  renderCharacter() {
    const p = this.game.player
    const set = (id, v) => { const n = $(id); if (n) n.textContent = v }
    set('attr-vigor', p.stats.vigor); set('attr-endurance', p.stats.endurance); set('attr-strength', p.stats.strength)
    set('attr-hp', Math.round(p.maxHp)); set('attr-stam', Math.round(p.maxStam)); set('attr-armor', Math.round(p.armorRed * 100) + '%')
    set('gear-weapon', p.weaponDef.name); set('gear-wrank', '+' + (p.weaponLevel - 1)); set('gear-arank', '+' + (p.armorLevel - 1))
    set('gear-dmg', Math.round(p.weaponDef.dmg * p.dmgMult))
    set('mat-chitin', p.materials.chitin); set('mat-hide', p.materials.hide); set('mat-steel', p.materials.steel); set('mat-core', p.materials.core)
    for (const k of ['crawler', 'beast', 'knight', 'guardian', 'lord']) set('kill-' + k, p.kills[k])
  }

  // ------------------------------------------------------------ overlays
  showDeath() { this.el.death.classList.remove('hidden') }
  hideDeath() { this.el.death.classList.add('hidden') }
  showVictory() { this.el.victory.classList.remove('hidden') }
  hideVictory() { this.el.victory.classList.add('hidden') }
  showPause() { this.el.pause.classList.remove('hidden') }
  hidePause() { this.el.pause.classList.add('hidden') }

  fadeOut(cb) {
    this.el.fade.classList.add('on')
    setTimeout(cb, 620)
  }
  fadeIn() { this.el.fade.classList.remove('on') }

  update(dt) {
    if (this.cryTimer > 0) { this.cryTimer -= dt; if (this.cryTimer <= 0) this.el.enemyCry.classList.remove('show') }
    if (this.subTimer > 0) { this.subTimer -= dt; if (this.subTimer <= 0) this.el.subtitle.classList.remove('show') }
    if (this.flashTimer > 0) { this.flashTimer -= dt; if (this.flashTimer <= 0) this.el.damageFlash.style.opacity = '0' }
  }
}
