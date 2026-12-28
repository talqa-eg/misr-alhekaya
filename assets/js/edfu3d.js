/* مشهد معبد إدفو: صرح بطلمي كبير، فناء بأعمدة، صالة أعمدة مسقوفة، قدس الأقداس. */
export async function mount(stage, pois, onPick) {
  const { mount: base } = await import('./temple-scene.js?v=1');
  return base(stage, pois, onPick, {
    ground: 'desert', water: false, stone: '#E8DAB9', warm: 0xF7EAD0, shade: 0xC9B189,
    aria: 'مجسم ثلاثي الأبعاد لمعبد إدفو، اسحب لتدوير المشهد',
    camera: { target: [0, 10, 8], theta: 1.22, phi: 1.22, dist: 118, distMobile: 88 },
    build({ THREE, scene, mats, battered, column, blob, palm }) {
      const { stone, warm, shade, dark, sand } = mats;

      // سور الطوب اللبن حوالين المعبد
      const wallMat = new THREE.MeshStandardMaterial({ color: 0xD9C29A, roughness: 1 });
      const wall = (w, d, x, z) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 7.5, d), wallMat);
        m.position.set(x, 1.2 + 3.75, z); scene.add(m);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.01, .5, d * 1.01), shade);
        cap.position.set(x, 1.2 + 7.6, z); scene.add(cap);
      };
      wall(72, 1.8, 0, -34); wall(1.8, 74, -35, 3); wall(1.8, 74, 35, 3);

      // الصرح الأول: برجان مشطوفان وبوابة في النص
      const pylon = new THREE.Group();
      [-9.4, 9.4].forEach(x => {
        const t = new THREE.Mesh(battered(14, 8.4, 12.2, 7.2, 24), stone);
        t.position.set(x, 12 + 1.2, 0); pylon.add(t);
        for (let k = 1; k < 6; k++) {
          const seam = new THREE.Mesh(new THREE.BoxGeometry(13.8, .14, 8.3), shade);
          seam.position.set(x, 1.2 + k * 4.0, 0); pylon.add(seam);
        }
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(13.4, 1.4, 8.0), warm);
        cornice.position.set(x, 25.6, 0); pylon.add(cornice);
        const band = new THREE.Mesh(new THREE.BoxGeometry(12.6, .6, 7.6), shade);
        band.position.set(x, 24.4, 0); pylon.add(band);
        // شرائح أعلام على الوش
        [-3.4, 3.4].forEach(dx => {
          const slot = new THREE.Mesh(new THREE.BoxGeometry(.7, 16, .35), shade);
          slot.position.set(x + dx, 12.5, 4.05); pylon.add(slot);
        });
      });
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(8.2, 2.0, 8.4), warm);
      lintel.position.set(0, 15.4, 0); pylon.add(lintel);
      const opening = new THREE.Mesh(new THREE.BoxGeometry(4.6, 13, 1.2), dark);
      opening.position.set(0, 7.7, 4.0); pylon.add(opening);
      pylon.position.set(0, 0, 30); scene.add(pylon);
      blob(0, 30, 40, 14);

      // فناء بأعمدة على الجانبين
      [-12.6, 12.6].forEach(x => {
        for (let i = 0; i < 5; i++) column(x, 1.2, 25 - i * 4.4, 8.6, .82, stone);
        const arch = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.0, 19), warm);
        arch.position.set(x, 1.2 + 8.6 + 1.9, 16.2); scene.add(arch);
      });
      blob(0, 17, 30, 20);

      // صالة الأعمدة: مسقوفة، قدّامها صف أعمدة
      const hall = new THREE.Mesh(new THREE.BoxGeometry(26, 13.4, 16), stone);
      hall.position.set(0, 1.2 + 6.7, 2); scene.add(hall);
      const hallRoof = new THREE.Mesh(new THREE.BoxGeometry(27, 1.0, 17), warm);
      hallRoof.position.set(0, 1.2 + 14.0, 2); scene.add(hallRoof);
      for (let i = 0; i < 4; i++) {
        const x = -9.6 + i * 6.4;
        column(x, 1.2, 10.2, 10.6, .78, warm);
      }
      const hallDoor = new THREE.Mesh(new THREE.BoxGeometry(4.2, 8.4, 1.0), dark);
      hallDoor.position.set(0, 1.2 + 4.2, 10.1); scene.add(hallDoor);

      // قدس الأقداس
      const naos = new THREE.Mesh(new THREE.BoxGeometry(16, 10.4, 12), stone);
      naos.position.set(0, 1.2 + 5.2, -12); scene.add(naos);
      const naosRoof = new THREE.Mesh(new THREE.BoxGeometry(16.8, .9, 12.8), warm);
      naosRoof.position.set(0, 1.2 + 10.8, -12); scene.add(naosRoof);
      const naosDoor = new THREE.Mesh(new THREE.BoxGeometry(3.4, 6.4, .8), dark);
      naosDoor.position.set(0, 1.2 + 3.2, -6.1); scene.add(naosDoor);

      // كتل ساقطة ونخيل بره السور
      [[18, 34], [-19, 30], [22, 20]].forEach(([x, z]) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 1.8), shade);
        b.position.set(x, 1.9, z); b.rotation.y = .4; scene.add(b);
      });
      palm(-30, 22, 7, 1); palm(-33, 8, 5.6, .9); palm(30, 18, 6.4, .95); palm(33, -6, 5.4, .85);
    }
  });
}
