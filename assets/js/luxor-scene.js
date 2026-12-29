/* مشاهد الأقصر: الكرنك، معبد الأقصر، وادي الملوك، معبد حتشبسوت. */
const common = { ground: 'desert', water: false, stone: '#E9DBBA', warm: 0xF7EBCE, shade: 0xC7AF83, sand: '#DFC79B' };

export async function mountKarnak(stage, pois, onPick) {
  const { mount } = await import('./temple-scene.js?v=1');
  return mount(stage, pois, onPick, {
    ...common,
    aria: 'مجسم ثلاثي الأبعاد للكرنك، اسحب لتدوير المشهد',
    camera: { target: [0, 10, 6], theta: 1.02, phi: 1.02, dist: 108, distMobile: 84 },
    build({ THREE, scene, mats, battered, column, blob, palm }) {
      const { stone, warm, shade, dark } = mats;
      // الصرح الأول
      const pylon = new THREE.Group();
      [-11, 11].forEach(x => {
        const t = new THREE.Mesh(battered(15, 8, 13, 6.6, 22), stone);
        t.position.set(x, 11 + 1.2, 0); pylon.add(t);
        for (let k = 1; k < 5; k++) {
          const seam = new THREE.Mesh(new THREE.BoxGeometry(14.6, .14, 7.9), shade);
          seam.position.set(x, 1.2 + k * 4.4, 0); pylon.add(seam);
        }
        const c = new THREE.Mesh(new THREE.BoxGeometry(14.2, 1.3, 7.8), warm);
        c.position.set(x, 22.9, 0); pylon.add(c);
      });
      const lin = new THREE.Mesh(new THREE.BoxGeometry(8, 1.6, 7.6), warm);
      lin.position.set(0, 14.6, 0); pylon.add(lin);
      const op = new THREE.Mesh(new THREE.BoxGeometry(4.6, 12.4, 1), dark);
      op.position.set(0, 7.4, 3.6); pylon.add(op);
      pylon.position.set(0, 0, 30); scene.add(pylon);
      blob(0, 30, 40, 12);
      // مسلتين قدام الصرح
      [-4.6, 4.6].forEach((x, i) => {
        const ob = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 17, 4), warm);
        ob.position.set(x, 1.2 + 8.5, 34); ob.rotation.y = Math.PI / 4; scene.add(ob);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.6, 4), shade);
        tip.position.set(x, 1.2 + 18.2, 34); tip.rotation.y = Math.PI / 4; scene.add(tip);
      });
      // صالة الأعمدة الكبرى: شبكة أعمدة بسقف
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
        column(-13 + c * 5.2, 1.2, 18 - r * 6.2, 11, .85, stone);
      }
      for (let r = 0; r < 4; r++) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(30, 1.0, 2.2), warm);
        beam.position.set(0, 1.2 + 12.6, 18 - r * 6.2); scene.add(beam);
      }
      [-13, 13].forEach(x => {
        const side = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 26), warm);
        side.position.set(x, 1.2 + 12.6, 9); scene.add(side);
      });
      // قدس الأقداس وحجرات
      const naos = new THREE.Mesh(new THREE.BoxGeometry(14, 9, 12), stone);
      naos.position.set(0, 1.2 + 4.5, -14); scene.add(naos);
      const naosRoof = new THREE.Mesh(new THREE.BoxGeometry(14.8, .8, 12.8), warm);
      naosRoof.position.set(0, 1.2 + 9.4, -14); scene.add(naosRoof);
      // البحيرة المقدسة
      const lake = new THREE.Mesh(new THREE.BoxGeometry(22, .3, 18),
        new THREE.MeshStandardMaterial({ color: 0x3C7C89, roughness: .3, metalness: .1 }));
      lake.position.set(22, 1.85, -6); scene.add(lake);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(24, .6, 20), shade);
      rim.position.set(22, 1.2, -6); scene.add(rim);
      // سور
      const wm = new THREE.MeshStandardMaterial({ color: 0xD8C199, roughness: 1 });
      [[70, 2, 0, -30], [2, 66, -34, 2], [2, 66, 34, 2]].forEach(([w, d, x, z]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 6, d), wm);
        m.position.set(x, 1.2 + 3, z); scene.add(m);
      });
      [[-32, 26], [32, 24], [-30, -24]].forEach(([x, z]) => palm(x, z, 6.4, 1));
    }
  });
}

