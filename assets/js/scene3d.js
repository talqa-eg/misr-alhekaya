/* مشهد الهضبة: بايْراميدات منخفضة التفاصيل، تدوير بالإصبع/الماوس، مع تسميات HTML */
export async function mount(stage) {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const w = stage.clientWidth, h = stage.clientHeight;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  } catch (e) { throw e; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(w, h);
  renderer.domElement.setAttribute('aria-label', 'مجسم ثلاثي الأبعاد لهضبة الجيزة، اسحب لتدوير المشهد');
  renderer.domElement.setAttribute('role', 'img');
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xE9D9B8);
  scene.fog = new THREE.Fog(0xE9D9B8, 55, 110);

  const cam = new THREE.PerspectiveCamera(34, w / h, 0.1, 200);
  const target = new THREE.Vector3(0.5, 1.8, -1.0);
  let theta = -1.15, phi = 1.05, dist = 46;

  const hemi = new THREE.HemisphereLight(0xFFF3D6, 0xC9B48C, 1.6);
  scene.add(new THREE.AmbientLight(0xFFEAC4, 0.45));
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xFFE7BC, 1.25);
  sun.position.set(8, 18, 16);
  scene.add(sun);

  const sandMat = new THREE.MeshStandardMaterial({ color: 0xD9C39B, roughness: 1, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48), sandMat);
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xDCC9A2, roughness: .95, flatShading: true });
  const capMat = new THREE.MeshStandardMaterial({ color: 0xF3EAD4, roughness: .9, flatShading: true });

  function pyramid(x, z, base, height, cap) {
    const g = new THREE.ConeGeometry(base / Math.SQRT2, height, 4, 1);
    const m = new THREE.Mesh(g, stoneMat);
    m.position.set(x, height / 2, z);
    m.rotation.y = Math.PI / 4;
    scene.add(m);
    if (cap) {
      const ch = height * 0.13;
      const c = new THREE.Mesh(new THREE.ConeGeometry((base / Math.SQRT2) * 0.13, ch, 4, 1), capMat);
      c.position.set(x, height - ch / 2, z);
      c.rotation.y = Math.PI / 4;
      scene.add(c);
    }
    return m;
  }
  pyramid(-7, -1, 7.6, 5.6, false);
  pyramid(2.6, -5.2, 6.6, 5.0, true);
  pyramid(10.4, -8.2, 3.4, 2.4, false);

  // sphinx block (simplified silhouette)
  const sph = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.1, 1.4), stoneMat);
  body.position.y = .55;
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 1.1), stoneMat);
  head.position.set(1.35, 1.5, 0);
  sph.add(body, head);
  sph.position.set(-4.2, 0, 6.6);
  sph.rotation.y = -0.5;
  scene.add(sph);

  const labels = [
    { p: new THREE.Vector3(-7, 6.2, -1), ar: 'الهرم الأكبر', en: 'Great Pyramid' },
    { p: new THREE.Vector3(2.6, 5.6, -5.2), ar: 'هرم خفرع', en: 'Khafre' },
    { p: new THREE.Vector3(-3.6, 2.8, 6.6), ar: 'أبو الهول', en: 'Sphinx' }
  ].map(l => {
    const el = document.createElement('div');
    el.className = 'stage3d__label';
    el.textContent = (document.documentElement.dataset.lang === 'en' ? l.en : l.ar);
    stage.appendChild(el);
    return { ...l, el };
  });

  function resize() {
    const W = stage.clientWidth, H = stage.clientHeight;
    renderer.setSize(W, H);
    cam.aspect = W / H; cam.updateProjectionMatrix();
  }
  addEventListener('resize', resize);

  let drag = false, lx = 0, ly = 0;
  const down = e => { drag = true; lx = e.clientX; ly = e.clientY; renderer.domElement.setPointerCapture?.(e.pointerId); };
  const move = e => {
    if (!drag) return;
    theta -= (e.clientX - lx) * 0.007;
    phi = Math.min(1.38, Math.max(0.72, phi - (e.clientY - ly) * 0.004));
    lx = e.clientX; ly = e.clientY;
  };
  const up = () => { drag = false; };
  renderer.domElement.addEventListener('pointerdown', down);
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerup', up);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t0 = performance.now();
  function frame(t) {
    const el = (t - t0) / 1000;
    if (!drag && !reduced) theta += 0.0012;
    cam.position.set(
      target.x + dist * Math.sin(phi) * Math.cos(theta),
      target.y + dist * Math.cos(phi),
      target.z + dist * Math.sin(phi) * Math.sin(theta)
    );
    cam.lookAt(target);
    labels.forEach(l => {
      const v = l.p.clone().project(cam);
      const vis = v.z < 1;
      l.el.style.opacity = vis ? '1' : '0';
      l.el.style.left = ((v.x * 0.5 + 0.5) * stage.clientWidth) + 'px';
      l.el.style.top = ((-v.y * 0.5 + 0.5) * stage.clientHeight) + 'px';
    });
    renderer.render(scene, cam);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  const hint = document.createElement('div');
  hint.className = 'stage3d__hint';
  hint.textContent = document.documentElement.dataset.lang === 'en' ? 'Drag to walk around the plateau' : 'اسحب بإصبعك تلف حوالين الهضبة';
  stage.appendChild(hint);
}
