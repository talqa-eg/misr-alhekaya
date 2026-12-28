/* مشهد معبد دندرة: واجهة بستة أعمدة وسقف محفوظ، بوابة، وماميزي صغير. */
export async function mount(stage, pois, onPick) {
  const { mount: base } = await import('./temple-scene.js?v=1');
  return base(stage, pois, onPick, {
    ground: 'desert', water: false, stone: '#EADFC2', warm: 0xF8EFD8, shade: 0xCBB58D,
    aria: 'مجسم ثلاثي الأبعاد لمعبد دندرة، اسحب لتدوير المشهد',
    camera: { target: [0, 10, 12], theta: 1.16, phi: 1.22, dist: 108, distMobile: 82 },
    build({ THREE, scene, mats, battered, column, blob, palm }) {
      const { stone, warm, shade, dark } = mats;

      // سور
      const wallMat = new THREE.MeshStandardMaterial({ color: 0xDAC49C, roughness: 1 });
      const wall = (w, d, x, z) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 6.4, d), wallMat);
        m.position.set(x, 1.2 + 3.2, z); scene.add(m);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.01, .45, d * 1.01), shade);
        cap.position.set(x, 1.2 + 6.5, z); scene.add(cap);
      };
      wall(64, 1.6, 0, 42); wall(64, 1.6, 0, -26); wall(1.6, 70, -31, 8); wall(1.6, 70, 31, 8);

      // البوابة الرومانية القديمة
      const gate = new THREE.Group();
      [-7.2, 7.2].forEach(x => {
        const t = new THREE.Mesh(battered(8.4, 5.2, 7.2, 4.4, 12), stone);
        t.position.set(x, 6 + 1.2, 0); gate.add(t);
        const c = new THREE.Mesh(new THREE.BoxGeometry(8.0, .9, 4.8), warm);
        c.position.set(x, 13.2, 0); gate.add(c);
      });
      const gl = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.2, 4.6), warm);
      gl.position.set(0, 8.4, 0); gate.add(gl);
      const go = new THREE.Mesh(new THREE.BoxGeometry(3.4, 7.0, .9), dark);
      go.position.set(0, 4.8, 2.1); gate.add(go);
      gate.position.set(0, 0, 34); scene.add(gate);
      blob(0, 34, 26, 12);

      // الواجهة: ستة أعمدة بحتحورية + حوائط قصيرة بينها
      const facade = new THREE.Group();
      const fx = [-11.5, -6.9, -2.3, 2.3, 6.9, 11.5];
      fx.forEach(x => facade.add(column(x, 1.2, 0, 11.6, 1.0, warm)));
      for (let i = 0; i < fx.length - 1; i++) {
        const mid = (fx[i] + fx[i + 1]) / 2;
        const scr = new THREE.Mesh(new THREE.BoxGeometry(fx[i + 1] - fx[i] - 2.2, 6.4, 1.2), stone);
        scr.position.set(mid, 1.2 + 3.2, 0); facade.add(scr);
        const scrCap = new THREE.Mesh(new THREE.BoxGeometry(fx[i + 1] - fx[i] - 2.0, .5, 1.4), shade);
        scrCap.position.set(mid, 1.2 + 6.6, 0); facade.add(scrCap);
      }
      const architrave = new THREE.Mesh(new THREE.BoxGeometry(27, 1.5, 3.0), warm);
      architrave.position.set(0, 1.2 + 11.6 + 2.1, 0); facade.add(architrave);
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(28.4, 1.1, 3.6), shade);
      cornice.position.set(0, 1.2 + 11.6 + 3.4, 0); facade.add(cornice);
      // الباب في النص
      const door = new THREE.Mesh(new THREE.BoxGeometry(3.8, 8.0, .8), dark);
      door.position.set(0, 1.2 + 4.0, 1.0); facade.add(door);
      facade.position.set(0, 0, 14); scene.add(facade);
      blob(0, 14, 30, 10);

      // جسم المعبد بسقفه المحفوظ
      const body = new THREE.Mesh(new THREE.BoxGeometry(26, 13.6, 26), stone);
      body.position.set(0, 1.2 + 6.8, 0); scene.add(body);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(27, 1.1, 27), warm);
      roof.position.set(0, 1.2 + 14.2, 0); scene.add(roof);
      // درابزين السطح
      [[26.6, .7, 0, 12.9], [26.6, .7, 0, -12.9]].forEach(([w, h, x, z]) => {
        const r = new THREE.Mesh(new THREE.BoxGeometry(w, 2.0, h), shade);
        r.position.set(x, 1.2 + 15.2, z); scene.add(r);
      });
      // سلم السطح من الجنب
      for (let i = 0; i < 7; i++) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(3.2, .5, 1.2), shade);
        st.position.set(15.4, 1.2 + 1 + i * 1.9, -12 + i * 1.6); scene.add(st);
      }

      // الماميزي: كشك صغير على اليمين
      const mam = new THREE.Group();
      [[-3.2, -2.6], [3.2, -2.6], [-3.2, 2.6], [3.2, 2.6]].forEach(([x, z]) => mam.add(column(x, 1.2, z, 6.0, .6, warm)));
      const mBeam = new THREE.Mesh(new THREE.BoxGeometry(8.6, .9, 7.4), warm);
      mBeam.position.set(0, 1.2 + 7.6, 0); mam.add(mBeam);
      const mRoof = new THREE.Mesh(new THREE.BoxGeometry(9.4, .8, 8.2), shade);
      mRoof.position.set(0, 1.2 + 8.4, 0); mam.add(mRoof);
      mam.position.set(20, 0, 22); mam.rotation.y = -.4; scene.add(mam);
      blob(20, 22, 12, 12);

      palm(-24, 30, 6.6, 1); palm(-27, 16, 5.4, .9); palm(24, 6, 6.0, .95); palm(-21, -14, 5.2, .85);
    }
  });
}
