import * as THREE from 'three';

const frag = /* glsl */`
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 moonColor;
uniform vec3 cloudColor;
uniform vec3 moonDir;
uniform float time;
uniform float starAmount;
uniform float cloudAmount;
varying vec3 vDir;

float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  float a = hash21(i), b = hash21(i+vec2(1.,0.)), c = hash21(i+vec2(0.,1.)), d = hash21(i+vec2(1.,1.));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main(){
  vec3 d = normalize(vDir);
  float h = clamp(d.y*1.4+0.12, 0.0, 1.0);
  vec3 col = mix(horizonColor, topColor, pow(h, 0.7));
  // low horizon glow
  col += horizonColor * 0.28 * exp(-max(d.y,0.0)*7.0);

  // stars
  if(d.y > 0.02){
    vec2 sp = d.xz / (d.y + 0.35) * 1.8;
    vec2 cell = floor(sp*38.0);
    float r = hash21(cell);
    float star = smoothstep(0.995, 1.0, r) * (0.4 + 0.6*hash21(cell+3.1));
    float tw = 0.6 + 0.4*sin(time*1.7 + r*30.0);
    col += vec3(0.72,0.78,0.95) * star * tw * starAmount * smoothstep(0.02,0.3,d.y);
  }

  // moon
  float md = max(dot(d, normalize(moonDir)), 0.0);
  float disc = smoothstep(0.9992, 0.9996, md);
  float halo = pow(md, 42.0)*0.55 + pow(md, 8.0)*0.08;
  col += moonColor * (disc*1.4 + halo);
  float crater = fbm(d.xy*180.0)*0.25;
  col -= moonColor * disc * crater;

  // clouds
  if(d.y > 0.0){
    vec2 cp = d.xz / (d.y + 0.22);
    float c = fbm(cp*1.4 + vec2(time*0.006, time*0.002));
    c = smoothstep(0.48, 0.82, c);
    float c2 = fbm(cp*3.1 + vec2(-time*0.01, time*0.004));
    c = max(c, smoothstep(0.6, 0.9, c2)*0.55);
    float moonGlow = pow(md, 4.0);
    vec3 cc = cloudColor + moonColor*moonGlow*0.35;
    col = mix(col, cc, c * cloudAmount * smoothstep(0.0, 0.16, d.y));
  }

  // horizon fog band
  float band = exp(-abs(d.y)*9.0);
  col = mix(col, horizonColor, band*0.35);
  gl_FragColor = vec4(col, 1.0);
}
`;

const vert = /* glsl */`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w; // far
}
`;

export class Sky {
  constructor(scene) {
    this.uniforms = {
      topColor: { value: new THREE.Color('#0a0b12') },
      horizonColor: { value: new THREE.Color('#3a3f42') },
      moonColor: { value: new THREE.Color('#c8dce6') },
      cloudColor: { value: new THREE.Color('#23242b') },
      moonDir: { value: new THREE.Vector3(-0.5, 0.4, -0.7).normalize() },
      time: { value: 0 },
      starAmount: { value: 1.0 },
      cloudAmount: { value: 0.85 },
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: vert, fragmentShader: frag,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(650, 40, 24), this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -10;
    scene.add(this.mesh);
    this.scene = scene;
  }

  set(palette = {}) {
    const u = this.uniforms;
    if (palette.top) u.topColor.value.set(palette.top);
    if (palette.bottom) u.horizonColor.value.set(palette.bottom);
    if (palette.moon) u.moonColor.value.set(palette.moon);
    u.cloudColor.value.copy(u.horizonColor.value).multiplyScalar(0.55);
    u.starAmount.value = palette.starAmount ?? 1;
    u.cloudAmount.value = palette.cloudAmount ?? 0.85;
    if (palette.moonDir) u.moonDir.value.set(...palette.moonDir).normalize();
    if (palette.fogDensity !== undefined) {
      if (!this.scene.fog) this.scene.fog = new THREE.FogExp2(palette.bottom || '#222222', palette.fogDensity);
      else { this.scene.fog.color.set(palette.bottom || '#222222'); this.scene.fog.density = palette.fogDensity; }
    }
  }

  update(dt, camera) {
    this.uniforms.time.value += dt;
    this.mesh.position.copy(camera.position);
  }
}
