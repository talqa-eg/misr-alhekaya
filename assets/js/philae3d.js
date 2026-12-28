/* مشهد فيلة: جزيرة ومعبد بمواد وإضاءة، تدوير بالإصبع/الماوس، مع تسميات HTML للنقاط */
export async function mount(stage, pois, onPick) {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const W = () => stage.clientWidth, H = () => stage.clientHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(W(), H());
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'مجسم ثلاثي الأبعاد لمعبد فيلة، اسحب لتدوير المشهد');
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity .35s ease';
  stage.appendChild(renderer.domElement);

  /* ---------- خامات مرسومة على كانفس (خفيفة، من غير صور) ---------- */
  function canvasTex(w, h, draw, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (repeat) t.repeat.set(repeat[0], repeat[1]);
    t.anisotropy = 2;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const grain = (ctx, w, h, n, alpha) => {
    for (let i = 0; i < n; i++) {
      const v = Math.random();
      ctx.fillStyle = 'rgba(' + (v > .5 ? '255,255,255,' : '90,70,40,') + (alpha * Math.random()).toFixed(3) + ')';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  };
  const stoneTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#E6D7B6'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      ctx.fillStyle = 'rgba(120,100,64,.18)'; ctx.fillRect(0, y, w, 2);
      const off = (y / 32) % 2 ? 32 : 0;
      for (let x = off; x < w; x += 64) { ctx.fillStyle = 'rgba(120,100,64,.14)'; ctx.fillRect(x, y, 2, 32); }
      ctx.fillStyle = 'rgba(255,250,235,.22)'; ctx.fillRect(0, y + 2, w, 2);
    }
    grain(ctx, w, h, 2600, .10);
  }, [3.4, 3.4]);

  const sandTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#DCC79C'; ctx.fillRect(0, 0, w, h);
    grain(ctx, w, h, 2400, .10);
    for (let i = 0; i < 12; i++) {
      ctx.strokeStyle = 'rgba(160,135,92,.06)'; ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath(); ctx.moveTo(0, Math.random() * h);
      ctx.bezierCurveTo(w * .3, Math.random() * h, w * .7, Math.random() * h, w, Math.random() * h);
      ctx.stroke();
    }
  }, [4, 4]);

  const waterTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#2C7A89'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const y = Math.random() * h;
      ctx.strokeStyle = 'rgba(255,255,255,' + (.03 + Math.random() * .07).toFixed(3) + ')';
      ctx.lineWidth = 1 + Math.random() * 1.6;
      ctx.beginPath(); ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * .25, y + (Math.random() - .5) * 10, w * .6, y + (Math.random() - .5) * 10, w, y + (Math.random() - .5) * 6);
      ctx.stroke();
    }
  }, [30, 30]);

  const skyTex = canvasTex(8, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4E97B4'); g.addColorStop(.5, '#9FCAD6'); g.addColorStop(1, '#EAF0E4');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });

  const shadowTex = canvasTex(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(70,55,30,.42)'); g.addColorStop(1, 'rgba(70,55,30,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });

  /* ---------- المشهد ---------- */
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xBBD5D6, 150, 340);

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(420, 24, 16),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
  );
  scene.add(sky);

  const cam = new THREE.PerspectiveCamera(34, W() / H(), 0.5, 900);
  const target = new THREE.Vector3(-1, 9, -2);
  const aspect0 = W() / H();
  let theta = 1.20, phi = 1.25, dist = aspect0 < 1.5 ? 66 : 88;

  scene.add(new THREE.HemisphereLight(0xCFE8EC, 0xC2A87E, 1.05));
  scene.add(new THREE.AmbientLight(0xFFF1D8, 0.30));
  const sun = new THREE.DirectionalLight(0xFFE9C2, 1.85);
  sun.position.set(34, 42, 26);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x9FC7D4, 0.30);
  fill.position.set(-30, 14, -22);
  scene.add(fill);

  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(900, 900, 1, 1),
    new THREE.MeshStandardMaterial({ map: waterTex, roughness: .45, metalness: .06 })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = -1.4;
  scene.add(water);

  const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 1, metalness: 0 });
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: .92, metalness: 0 });
  const stoneWarm = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xF6E8CA, roughness: .9, metalness: 0 });
  const stoneShade = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xC6AE86, roughness: .95, metalness: 0 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x4A4033, roughness: 1 });

  const island = new THREE.Mesh(new THREE.CylinderGeometry(33, 35, 3.4, 72), sandMat);
  const shore = new THREE.Mesh(new THREE.RingGeometry(31.5, 34.4, 72),
    new THREE.MeshStandardMaterial({ color: 0xC3AC84, roughness: 1 }));
  shore.rotation.x = -Math.PI / 2; shore.position.y = 1.82;
  island.position.y = 0.1;
  scene.add(island, shore);

  // رصيف حجري من ناحية المية + درجات
  const terrace = new THREE.Mesh(new THREE.BoxGeometry(36, .4, 34), stoneShade);
  terrace.position.set(0, 1.76, 2);
  scene.add(terrace);

  function blob(x, z, w, d, y) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: .8 }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y || 1.66, z);
    scene.add(m);
  }

  /* برج مشطوف: بوكس مع تصغير قمته */
  function battered(wB, dB, wT, dT, h) {
    const g = new THREE.BoxGeometry(wB, h, dB, 1, 1, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) > 0) { p.setX(i, p.getX(i) * (wT / wB)); p.setZ(i, p.getZ(i) * (dT / dB)); }
    }
    g.computeVertexNormals();
    return g;
  }

  /* ---- الصرح الأول ---- */
  const pylon = new THREE.Group();
  [-9.6, 9.6].forEach(x => {
    const t = new THREE.Mesh(battered(11.4, 6.4, 9.9, 5.4, 15.5), stoneMat);
    t.position.set(x, 7.75 + 1.6, 0); pylon.add(t);
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(10.9, 1.0, 6.1), stoneWarm);
    cornice.position.set(x, 16.6, 0); pylon.add(cornice);
    const band = new THREE.Mesh(new THREE.BoxGeometry(10.3, .45, 5.7), stoneShade);
    band.position.set(x, 15.8, 0); pylon.add(band);
    // شقوق أفقية خفيفة على الوش
    for (let k = 1; k < 5; k++) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(11.2, .12, 6.3), stoneShade);
      seam.position.set(x, 1.6 + k * 3.0, 0); pylon.add(seam);
    }
  });
  const gate = new THREE.Group();
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(7.8, 1.4, 6.2), stoneWarm);
  lintel.position.set(0, 9.7, 0); gate.add(lintel);
  const gateCap = new THREE.Mesh(new THREE.BoxGeometry(8.2, .6, 6.4), stoneMat);
  gateCap.position.set(0, 10.7, 0); gate.add(gateCap);
  [-3.0, 3.0].forEach(x => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(1.4, 8.0, 6.2), stoneShade);
    jamb.position.set(x, 5.6, 0); gate.add(jamb);
  });
  const opening = new THREE.Mesh(new THREE.BoxGeometry(4.4, 8.0, 1.0), darkMat);
  opening.position.set(0, 5.6, 2.9); gate.add(opening);
  gate.position.z = -1.1;
  pylon.add(gate);
  pylon.position.set(0, 0, 8);
  scene.add(pylon);
  blob(0, 8, 30, 12);

  /* ---- صالة الأعمدة ---- */
  const colH = 8.2;
  function column(x, y, z, h, r, mat) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.5, r * 1.6, .55, 12), mat);
    base.position.y = .28; g.add(base);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * .9, r, h, 14), mat);
    shaft.position.y = .55 + h / 2; g.add(shaft);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 1.6, 12, 8), mat);
    cap.scale.set(1, .55, 1); cap.position.y = .55 + h + r * .5; g.add(cap);
    const abacus = new THREE.Mesh(new THREE.BoxGeometry(r * 3.6, .45, r * 3.6), mat);
    abacus.position.y = .55 + h + r * 1.05; g.add(abacus);
    g.position.set(x, y, z);
    return g;
  }
  const colonnade = new THREE.Group();
  const cX = 15.2, cZ = [18.5, 15, 11.5, 8];
  cZ.forEach(z => colonnade.add(column(cX, 1.6, z, colH, .82, stoneMat)));
  const arch = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.0, 13.2), stoneWarm);
  arch.position.set(cX, 1.6 + colH + 1.9, 13.2); colonnade.add(arch);
  const arch2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, .4, 12.8), stoneShade);
  arch2.position.set(cX, 1.6 + colH + 2.55, 13.2); colonnade.add(arch2);
  // جدار خلفي منخفض يوضح إنها ممر مسقوف
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(.8, 5.2, 13.2), stoneMat);
  backWall.position.set(cX + 2.6, 1.6 + 2.6, 13.2); colonnade.add(backWall);
  // كتل ساقطة
  [[12.6, 16], [13.4, 9.5]].forEach(([x, z]) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.74, .74, 2.6, 12), stoneShade);
    b.rotation.z = Math.PI / 2; b.rotation.y = .5; b.position.set(x, 2.4, z); colonnade.add(b);
  });
  scene.add(colonnade);
  blob(15.2, 13.2, 11, 18);

  /* ---- الصرح التاني والمعبد الداخلي ---- */
  const pylon2 = new THREE.Group();
  [-5.6, 5.6].forEach(x => {
    const t = new THREE.Mesh(battered(6.2, 4.2, 5.2, 3.4, 11), stoneMat);
    t.position.set(x, 5.5 + 1.6, 0); pylon2.add(t);
    const c = new THREE.Mesh(new THREE.BoxGeometry(5.8, .8, 3.9), stoneWarm);
    c.position.set(x, 12.1, 0); pylon2.add(c);
  });
  const lintel2 = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.0, 4.0), stoneWarm);
  lintel2.position.set(0, 9.0, 0); pylon2.add(lintel2);
  const opening2 = new THREE.Mesh(new THREE.BoxGeometry(3.0, 8.0, .9), darkMat);
  opening2.position.set(0, 5.6, 1.75); pylon2.add(opening2);
  pylon2.position.set(0, 0, -20);
  scene.add(pylon2);

  const sanctuary = new THREE.Mesh(new THREE.BoxGeometry(11, 6.4, 9), stoneMat);
  sanctuary.position.set(0, 1.6 + 3.2, -26);
  scene.add(sanctuary);
  const sanctRoof = new THREE.Mesh(new THREE.BoxGeometry(11.8, .8, 9.8), stoneWarm);
  sanctRoof.position.set(0, 8.4, -26);
  scene.add(sanctRoof);
  const sanctDoor = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.4, .6), darkMat);
  sanctDoor.position.set(0, 3.8, -21.4);
  scene.add(sanctDoor);

  /* ---- كشك تراجان: 14 عمود من غير سقف، عند المية ---- */
  const kiosk = new THREE.Group();
  const kCols = [];
  for (let i = 0; i < 4; i++) { kCols.push([-5.4 + i * 3.6, -3.4]); kCols.push([-5.4 + i * 3.6, 3.4]); }
  for (let i = 0; i < 3; i++) { kCols.push([-5.4, -1.2 + i * 1.2]); kCols.push([5.4, -1.2 + i * 1.2]); }
  kCols.forEach(([x, z]) => kiosk.add(column(x, 1.6, z, 7.6, .68, stoneWarm)));
  const beamY = 1.6 + 7.6 + 1.55;
  [-3.4, 3.4].forEach(z => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(12.6, .8, 1.2), stoneWarm);
    beam.position.set(0, beamY, z); kiosk.add(beam);
  });
  [-5.4, 5.4].forEach(x => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.2, .8, 8.2), stoneWarm);
    beam.position.set(x, beamY, 0); kiosk.add(beam);
  });

  [[-5.4, -3.4], [5.4, -3.4], [-5.4, 3.4], [5.4, 3.4]].forEach(([x, z]) => {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.8, 8.0, 1.8), stoneMat);
    pier.position.set(x, 1.6 + 4.0, z); kiosk.add(pier);
  });
  kiosk.position.set(-17, 0, 12);
  kiosk.rotation.y = .5;
  scene.add(kiosk);
  blob(-17, 12, 18, 15);

  /* ---- نخيل ---- */
  function palm(x, z, h, s) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.2 * s, .34 * s, h, 7),
      new THREE.MeshStandardMaterial({ color: 0x8A6A45, roughness: 1 }));
    trunk.position.y = h / 2; g.add(trunk);
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x4E7A45, roughness: 1, side: THREE.DoubleSide });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      for (let k = 0; k < 2; k++) {
        const f = new THREE.Mesh(new THREE.PlaneGeometry(3.2 * s, .8 * s), frondMat);
        f.position.y = h + .15;
        f.rotation.y = a;
        f.rotation.x = (k ? 1.05 : -.75);
        f.rotation.z = -0.35;
        f.position.x = Math.cos(a) * 1.3 * s;
        f.position.z = Math.sin(a) * 1.3 * s;
        g.add(f);
      }
    }
    g.position.set(x, 1.4, z);
    scene.add(g);
  }
  palm(-20, 6, 7.4, 1.05); palm(-24, -4, 5.8, .9); palm(21, 2, 6.6, 1); palm(18, 12, 5.2, .85); palm(-14, 24, 5.6, .9);

  /* ---- تسميات النقاط ---- */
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

  const resize = () => {
    renderer.setSize(W(), H());
    cam.aspect = W() / H();
    cam.updateProjectionMatrix();
  };
  addEventListener('resize', resize);

  let drag = false, lx = 0, ly = 0, idle = 0;
  renderer.domElement.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; idle = 0; });
  addEventListener('pointerup', () => { drag = false; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    theta -= (e.clientX - lx) * 0.006;
    phi = Math.min(1.45, Math.max(0.72, phi - (e.clientY - ly) * 0.0035));
    lx = e.clientX; ly = e.clientY;
    idle = 0;
  }, { passive: true });
  renderer.domElement.addEventListener('wheel', e => {
    e.preventDefault();
    dist = Math.min(150, Math.max(55, dist + e.deltaY * 0.06));
    idle = 0;
  }, { passive: false });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame() {
    if (!drag && !reduced) { idle += 1; if (idle > 90) theta += 0.0009; }
    cam.position.set(
      target.x + dist * Math.sin(phi) * Math.cos(theta),
      target.y + dist * Math.cos(phi),
      target.z + dist * Math.sin(phi) * Math.sin(theta)
    );
    cam.lookAt(target);
    waterTex.offset.y = (waterTex.offset.y + 0.00035) % 1;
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

  const hint = document.createElement('div');
  hint.className = 'stage3d__hint';
  hint.textContent = document.documentElement.dataset.lang === 'en' ? 'Drag to move around · scroll to zoom' : 'اسحب بإصبعك تلف حوالين المعبد · استخدم عجلة الماوس للتقريب';
  stage.appendChild(hint);
}
