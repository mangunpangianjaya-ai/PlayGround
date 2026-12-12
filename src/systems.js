import * as THREE from 'three'
import { SMITH_LINES, MERCHANT_LINES, CAPTAIN_LINES } from './game-data.js'

// ---------------------------------------------------------------------------
// ABYSSBOUND game systems
//
// The rendering, world construction, player, enemy and UI modules are kept
// intentionally small.  This file is the glue layer that owns progression,
// interaction, commerce, quests, persistence and the small number of combat
// callbacks used by the actors.  installSystems() attaches everything to the
// Game class so main.js can remain a readable shell.
// ---------------------------------------------------------------------------

const SAVE_KEY = 'abyssbound_save_v2'
const PANEL_IDS = ['dialogue', 'shop', 'shrine-panel', 'character', 'pause']
const MATERIAL_GOLD = { chitin: 12, hide: 22, steel: 40, core: 100 }

const panelIsOpen = id => {
  const node = document.getElementById(id)
  return !!node && !node.classList.contains('hidden')
}

export function installSystems(Game) {
  Object.assign(Game.prototype, {
    // ------------------------------------------------------------ persistence
    loadMeta() {
      let data = null
      try {
        const raw = localStorage.getItem(SAVE_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (parsed && parsed.version === 2) data = parsed
        }
      } catch (e) { /* storage can be unavailable in private mode */ }
      this.saveData = data
      const btn = document.getElementById('btn-continue')
      if (btn) btn.classList.toggle('hidden', !data)
    },

    save() {
      if (!this.player) return null
      const p = this.player
      const data = {
        version: 2,
        savedAt: Date.now(),
        zone: this.world.zone,
        pos: { x: p.pos.x, z: p.pos.z },
        hp: p.hp,
        stam: p.stam,
        stats: { ...p.stats },
        weapon: p.weapon,
        weaponLevel: p.weaponLevel,
        armorLevel: p.armorLevel,
        flasks: p.flasks,
        maxFlasks: p.maxFlasks,
        bonusHp: p.bonusHp || 0,
        essence: p.essence,
        gold: p.gold,
        materials: { ...p.materials },
        kills: { ...p.kills },
        playTime: p.playTime,
        questIndex: this.questIndex,
        questBase: { ...this.questBase },
        questReady: this.questReady,
        bossDefeated: this.bossDefeated,
        victoryShown: this.victoryShown,
        openedChests: [...this.openedChests]
      }
      this.saveData = data
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(data))
        const btn = document.getElementById('btn-continue')
        if (btn) btn.classList.remove('hidden')
      } catch (e) { /* ignore quota / private mode failures */ }
      return data
    },

    applySave(data) {
      if (!data) return
      const p = this.player
      const num = (v, fallback) => Number.isFinite(Number(v)) ? Number(v) : fallback

      p.stats = {
        level: Math.max(1, Math.round(num(data.stats?.level, 1))),
        vigor: Math.max(1, Math.round(num(data.stats?.vigor, 2))),
        endurance: Math.max(1, Math.round(num(data.stats?.endurance, 2))),
        strength: Math.max(1, Math.round(num(data.stats?.strength, 2)))
      }
      p.weapon = ['sword', 'greatsword', 'spear'].includes(data.weapon) ? data.weapon : 'sword'
      p.weaponLevel = Math.max(1, Math.min(5, Math.round(num(data.weaponLevel, 1))))
      p.armorLevel = Math.max(1, Math.min(5, Math.round(num(data.armorLevel, 1))))
      p.maxFlasks = Math.max(1, Math.min(7, Math.round(num(data.maxFlasks, 4))))
      p.flasks = Math.max(0, Math.min(p.maxFlasks, Math.round(num(data.flasks, p.maxFlasks))))
      p.bonusHp = Math.max(0, Math.round(num(data.bonusHp, 0)))
      p.essence = Math.max(0, Math.round(num(data.essence, 0)))
      p.gold = Math.max(0, Math.round(num(data.gold, 0)))
      p.materials = {
        chitin: Math.max(0, Math.round(num(data.materials?.chitin, 0))),
        hide: Math.max(0, Math.round(num(data.materials?.hide, 0))),
        steel: Math.max(0, Math.round(num(data.materials?.steel, 0))),
        core: Math.max(0, Math.round(num(data.materials?.core, 0)))
      }
      p.kills = {
        crawler: Math.max(0, Math.round(num(data.kills?.crawler, 0))),
        beast: Math.max(0, Math.round(num(data.kills?.beast, 0))),
        knight: Math.max(0, Math.round(num(data.kills?.knight, 0))),
        guardian: Math.max(0, Math.round(num(data.kills?.guardian, 0))),
        lord: Math.max(0, Math.round(num(data.kills?.lord, 0)))
      }
      p.playTime = Math.max(0, num(data.playTime, 0))
      p.knight.setWeapon(p.weapon)
      p.recompute(false)

      this.questIndex = Math.max(0, Math.min(this.quests.length, Math.round(num(data.questIndex, 0))))
      this.questBase = { crawler: 0, beast: 0, knight: 0, guardian: 0, lord: 0, ...(data.questBase || {}) }
      this.questReady = !!data.questReady
      this.bossDefeated = !!data.bossDefeated
      this.victoryShown = !!data.victoryShown
      this.openedChests = new Set(Array.isArray(data.openedChests) ? data.openedChests : [])

      // Keep the old zone/position available to startGame().
      this.saveData = {
        ...data,
        zone: data.zone === 'abyss' ? 'abyss' : 'fortress',
        pos: data.pos && Number.isFinite(Number(data.pos.x)) && Number.isFinite(Number(data.pos.z))
          ? { x: Number(data.pos.x), z: Number(data.pos.z) }
          : null
      }
    },

    applySaveLate(data) {
      if (!data) return
      const p = this.player
      p.hp = Math.max(1, Math.min(p.maxHp, Number(data.hp) || p.maxHp))
      p.stam = Math.max(0, Math.min(p.maxStam, Number(data.stam) || p.maxStam))
      p.iframes = 0
      p.hurtT = 0
      p.state = 'idle'
      p.attack = null
      this.ui.updateHUD(p)
      this.updateQuestUI()
      this.refreshMenuState()
    },

    // ------------------------------------------------------------ menu plumbing
    refreshMenuState() {
      const open = PANEL_IDS.some(panelIsOpen)
      this.menuOpen = open || this.transitioning
      if (!open && this.state === 'playing' && !this.paused) this.input?.requestLock?.()
    },

    handleEscape() {
      if (this.state === 'title') return
      if (PANEL_IDS.some(panelIsOpen)) {
        this.ui.closeAllPanels()
        this.paused = false
        this.refreshMenuState()
        return
      }
      if (this.state === 'dead' || this.state === 'victory') return
      if (this.paused) this.closePause()
      else this.openPause()
    },

    openPause() {
      if (this.state !== 'playing' || this.transitioning) return
      this.paused = true
      this.menuOpen = true
      this.ui.showPause()
      this.audio.ui()
      document.exitPointerLock?.()
    },

    closePause() {
      this.paused = false
      this.ui.hidePause()
      this.refreshMenuState()
      this.audio.ui()
    },

    toggleCharacter() {
      if (this.state !== 'playing' || this.transitioning) return
      if (!panelIsOpen('character')) {
        if (this.paused || PANEL_IDS.some(id => id !== 'character' && panelIsOpen(id))) return
        this.ui.openCharacter()
        this.menuOpen = true
        this.audio.ui()
      } else {
        this.ui.hide('character')
        this.refreshMenuState()
      }
    },

    returnToTitle() {
      if (this.state === 'title' && !this.paused) return
      this.save()
      this.input.block = false
      this.transitioning = false
      this.paused = false
      this.menuOpen = false
      this.lockTarget = null
      this.ui.closeAllPanels(true)
      this.ui.hidePause()
      this.ui.hideDeath()
      this.ui.hideVictory()
      this.ui.hideBoss()
      this.ui.hideInteract()
      this.ui.hideAllHUD()
      if (this.world.zone !== 'fortress') this.loadZone('fortress', { silent: true })
      this.setupTitle()
      this.audio.stopAmbient()
      this.audio.zone = null
      this.input.showMobileControls(false)
      document.exitPointerLock?.()
    },

    // ------------------------------------------------------------ interaction
    updateInteraction() {
      if (!this.player || this.state !== 'playing') {
        this.currentInteract = null
        this.ui.hideInteract()
        return
      }
      const it = this.world.nearestInteractable(this.player.pos, 3.6)
      this.currentInteract = it
      if (it) this.ui.showInteract(it)
      else this.ui.hideInteract()

      if (it && this.input.interact) {
        this.input.interact = false
        this.interact(it)
      }
    },

    interact(it) {
      if (!it || it.disabled || this.transitioning) return
      this.audio.ui()
      switch (it.type) {
        case 'gate':
          this.ui.toast('The gate groans open. Beyond it, the Abysslands.')
          this.travel('abyss')
          break
        case 'return':
          this.ui.toast('The sigil carries you home.')
          this.travel('fortress')
          break
        case 'shrine':
          this.ui.openShrine()
          this.menuOpen = true
          break
        case 'smith':
        case 'merchant':
        case 'captain':
          this.openNpc(it)
          break
        case 'board':
          this.openContractBoard()
          break
        case 'lore':
          this.ui.dialogue({
            title: it.label,
            text: it.text || 'The marks are worn beyond reading. Whatever was written here was meant to be forgotten.',
            options: [{ label: 'Step Away', primary: true }]
          })
          this.menuOpen = true
          break
        case 'chest':
          this.openChest(it)
          break
        case 'bossgate':
          this.enterChapel()
          break
        default:
          this.ui.toast(it.hint || it.label)
      }
    },

    openChest(it) {
      const loot = this.world.openChest(it)
      if (!loot) { this.ui.toast('The chest is already empty.'); return }
      it.disabled = true
      this.openedChests.add(this.chestKey(it))
      this.currentInteract = null
      this.ui.hideInteract()

      if (loot.gold) {
        this.player.gold += loot.gold
        this.ui.toast(`+${loot.gold} gold`, 'gold')
      }
      if (loot.essence) {
        this.player.essence += loot.essence
        this.ui.toast(`+${loot.essence} essence`, 'gold')
      }
      if (loot.mats) {
        const found = []
        for (const [key, amount] of Object.entries(loot.mats)) {
          this.player.materials[key] = (this.player.materials[key] || 0) + amount
          found.push(`${amount} ${this.materialName(key)}`)
        }
        if (found.length) this.ui.toast('Salvaged ' + found.join(', '), 'gold')
      }
      this.audio.pickup()
      this.ui.updateHUD(this.player)
      this.save()
    },

    openNpc(it) {
      if (it.type === 'smith') {
        this.ui.dialogue({
          title: 'Harlan the Smith',
          text: SMITH_LINES.hello,
          options: [
            { label: 'Browse the Forge', primary: true, action: () => { this.ui.openShop('smith'); this.menuOpen = true } },
            { label: 'Ask about the Abyss', action: () => this.npcLore('Harlan the Smith', SMITH_LINES.lore) },
            { label: 'Farewell' }
          ]
        })
      } else if (it.type === 'merchant') {
        this.ui.dialogue({
          title: 'Ysolde the Merchant',
          text: MERCHANT_LINES.hello,
          options: [
            { label: 'Trade', primary: true, action: () => { this.ui.openShop('merchant'); this.menuOpen = true } },
            { label: 'Ask about the ruins', action: () => this.npcLore('Ysolde the Merchant', MERCHANT_LINES.lore) },
            { label: 'Farewell' }
          ]
        })
      } else {
        this.ui.dialogue({
          title: 'Captain Orin',
          text: CAPTAIN_LINES.hello,
          options: [
            { label: 'What lies beyond the wall?', action: () => this.npcLore('Captain Orin', CAPTAIN_LINES.lore) },
            { label: 'Review the contract board', primary: true, action: () => this.openContractBoard() },
            { label: 'Farewell' }
          ]
        })
      }
      this.menuOpen = true
    },

    npcLore(title, text) {
      // Called from a dialogue option.  The original dialogue auto-closes after
      // the action, so defer opening the follow-up until that happens.
      setTimeout(() => this.ui.dialogue({ title, text, options: [{ label: 'Farewell', primary: true }] }), 0)
    },

    // ------------------------------------------------------------ quests
    questProgress() {
      const q = this.quests[this.questIndex]
      if (!q) return 0
      return Math.max(0, (this.player.kills[q.target] || 0) - (this.questBase[q.target] || 0))
    },

    updateQuestUI() {
      const q = this.quests[this.questIndex]
      if (!q) {
        this.questReady = false
        this.ui.updateQuest(null, 0, false, this.questIndex)
        return
      }
      const progress = Math.min(q.count, this.questProgress())
      this.ui.updateQuest(q, progress, this.questReady, this.questIndex)
    },

    updateQuestTracking() {
      const q = this.quests[this.questIndex]
      if (!q) {
        if (this.questSig !== 'done') {
          this.questSig = 'done'
          this.updateQuestUI()
        }
        return
      }
      const progress = Math.min(q.count, this.questProgress())
      if (progress >= q.count && !this.questReady) {
        this.questReady = true
        this.ui.toast('Contract complete — return to the Bastion board.', 'gold')
        this.audio.levelup()
        this.save()
      }
      const sig = `${this.questIndex}:${progress}:${this.questReady ? 1 : 0}`
      if (sig !== this.questSig) {
        this.questSig = sig
        this.updateQuestUI()
      }
    },

    rewardText(reward) {
      if (!reward) return ''
      const pieces = []
      if (reward.essence) pieces.push(`${reward.essence} essence`)
      if (reward.gold) pieces.push(`${reward.gold} gold`)
      if (reward.mats) pieces.push(Object.entries(reward.mats).map(([k, v]) => `${v} ${this.materialName(k)}`).join(', '))
      return pieces.join(' · ')
    },

    grantReward(reward) {
      if (!reward) return
      const p = this.player
      if (reward.essence) p.essence += reward.essence
      if (reward.gold) p.gold += reward.gold
      if (reward.mats) for (const [key, amount] of Object.entries(reward.mats)) p.materials[key] = (p.materials[key] || 0) + amount
      this.ui.updateHUD(p)
    },

    openContractBoard() {
      const q = this.quests[this.questIndex]
      if (!q) {
        this.ui.dialogue({
          title: 'The Contract Board',
          text: 'Every sheet has been torn down. The board is bare, and the Bastion is quiet. Whatever remains beyond the wall is no longer a contract — it is a memory.',
          options: [{ label: 'Step Away', primary: true }]
        })
        this.menuOpen = true
        return
      }
      if (this.questReady) {
        this.ui.dialogue({
          title: 'CONTRACT FULFILLED',
          text: `${q.title} — ${q.objective} The Order has witnessed your work. Reward: ${this.rewardText(q.reward)}.`,
          options: [
            { label: 'Claim Reward', primary: true, action: () => this.claimQuest() },
            { label: 'Return Later' }
          ]
        })
      } else {
        const progress = Math.min(q.count, this.questProgress())
        this.ui.dialogue({
          title: q.title,
          text: `${q.intro} Objective: ${q.objective} Progress: ${progress} / ${q.count}. ${q.hint || ''}`,
          options: [{ label: 'I Will See It Done', primary: true }]
        })
      }
      this.menuOpen = true
    },

    claimQuest() {
      const q = this.quests[this.questIndex]
      if (!q || !this.questReady) return
      this.grantReward(q.reward)
      this.audio.levelup()
      this.ui.toast(`Contract fulfilled: ${q.reward.essence || 0} essence, ${q.reward.gold || 0} gold.`, 'gold')
      this.questIndex++
      this.questReady = false
      this.questSig = ''
      const next = this.quests[this.questIndex]
      if (next) {
        this.questBase[next.target] = this.player.kills[next.target] || 0
        setTimeout(() => this.ui.toast('New contract — ' + next.title, 'gold'), 500)
      } else {
        this.ui.toast('No contracts remain. The road ends at the Black Chapel.', 'gold')
      }
      this.updateQuestUI()
      this.save()
    },

    // ------------------------------------------------------------ the chapel
    enterChapel() {
      if (this.bossDefeated) {
        this.ui.toast('The Black Chapel is silent.')
        return
      }
      const q = this.quests[this.questIndex]
      if (!q || q.id !== 'q5') {
        this.ui.toast('The fog gate is sealed. Fulfil every contract first.', 'danger')
        this.ui.subtitle('The fog presses against your shield like a living thing. It does not yield.')
        return
      }
      const boss = this.boss
      if (!boss || boss.dead) {
        this.ui.toast('The chapel waits, but its lord is gone.')
        return
      }
      boss.dormant = false
      boss.provoked = true
      boss.state = 'chase'
      boss.stateT = 0
      this.lockTarget = null
      this.ui.showBoss(boss.def.name.split(',')[0].toUpperCase(), 'THE ABYSS LORD')
      this.ui.zoneBanner('THE BLACK CHAPEL', 'Vharach, the Abyss Lord', 'THE LORD BENEATH')
      this.ui.enemyCry('Vharach, the Abyss Lord')
      this.ui.subtitle('"You carry the last light through my door. How kind. I have been dark for so long."', 6)
      this.audio.roar(1)
      this.shake(0.6)
      this.save()
    },

    // ------------------------------------------------------------ combat callbacks
    toggleLock() {
      if (this.lockTarget) {
        this.lockTarget = null
        this.audio.ui()
        return
      }
      const p = this.player
      const f = this.camForward()
      let best = null
      let bestScore = Infinity
      for (const e of this.enemies) {
        if (e.dead || e.dormant) continue
        const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z
        const d = Math.hypot(dx, dz)
        if (d > 32) continue
        const dot = d > 0.01 ? (dx * f.x + dz * f.z) / d : 1
        if (d > 4 && dot < 0.15) continue
        const score = d - dot * 6
        if (score < bestScore) { bestScore = score; best = e }
      }
      if (best) {
        this.lockTarget = best
        this.audio.ui()
        this.ui.enemyCry(best.def.name)
      } else {
        this.ui.toast('No prey in sight.')
      }
    },

    spawnDamageNumber(pos, amount, crit = false) {
      this.ui.damageNumber(pos, amount, crit)
    },

    damagePlayer(amount, source, unblockable = false) {
      if (!this.player || this.player.hp <= 0) return
      if (unblockable && this.player.state === 'block') this.player.state = 'idle'
      this.player.damage(amount, source)
    },

    aoeDamage(pos, radius, damage, source) {
      const p = this.player
      const d = Math.hypot(p.pos.x - pos.x, p.pos.z - pos.z)
      if (d <= radius) this.damagePlayer(damage, source, true)
    },

    onPlayerDeath() {
      if (this.state === 'dead') return
      this.state = 'dead'
      this.paused = true
      this.menuOpen = true
      this.lockTarget = null
      this.input.block = false
      this.currentInteract = null
      this.ui.hideInteract()
      this.ui.hideBoss()
      const lost = Math.max(0, Math.floor(this.player.essence * 0.25))
      this.player.essence -= lost
      const text = document.getElementById('death-text')
      if (text) text.textContent = lost > 0
        ? `Your essence scatters into the mist. ${lost} essence is lost.`
        : 'Your essence scatters into the mist.'
      this.audio.playerHurt()
      document.exitPointerLock?.()
      clearTimeout(this._deathTimer)
      this._deathTimer = setTimeout(() => {
        if (this.state === 'dead') this.ui.showDeath()
      }, 850)
    },

    respawn() {
      clearTimeout(this._deathTimer)
      this.ui.hideDeath()
      this.loadZone('fortress', { silent: false })
      this.player.reset()
      this.state = 'playing'
      this.paused = false
      this.menuOpen = false
      this.ui.showHUD()
      this.ui.toast('You rise at the shrine. The Bastion keeps its dead close.', 'gold')
      this.save()
      this.refreshMenuState()
      this.input.requestLock()
    },

    onEnemyKilled(enemy) {
      const p = this.player
      const def = enemy.def
      p.kills[enemy.type] = (p.kills[enemy.type] || 0) + 1
      p.essence += def.essence
      p.gold += def.gold

      const salvaged = []
      if (def.mats) {
        for (const [key, amount] of Object.entries(def.mats)) {
          if (def.matChance >= 1 || Math.random() < def.matChance) {
            p.materials[key] = (p.materials[key] || 0) + amount
            salvaged.push(`${amount} ${this.materialName(key)}`)
          }
        }
      }
      this.ui.toast(`+${def.essence} essence`, 'gold')
      if (salvaged.length) this.ui.toast('Salvaged ' + salvaged.join(', '), 'gold')
      this.audio.pickup()

      if (enemy.type === 'lord' && !this.bossDefeated) {
        this.bossDefeated = true
        this.boss = enemy
        this.lockTarget = null
        this.ui.hideBoss()
        const finalQuest = this.quests.find(q => q.id === 'q5')
        // The final reward is paid at the moment the Lord falls; the victory
        // screen is the contract's epilogue rather than a shop transaction.
        this.grantReward(finalQuest?.reward)
        this.questIndex = this.quests.length
        this.questReady = false
        this.questSig = ''
        this.updateQuestUI()
        this.ui.toast('Vharach has fallen. The rift dims.', 'gold')
        this.save()
        setTimeout(() => this.showVictory(), 2600)
      } else {
        this.updateQuestTracking()
        this.save()
      }
    },

    showVictory() {
      if (this.victoryShown || this.state !== 'playing') return
      this.victoryShown = true
      this.state = 'victory'
      this.paused = false
      this.menuOpen = true
      this.lockTarget = null
      this.ui.hideInteract()
      this.ui.hideBoss()
      this.ui.showVictory()
      this.audio.victory()
      document.exitPointerLock?.()
      this.save()
    },

    victoryReturn() {
      this.ui.hideVictory()
      this.state = 'playing'
      this.paused = false
      this.menuOpen = false
      this.loadZone('fortress', { silent: false })
      this.save()
      this.refreshMenuState()
      this.input.requestLock()
    },

    victoryStay() {
      this.ui.hideVictory()
      this.state = 'playing'
      this.paused = false
      this.menuOpen = false
      this.ui.toast('The Abysslands are quiet. For now.', 'gold')
      this.save()
      this.refreshMenuState()
      this.input.requestLock()
    },

    updateBossBar() {
      const boss = this.boss
      if (!boss || boss.dead || boss.dormant) {
        this.ui.hideBoss()
        return
      }
      this.ui.setBossHp(Math.max(0, boss.hp / boss.maxHp))
    },

    // ------------------------------------------------------------ shrine
    shrineData() {
      const level = this.player.stats.level
      const cost = 60 + (level - 1) * 45
      return { cost, canLevel: this.player.essence >= cost }
    },

    levelUp(key) {
      if (!['vigor', 'endurance', 'strength'].includes(key)) return
      const p = this.player
      const d = this.shrineData()
      if (!d.canLevel) {
        this.ui.toast('Not enough essence. The flame is hungry.', 'danger')
        return
      }
      p.essence -= d.cost
      p.stats[key]++
      p.stats.level++
      p.recompute(false)
      p.hp = Math.min(p.maxHp, p.hp + 18)
      this.audio.levelup()
      this.ui.toast(`Level ${p.stats.level} — ${key} strengthened.`, 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    restAtShrine() {
      const p = this.player
      p.reset()
      this.player.state = 'idle'
      this.player.attack = null
      this.ui.hide('shrine-panel')
      this.menuOpen = false
      this.refreshMenuState()
      this.audio.heal()
      this.ui.toast('Health, stamina and flasks restored.', 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    // ------------------------------------------------------------ commerce
    materialName(key) {
      return ({ chitin: 'chitin', hide: 'beast hide', steel: 'fallen steel', core: 'guardian core' })[key] || key
    },

    canAfford(cost) {
      if (!cost) return false
      const p = this.player
      if (p.gold < (cost.gold || 0)) return false
      for (const [key, amount] of Object.entries(cost.mats || {})) {
        if (amount > 0 && (p.materials[key] || 0) < amount) return false
      }
      return true
    },

    weaponUpgradeCost() {
      const lvl = this.player.weaponLevel
      if (lvl >= 5) return { max: true, gold: 0, mats: {} }
      const mats = { chitin: lvl * 2 }
      if (lvl >= 2) mats.steel = lvl - 1
      return { max: false, gold: 35 + lvl * 30, mats }
    },

    armorUpgradeCost() {
      const lvl = this.player.armorLevel
      if (lvl >= 5) return { max: true, gold: 0, mats: {} }
      const mats = { hide: lvl * 2 }
      if (lvl >= 2) mats.steel = lvl - 1
      return { max: false, gold: 30 + lvl * 25, mats }
    },

    upgradeWeapon() {
      const p = this.player
      const cost = this.weaponUpgradeCost()
      if (cost.max) { this.ui.toast('The steel has reached its final temper.'); return }
      if (!this.canAfford(cost)) { this.ui.toast('Not enough gold or materials.', 'danger'); return }
      p.gold -= cost.gold
      for (const [key, amount] of Object.entries(cost.mats)) p.materials[key] -= amount
      p.weaponLevel++
      p.recompute(false)
      this.audio.levelup()
      this.ui.toast(`Weapon tempered to +${p.weaponLevel - 1}.`, 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    upgradeArmor() {
      const p = this.player
      const cost = this.armorUpgradeCost()
      if (cost.max) { this.ui.toast('The armor has reached its final temper.'); return }
      if (!this.canAfford(cost)) { this.ui.toast('Not enough gold or materials.', 'danger'); return }
      p.gold -= cost.gold
      for (const [key, amount] of Object.entries(cost.mats)) p.materials[key] -= amount
      p.armorLevel++
      p.recompute(false)
      this.audio.levelup()
      this.ui.toast(`Armor reforged to +${p.armorLevel - 1}.`, 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    switchWeapon(key) {
      const p = this.player
      if (!this.weapons[key] || p.weapon === key) return
      p.setWeapon(key)
      p.recompute(false)
      this.audio.ui()
      this.ui.toast(`Equipped ${p.weaponDef.name}.`, 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    buyFlaskRefill() {
      const p = this.player
      if (p.gold < 25) return
      if (p.flasks >= p.maxFlasks) { this.ui.toast('Your flasks are already full.'); return }
      p.gold -= 25
      p.flasks = p.maxFlasks
      this.audio.heal()
      this.ui.toast('Flasks refilled.', 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    buyFlaskCapacity() {
      const p = this.player
      if (p.gold < 130) return
      if (p.maxFlasks >= 7) { this.ui.toast('Your belt cannot carry another flask.'); return }
      p.gold -= 130
      p.maxFlasks++
      p.flasks = p.maxFlasks
      this.audio.levelup()
      this.ui.toast(`Flask capacity increased to ${p.maxFlasks}.`, 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    buyWardraught() {
      const p = this.player
      if (p.gold < 70) return
      p.gold -= 70
      p.bonusHp = (p.bonusHp || 0) + 4
      p.recompute(false)
      p.hp += 4
      this.audio.heal()
      this.ui.toast('Wardraught consumed — maximum health increased by 4.', 'gold')
      this.ui.updateHUD(p)
      this.save()
    },

    sellMaterials() {
      const p = this.player
      let total = 0
      for (const [key, amount] of Object.entries(p.materials)) {
        total += (amount || 0) * (MATERIAL_GOLD[key] || 0)
        p.materials[key] = 0
      }
      if (total <= 0) { this.ui.toast('You have nothing to sell.'); return }
      p.gold += total
      this.audio.pickup()
      this.ui.toast(`Sold abyss salvage for ${total} gold.`, 'gold')
      this.ui.updateHUD(p)
      this.save()
    }
  })
}
