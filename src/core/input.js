const KEYMAP = {
  KeyW: 'forward', ArrowUp: 'forward',
  KeyS: 'back', ArrowDown: 'back',
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
  ShiftLeft: 'sprint', ShiftRight: 'sprint',
  Space: 'dodge',
  KeyE: 'interact',
  KeyF: 'heavy',
  KeyQ: 'lock',
  KeyR: 'flask',
  KeyV: 'special',
  KeyM: 'mute',
  Escape: 'pause',
  Tab: 'lock',
  Digit1: 'weapon1',
  Digit2: 'weapon2',
  Digit3: 'weapon3',
};

const ACTION_KEYS = new Set(['dodge', 'interact', 'heavy', 'lock', 'flask', 'special', 'mute', 'pause', 'weapon1', 'weapon2', 'weapon3']);

export class InputManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.held = new Set();
    this.edges = new Set();
    this.look = { x: 0, y: 0 };
    this.wheel = 0;
    this.mouseLeft = false;
    this.mouseRight = false;
    this.touch = matchMedia('(pointer: coarse)').matches;
    this.stick = { x: 0, y: 0, active: false };
    this.pointerLocked = false;
    this.enabled = true;
    this.onEscape = null;
    this.onMouseDown = null;
    this._bindKeyboard();
    this._bindMouse();
    if (this.touch) this._bindTouch();
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (e.target.matches('input, textarea')) return;
      const action = KEYMAP[e.code];
      if (!action) return;
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) {
        this.edges.add(action);
        this.held.add(action);
      }
      this.keys.add(e.code);
      if (e.code === 'Escape' && this.onEscape) this.onEscape();
    });
    window.addEventListener('keyup', (e) => {
      const action = KEYMAP[e.code];
      if (action) this.held.delete(action);
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => { this.keys.clear(); this.held.clear(); this.mouseLeft = this.mouseRight = false; });
  }

  _bindMouse() {
    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) { this.mouseLeft = true; this.held.add('light'); this.edges.add('light'); this.onMouseDown?.(); }
      if (e.button === 2) { this.mouseRight = true; this.held.add('block'); this.edges.add('block'); }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) { this.mouseLeft = false; this.held.delete('light'); }
      if (e.button === 2) { this.mouseRight = false; this.held.delete('block'); }
    });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (this.pointerLocked) {
        this.look.x += e.movementX;
        this.look.y += e.movementY;
      }
    });
    window.addEventListener('wheel', (e) => {
      if (this.pointerLocked) this.wheel += Math.sign(e.deltaY);
    }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.canvas;
    });
  }

  _bindTouch() {
    const stickZone = document.getElementById('stick-zone');
    const base = document.getElementById('stick-base');
    const knob = document.getElementById('stick-knob');
    const lookZone = document.getElementById('touch-look');
    let stickId = null, lookId = null, lookLast = null;
    const setStick = (e) => {
      const r = base.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = (e.clientX - cx) / (r.width / 2);
      let dy = (e.clientY - cy) / (r.height / 2);
      const len = Math.hypot(dx, dy);
      if (len > 1) { dx /= len; dy /= len; }
      this.stick.x = dx; this.stick.y = dy; this.stick.active = true;
      knob.style.transform = `translate(${dx * r.width * 0.32}px, ${dy * r.height * 0.32}px)`;
    };
    stickZone.addEventListener('pointerdown', (e) => {
      stickId = e.pointerId; stickZone.setPointerCapture(e.pointerId); setStick(e);
    });
    stickZone.addEventListener('pointermove', (e) => { if (e.pointerId === stickId) setStick(e); });
    const endStick = (e) => {
      if (e.pointerId !== stickId) return;
      stickId = null; this.stick.active = false; this.stick.x = this.stick.y = 0;
      knob.style.transform = 'translate(0,0)';
    };
    stickZone.addEventListener('pointerup', endStick);
    stickZone.addEventListener('pointercancel', endStick);
    lookZone.addEventListener('pointerdown', (e) => {
      lookId = e.pointerId; lookLast = { x: e.clientX, y: e.clientY }; lookZone.setPointerCapture(e.pointerId);
    });
    lookZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lookId || !lookLast) return;
      this.look.x += (e.clientX - lookLast.x) * 1.5;
      this.look.y += (e.clientY - lookLast.y) * 1.5;
      lookLast = { x: e.clientX, y: e.clientY };
    });
    const endLook = (e) => { if (e.pointerId === lookId) { lookId = null; lookLast = null; } };
    lookZone.addEventListener('pointerup', endLook);
    lookZone.addEventListener('pointercancel', endLook);

    document.querySelectorAll('#touch-buttons .tbtn').forEach((btn) => {
      const action = btn.dataset.action;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        btn.classList.add('on');
        this.edges.add(action);
        this.held.add(action);
        if (action === 'light') { this.held.add('light'); }
      });
      const up = (e) => {
        e.preventDefault();
        btn.classList.remove('on');
        this.held.delete(action);
        if (action === 'light') this.held.delete('light');
      };
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    });
  }

  press(action) { this.edges.add(action); this.held.add(action); }
  release(action) { this.held.delete(action); }

  consume(action) {
    if (!this.edges.has(action)) return false;
    this.edges.delete(action);
    return true;
  }

  isHeld(action) { return this.held.has(action) || this.keys.has(action); }

  getMove() {
    let x = 0, z = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) z += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) z -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.stick.active) { x += this.stick.x; z += -this.stick.y; }
    const len = Math.hypot(x, z);
    if (len > 1) { x /= len; z /= len; }
    return { x, z };
  }

  consumeLook() {
    const look = { x: this.look.x, y: this.look.y };
    this.look.x = this.look.y = 0;
    return look;
  }

  consumeWheel() { const w = this.wheel; this.wheel = 0; return w; }

  endFrame() {
    this.edges.clear();
    this.look.x = this.look.y = 0;
  }

  requestLock() {
    if (!this.touch && this.canvas.requestPointerLock) {
      try { this.canvas.requestPointerLock(); } catch {}
    }
  }

  exitLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }
}