export async function mountLuxorTemple(stage, pois, onPick) {
  const { mount } = await import('./temple-scene.js?v=1');
  return mount(stage, pois, onPick, {
    ...common,
    aria: 'مجسم ثلاثي الأبعاد لمعبد الأقصر، اسحب لتدوير المشهد',
    camera: { target: [0, 11, 4], theta: 1.20, phi: 1.25, dist: 112, distMobile: 88 },
    build({ THREE, scene, mats, battered, column, blob, palm }) {
      const { stone, warm, shade, dark } = mats;
      // الصرح
      const pylon = new THREE.Group();
      [-8.6, 8.6].forEach(x => {
        const t = new THREE.Mesh(battered(12, 7, 10.4, 5.8, 18), stone);
        t.position.set(x, 9 + 1.2, 0); pylon.add(t);
        const c = new THREE.Mesh(new THREE.BoxGeometry(11.4, 1.1, 6.8), warm);
        c.position.set(x, 19.1, 0); pylon.add(c);
      });
      const op = new THREE.Mesh(new THREE.BoxGeometry(4.2, 10.4, 1), dark);
      op.position.set(0, 6.4, 3.2); pylon.add(op);
      pylon.position.set(0, 0, 26); scene.add(pylon);
      blob(0, 26, 34, 12);
      // مسلة واحدة
      const ob = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.4, 15, 4), warm);
      ob.position.set(3.4, 1.2 + 7.5, 31); ob.rotation.y = Math.PI / 4; scene.add(ob);
      // صالة أعمدة طويلة (صفين)
      for (let i = 0; i < 8; i++) {
        column(-6.2, 1.2, 20 - i * 3.4, 8.4, .7, stone);
        column(6.2, 1.2, 20 - i * 3.4, 8.4, .7, stone);
        const beam = new THREE.Mesh(new THREE.BoxGeometry(14, .7, 1.1), warm);
        beam.position.set(0, 1.2 + 9.6, 20 - i * 3.4); scene.add(beam);
      }
      // قدس الأقداس
      const naos = new THREE.Mesh(new THREE.BoxGeometry(18, 10, 14), stone);
      naos.position.set(0, 1.2 + 5, -16); scene.add(naos);
      const nr = new THREE.Mesh(new THREE.BoxGeometry(18.8, .9, 14.8), warm);
      nr.position.set(0, 1.2 + 10.4, -16); scene.add(nr);
      // فناء قدامي بأعمدة
      [-11, 11].forEach(x => {
        for (let i = 0; i < 3; i++) column(x, 1.2, 34 + i * 3.6, 7.6, .65, stone);
      });
      [[-24, 30], [24, 34], [-26, -8]].forEach(([x, z]) => palm(x, z, 6, 1));
    }
  });
}

export async function mountValley(stage, pois, onPick) {
  const { mount } = await import('./temple-scene.js?v=1');
  return mount(stage, pois, onPick, {
    ...common, stone: '#DCC39A', sand: '#D9BE92',
    aria: 'مجسم ثلاثي الأبعاد لوادي الملوك، اسحب لتدوير المشهد',
    camera: { target: [0, 12, 0], theta: 1.24, phi: 1.24, dist: 118, distMobile: 92 },
    build({ THREE, scene, mats, blob }) {
      const { stone, warm, shade, dark } = mats;
      const rockMat = new THREE.MeshStandardMaterial({ color: 0xC7A472, roughness: 1 });
      const rockMat2 = new THREE.MeshStandardMaterial({ color: 0xB8946A, roughness: 1 });
      // الجبل: كتل صخرية مدرّجة ورا بعض
      for (let i = 0; i < 7; i++) {
        const w = 34 - i * 3.2, h = 26 + (i % 3) * 8;
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 14), i % 2 ? rockMat : rockMat2);
        m.position.set(-2 + (i % 2 ? 3 : -3), 1.2 + h / 2, -20 - i * 10);
        m.rotation.y = (i % 2 ? .05 : -.04);
        scene.add(m);
      }
      // مداخل المقابر في وش الجبل
      const doors = [[-13, 6, 6], [-5, 4.4, 10], [4, 5, 8], [12, 4, 5]];
      doors.forEach(([x, y, w], i) => {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, 6, 1.4), shade);
        frame.position.set(x, y + 3, -8 - i * .6); scene.add(frame);
        const door = new THREE.Mesh(new THREE.BoxGeometry(w, 5, 1), dark);
        door.position.set(x, y + 2.6, -7.2 - i * .6); scene.add(door);
      });
      // ممر رمل ودرجات
      const path = new THREE.Mesh(new THREE.BoxGeometry(9, .3, 34), shade);
      path.position.set(0, 1.35, 8); scene.add(path);
      for (let i = 0; i < 6; i++) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(11, .35, 1.6), stone);
        st.position.set(0, 1.4 + i * .35, 22 - i * 2.2); scene.add(st);
      }
      // عمال وحطام حجر
      for (let i = 0; i < 8; i++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.6 + Math.random() * 2, .8, 1.4), shade);
        b.position.set(-22 + Math.random() * 44, 1.7, -4 + Math.random() * 20);
        b.rotation.y = Math.random() * 3; scene.add(b);
      }
      blob(0, 4, 40, 26);
    }
  });
}

