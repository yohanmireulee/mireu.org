// Project-page preview for Disposable by Design: the essay's five objects circling slowly.
// Hovering one pulls it apart a little; clicking it opens that object in the essay.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const ROOT = "disposablebydesign/";
const ITEMS = [
  { slug: "iphone", file: "iphone", name: "iPhone", size: 0.8 },
  { slug: "macbook", file: "macbook", name: "MacBook Air", size: 1.05 },
  { slug: "washer", file: "washer", name: "Front-load washer", size: 1.05 },
  { slug: "fridge", file: "fridge", name: "French-door refrigerator", size: 1.15 },
  { slug: "model-y", file: "model_y", name: "Tesla Model Y", size: 1.35 },
];
const RING = 3.1;
const TAU = Math.PI * 2;
const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);

export class DbdOrbit {
  constructor(host, { onOpen } = {}) {
    this.host = host;
    this.onOpen = onOpen;
    const renderer = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }));
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.1;
    host.appendChild(renderer.domElement);

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.env;
    pmrem.dispose();
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(3, 6, 4);
    this.scene.add(key);

    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    this.spin = 0;
    this.pitch = 0.42;
    this.pointer = new THREE.Vector2(-9, -9);
    this.tilt = new THREE.Vector2();
    this.ray = new THREE.Raycaster();
    this.clock = new THREE.Clock();
    this.items = [];
    this.hover = null;

    this.carousel = new THREE.Group();
    this.scene.add(this.carousel);

    this.label = document.createElement("p");
    this.label.className = "o-label";
    host.appendChild(this.label);

    this._resize = () => this.resize();
    addEventListener("resize", this._resize);
    this.ro = new ResizeObserver(this._resize);
    this.ro.observe(host);
    this.visible = true;
    this.io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), { threshold: 0.01 });
    this.io.observe(host);
    this._move = (e) => {
      const r = host.getBoundingClientRect();
      this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      this.mouse = [e.clientX - r.left, e.clientY - r.top];
    };
    this._leave = () => this.pointer.set(-9, -9);
    host.addEventListener("pointermove", this._move);
    host.addEventListener("pointerleave", this._leave);
    this._click = (e) => {
      if (e.target.closest("a, button")) return;
      if (e.pointerType !== "mouse") this._move(e), this.pick();
      this.onOpen?.(this.hover ? this.hover.slug : "");
    };
    host.addEventListener("click", this._click);
    this.resize();
  }

  async load(onProgress) {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const tex = new THREE.TextureLoader();
    let done = 0;
    await Promise.all(ITEMS.map(async (it, i) => {
      const gltf = await loader.loadAsync(`${ROOT}models/${it.file}.glb`);
      onProgress?.(++done / ITEMS.length);
      const root = gltf.scene;
      const parts = [];
      root.children.forEach((node) => {
        const e = node.userData.explode || [0, 0, 0];
        parts.push({ node, home: node.position.clone(), dir: new THREE.Vector3(e[0], e[2], -e[1]) });
      });
      // light the iPhone and MacBook screens with the same images the essay uses
      const screens = [];
      root.traverse((m) => { if (m.isMesh && m.material.name === "Screen") screens.push(m); });
      if (screens.length) {
        const map = await tex.loadAsync(`${ROOT}img/screen-${it.file}.webp`).catch(() => null);
        if (map) {
          map.colorSpace = THREE.SRGBColorSpace;
          screens.forEach((m) => {
            const g = m.geometry, pos = g.attributes.position;
            g.computeBoundingBox();
            const { min, max } = g.boundingBox, dy = max.y - min.y, dz = max.z - min.z;
            const uv = new Float32Array(pos.count * 2);
            for (let k = 0; k < pos.count; k++) {
              uv[k * 2] = (pos.getX(k) - min.x) / (max.x - min.x);
              uv[k * 2 + 1] = dy > dz ? (pos.getY(k) - min.y) / dy : (max.z - pos.getZ(k)) / dz;
            }
            g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
            Object.assign(m.material, { emissiveMap: map, roughness: 0.6, envMapIntensity: 0.05 });
            m.material.color.setRGB(0, 0, 0);
            m.material.emissive.setRGB(1, 1, 1);
            m.material.needsUpdate = true;
          });
        }
      }
      root.traverse((m) => { if (m.isMesh && /glass/i.test(m.material.name)) m.material.envMapIntensity = 0.3; });
      // scale every object to the same footprint, sitting on the ring
      const box = new THREE.Box3().setFromObject(root);
      const s = it.size / box.getSize(new THREE.Vector3()).length();
      const c = box.getCenter(new THREE.Vector3());
      const inner = new THREE.Group();
      root.position.set(-c.x, -c.y, -c.z);
      inner.add(root);
      inner.scale.setScalar(s * 2.2);
      const holder = new THREE.Group();
      holder.add(inner);
      const a = (i / ITEMS.length) * TAU;
      holder.position.set(Math.cos(a) * RING, 0, Math.sin(a) * RING);
      this.carousel.add(holder);
      this.items.push({ ...it, holder, inner, parts, ex: 0, lift: 0, turn: a * 1.7 });
    }));
    this.ready = true;
  }

  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    const vf = THREE.MathUtils.degToRad(this.camera.fov) / 2, hf = Math.atan(Math.tan(vf) * this.camera.aspect);
    this.dist = Math.max((RING + 1.7) / Math.tan(hf), (RING * Math.sin(this.pitch) + 2.0) / Math.tan(vf));
    this.camera.updateProjectionMatrix();
  }

  pick() {
    this.ray.setFromCamera(this.pointer, this.camera);
    let best = null, bd = Infinity;
    for (const it of this.items) {
      const hit = this.ray.intersectObject(it.holder, true)[0];
      if (hit && hit.distance < bd) { bd = hit.distance; best = it; }
    }
    if (best !== this.hover) {
      this.hover = best;
      this.host.style.cursor = best ? "pointer" : "";
      this.label.textContent = best ? best.name : "";
      this.label.classList.toggle("on", !!best);
      if (best) this.onHover?.();
    }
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
    // the ring slows to a stop while something is hovered
    this.speed = damp(this.speed ?? 0.12, this.hover ? 0 : 0.12, 4, dt);
    this.spin += dt * this.speed;
    this.carousel.rotation.y = this.spin;
    const t = this.pointer.x > -2 ? this.pointer : new THREE.Vector2();
    this.tilt.lerp(t, 0.04);
    const yaw = 0.5 + this.tilt.x * 0.1, pitch = this.pitch + this.tilt.y * 0.04;
    this.camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(this.dist);
    this.camera.lookAt(0, -0.15, 0);
    this.camera.updateMatrixWorld();
    if (this.pointer.x > -2) this.pick();
    else if (this.hover) { this.hover = null; this.label.classList.remove("on"); this.host.style.cursor = ""; }

    for (const it of this.items) {
      const on = it === this.hover;
      it.turn += dt * (on ? 0.15 : 0.35);
      it.inner.rotation.y = it.turn - this.spin;
      it.ex = damp(it.ex, on ? 0.75 : 0, 5, dt);
      it.lift = damp(it.lift, on ? 1 : 0, 6, dt);
      it.holder.position.y = it.lift * 0.25;
      for (const p of it.parts) p.node.position.copy(p.home).addScaledVector(p.dir, it.ex);
    }
    if (this.hover && this.mouse) this.label.style.transform = `translate(${this.mouse[0] + 16}px, ${this.mouse[1] - 8}px)`;
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    removeEventListener("resize", this._resize);
    this.ro.disconnect();
    this.io.disconnect();
    this.host.removeEventListener("pointermove", this._move);
    this.host.removeEventListener("pointerleave", this._leave);
    this.host.removeEventListener("click", this._click);
    this.scene.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) { o.material.map?.dispose(); o.material.emissiveMap?.dispose(); o.material.dispose(); }
    });
    this.env.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.label.remove();
  }
}
