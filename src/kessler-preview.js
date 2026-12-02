import * as THREE from "three";
import { Line2 } from "three/addons/lines/Line2.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineGeometry } from "three/addons/lines/LineGeometry.js";

const A = "kessler/assets/";
const U = 1 / 100;
const BOOST = 2.1;
const RINGS = [4, 6.5, 9.5];
const OUTER = 12.5;
const CYAN = 0x3de1ff;
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

const ART = {
  earth: ["Earth", 552, 552], ship: ["Spaceship", 81, 160], iss: ["ISS", 260, 163],
  gps: ["Satellite_GPS", 179, 86], comms: ["Satellite_Comms", 176, 105],
  shard: ["Debris_Shard", 64, 67], panel: ["Debris_Solar_Panel", 98, 93], hull: ["Debris_Hull_Fragment", 97, 79],
  booster: ["Debris_Rocket_Booster", 38, 95], medium: ["Debris_Cluster_Medium", 129, 135],
  large: ["Debris_Cluster_Large", 193, 162], huge: ["Debris_Cluster_Huge", 247, 224],
  battery: ["PowerUp_Battery_Refill", 83, 83], repair: ["PowerUp_Hull_Repair", 83, 83],
};
const VALUE = { shard: 100, panel: 100, hull: 100, booster: 100, medium: 300, large: 600, huge: 1000 };
const SMALL = ["shard", "panel", "hull", "booster"];

const omega = (r) => 0.32 * Math.pow(4 / r, 1.5);