export async function mountHatshepsut(stage, pois, onPick) {
  const { mount } = await import('./temple-scene.js?v=1');
  return mount(stage, pois, onPick, {
    ...common, stone: '#EADCC0', sand: '#DFC89E',
    aria: 'مجسم ثلاثي الأبعاد لمعبد حتشبسوت، اسحب لتدوير المشهد',
    camera: { target: [0, 13, 0], theta: 1.22, phi: 1.22, dist: 112, distMobile: 88 },
    build({ THREE, scene, mats, column, blob }) {
      const { stone, warm, shade, dark } = mats;
      const cliff = new THREE.MeshStandardMaterial({ color: 0xCBAE82, roughness: 1 });
      // الجرف ورا المعبد
      for (let i = 0; i < 3; i++) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(96 - i * 10, 54 - i * 8, 20), cliff);
        m.position.set(0, 1.2 + (54 - i * 8) / 2, -22 - i * 14); scene.add(m);
      }
      // تلات شرفات صلدة مدرّجة في وش الجبل
      const levels = [
        { w: 34, h: 6, d: 18, z: 6 },
        { w: 26, h: 13, d: 16, z: 2 },
        { w: 18, h: 20, d: 14, z: -2 }
      ];
      levels.forEach((L, k) => {
        const box = new THREE.Mesh(new THREE.BoxGeometry(L.w, L.h, L.d), stone);
        box.position.set(0, 1.2 + L.h / 2, L.z); scene.add(box);
        const band = new THREE.Mesh(new THREE.BoxGeometry(L.w + .8, .8, L.d + .8), shade);
        band.position.set(0, 1.2 + L.h, L.z); scene.add(band);
        const n = Math.max(4, Math.round(L.w / 4.4));
        const zc = L.z + L.d / 2 - 1.6;
        for (let i = 0; i < n; i++) {
          const x = -L.w / 2 + 2.4 + i * ((L.w - 4.8) / (n - 1));
          column(x, 1.2 + L.h, zc, 4.8, .52, warm);
        }
        const arch = new THREE.Mesh(new THREE.BoxGeometry(L.w, .9, 2.2), warm);
        arch.position.set(0, 1.2 + L.h + 5.8, zc); scene.add(arch);
        if (k < 2) {
          const ramp = new THREE.Mesh(new THREE.BoxGeometry(6, .6, 11), shade);
          ramp.position.set(0, 1.2 + L.h + 1.6, L.z + L.d / 2 + 1.5);
          ramp.rotation.x = -.5; scene.add(ramp);
        }
      });
      // قدس الأقداس في الآخر
      const naos = new THREE.Mesh(new THREE.BoxGeometry(16, 8, 10), stone);
      naos.position.set(0, 1.2 + 4, -8); scene.add(naos);
      // تماثيل وأعمدة قدام
      [-16, 16].forEach(x => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(3.4, 9, 3.4), warm);
        st.position.set(x, 1.2 + 4.5, 20); scene.add(st);
      });
      [[-34, 26], [34, 28]].forEach(([x, z]) => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 5, 8), shade);
        p.position.set(x, 1.2 + 2.5, z); scene.add(p);
      });
      blob(0, 8, 44, 24);
    }
  });
}
