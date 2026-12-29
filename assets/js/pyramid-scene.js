/* مشاهد الجيزة: أهرامات الجيزة، هرم سقارة المدرّج، ومتحف ممفيس المفتوح.
   كلها على نفس المحرك (temple-scene.js) بمواد رملية وكاميرا واحدة. */
const common = {
  ground: 'desert', water: false, stone: '#E7D8B4', warm: 0xF3E3BE, shade: 0xC9AE7F,
  sand: '#E2CBA0'
};

function pyramid({ THREE, scene, mats }, { x, z, h, base, casing = 0, rot = 0 }) {
  const r = base / Math.SQRT2;
  const p = new THREE.Mesh(new THREE.ConeGeometry(r, h, 4, 1), mats.stone);
  p.rotation.y = Math.PI / 4 + rot;
  p.position.set(x, 1.2 + h / 2, z);
  scene.add(p);
  if (casing > 0) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(r * (casing / h), casing, 4, 1), mats.warm);
    c.rotation.y = Math.PI / 4 + rot;
    c.position.set(x, 1.2 + h - casing / 2, z);
    scene.add(c);
  }
  return p;
}

export async function mountGiza(stage, pois, onPick) {
  const { mount } = await import('./temple-scene.js?v=1');
  return mount(stage, pois, onPick, {
    ...common,
    aria: 'مجسم ثلاثي الأبعاد لأهرامات الجيزة، اسحب لتدوير المشهد',
    camera: { target: [4, 13, 2], theta: 1.18, phi: 1.27, dist: 176, distMobile: 132 },
    build(ctx) {
      const { THREE, scene, mats, blob, palm } = ctx;
      // الأهرامات التلاتة الكبار
      pyramid(ctx, { x: 18, z: -18, h: 42, base: 62 });
      pyramid(ctx, { x: -22, z: 6, h: 40, base: 58, casing: 7 });
      pyramid(ctx, { x: -52, z: -12, h: 22, base: 34 });
      // الصغار — تلات أهرامات للملكات جنب الهرم الأكبر
      pyramid(ctx, { x: 42, z: 10, h: 9, base: 13 });
      pyramid(ctx, { x: 52, z: 16, h: 8, base: 12 });
      pyramid(ctx, { x: 47, z: 24, h: 7, base: 11 });
      // أبو الهول: جسم ووش على حجر
      const sphinx = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(20, 5, 7), mats.stone);
      body.position.y = 2.6; sphinx.add(body);
      const haunch = new THREE.Mesh(new THREE.BoxGeometry(7, 4, 7.4), mats.stone);
      haunch.position.set(8, 3.2, 0); sphinx.add(haunch);
      const paws = new THREE.Mesh(new THREE.BoxGeometry(8, 1.6, 8), mats.shade);
      paws.position.set(-9, 1.2, 0); sphinx.add(paws);
      const head = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.6, 4.4), mats.shade);
      head.position.set(-9, 7.2, 0); sphinx.add(head);
      const nemes = new THREE.Mesh(new THREE.BoxGeometry(6.2, 4.4, 6.2), mats.stone);
      nemes.position.set(-9, 6.6, 0); sphinx.add(nemes);
      const chest = new THREE.Mesh(new THREE.BoxGeometry(6, 4.4, 6.6), mats.stone);
      chest.position.set(-6, 4.6, 0); sphinx.add(chest);
      sphinx.position.set(22, 1.2, 40); sphinx.rotation.y = -.22; scene.add(sphinx);
      blob(30, 44, 30, 16);
      // رمال ونخيل
      [[-70, 30], [-62, 44], [64, -6], [70, 26]].forEach(([x, z]) => palm(x, z, 6.5, 1));
      // حطام حجر جيري حوالين الهرم
      for (let i = 0; i < 14; i++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(2 + Math.random() * 3, 1 + Math.random() * 1.6, 2 + Math.random() * 2), mats.stone);
        const a = Math.random() * Math.PI * 2, rr = 40 + Math.random() * 40;
        b.position.set(Math.cos(a) * rr, 1.9, Math.sin(a) * rr);
        b.rotation.y = Math.random() * 3; scene.add(b);
      }
    }
  });
}