export class KesslerPreview {
  constructor(host, { onPlay } = {}) {
    this.host = host;
    this.onPlay = onPlay;
    const renderer = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }));
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);
    this.yaw = -0.6;
    this.pitch = 0.6;
    this.pointer = new THREE.Vector2();
    this.tilt = new THREE.Vector2();
    this.clock = new THREE.Clock();
    this.lines = [];
    this.loader = new THREE.TextureLoader();
    this.tex = {};

    this.makeRings();

    this._resize = () => this.resize();
    addEventListener("resize", this._resize);
    this.ro = new ResizeObserver(this._resize);
    this.ro.observe(host);
    this.visible = true;
    this.io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), { threshold: 0.01 });
    this.io.observe(host);
    this._move = (e) => {
      const r = host.getBoundingClientRect();
      this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    host.addEventListener("pointermove", this._move);
    this._click = (e) => { if (!e.target.closest("a, button")) this.onPlay?.(); };
    host.addEventListener("click", this._click);
    this.resize();
  }

  texture(key) {
    if (!this.tex[key]) {
      const t = this.loader.load(A + ART[key][0] + ".png");
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      this.tex[key] = t;
    }
    return this.tex[key];
  }

  sprite(key) {
    const [, w, h] = ART[key];
    const mat = new THREE.SpriteMaterial({ map: this.texture(key), transparent: true, depthWrite: false });
    const s = new THREE.Sprite(mat);
    s.userData.size = [(w / 2) * U * BOOST, (h / 2) * U * BOOST];
    s.scale.set(...s.userData.size, 1);
    this.scene.add(s);
    return s;
  }

  dashed(points, color, width, dash, gap, opacity = 1) {
    const g = new LineGeometry();
    g.setPositions(points.flatMap((p) => [p.x, p.y, p.z]));
    const m = new LineMaterial({ color, linewidth: width, dashed: true, dashSize: dash, gapSize: gap, transparent: opacity < 1, opacity });
    const l = new Line2(g, m);
    l.computeLineDistances();
    this.scene.add(l);
    this.lines.push(m);
    return l;
  }

  makeRings() {
    const circle = (r) => Array.from({ length: 241 }, (_, i) => new THREE.Vector3(Math.cos((i / 240) * TAU) * r, 0, Math.sin((i / 240) * TAU) * r));
    for (const r of RINGS) this.dashed(circle(r), 0x3a4a8a, 1.6, 0.08, 0.26, 0.9);
    this.dashed(circle(OUTER), 0xe4572e, 2.4, 0.3, 0.3, 0.75);
  }

  async load() {
    try {
      const f = new FontFace("Jost Kessler", `url(${A}Jost-ExtraBold.ttf)`);
      document.fonts.add(await f.load());
    } catch {}
    this.earth = this.sprite("earth");
    this.earth.material.depthWrite = true;
    this.earth.material.alphaTest = 0.5;
    this.objects = [];
    const add = (type, r, a) => {
      const s = this.sprite(type);
      const o = { type, s, r, a, spin: rand(0, TAU), spinSpeed: type in VALUE ? rand(-0.6, 0.6) : 0, alive: 1, fade: 1, respawn: 0 };
      this.objects.push(o);
      return o;
    };
    this.iss = add("iss", RINGS[1], 0.5);
    for (let i = 0; i < 3; i++) add(pick(["gps", "comms"]), RINGS[2] + rand(-0.4, 0.4), rand(0, TAU));
    for (let i = 0; i < 2; i++) add(pick(["gps", "comms"]), RINGS[0] + rand(-0.3, 0.3), rand(0, TAU));
    const debris = ["huge", "large", "large", "medium", "medium", "medium", ...Array(14).fill(0).map(() => pick(SMALL))];
    for (const t of debris) add(t, this.debrisRadius(), rand(0, TAU));
    add("battery", rand(7.5, 8.5), rand(0, TAU));
    add("repair", rand(4.6, 5.4), rand(0, TAU));

    this.ship = this.sprite("ship");
    this.ship.userData.a = 2.2;
    this.ship.userData.r = 5.3;
    this.flame = this.makeFlame();
    this.beam = this.makeBeam();
    this.sparks = [];
    this.pops = [];
    this.fireTimer = 1.2;
    this.target = null;
    this.ready = true;
  }

  debrisRadius() {
    return Math.random() < 0.5 ? rand(3.3, 5.4) : rand(7.6, 11.6);
  }

  makeFlame() {
    const c = document.createElement("canvas");
    c.width = 64; c.height = 128;
    const g = c.getContext("2d");
    const drop = (hw, len, col) => {
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(32 - hw * 0.8, 0);
      g.bezierCurveTo(32 - hw * 1.25, len * 0.35, 32 - hw * 0.5, len * 0.75, 32, len);
      g.bezierCurveTo(32 + hw * 0.5, len * 0.75, 32 + hw * 1.25, len * 0.35, 32 + hw * 0.8, 0);
      g.fill();
    };
    drop(17, 124, "rgb(255,138,31)");
    drop(12, 90, "rgb(255,194,61)");
    drop(6.6, 56, "rgb(255,244,194)");
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    s.center.set(0.5, 1);
    this.scene.add(s);
    return s;
  }

  makeBeam() {
    const mk = (w, color, opacity) => {
      const g = new LineGeometry();
      g.setPositions([0, 0, 0, 0, 0, 0]);
      const m = new LineMaterial({ color, linewidth: w, transparent: true, opacity, depthWrite: false });
      const l = new Line2(g, m);
      l.visible = false;
      l.renderOrder = 5;
      this.scene.add(l);
      this.lines.push(m);
      return l;
    };
    return [mk(11, CYAN, 0.28), mk(5, CYAN, 1), mk(2, 0xffffff, 1)];
  }

  popup(text, at) {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 64;
    const g = c.getContext("2d");
    g.font = '44px "Jost Kessler", sans-serif';
    g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = 9; g.strokeStyle = "rgb(11,16,38)"; g.lineJoin = "round";
    g.strokeText(text, 128, 34);
    g.fillStyle = "rgb(91,227,125)";
    g.fillText(text, 128, 34);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false }));
    s.scale.set(1.6, 0.4, 1);
    s.position.copy(at);
    s.renderOrder = 10;
    this.scene.add(s);
    this.pops.push({ s, life: 1 });
  }

  burst(at) {
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ color: Math.random() < 0.5 ? CYAN : 0xffffff, transparent: true, depthWrite: false }));
      s.scale.setScalar(rand(0.05, 0.12));
      s.position.copy(at);
      this.scene.add(s);
      this.sparks.push({ s, v: new THREE.Vector3().randomDirection().multiplyScalar(rand(0.8, 2.2)), life: 1 });
    }
  }

  screenAngle(p, dir) {
    const a = p.clone().project(this.camera), b = p.clone().add(dir).project(this.camera);
    return Math.atan2((b.y - a.y) / this.aspectFix, b.x - a.x);
  }

  orbitPos(r, a, out = new THREE.Vector3()) { return out.set(Math.cos(a) * r, 0, Math.sin(a) * r); }

  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.aspectFix = w / h;

    const vf = THREE.MathUtils.degToRad(this.camera.fov) / 2, hf = Math.atan(Math.tan(vf) * this.camera.aspect);

    const fit = this.camera.aspect < 0.9 ? OUTER * 0.84 : OUTER + 0.6;
    this.dist = Math.max(fit / Math.tan(hf), (OUTER * Math.sin(this.pitch) + 2.4) / Math.tan(vf));
    this.camera.updateProjectionMatrix();
    for (const m of this.lines) m.resolution.set(w, h);
  }

  start() {
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      const dt = Math.min(this.clock.getDelta(), 0.05);
      if (!this.visible || !this.ready || document.hidden) return;
      this.update(dt);
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  update(dt) {
    const t = this.clock.elapsedTime;

    this.yaw += dt * 0.07;
    this.tilt.lerp(this.pointer, 0.04);
    const yaw = this.yaw + this.tilt.x * 0.12, pitch = this.pitch + this.tilt.y * 0.05;
    this.camera.position.set(Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch), Math.sin(yaw) * Math.cos(pitch)).multiplyScalar(this.dist);
    this.camera.lookAt(0, -0.2, 0);
    this.camera.updateMatrixWorld();

    const tangent = new THREE.Vector3();
    for (const o of this.objects) {
      o.a += omega(o.r) * dt;
      this.orbitPos(o.r, o.a, o.s.position);
      if (o.respawn > 0) {
        o.respawn -= dt;
        if (o.respawn <= 0) { o.r = this.debrisRadius(); o.a = rand(0, TAU); o.alive = 1; o.fade = 0; }
      }
      if (o.alive) o.fade = Math.min(1, o.fade + dt * 0.8);
      const shrink = o.alive ? o.fade : Math.max(0, o.s.material.opacity - dt * 3);
      o.s.material.opacity = o.alive ? o.fade : shrink;
      o.s.visible = o.s.material.opacity > 0.01;
      if (o.type in VALUE) { o.spin += o.spinSpeed * dt; o.s.material.rotation = o.spin; }
      else if (o.type !== "battery" && o.type !== "repair") {
        tangent.set(-Math.sin(o.a), 0, Math.cos(o.a));
        o.s.material.rotation = this.screenAngle(o.s.position, tangent);
      }
    }

    const sd = this.ship.userData;
    sd.a += omega(sd.r) * 1.35 * dt;
    sd.r = 5.3 + Math.sin(t * 0.23) * 0.9;
    this.orbitPos(sd.r, sd.a, this.ship.position);
    tangent.set(-Math.sin(sd.a), 0, Math.cos(sd.a));
    const shipPos = this.ship.position;
    this.fireTimer -= dt;
    if (!this.target && this.fireTimer <= 0) {
      let best = null, bd = 4.2;
      for (const o of this.objects) {
        if (!(o.type in VALUE) || !o.alive || o.fade < 1) continue;
        const d = o.s.position.distanceTo(shipPos);
        if (d < bd) { bd = d; best = o; }
      }
      if (best) { this.target = best; this.burn = 0.5 + VALUE[best.type] / 1000; }
      else this.fireTimer = 0.4;
    }
    let aimDir = tangent;
    const tgt = this.target && this.target.alive ? this.target : null;
    const firing = !!tgt;
    if (firing) {
      aimDir = tgt.s.position.clone().sub(shipPos).normalize();
      this.burn -= dt;
      if (this.burn <= 0) {
        const o = this.target;
        o.alive = 0;
        o.respawn = rand(3.5, 6);
        this.burst(o.s.position);
        this.popup("+$" + VALUE[o.type], o.s.position.clone().add(new THREE.Vector3(0, 0.5, 0)));
        this.target = null;
        this.fireTimer = rand(1.1, 2.2);
      }
    }
    const ang = this.screenAngle(shipPos, aimDir) - Math.PI / 2;
    this.ship.material.rotation = ang;

    const thrust = firing ? 0 : 0.55 + Math.sin(t * 17) * 0.08;
    this.flame.material.rotation = ang;
    this.flame.material.opacity = thrust ? 1 : 0;
    const back = aimDir.clone().multiplyScalar(-this.ship.userData.size[1] * 0.42);
    this.flame.position.copy(shipPos).add(back);
    this.flame.scale.set(0.26, 0.85 * thrust, 1);
    for (const l of this.beam) l.visible = !!firing;
    if (firing) {
      const nose = shipPos.clone().add(aimDir.clone().multiplyScalar(this.ship.userData.size[1] * 0.45));
      const end = tgt.s.position;
      for (const l of this.beam) l.geometry.setPositions([nose.x, nose.y, nose.z, end.x, end.y, end.z]);
      this.beam[0].material.linewidth = 11 + Math.sin(t * 40) * 2;
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const p = this.sparks[i];
      p.life -= dt * 1.6;
      p.s.position.addScaledVector(p.v, dt);
      p.s.material.opacity = Math.max(0, p.life);
      if (p.life <= 0) { this.scene.remove(p.s); p.s.material.dispose(); this.sparks.splice(i, 1); }
    }
    for (let i = this.pops.length - 1; i >= 0; i--) {
      const p = this.pops[i];
      p.life -= dt * 0.9;
      p.s.position.y += dt * 0.45;
      p.s.material.opacity = Math.min(1, p.life * 2);
      if (p.life <= 0) { this.scene.remove(p.s); p.s.material.map.dispose(); p.s.material.dispose(); this.pops.splice(i, 1); }
    }
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    removeEventListener("resize", this._resize);
    this.ro.disconnect();
    this.io.disconnect();
    this.host.removeEventListener("pointermove", this._move);
    this.host.removeEventListener("click", this._click);
    this.scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
    for (const t of Object.values(this.tex)) t.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
