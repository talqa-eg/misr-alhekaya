export async function mount(stage, pois, onPick) {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const W = () => stage.clientWidth, H = () => stage.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W(), H());
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'مجسم ثلاثي الأبعاد لمعبد فيلة، اسحب لتدوير المشهد');
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity .4s ease';
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xDCE9EA);
  scene.fog = new THREE.Fog(0xDCE9EA, 60, 130);
  const cam = new THREE.PerspectiveCamera(34, W() / H(), 0.1, 400);
  const target = new THREE.Vector3(0, 4.5, 0);
  let theta = -1.15, phi = 1.06, dist = 54;

  scene.add(new THREE.HemisphereLight(0xF3FAFA, 0xBFAE86, 1.5));
  scene.add(new THREE.AmbientLight(0xFFF3DC, 0.4));
  const sun = new THREE.DirectionalLight(0xFFF0CE, 1.1);
  sun.position.set(14, 22, 18); scene.add(sun);

  const water = new THREE.Mesh(new THREE.CircleGeometry(160, 48), new THREE.MeshStandardMaterial({ color: 0x2F7F8C, roughness: .45, metalness: .05 }));
  water.rotation.x = -Math.PI / 2; water.position.y = -0.4; scene.add(water);

  const sandMat = new THREE.MeshStandardMaterial({ color: 0xE0CFA8, roughness: 1 });
  const stone = new THREE.MeshStandardMaterial({ color: 0xE7D9BC, roughness: .95, flatShading: true });
  const stone2 = new THREE.MeshStandardMaterial({ color: 0xD8C7A4, roughness: .95, flatShading: true });

  const island = new THREE.Mesh(new THREE.CylinderGeometry(26, 28, 2, 40), sandMat);
  island.position.y = 0.6; scene.add(island);

  const pylon = new THREE.Group();
  const tower = new THREE.BoxGeometry(5.4, 12, 4.2);
  const l = new THREE.Mesh(tower, stone); l.position.set(-4.4, 6, 0);
  const r = new THREE.Mesh(tower, stone); r.position.set(4.4, 6, 0);
  const gate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 9, 3.6), stone2); gate.position.set(0, 4.5, 0);
  pylon.add(l, r, gate); pylon.position.set(0, 1.6, -6); scene.add(pylon);

  const cols = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 7.5, 8), stone2);
    c.position.set(-6 + (i % 4) * 4, 3.75, -1 + Math.floor(i / 4) * 3.4);
    cols.add(c);
  }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.7, 4.4), stone);
  roof.position.set(0, 7.7, 0.7); cols.add(roof);
  cols.position.set(0, 1.6, 2); scene.add(cols);

  const kiosk = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 5, 8), stone);
    c.position.set(i < 2 ? -2.4 : 2.4, 2.5, i % 2 === 0 ? -1.6 : 1.6);
    kiosk.add(c);
  }
  const cap = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.6, 4.4), stone2);
  cap.position.set(0, 5.3, 0); kiosk.add(cap);
  kiosk.position.set(7, 1.6, 5); scene.add(kiosk);

  const labels = pois.map(p => {
    const node = document.createElement('button');
    node.className = 'stage3d__label poi';
    node.type = 'button';
    node.style.zIndex = '3';
    node.textContent = (document.documentElement.dataset.lang === 'en' ? p.short.en : p.short.ar) || p.short.ar;
    node.addEventListener('click', () => onPick(p.id));
    stage.appendChild(node);
    return { ...p, node, v: new THREE.Vector3().fromArray(p.p) };
  });

  const resize = () => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); };
  addEventListener('resize', resize);

  let drag = false, lx = 0, ly = 0;
  renderer.domElement.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; });
  addEventListener('pointerup', () => { drag = false; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    theta -= (e.clientX - lx) * 0.007;
    phi = Math.min(1.35, Math.max(0.75, phi - (e.clientY - ly) * 0.004));
    lx = e.clientX; ly = e.clientY;
  }, { passive: true });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame() {
    if (!drag && !reduced) theta += 0.0011;
    cam.position.set(
      target.x + dist * Math.sin(phi) * Math.cos(theta),
      target.y + dist * Math.cos(phi),
      target.z + dist * Math.sin(phi) * Math.sin(theta));
    cam.lookAt(target);
    labels.forEach(l => {
      const v = l.v.clone().project(cam);
      l.node.style.opacity = v.z < 1 ? '1' : '0';
      l.node.style.left = ((v.x * .5 + .5) * W()) + 'px';
      l.node.style.top = ((-v.y * .5 + .5) * H()) + 'px';
    });
    renderer.render(scene, cam);
    if (!stage.dataset.frames) {
      stage.dataset.frames = '1';
      renderer.domElement.style.opacity = '1';
      const fb = stage.querySelector('.stage3d__fallback'); if (fb) fb.remove();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
