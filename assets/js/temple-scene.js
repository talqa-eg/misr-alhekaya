/* محرك مشاهد المعابد: نفس المواد والإضاءة والكاميرا والتسميات لكل المواقع.
   كل موقع بيبعت spec فيه الشكل بتاعه (build) وإعدادات الكاميرا. */
export async function mount(stage, pois, onPick, spec = {}) {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const W = () => stage.clientWidth, H = () => stage.clientHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(W(), H());
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = spec.exposure || 1.04;
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', spec.aria || 'مجسم ثلاثي الأبعاد، اسحب لتدوير المشهد');
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity .35s ease';
  stage.appendChild(renderer.domElement);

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
  const stoneBase = spec.stone || '#E6D7B6';
  const stoneTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = stoneBase; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      ctx.fillStyle = 'rgba(120,100,64,.18)'; ctx.fillRect(0, y, w, 2);
      const off = (y / 32) % 2 ? 32 : 0;
      for (let x = off; x < w; x += 64) { ctx.fillStyle = 'rgba(120,100,64,.14)'; ctx.fillRect(x, y, 2, 32); }
      ctx.fillStyle = 'rgba(255,250,235,.22)'; ctx.fillRect(0, y + 2, w, 2);
    }
    grain(ctx, w, h, 2600, .10);
  }, [3.4, 3.4]);

  const sandTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = spec.sand || '#DCC79C'; ctx.fillRect(0, 0, w, h);
    grain(ctx, w, h, 2400, .10);
    for (let i = 0; i < 26; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = 18 + Math.random() * 60;
      const g2 = ctx.createRadialGradient(x, y, 1, x, y, r);
      g2.addColorStop(0, Math.random() > .5 ? 'rgba(178,150,104,.14)' : 'rgba(246,232,200,.16)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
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

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xC8DCDC, 170, 380);

  const sky = new THREE.Mesh(new THREE.SphereGeometry(440, 24, 16),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false }));
  scene.add(sky);

  const camDef = spec.camera || {};
  const target = new THREE.Vector3(...(camDef.target || [0, 9, -2]));
  const cam = new THREE.PerspectiveCamera(34, W() / H(), 0.5, 900);
  const aspect0 = W() / H();
  let theta = camDef.theta ?? 1.20, phi = camDef.phi ?? 1.25;
  let dist = aspect0 < 1.5 ? (camDef.distMobile ?? 66) : (camDef.dist ?? 88);

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.add(new THREE.HemisphereLight(0xCFE8EC, 0xC2A87E, 0.78));
  scene.add(new THREE.AmbientLight(0xFFF1D8, 0.22));
  const sun = new THREE.DirectionalLight(0xFFDFAE, 2.05);
  sun.position.set(58, 26, 40);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 320;
  sun.shadow.camera.left = -110; sun.shadow.camera.right = 110;
  sun.shadow.camera.top = 110; sun.shadow.camera.bottom = -110;
  sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.6;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x9FC7D4, 0.42);
  fill.position.set(-40, 18, -30);
  scene.add(fill);

  const waterMat = new THREE.MeshStandardMaterial({ map: waterTex, roughness: .16, metalness: .38, envMapIntensity: 1.1 });
  if (spec.water) {
    const water = new THREE.Mesh(new THREE.PlaneGeometry(900, 900, 1, 1), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = -1.4;
    scene.add(water);
  }

  const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 1, metalness: 0 });
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: .92, metalness: 0 });
  const stoneWarm = new THREE.MeshStandardMaterial({ map: stoneTex, color: spec.warm || 0xF6E8CA, roughness: .9, metalness: 0 });
  const stoneShade = new THREE.MeshStandardMaterial({ map: stoneTex, color: spec.shade || 0xC6AE86, roughness: .95, metalness: 0 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2A2419, roughness: 1 });

  const rockTex = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = spec.rockBase || '#A98B63'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 34; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = 12 + Math.random() * 46;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      const dark = Math.random() > .5;
      g.addColorStop(0, dark ? 'rgba(96,74,48,.30)' : 'rgba(226,204,168,.28)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    for (let i = 0; i < 26; i++) {
      ctx.strokeStyle = 'rgba(74,56,34,' + (.10 + Math.random() * .16).toFixed(3) + ')';
      ctx.lineWidth = .8 + Math.random() * 1.6;
      ctx.beginPath();
      let x = Math.random() * w, y = Math.random() * h;
      ctx.moveTo(x, y);
      for (let k = 0; k < 5; k++) { x += (Math.random() - .5) * 46; y += (Math.random() - .3) * 40; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 26) { ctx.fillStyle = 'rgba(90,70,44,.10)'; ctx.fillRect(0, y, w, 1.5); }
    grain(ctx, w, h, 3200, .13);
  }, [3, 3]);

  const rockMats = [0xD2B78C, 0xC6A87E, 0xDCC49B, 0xB69877].map(c =>
    new THREE.MeshStandardMaterial({ map: rockTex, color: c, roughness: 1, metalness: 0, flatShading: true }));

  const mats = { sand: sandMat, stone: stoneMat, warm: stoneWarm, shade: stoneShade, dark: darkMat, rock: rockMats[0] };

  function blob(x, z, w, d, y) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: .8 }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y || 1.66, z);
    scene.add(m);
  }
  function battered(wB, dB, wT, dT, h) {
    const g = new THREE.BoxGeometry(wB, h, dB, 1, 1, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) > 0) { p.setX(i, p.getX(i) * (wT / wB)); p.setZ(i, p.getZ(i) * (dT / dB)); }
    }
    g.computeVertexNormals();
    return g;
  }
  function column(x, y, z, h, r, mat, parent) {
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
    (parent || scene).add(g);
    return g;
  }
  // كتلة صخرية: جسم رئيسي + أكتاف مائلة + تنويع في لون الأوجه
  function rock(x, z, w, h, d, opts = {}) {
    const g = new THREE.Group();
    const jitter = (geo, amt) => {
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const bx = p.getX(i), by = p.getY(i), bz = p.getZ(i);
        const n = Math.sin(bx * 1.7 + by * 2.3 + bz * 1.1) * .5 + Math.sin(by * 3.1 - bz * 1.9) * .5;
        p.setXYZ(i, bx + n * amt, by + Math.cos(bx * 2.1 + bz * 1.3) * amt * .8, bz + n * amt);
      }
      geo.computeVertexNormals();
      return geo;
    };
    const main = new THREE.Mesh(jitter(new THREE.BoxGeometry(w, h, d, 4, 4, 4), Math.min(w, h, d) * .06), rockMats[0]);
    main.position.y = h / 2; g.add(main);
    const shoulders = opts.shoulders ?? 2;
    for (let i = 0; i < shoulders; i++) {
      const sw = w * (.34 + Math.random() * .22), sh = h * (.5 + Math.random() * .38), sd = d * (.6 + Math.random() * .5);
      const m = new THREE.Mesh(jitter(new THREE.BoxGeometry(sw, sh, sd, 3, 3, 3), Math.min(sw, sh, sd) * .07),
        rockMats[1 + (i % 3)]);
      const side = i % 2 ? 1 : -1;
      m.position.set(side * w * (.42 + Math.random() * .12), sh / 2, (Math.random() - .5) * d * .5);
      m.rotation.y = side * (.3 + Math.random() * .45);
      m.rotation.z = side * .05;
      g.add(m);
    }
    if (opts.back) {
      const b = new THREE.Mesh(jitter(new THREE.BoxGeometry(w * 1.25, h * .7, d * .8, 3, 3, 3), Math.min(w, h) * .05), rockMats[3]);
      b.position.set(0, h * .35, -d * .75); g.add(b);
    }
    g.position.set(x, opts.y ?? 1.2, z);
    if (opts.rotY) g.rotation.y = opts.rotY;
    scene.add(g);
    return g;
  }

  // مدخل غاطس: إطار بارز + عتبة + عمق داكن
  function recess(w, h, depth, mat) {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 2.2, h + 1.6, 1.1), mat || stoneWarm);
    frame.position.z = -.1; g.add(frame);
    const inner = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth),
      new THREE.MeshStandardMaterial({ color: 0x1E1A14, roughness: 1 }));
    inner.position.z = -depth / 2 - .45; g.add(inner);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, .5, 2.2), stoneShade);
    sill.position.set(0, -h / 2 - .1, .9); g.add(sill);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(w + 2.8, .9, 1.6), mat || stoneWarm);
    lintel.position.set(0, h / 2 + .9, .3); g.add(lintel);
    const jambL = new THREE.Mesh(new THREE.BoxGeometry(.9, h + 1.2, 1.6), mat || stoneWarm);
    jambL.position.set(-w / 2 - .8, 0, .3); g.add(jambL);
    const jambR = jambL.clone(); jambR.position.x = w / 2 + .8; g.add(jambR);
    return g;
  }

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
        f.position.y = h + .15; f.rotation.y = a; f.rotation.x = (k ? 1.05 : -.75); f.rotation.z = -0.35;
        f.position.x = Math.cos(a) * 1.3 * s; f.position.z = Math.sin(a) * 1.3 * s;
        g.add(f);
      }
    }
    g.position.set(x, 1.4, z); scene.add(g);
  }

  if (spec.ground === 'island') {
    const island = new THREE.Mesh(new THREE.CylinderGeometry(33, 35, 3.4, 72), sandMat);
    island.position.y = 0.1; scene.add(island);
    const shore = new THREE.Mesh(new THREE.RingGeometry(31.5, 34.4, 72),
      new THREE.MeshStandardMaterial({ color: 0xC3AC84, roughness: 1 }));
    shore.rotation.x = -Math.PI / 2; shore.position.y = 1.82; scene.add(shore);
  } else {
    const ground = new THREE.Mesh(new THREE.CircleGeometry(120, 48), sandMat);
    ground.rotation.x = -Math.PI / 2; ground.position.y = 1.2; scene.add(ground);
  }

  if (spec.build) spec.build({ THREE, scene, mats, battered, column, blob, palm, rock, recess });

  // ظلال: كل جسم يلقي ويستقبل، والأرض والمية تستقبل بس
  scene.traverse(o => {
    if (!o.isMesh) return;
    if (o.material && (o.material.fog === false)) return;
    o.castShadow = true; o.receiveShadow = true;
  });
  scene.traverse(o => {
    if (o.isMesh && o.material && o.material.transparent && o.material.map && o.material.map.image && o.material.map.image.width === 128) o.castShadow = false;
  });

  // انعكاس بسيط للمية من المشهد نفسه (مرة واحدة)
  if (spec.water) {
    const rt = new THREE.WebGLCubeRenderTarget(128);
    const cc = new THREE.CubeCamera(0.5, 600, rt);
    cc.position.set(0, 8, 0); scene.add(cc);
    waterMat.visible = false;
    cc.update(renderer, scene);
    waterMat.visible = true;
    waterMat.envMap = rt.texture; waterMat.needsUpdate = true;
  }

  const labels = pois.map(p => {
    const node = document.createElement('button');
    node.className = 'stage3d__label poi';
    node.type = 'button'; node.style.zIndex = '3';
    node.textContent = (document.documentElement.dataset.lang === 'en' ? p.short.en : p.short.ar) || p.short.ar;
    node.addEventListener('click', () => onPick(p.id));
    stage.appendChild(node);
    return { ...p, node, v: new THREE.Vector3().fromArray(p.p) };
  });

  const hint = document.createElement('div');
  hint.className = 'stage3d__hint';
  hint.textContent = document.documentElement.dataset.lang === 'en' ? 'Drag to turn · scroll to zoom' : 'اسحب لتدوير المشهد';
  stage.appendChild(hint);

  let drag = false, px = 0, py = 0, idle = 0;
  const onDown = e => { drag = true; px = (e.touches ? e.touches[0].clientX : e.clientX); py = (e.touches ? e.touches[0].clientY : e.clientY); idle = 0; };
  const onMove = e => {
    if (!drag) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX), y = (e.touches ? e.touches[0].clientY : e.clientY);
    theta -= (x - px) * 0.006; phi = Math.min(1.52, Math.max(.72, phi - (y - py) * 0.004));
    px = x; py = y; idle = 0;
    if (e.cancelable) e.preventDefault();
  };
  const onUp = () => { drag = false; };
  renderer.domElement.addEventListener('pointerdown', onDown);
  renderer.domElement.addEventListener('pointermove', onMove);
  renderer.domElement.addEventListener('pointerup', onUp);
  renderer.domElement.addEventListener('pointerleave', onUp);
  renderer.domElement.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(150, Math.max(45, dist + e.deltaY * 0.06)); idle = 0; }, { passive: false });

  function resize() { cam.aspect = W() / H(); cam.updateProjectionMatrix(); renderer.setSize(W(), H()); }
  addEventListener('resize', resize);

  let first = true;
  function frame() {
    if (!drag) { idle++; if (idle > 120) theta += 0.0016; }
    cam.position.set(
      target.x + dist * Math.sin(phi) * Math.cos(theta),
      target.y + dist * Math.cos(phi),
      target.z + dist * Math.sin(phi) * Math.sin(theta)
    );
    cam.lookAt(target);
    if (spec.water) waterMat.map.offset.y = (waterMat.map.offset.y + 0.00035) % 1;
    labels.forEach(l => {
      const v = l.v.clone().project(cam);
      const vis = v.z < 1;
      l.node.style.opacity = vis ? '1' : '0';
      l.node.style.left = ((v.x * .5 + .5) * 100) + '%';
      l.node.style.top = ((-v.y * .5 + .5) * 100) + '%';
    });
    renderer.render(scene, cam);
    if (first) { first = false; renderer.domElement.style.opacity = '1'; stage.dataset.frames = '1'; }
    requestAnimationFrame(frame);
  }
  frame();
  return { renderer, scene, cam };
}