export async function mountSaqqara(stage, pois, onPick) {
  const { mount } = await import('./temple-scene.js?v=1');
  return mount(stage, pois, onPick, {
    ...common,
    aria: 'مجسم ثلاثي الأبعاد لهرم سقارة المدرّج، اسحب لتدوير المشهد',
    camera: { target: [0, 14, 0], theta: 1.20, phi: 1.25, dist: 108, distMobile: 84 },
    build(ctx) {
      const { THREE, scene, mats, blob, palm } = ctx;
      // الهرم المدرّج: ست مصاطب فوق بعض
      const steps = [[42, 7], [36, 7], [30, 6.6], [24, 6.2], [17, 5.8], [10, 5.4]];
      let y = 1.2;
      steps.forEach(([w, h]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mats.stone);
        m.position.set(0, y + h / 2, 0); scene.add(m);
        y += h;
      });
      const top = new THREE.Mesh(new THREE.BoxGeometry(9.4, 1.2, 9.4), mats.warm);
      top.position.set(0, y + .6, 0); scene.add(top);
      blob(0, 0, 46, 46);
      // سور الجبانة الجنوبي والشمالي
      const wallMat = new THREE.MeshStandardMaterial({ color: 0xD6BE94, roughness: 1 });
      [[60, 2, 0, 34], [60, 2, 0, -34], [2, 66, -30, 0]].forEach(([w, d, x, z]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 5, d), wallMat);
        m.position.set(x, 1.2 + 2.5, z); scene.add(m);
      });
      // مقابر مصاطب حوالين
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2, rr = 30 + (i % 3) * 6;
        const m = new THREE.Mesh(new THREE.BoxGeometry(9, 3.4, 6), mats.shade);
        m.position.set(Math.cos(a) * rr, 1.2 + 1.7, Math.sin(a) * rr);
        m.rotation.y = a; scene.add(m);
      }
      [[-46, 26], [-40, -30], [44, 30]].forEach(([x, z]) => palm(x, z, 6, .95));
    }
  });
}

export async function mountMemphis(stage, pois, onPick) {
  const { mount } = await import('./temple-scene.js?v=1');
  return mount(stage, pois, onPick, {
    ...common,
    aria: 'مجسم ثلاثي الأبعاد لمتحف ممفيس المفتوح، اسحب لتدوير المشهد',
    camera: { target: [0, 7, -2], theta: 1.22, phi: 1.22, dist: 92, distMobile: 74 },
    build(ctx) {
      const { THREE, scene, mats, blob, palm } = ctx;
      // تمثال رمسيس التاني راقد
      const st = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(24, 5, 7), mats.stone);
      body.position.y = 2.6; st.add(body);
      const head = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 6), mats.stone);
      head.position.set(-12, 6, 0); st.add(head);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 3.4, 10), mats.shade);
      crown.position.set(-12, 10.4, 0); st.add(crown);
      st.position.set(0, 1.2, 0); st.rotation.y = .35; scene.add(st);
      blob(0, 0, 32, 14);
      // كتل وأعمدة وحطام
      [[16, 8], [-15, 10], [20, -10], [-18, -8], [8, 14]].forEach(([x, z], i) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.4 + (i % 3), 3.4), mats.stone);
        m.position.set(x, 1.2 + 1.2, z); m.rotation.y = i; scene.add(m);
      });
      [[-22, 2], [24, 4]].forEach(([x, z]) => {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 9, 12), mats.stone);
        c.position.set(x, 1.2 + 4.5, z); c.rotation.z = .06; scene.add(c);
      });
      // بحيرة صغيرة ونخيل
      const pool = new THREE.Mesh(new THREE.CircleGeometry(9, 24),
        new THREE.MeshStandardMaterial({ color: 0x3F7F8C, roughness: .35, metalness: .1 }));
      pool.rotation.x = -Math.PI / 2; pool.position.set(-6, 1.35, -16); scene.add(pool);
      [[-28, 20], [28, 18], [-30, -18]].forEach(([x, z]) => palm(x, z, 6.4, 1));
    }
  });
}
