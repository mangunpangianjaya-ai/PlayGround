export class InputManager {
  constructor(game) {
    this.game = game
    this.keys = new Set()
    this.axis = { x: 0, y: 0 }
    this.kbAxis = { x: 0, y: 0 }
    this.joyAxis = { x: 0, y: 0 }
    this.attack = false
    this.heavy = false
    this.dodge = false
    this.heal = false
    this.lock = false
    this.interact = false
    this.block = false
    this.sprint = false
    this.isTouch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0
    this.joyActive = false
    this.joyId = null
    this.lookId = null
    this.lastLook = null
    this.mobileShown = false
    this.bind()
  }

  requestLock() {
    if (this.isTouch) return
    const c = this.game.renderer.domElement
    if (document.pointerLockElement !== c) {
      try { c.requestPointerLock() } catch (e) { /* ignore */ }
    }
  }

  bind() {
    const g = this.game
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Tab') { e.preventDefault(); g.toggleCharacter(); return }
      if (e.repeat) return
      this.keys.add(e.code)
      if (e.code === 'Space') { this.dodge = true; e.preventDefault() }
      if (e.code === 'KeyQ') this.heavy = true
      if (e.code === 'KeyF') this.lock = true
      if (e.code === 'KeyE') this.interact = true
      if (e.code === 'KeyH') this.heal = true
      if (e.code === 'Escape') {
        e.preventDefault()
        g.handleEscape()
      }
    })
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code)
    })
    window.addEventListener('blur', () => { this.keys.clear(); this.axis.x = this.axis.y = 0; this.block = false })

    const canvas = g.renderer.domElement
    canvas.addEventListener('contextmenu', e => e.preventDefault())
    canvas.addEventListener('pointerdown', (e) => {
      if (this.isTouch) {
        if (e.target === canvas) {
          this.lookId = e.pointerId
          this.lastLook = { x: e.clientX, y: e.clientY }
        }
        return
      }
      if (e.button === 0) {
        if (document.pointerLockElement !== canvas && !g.menuOpen && g.state === 'playing') {
          this.requestLock()
        }
        this.attack = true
      }
      if (e.button === 2) this.block = true
    })
    window.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') {
        if (e.pointerId === this.lookId) { this.lookId = null; this.lastLook = null }
      }
      if (e.button === 2) this.block = false
    })
    canvas.addEventListener('pointermove', (e) => {
      if (this.isTouch && e.pointerId === this.lookId && this.lastLook) {
        const dx = e.clientX - this.lastLook.x
        const dy = e.clientY - this.lastLook.y
        this.lastLook = { x: e.clientX, y: e.clientY }
        g.camYaw -= dx * 0.0055
        g.camPitch = Math.max(-0.2, Math.min(1.05, g.camPitch + dy * 0.004))
      }
    })
    window.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === canvas) {
        g.camYaw -= e.movementX * 0.0024
        g.camPitch = Math.max(-0.18, Math.min(1.02, g.camPitch - e.movementY * 0.0019))
      }
    })
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault()
      g.camDist = Math.max(3.4, Math.min(10, g.camDist + Math.sign(e.deltaY) * 0.55))
    }, { passive: false })

    // mobile joystick
    const joy = document.getElementById('joystick')
    const knob = document.getElementById('joystick-knob')
    if (joy) {
      const reset = () => {
        this.joyActive = false; this.joyId = null; this.joyAxis.x = 0; this.joyAxis.y = 0
        knob.style.transform = 'translate(0,0)'
      }
      joy.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation()
        this.joyActive = true; this.joyId = e.pointerId
        joy.setPointerCapture(e.pointerId)
        this.updateJoy(e, joy, knob)
      })
      joy.addEventListener('pointermove', (e) => {
        if (this.joyId !== e.pointerId) return
        e.preventDefault()
        this.updateJoy(e, joy, knob)
      })
      joy.addEventListener('pointerup', (e) => { if (this.joyId === e.pointerId) reset() })
      joy.addEventListener('pointercancel', reset)
    }

    // touch buttons
    document.querySelectorAll('[data-touch]').forEach(btn => {
      const action = btn.dataset.touch
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation()
        btn.classList.add('on')
        if (action === 'attack') this.attack = true
        else if (action === 'heavy') this.heavy = true
        else if (action === 'dodge') this.dodge = true
        else if (action === 'heal') this.heal = true
        else if (action === 'lock') this.lock = true
        else if (action === 'interact') this.interact = true
        else if (action === 'block') this.block = true
      })
      const up = (e) => {
        e.preventDefault()
        btn.classList.remove('on')
        if (action === 'block') this.block = false
      }
      btn.addEventListener('pointerup', up)
      btn.addEventListener('pointercancel', up)
      btn.addEventListener('pointerleave', (e) => { if (action === 'block' && e.buttons) up(e) })
    })
  }

  updateJoy(e, joy, knob) {
    const r = joy.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    let dx = e.clientX - cx, dy = e.clientY - cy
    const max = r.width * 0.34
    const len = Math.hypot(dx, dy)
    if (len > max) { dx = dx / len * max; dy = dy / len * max }
    knob.style.transform = `translate(${dx}px, ${dy}px)`
    this.joyAxis.x = dx / max
    this.joyAxis.y = -dy / max
  }

  update() {
    let x = 0, y = 0
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1
    this.kbAxis.x = x; this.kbAxis.y = y
    if (this.joyActive) { this.axis.x = this.joyAxis.x; this.axis.y = this.joyAxis.y }
    else { this.axis.x = x; this.axis.y = y }
    const l = Math.hypot(this.axis.x, this.axis.y)
    if (l > 1) { this.axis.x /= l; this.axis.y /= l }
    this.sprint = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')
  }

  endFrame() {
    this.attack = false
    this.heavy = false
    this.dodge = false
    this.heal = false
    this.lock = false
    this.interact = false
  }

  showMobileControls(show) {
    const el = document.getElementById('mobile-controls')
    if (!el) return
    el.classList.toggle('hidden', !show)
    document.body.classList.toggle('touch', show)
    this.mobileShown = show
  }
}
