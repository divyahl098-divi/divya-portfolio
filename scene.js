/* Bold, unmistakable 3D visuals with Three.js: layered 3D creative hero sculpture + floating 3D gallery background */
(function () {
  if (typeof THREE === 'undefined') return;
  try {
    var t = document.createElement('canvas');
    if (!(t.getContext('webgl') || t.getContext('experimental-webgl'))) return;
  } catch (err) { return; }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = window.innerWidth < 760;
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  var spinBoost = 0;

  window.addEventListener('mousemove', function (e) {
    mouse.tx = e.clientX / window.innerWidth - 0.5;
    mouse.ty = e.clientY / window.innerHeight - 0.5;
  });

  function makeRenderer(canvas) {
    var r = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    return r;
  }
  function size(r, cam, el) {
    var w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  function softDotTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(32, 32, 4, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.45, 'rgba(255,255,255,0.85)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  function symbolTexture(text, color, glow) {
    var c = document.createElement('canvas');
    c.width = c.height = 160;
    var g = c.getContext('2d');
    g.font = '800 58px "JetBrains Mono", monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = glow;
    g.shadowBlur = 16;
    g.fillStyle = color;
    g.fillText(text, 80, 80);
    return new THREE.CanvasTexture(c);
  }

  var dotTex = softDotTexture();

  /* ---------- Hero 3D Creative Sculpture ---------- */
  var hc = document.getElementById('hero-canvas');
  var heroR, heroS, heroCam, heroGroup, shell, ring1, ring2, sat1, sat2, knot, diamond, cube, dodeca, heroDust;
  var pl1, pl2, pl3, symbols = [];
  var lightSymTex = [], darkSymTex = [];

  if (hc) {
    heroR = makeRenderer(hc);
    heroS = new THREE.Scene();
    heroCam = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    heroCam.position.z = 10.6;

    heroGroup = new THREE.Group();
    heroS.add(heroGroup);

    heroS.add(new THREE.AmbientLight(0xffffff, 0.9));
    pl1 = new THREE.PointLight(0x2E7D67, 2.6, 35);
    pl1.position.set(6, 5, 8);
    heroS.add(pl1);
    pl2 = new THREE.PointLight(0xB84565, 2.6, 35);
    pl2.position.set(-6, -4, 7);
    heroS.add(pl2);
    pl3 = new THREE.PointLight(0xE3A441, 2.0, 30);
    pl3.position.set(0, 6, 4);
    heroS.add(pl3);

    /* Bold outer geometric cage orbiting outside the Polaroid */
    shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(4.55, 1),
      new THREE.MeshBasicMaterial({ color: 0xB84565, wireframe: true, transparent: true, opacity: 0.38 })
    );
    heroGroup.add(shell);

    /* Thick dual 3D orbital rings + glowing satellites */
    ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(4.15, 0.068, 16, 100),
      new THREE.MeshStandardMaterial({ color: 0xD98B1E, emissive: 0x8F5300, emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.65 })
    );
    ring1.rotation.set(1.12, 0.32, 0);
    sat1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0xFFD166, emissive: 0xC98D28, emissiveIntensity: 0.5, roughness: 0.18, metalness: 0.5 })
    );
    sat1.position.set(4.15, 0, 0);
    ring1.add(sat1);
    heroGroup.add(ring1);

    ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.45, 0.056, 16, 100),
      new THREE.MeshStandardMaterial({ color: 0x2E7D67, emissive: 0x164A3B, emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.6 })
    );
    ring2.rotation.set(-0.92, 0.58, 0.22);
    sat2 = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      new THREE.MeshStandardMaterial({ color: 0x49B596, emissive: 0x1E5E4C, emissiveIntensity: 0.45, roughness: 0.2, metalness: 0.6 })
    );
    sat2.position.set(-4.45, 0, 0);
    ring2.add(sat2);
    heroGroup.add(ring2);

    /* Prominent glossy 3D art pieces framing the four corners outside the Polaroid */
    knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.62, 0.19, 100, 16),
      new THREE.MeshStandardMaterial({ color: 0x2E7D67, metalness: 0.58, roughness: 0.18, emissive: 0x0A3D2F, emissiveIntensity: 0.35 })
    );
    knot.position.set(3.8, 2.75, 1.35);
    heroGroup.add(knot);

    diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.76, 0),
      new THREE.MeshStandardMaterial({ color: 0xE3A441, metalness: 0.65, roughness: 0.16, emissive: 0x8A5A10, emissiveIntensity: 0.28 })
    );
    diamond.position.set(-3.95, 2.55, 1.25);
    heroGroup.add(diamond);

    cube = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.84, 0.84),
      new THREE.MeshStandardMaterial({ color: 0xB84565, metalness: 0.48, roughness: 0.22, emissive: 0x4F1327, emissiveIntensity: 0.28 })
    );
    cube.position.set(-3.75, -2.75, 1.3);
    heroGroup.add(cube);

    dodeca = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.66, 0),
      new THREE.MeshStandardMaterial({ color: 0x6F5CD1, metalness: 0.52, roughness: 0.2, emissive: 0x2C2068, emissiveIntensity: 0.3 })
    );
    dodeca.position.set(3.85, -2.65, 1.15);
    heroGroup.add(dodeca);

    /* Orbiting sparkle dust halo */
    var dN = mobile ? 55 : 120;
    var dPos = new Float32Array(dN * 3);
    for (var d = 0; d < dN; d++) {
      var ang = Math.random() * Math.PI * 2;
      var rad = 3.5 + Math.random() * 2.1;
      dPos[d * 3] = Math.cos(ang) * rad;
      dPos[d * 3 + 1] = Math.sin(ang) * rad * 0.86;
      dPos[d * 3 + 2] = (Math.random() - 0.5) * 3.6;
    }
    var dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
    heroDust = new THREE.Points(dg, new THREE.PointsMaterial({
      color: 0xC45B76, map: dotTex, size: 0.36, transparent: true, opacity: 0.85, depthWrite: false
    }));
    heroGroup.add(heroDust);

    /* Crisp theme-aware floating code/creative symbols */
    var syms = ['</>', '{ }', 'AI', 'Py', 'JS', '01', '★', '[ ]'];
    var lightCols = ['#A93758', '#256B57', '#B56E0C', '#5B48BD'];
    var darkCols = ['#00F5D4', '#FFD166', '#A9A4FF', '#FF8FAB'];
    syms.forEach(function (s, i) {
      lightSymTex.push(symbolTexture(s, lightCols[i % lightCols.length], 'rgba(255,255,255,0.65)'));
      darkSymTex.push(symbolTexture(s, darkCols[i % darkCols.length], darkCols[i % darkCols.length]));
      var sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: lightSymTex[i],
        transparent: true,
        depthWrite: false
      }));
      var a = (i / syms.length) * Math.PI * 2;
      var rad2 = 4.65 + (i % 2) * 0.55;
      sp.position.set(Math.cos(a) * rad2, Math.sin(a) * rad2 * 0.82, ((i % 3) - 1) * 1.15);
      sp.scale.set(1.25, 1.25, 1);
      sp.userData = { a: a, rad: rad2, speed: 0.16 + (i % 3) * 0.045, z: sp.position.z };
      heroGroup.add(sp);
      symbols.push(sp);
    });

    var hv = document.querySelector('.hero-visual');
    if (hv) {
      hv.addEventListener('click', function () { spinBoost = Math.min(spinBoost + 3.0, 6); });
    }
    size(heroR, heroCam, hc);
  }

  /* ---------- Background 3D Parallax Field ---------- */
  var bc = document.getElementById('bg-canvas');
  var bgR = makeRenderer(bc);
  var bgS = new THREE.Scene();
  var bgCam = new THREE.PerspectiveCamera(58, 1, 0.1, 220);
  bgCam.position.z = 31;

  var N = mobile ? 90 : 210;
  var pos = new Float32Array(N * 3);
  for (var i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 94;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 68;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 44;
  }
  var pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  var points = new THREE.Points(pg, new THREE.PointsMaterial({
    color: 0xC45B76, map: dotTex, size: mobile ? 0.85 : 1.15, transparent: true, opacity: 0.68, depthWrite: false
  }));
  bgS.add(points);

  var shapes = new THREE.Group();
  bgS.add(shapes);
  var geos = [
    new THREE.OctahedronGeometry(2.6, 0),
    new THREE.TetrahedronGeometry(2.6, 0),
    new THREE.IcosahedronGeometry(2.3, 0),
    new THREE.TorusGeometry(2.0, 0.45, 12, 32),
    new THREE.DodecahedronGeometry(2.2, 0)
  ];
  var shapeCount = mobile ? 7 : 14;
  for (var k = 0; k < shapeCount; k++) {
    var wire = new THREE.Mesh(
      geos[k % geos.length],
      new THREE.MeshBasicMaterial({ color: 0xB84565, wireframe: true, transparent: true, opacity: 0.36 })
    );
    var inner = new THREE.Mesh(
      geos[k % geos.length],
      new THREE.MeshBasicMaterial({ color: 0xE3A441, transparent: true, opacity: 0.12, depthWrite: false })
    );
    inner.scale.setScalar(0.84);
    wire.add(inner);
    /* Spread shapes neatly across left, right, and depth layers */
    var side = k % 2 === 0 ? -1 : 1;
    wire.position.set(
      side * (16 + Math.random() * 24),
      (Math.random() - 0.5) * 42,
      (Math.random() - 0.5) * 24 - 6
    );
    wire.userData = {
      rx: (Math.random() * 0.008 + 0.003) * (k % 2 ? 1 : -1),
      ry: (Math.random() * 0.008 + 0.003),
      y0: wire.position.y,
      ph: Math.random() * Math.PI * 2,
      amp: 1.5 + Math.random() * 1.6,
      inner: inner
    };
    shapes.add(wire);
  }

  function resizeAll() {
    mobile = window.innerWidth < 760;
    size(bgR, bgCam, bc);
    if (heroR) size(heroR, heroCam, hc);
  }
  window.addEventListener('resize', resizeAll);
  resizeAll();

  /* Adapt 3D palette clearly for both Lights ON and Dark Mode */
  function syncSceneTheme(isDark) {
    points.material.color.setHex(isDark ? 0x9C94FF : 0xB84565);
    points.material.opacity = isDark ? 0.92 : 0.65;

    shapes.children.forEach(function (m, idx) {
      if (isDark) {
        var dc = idx % 3 === 0 ? 0x00F5D4 : (idx % 3 === 1 ? 0x857CFF : 0xFFD166);
        m.material.color.setHex(dc);
        m.material.opacity = 0.44;
        m.userData.inner.material.color.setHex(dc);
        m.userData.inner.material.opacity = 0.14;
      } else {
        var lc = idx % 3 === 0 ? 0xB84565 : (idx % 3 === 1 ? 0x2E7D67 : 0xD98B1E);
        m.material.color.setHex(lc);
        m.material.opacity = 0.34;
        m.userData.inner.material.color.setHex(lc);
        m.userData.inner.material.opacity = 0.1;
      }
    });

    if (heroR) {
      shell.material.color.setHex(isDark ? 0x857CFF : 0xB84565);
      shell.material.opacity = isDark ? 0.45 : 0.36;
      ring1.material.color.setHex(isDark ? 0xFFD166 : 0xD98B1E);
      ring2.material.color.setHex(isDark ? 0x00E5B8 : 0x2E7D67);
      heroDust.material.color.setHex(isDark ? 0xFFD166 : 0xB84565);
      heroDust.material.opacity = isDark ? 0.95 : 0.78;
      pl1.color.setHex(isDark ? 0x00F5D4 : 0x2E7D67);
      pl2.color.setHex(isDark ? 0x857CFF : 0xB84565);
      pl3.color.setHex(isDark ? 0xFFD166 : 0xE3A441);
      knot.material.color.setHex(isDark ? 0x00D9B5 : 0x2E7D67);
      cube.material.color.setHex(isDark ? 0x857CFF : 0xB84565);
      diamond.material.color.setHex(isDark ? 0xFFD166 : 0xE3A441);
      dodeca.material.color.setHex(isDark ? 0xB4ADFF : 0x6F5CD1);
      symbols.forEach(function (sp, i) {
        sp.material.map = isDark ? darkSymTex[i] : lightSymTex[i];
        sp.material.needsUpdate = true;
      });
    }
  }
  syncSceneTheme(document.body.classList.contains('dark-mode'));
  window.addEventListener('themechange', function (e) {
    syncSceneTheme(e.detail ? e.detail.dark : document.body.classList.contains('dark-mode'));
  });

  /* ---------- Animation Loop ---------- */
  var clock = new THREE.Clock();
  var heroVisible = true;
  var running = true;
  if ('IntersectionObserver' in window && hc) {
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }).observe(hc);
  }
  document.addEventListener('visibilitychange', function () {
    running = !document.hidden;
    if (running) tick();
  });

  function tick() {
    if (!running) return;
    var t = clock.getElapsedTime();
    var sy = window.scrollY;
    var sp = reduce ? 0 : 1;

    mouse.x += (mouse.tx - mouse.x) * 0.07;
    mouse.y += (mouse.ty - mouse.y) * 0.07;
    spinBoost *= 0.94;
    var mult = 1 + spinBoost;

    var maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    var prog = sy / maxScroll;
    points.rotation.y = (t * 0.03 + prog * 0.6) * sp;
    points.rotation.x = Math.sin(t * 0.1) * 0.1 * sp + prog * 0.3;
    bgCam.position.x = mouse.x * 6.5;
    bgCam.position.y = -mouse.y * 4.2 - sy * 0.006;
    bgCam.position.z = 31 - Math.sin(prog * Math.PI) * 6;
    bgCam.lookAt(0, -sy * 0.006, 0);

    shapes.children.forEach(function (m) {
      m.rotation.x += m.userData.rx * sp;
      m.rotation.y += m.userData.ry * sp;
      m.position.y = m.userData.y0 + Math.sin(t * 0.6 + m.userData.ph) * m.userData.amp * sp;
    });
    bgR.render(bgS, bgCam);

    if (heroR && heroVisible) {
      shell.rotation.y = t * 0.18 * sp * mult;
      shell.rotation.x = t * 0.09 * sp;
      ring1.rotation.z = t * 0.48 * sp * mult;
      ring2.rotation.z = -t * 0.36 * sp * mult;
      heroDust.rotation.y = -t * 0.14 * sp;
      heroDust.rotation.z = t * 0.08 * sp;

      knot.rotation.x = t * 0.72 * sp * mult;
      knot.rotation.y = t * 0.95 * sp * mult;
      knot.position.y = 2.75 + Math.sin(t * 1.15) * 0.32 * sp;

      diamond.rotation.y = t * 1.0 * sp * mult;
      diamond.rotation.x = t * 0.45 * sp;
      diamond.position.y = 2.55 + Math.sin(t * 1.3 + 1.4) * 0.34 * sp;

      cube.rotation.x = t * 0.8 * sp * mult;
      cube.rotation.y = t * 0.95 * sp * mult;
      cube.position.y = -2.75 + Math.sin(t * 1.05 + 2.6) * 0.3 * sp;

      dodeca.rotation.x = -t * 0.65 * sp * mult;
      dodeca.rotation.z = t * 0.85 * sp * mult;
      dodeca.position.y = -2.65 + Math.sin(t * 1.2 + 4.1) * 0.32 * sp;

      symbols.forEach(function (s, idx) {
        var a = s.userData.a + t * s.userData.speed * sp * mult;
        s.position.x = Math.cos(a) * s.userData.rad;
        s.position.y = Math.sin(a) * s.userData.rad * 0.82 + Math.sin(t * 1.5 + idx) * 0.2 * sp;
        s.position.z = s.userData.z + Math.cos(a) * 0.65;
      });

      var scrollTilt = Math.min(sy * 0.0014, 0.6);
      heroGroup.rotation.y += ((mouse.x * 0.95 + scrollTilt) - heroGroup.rotation.y) * 0.07;
      heroGroup.rotation.x += ((mouse.y * 0.6) - heroGroup.rotation.x) * 0.07;
      heroR.render(heroS, heroCam);
    }

    if (!reduce || !tick.once) {
      tick.once = true;
      requestAnimationFrame(tick);
    }
  }
  tick();
})();
