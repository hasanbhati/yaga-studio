/**
 * YAGA STUDIO — 3D WebGL Engine (Three.js)
 * Zawiera:
 * 1. Hero 3D Showcase: Interaktywny medalion Yaga Studio z różowego złota z lewitacją i drobinkami
 * 2. 3D Facial Tension Explorer: Model 3D twarzy z punktami napięć i akupresury
 * 3. 3D Mindful Breathing Sphere: Organiczna bryła oddechu 4-7-8
 */

(function () {
  'use strict';

  // Sprawdzenie dostępności Three.js
  if (typeof THREE === 'undefined') {
    console.warn('Three.js nie został załadowany.');
    return;
  }

  /* ==========================================================================
     1. HERO 3D MEDALLION SHOWCASE
     ========================================================================== */
  function initHeroMedallion() {
    const canvas = document.getElementById('hero-3d-canvas');
    if (!canvas) return;

    const container = canvas.parentElement;
    let width = container.clientWidth || 500;
    let height = container.clientHeight || 520;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Oświetlenie szmaragdowo-złote
    const ambientLight = new THREE.AmbientLight(0x0c241c, 2.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xf7c9bc, 3.0); // Ciepłe różowe złoto
    dirLight1.position.set(4, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xe39782, 1.8);
    dirLight2.position.set(-4, -2, 2);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffecd6, 2.0, 10);
    pointLight.position.set(0, 0, 3.5);
    scene.add(pointLight);

    // Grupa medalionu
    const medallionGroup = new THREE.Group();
    scene.add(medallionGroup);

    // Tekstura logo
    const textureLoader = new THREE.TextureLoader();
    const logoTexture = textureLoader.load('assets/images/logo_medallion.jpg');
    logoTexture.encoding = THREE.sRGBEncoding || 3001;
    logoTexture.center.set(0.5, 0.5);
    logoTexture.rotation = Math.PI / 2;

    // Kształt cylindra medalionu
    const radius = 1.6;
    const thickness = 0.14;
    const cylinderGeo = new THREE.CylinderGeometry(radius, radius, thickness, 64);

    // Materiał boczny (metaliczny brzeg z różowego złota)
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xdf8f7b,
      metalness: 0.88,
      roughness: 0.22,
    });

    // Materiał awersu z logo
    const faceMat = new THREE.MeshStandardMaterial({
      map: logoTexture,
      metalness: 0.35,
      roughness: 0.35,
    });

    // Materiał rewersu (złocona pieczęć Yaga Studio)
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x091f18,
      metalness: 0.7,
      roughness: 0.3,
    });

    // Mesh medalionu: boki, góra (awers), dół (rewers)
    const medallionMesh = new THREE.Mesh(cylinderGeo, [rimMat, faceMat, backMat]);
    // Obrót, by twarz medalionu patrzyła na wprost kamery
    medallionMesh.rotation.x = Math.PI / 2;
    medallionGroup.add(medallionMesh);

    // Złoty pierścień aureoli wokół medalionu
    const ringGeo = new THREE.TorusGeometry(radius * 1.15, 0.02, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xe39782,
      metalness: 0.95,
      roughness: 0.15,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    medallionGroup.add(ringMesh);

    // Cząsteczki / unoszące się liście w 3D wokół medalionu
    const particleCount = 45;
    const particlesGroup = new THREE.Group();
    medallionGroup.add(particlesGroup);

    const leafGeo = new THREE.ConeGeometry(0.06, 0.2, 4);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0xe39782,
      metalness: 0.8,
      roughness: 0.3,
    });

    const particleData = [];
    for (let i = 0; i < particleCount; i++) {
      const pMesh = new THREE.Mesh(leafGeo, leafMat);
      const angle = Math.random() * Math.PI * 2;
      const dist = 1.9 + Math.random() * 1.4;
      const z = (Math.random() - 0.5) * 2.0;
      pMesh.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist, z);
      pMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      particlesGroup.add(pMesh);

      particleData.push({
        mesh: pMesh,
        speed: 0.003 + Math.random() * 0.007,
        rotSpeed: 0.01 + Math.random() * 0.02,
        angle: angle,
        dist: dist,
        baseZ: z
      });
    }

    // Interakcja myszą / ruchem kursora (Parallax)
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let isHovered = false;

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = x * 0.7;
      targetRotX = y * 0.5;
    });

    canvas.addEventListener('mouseenter', () => { isHovered = true; });
    canvas.addEventListener('mouseleave', () => {
      isHovered = false;
      targetRotX = 0;
      targetRotY = 0;
    });

    // Kliknięcie — obrót medalionu o 360 stopni
    let extraSpin = 0;
    canvas.addEventListener('click', () => {
      extraSpin += Math.PI * 2;
    });

    // Pętla animacji
    let clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Płynna lewitacja góra/dół
      medallionGroup.position.y = Math.sin(time * 1.2) * 0.12;

      // Płynne tłumienie obrotu ku celowi
      medallionGroup.rotation.y += (targetRotY - medallionGroup.rotation.y) * 0.06;
      medallionGroup.rotation.x += (targetRotX - medallionGroup.rotation.x) * 0.06;

      // Delikatne falowanie pierścienia
      ringMesh.rotation.z = time * 0.15;

      // Dodatkowy spin po kliknięciu
      if (extraSpin > 0.01) {
        medallionMesh.rotation.y += 0.08;
        extraSpin -= 0.08;
      }

      // Animacja pływających cząsteczek
      for (let i = 0; i < particleData.length; i++) {
        const p = particleData[i];
        p.angle += p.speed;
        p.mesh.position.x = Math.cos(p.angle) * p.dist;
        p.mesh.position.y = Math.sin(p.angle) * p.dist;
        p.mesh.position.z = p.baseZ + Math.sin(time + i) * 0.15;
        p.mesh.rotation.x += p.rotSpeed;
        p.mesh.rotation.y += p.rotSpeed * 0.7;
      }

      renderer.render(scene, camera);
    }
    animate();

    // Resize
    window.addEventListener('resize', () => {
      width = container.clientWidth || 500;
      height = container.clientHeight || 520;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
  }

  /* ==========================================================================
     2. 3D FACIAL TENSION & ACUPRESSURE EXPLORER
     ========================================================================== */
  function initTension3DExplorer() {
    const canvas = document.getElementById('tension-3d-canvas');
    if (!canvas) return;

    const container = canvas.parentElement;
    let width = container.clientWidth || 600;
    let height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0, 5.0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Światło
    const amb = new THREE.AmbientLight(0x0e2b21, 2.0);
    scene.add(amb);

    const dir = new THREE.DirectionalLight(0xf7c9bc, 2.5);
    dir.position.set(3, 4, 3);
    scene.add(dir);

    const headGroup = new THREE.Group();
    scene.add(headGroup);

    // Kształt profilu głowy / twarzy z eleganckich konturów różowego złota
    // Rzeźba twarzy z łuków i koncentrycznych powięzi
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xdf8f7b,
      transparent: true,
      opacity: 0.55,
      linewidth: 1
    });

    const highlightLineMat = new THREE.LineBasicMaterial({
      color: 0xf7c9bc,
      transparent: true,
      opacity: 0.9,
      linewidth: 2
    });

    // Generowanie harmonijnych konturów twarzy w 3D
    const faceContourPoints = [
      new THREE.Vector3(0, 1.8, 0.2),    // Szczyt czoła
      new THREE.Vector3(0.5, 1.4, 0.8),  // Łuk brwiowy
      new THREE.Vector3(0.7, 0.9, 1.25), // Nos / nasada
      new THREE.Vector3(0.85, 0.3, 1.45),// Czubek nosa
      new THREE.Vector3(0.55, -0.1, 1.1),// Warga górna
      new THREE.Vector3(0.65, -0.4, 1.15),// Warga dolna
      new THREE.Vector3(0.7, -0.9, 1.0), // Bródka
      new THREE.Vector3(0.3, -1.3, 0.4), // Podbródek
      new THREE.Vector3(0, -1.8, -0.2),  // Szyja przód
      new THREE.Vector3(-0.7, -1.5, -0.8),// Szyja tył
      new THREE.Vector3(-1.2, -0.6, -0.9),// Potylica
      new THREE.Vector3(-1.1, 0.6, -0.8), // Tył głowy
      new THREE.Vector3(-0.6, 1.5, -0.3), // Ciemię
      new THREE.Vector3(0, 1.8, 0.2)     // Domknięcie
    ];

    const faceCurve = new THREE.CatmullRomCurve3(faceContourPoints, true);
    const curvePoints = faceCurve.getPoints(120);
    const curveGeo = new THREE.BufferGeometry().setFromPoints(curvePoints);
    const mainContour = new THREE.Line(curveGeo, highlightLineMat);
    headGroup.add(mainContour);

    // Dodatkowe linie powięzi i konturów w 3D (żuchwa, policzek, skroń)
    const jawPoints = [
      new THREE.Vector3(0.7, -0.9, 1.0),
      new THREE.Vector3(0.9, -0.7, 0.3),
      new THREE.Vector3(0.8, -0.3, -0.4),
      new THREE.Vector3(0.5, 0.2, -0.5)
    ];
    const jawCurve = new THREE.CatmullRomCurve3(jawPoints);
    headGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(jawCurve.getPoints(50)), lineMat));

    const cheekPoints = [
      new THREE.Vector3(0.5, 1.4, 0.8),
      new THREE.Vector3(1.1, 0.4, 0.5),
      new THREE.Vector3(0.8, -0.2, 0.8),
      new THREE.Vector3(0.55, -0.1, 1.1)
    ];
    const cheekCurve = new THREE.CatmullRomCurve3(cheekPoints);
    headGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cheekCurve.getPoints(50)), lineMat));

    // Poziome pierścienie powięziowe dla przestrzennego wyglądu 3D
    const ringHeights = [1.3, 0.8, 0.3, -0.2, -0.7, -1.2];
    ringHeights.forEach((h, idx) => {
      const radiusX = 1.0 - Math.abs(h * 0.25);
      const radiusZ = 1.1 - Math.abs(h * 0.2);
      const ringPts = [];
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        ringPts.push(new THREE.Vector3(Math.cos(a) * radiusX, h, Math.sin(a) * radiusZ));
      }
      const ringG = new THREE.BufferGeometry().setFromPoints(ringPts);
      headGroup.add(new THREE.Line(ringG, lineMat));
    });

    // 5 Kluczowych Punktów Napięć & Akupresury z briefu Yaga Studio
    const tensionNodes = [
      {
        id: 'masseter',
        name: 'Mięśnie żwacze i żuchwa',
        pos: new THREE.Vector3(0.85, -0.45, 0.4),
        technique: 'Masaż transbukalny & Korugi',
        desc: 'Rejon chronicznego zaciskania zębów, stresu i bruksizmu. Praca transbukalna uwalnia powięź od wewnątrz jamy ustnej, przywracając lekkość całej dolnej partii twarzy.'
      },
      {
        id: 'yintang',
        name: 'Punkt Yintang i czoło',
        pos: new THREE.Vector3(0.45, 1.35, 0.85),
        technique: 'Akupunktura twarzy',
        desc: 'Punkt zwany Trzecim Okiem. Precyzyjne mikroigły wyciszają gonitwę myśli, redukują napięciowe bóle głowy i wygładzają tzw. lwią zmarszczkę bez toksyny botulinowej.'
      },
      {
        id: 'temples',
        name: 'Skronie i okolice oczu',
        pos: new THREE.Vector3(0.9, 0.7, 0.55),
        technique: 'Drenaż limfatyczny & Zoga Face',
        desc: 'Strefa zatrzymywania płynów i zmęczenia wzrokowego. Odpowiednie techniki drenujące odprowadzają limfę, rozjaśniają spojrzenie i likwidują poranne obrzęki.'
      },
      {
        id: 'cheeks',
        name: 'Powięź policzkowa i kość jarzmowa',
        pos: new THREE.Vector3(0.95, 0.15, 0.8),
        technique: 'Kobido & Integracja Zoga',
        desc: 'Głęboki lifting powięziowy. Przywraca sprężystość i prawidłowe ułożenie tkanek, pobudzając mikrokrążenie i wydobywając naturalny owal twarzy.'
      },
      {
        id: 'neck',
        name: 'Szyja, dekolt i mięsień szeroki',
        pos: new THREE.Vector3(0.4, -1.35, 0.35),
        technique: 'Uwalnianie mięśniowo-powięziowe',
        desc: 'Baza swobodnego przepływu i prawidłowej postawy. Rozluźnienie mięśnia szerokiego szyi uwalnia napięcie ściągające twarz w dół i otwiera klatkę piersiową.'
      }
    ];

    const nodeMeshes = [];
    const sphereGeo = new THREE.SphereGeometry(0.09, 24, 24);
    const pulseRingGeo = new THREE.RingGeometry(0.1, 0.18, 32);

    tensionNodes.forEach((node, i) => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(node.pos);

      // Kula punktu
      const sphereMat = new THREE.MeshStandardMaterial({
        color: i === 0 ? 0xfff0ea : 0xe39782,
        emissive: 0xc87b66,
        emissiveIntensity: 0.6,
        metalness: 0.7,
        roughness: 0.2
      });
      const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
      sphereMesh.userData = node;
      nodeGroup.add(sphereMesh);

      // Pulsujący pierścień
      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0xf7c9bc,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7
      });
      const pulseMesh = new THREE.Mesh(pulseRingGeo, pulseMat);
      pulseMesh.lookAt(camera.position);
      nodeGroup.add(pulseMesh);

      headGroup.add(nodeGroup);
      nodeMeshes.push({ group: nodeGroup, sphere: sphereMesh, pulse: pulseMesh, data: node });
    });

    // Obsługa myszy / obracanie przeciąganiem (drag orbit)
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let rotVelX = 0;
    let rotVelY = 0.003; // Wolny naturalny obrót na start

    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      headGroup.rotation.y += deltaX * 0.008;
      headGroup.rotation.x += deltaY * 0.008;
      rotVelX = deltaY * 0.002;
      rotVelY = deltaX * 0.002;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    });

    // Obsługa dotyku na smartfonach
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMouseX = e.touches[0].clientX;
        prevMouseY = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => { isDragging = false; });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMouseX;
      const deltaY = e.touches[0].clientY - prevMouseY;
      headGroup.rotation.y += deltaX * 0.008;
      headGroup.rotation.x += deltaY * 0.008;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    }, { passive: true });

    // Raycasting do klikania punktów
    const raycaster = new THREE.Raycaster();
    const mousePos = new THREE.Vector2();

    function setActiveNode(nodeData) {
      // Aktualizacja panelu HTML
      const titleEl = document.getElementById('tension-point-name');
      const descEl = document.getElementById('tension-point-desc');
      const badgeEl = document.getElementById('tension-service-badge');

      if (titleEl) titleEl.textContent = nodeData.name;
      if (descEl) descEl.textContent = nodeData.desc;
      if (badgeEl) badgeEl.textContent = 'Rytuał: ' + nodeData.technique;

      // Aktualizacja przycisków w panelu
      document.querySelectorAll('.point-btn').forEach(btn => {
        if (btn.dataset.pointId === nodeData.id) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      // Podświetlenie kuli w 3D
      nodeMeshes.forEach(item => {
        if (item.data.id === nodeData.id) {
          item.sphere.material.color.setHex(0xffffff);
          item.sphere.material.emissiveIntensity = 1.0;
        } else {
          item.sphere.material.color.setHex(0xe39782);
          item.sphere.material.emissiveIntensity = 0.5;
        }
      });
    }

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mousePos.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mousePos, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes.map(m => m.sphere));
      if (intersects.length > 0) {
        const clickedNode = intersects[0].object.userData;
        setActiveNode(clickedNode);
      }
    });

    // Podpięcie przycisków HTML
    document.querySelectorAll('.point-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.pointId;
        const targetNode = tensionNodes.find(n => n.id === id);
        if (targetNode) {
          setActiveNode(targetNode);
        }
      });
    });

    // Przyciski resetu widoku / auto-obrotu
    const btnAutoRot = document.getElementById('btn-auto-rotate');
    let autoRotate = true;
    if (btnAutoRot) {
      btnAutoRot.addEventListener('click', () => {
        autoRotate = !autoRotate;
        btnAutoRot.classList.toggle('active', autoRotate);
      });
    }

    // Ustawienie początkowego aktywnego węzła
    setActiveNode(tensionNodes[0]);

    // Pętla animacji
    let clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      if (!isDragging && autoRotate) {
        headGroup.rotation.y += 0.005;
      }

      // Animacja pulsowania pierścieni wokół węzłów
      nodeMeshes.forEach((item, i) => {
        const scale = 1 + Math.sin(time * 3 + i) * 0.25;
        item.pulse.scale.set(scale, scale, 1);
        item.pulse.lookAt(camera.position);
      });

      renderer.render(scene, camera);
    }
    animate();

    // Resize
    window.addEventListener('resize', () => {
      width = container.clientWidth || 600;
      height = container.clientHeight || 520;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
  }

  /* ==========================================================================
     3. 3D MINDFUL BREATHING SPHERE (RYTM 4-7-8)
     ========================================================================== */
  function initBreathing3DSphere() {
    const canvas = document.getElementById('breathing-3d-canvas');
    if (!canvas) return;

    const width = 280;
    const height = 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 20);
    camera.position.set(0, 0, 3.8);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const amb = new THREE.AmbientLight(0x0e2b21, 2);
    scene.add(amb);

    const dir = new THREE.DirectionalLight(0xf7c9bc, 2.8);
    dir.position.set(2, 3, 2);
    scene.add(dir);

    // Kula z ikozaedru w różowym złocie
    const sphereGeo = new THREE.IcosahedronGeometry(1.0, 3);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0xdf8f7b,
      wireframe: true,
      wireframeLinewidth: 1.5,
      metalness: 0.8,
      roughness: 0.3
    });
    const breathingMesh = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(breathingMesh);

    // Wewnętrzne jądro luminescencji
    const innerGeo = new THREE.SphereGeometry(0.65, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xf7c9bc,
      transparent: true,
      opacity: 0.4
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);

    // Logika cyklu oddechowego 4 - 4 - 6 sekund (Wdech 4s, Zatrzymanie 4s, Wydech 6s = 14s cykl)
    const cycleTotal = 14;
    const txtInst = document.getElementById('breathing-text');
    const txtTimer = document.getElementById('breathing-timer');
    let isBreathingActive = true;

    const btnToggle = document.getElementById('btn-breathe-toggle');
    if (btnToggle) {
      btnToggle.addEventListener('click', () => {
        isBreathingActive = !isBreathingActive;
        btnToggle.textContent = isBreathingActive ? 'Zatrzymaj ćwiczenie' : 'Wznów ćwiczenie';
      });
    }

    let clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      breathingMesh.rotation.x = time * 0.2;
      breathingMesh.rotation.y = time * 0.25;

      if (isBreathingActive) {
        const cycleProgress = time % cycleTotal;
        let scale = 0.8;
        let instruction = 'Wdech...';
        let countdown = 0;

        if (cycleProgress < 4) {
          // Faza 1: Wdech (0 - 4s)
          const p = cycleProgress / 4;
          scale = 0.75 + p * 0.55; // 0.75 -> 1.3
          instruction = 'Wdech przez nos (4s)';
          countdown = (4 - cycleProgress).toFixed(1);
        } else if (cycleProgress < 8) {
          // Faza 2: Zatrzymanie (4 - 8s)
          scale = 1.3;
          instruction = 'Zatrzymaj powietrze (4s)';
          countdown = (8 - cycleProgress).toFixed(1);
        } else {
          // Faza 3: Spokojny wydech (8 - 14s)
          const p = (cycleProgress - 8) / 6;
          scale = 1.3 - p * 0.55; // 1.3 -> 0.75
          instruction = 'Spokojny wydech ustami (6s)';
          countdown = (14 - cycleProgress).toFixed(1);
        }

        breathingMesh.scale.set(scale, scale, scale);
        innerMesh.scale.set(scale * 0.85, scale * 0.85, scale * 0.85);

        if (txtInst) txtInst.textContent = instruction;
        if (txtTimer) txtTimer.textContent = `Pozostało: ${countdown}s`;
      }

      renderer.render(scene, camera);
    }
    animate();
  }

  // Inicjalizacja po załadowaniu DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initHeroMedallion();
      initTension3DExplorer();
      initBreathing3DSphere();
    });
  } else {
    initHeroMedallion();
    initTension3DExplorer();
    initBreathing3DSphere();
  }

})();
