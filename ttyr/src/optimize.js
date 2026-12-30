// Performance: merge static geometry into a few draw calls, and swap to cheap
// materials for low-end machines.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const CHUNK = 14;   // metres; merged meshes stay small enough to be frustum culled

// Meshes that are interactive, animated or referenced elsewhere must stay separate.
export function mergeStatic(scene, keep = new Set()) {
  scene.updateMatrixWorld(true);
  const buckets = new Map(), flat = new Map(), removed = [];
  for (const m of [...scene.children]) {
    if (!m.isMesh || m.userData.interact || m.userData.dynamic || m.children.length || keep.has(m) || !m.visible || m.isReflector) continue;
    const mats = [].concat(m.material);
    if (mats.some((x) => !x.isMeshStandardMaterial || x.transparent || x.emissive.getHex())) continue;
    const src = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    src.applyMatrix4(m.matrixWorld);
    const groups = Array.isArray(m.material) ? src.groups : [{ start: 0, count: src.attributes.position.count, materialIndex: 0 }];
    for (const g of groups) {
      let mat = mats[g.materialIndex] || mats[0];
      const part = new THREE.BufferGeometry();
      for (const name of ['position', 'normal', 'uv']) {
        const a = src.attributes[name];
        part.setAttribute(name, new THREE.BufferAttribute(a.array.slice(g.start * a.itemSize, (g.start + g.count) * a.itemSize), a.itemSize));
      }
      // untextured colours all share one vertex-coloured material
      if (!mat.map) {
        const col = new Float32Array(g.count * 3);
        for (let i = 0; i < g.count; i++) mat.color.toArray(col, i * 3);
        part.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const r = mat.roughness < 0.5 ? 0.35 : 0.85;
        if (!flat.has(r)) flat.set(r, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: r }));
        mat = flat.get(r);
      }
      const key = `${mat.uuid}|${Math.floor(m.position.x / CHUNK)}|${Math.floor(m.position.z / CHUNK)}|${m.position.y < -0.4 ? 0 : 1}|${m.castShadow ? 1 : 0}`;
      if (!buckets.has(key)) buckets.set(key, { mat, cast: m.castShadow, parts: [] });
      buckets.get(key).parts.push(part);
    }
    src.dispose();
    removed.push(m);
  }
  for (const m of removed) scene.remove(m);   // originals stay usable for ray tests
  for (const { mat, cast, parts } of buckets.values()) {
    const geo = mergeGeometries(parts, false);
    parts.forEach((p) => p.dispose());
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = cast; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
    scene.add(mesh);
  }
  return { before: removed.length, after: buckets.size };
}

// Potato mode: per-vertex friendly Lambert shading instead of physically based.
export function setMaterialTier(scene, potato) {
  const cache = new Map();
  const cheap = (m) => {
    if (!m.isMeshStandardMaterial) return m;
    if (!cache.has(m)) {
      const c = new THREE.MeshLambertMaterial({ color: m.color, map: m.map, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity, emissiveMap: m.emissiveMap, transparent: m.transparent, opacity: m.opacity, side: m.side, depthWrite: m.depthWrite, vertexColors: m.vertexColors });
      c.userData.full = m;
      cache.set(m, c);
    }
    return cache.get(m);
  };
  const full = (m) => m.userData.full || m;
  scene.traverse((o) => {
    if (!o.isMesh || o.isReflector) return;
    const f = potato ? cheap : full;
    o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material);
  });
}
