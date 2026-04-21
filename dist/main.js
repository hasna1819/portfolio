/**
 * ============================================================
 *  HASNA PORTFOLIO — main.js
 *  Premium 3D Interactive Portfolio
 *  Sections: Loader · Cursor · Navbar · Hero Three.js ·
 *            Typing · Stats · Scroll Reveal · Skills Three.js ·
 *            Contact Particles · Parallax · Form
 * ============================================================
 */

/* ============================================================
   0. MOBILE DETECTION
   ============================================================ */
const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent)
  || window.innerWidth < 768;

if (isMobile) document.body.classList.add('mobile');

/* ============================================================
   1. PAGE LOADER
   ============================================================ */
(function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Kick off entry animations once loaded
      document.querySelectorAll('.hero-content > *').forEach((el, i) => {
        el.style.animationDelay = `${i * 0.12}s`;
      });
    }, 900);
  });
})();

/* ============================================================
   2. CUSTOM CURSOR
   ============================================================ */
(function initCursor() {
  if (isMobile) return;

  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Smooth follower
  function animateCursor() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover state on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .project-card, .tech-tag, .social-link, .contact-detail-item');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
})();

/* ============================================================
   3. NAVBAR — scroll + hamburger
   ============================================================ */
(function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('nav-links');
  const allLinks   = document.querySelectorAll('.nav-link');

  // Scroll state
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click (mobile)
  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active link via IntersectionObserver
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 120) current = sec.id;
    });
    allLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }
})();

/* ============================================================
   4. SMOOTH SCROLL for all anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============================================================
   5. HERO THREE.JS — Starfield + Glowing Sphere + Nebula
   ============================================================ */
(function initHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  /* Scene setup */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true });
  renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.z = 80;

  /* ── Starfield ── */
  const starCount = isMobile ? 800 : 2000;
  const starGeo   = new THREE.BufferGeometry();
  const starPos   = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount * 3; i++) {
    starPos[i] = (Math.random() - 0.5) * 500;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));

  const starMat = new THREE.PointsMaterial({
    color:       0xccccff,
    size:        isMobile ? 0.25 : 0.35,
    transparent: true,
    opacity:     0.75,
    sizeAttenuation: true
  });

  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* ── Nebula cloud particles ── */
  if (!isMobile) {
    const nebulaCount = 500;
    const nebulaGeo   = new THREE.BufferGeometry();
    const np = new Float32Array(nebulaCount * 3);
    const nc = new Float32Array(nebulaCount * 3);

    for (let i = 0; i < nebulaCount; i++) {
      const r = Math.random() * 60 + 10;
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.random() * Math.PI;
      np[i*3]   = r * Math.sin(phi) * Math.cos(theta);
      np[i*3+1] = r * Math.sin(phi) * Math.sin(theta) * 0.4;
      np[i*3+2] = r * Math.cos(phi);

      // purple-blue gradient
      const t = Math.random();
      nc[i*3]   = 0.4 + t * 0.3;
      nc[i*3+1] = 0.1 + t * 0.2;
      nc[i*3+2] = 0.9;
    }
    nebulaGeo.setAttribute('position', new THREE.BufferAttribute(np, 3));
    nebulaGeo.setAttribute('color',    new THREE.BufferAttribute(nc, 3));

    const nebulaMat = new THREE.PointsMaterial({
      size: 1.2, vertexColors: true, transparent: true, opacity: 0.25, sizeAttenuation: true
    });
    scene.add(new THREE.Points(nebulaGeo, nebulaMat));
  }

  /* ── Central Glowing Sphere ── */
  const sphereGeo = new THREE.SphereGeometry(12, 64, 64);

  // Use ShaderMaterial for glowing effect
  const sphereMat = new THREE.ShaderMaterial({
    uniforms: {
      time:       { value: 0 },
      colorA:     { value: new THREE.Color(0x7c3aed) },
      colorB:     { value: new THREE.Color(0x2563eb) }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      uniform float time;
      void main() {
        vNormal   = normalize(normalMatrix * normal);
        vPosition = position;
        vec3 pos  = position;
        pos += normal * sin(pos.y * 0.5 + time * 2.0) * 0.4;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      uniform float time;
      uniform vec3 colorA;
      uniform vec3 colorB;
      void main() {
        float fresnel  = pow(1.0 - dot(vNormal, vec3(0.0,0.0,1.0)), 2.5);
        float t        = sin(time * 0.8 + vPosition.y * 0.1) * 0.5 + 0.5;
        vec3  col      = mix(colorA, colorB, t);
        float alpha    = fresnel * 0.9 + 0.08;
        gl_FragColor   = vec4(col, alpha);
      }
    `,
    transparent: true,
    side:        THREE.DoubleSide,
    depthWrite:  false,
    blending:    THREE.AdditiveBlending
  });

  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(sphere);

  /* Inner highlight sphere */
  const innerMat = new THREE.MeshBasicMaterial({
    color:       0x9f60ff,
    transparent: true,
    opacity:     0.06,
    blending:    THREE.AdditiveBlending
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 32), innerMat));

  /* ── Orbit rings ── */
  if (!isMobile) {
    function addRing(radius, color, tilt) {
      const geo = new THREE.TorusGeometry(radius, 0.08, 8, 80);
      const mat = new THREE.MeshBasicMaterial({
        color, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.x = tilt;
      scene.add(ring);
      return ring;
    }
    const ring1 = addRing(18, 0x7c3aed, Math.PI / 4);
    const ring2 = addRing(23, 0x2563eb, -Math.PI / 5);
    scene.rings = [ring1, ring2];
  }

  /* ── Mouse parallax ── */
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* ── Resize handler ── */
  window.addEventListener('resize', () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  /* ── Animation loop ── */
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;

    // Sphere
    sphere.rotation.y += 0.003;
    sphere.rotation.x  = 0.2 + Math.sin(t * 0.3) * 0.05;
    sphereMat.uniforms.time.value = t;

    // Rings
    if (scene.rings) {
      scene.rings[0].rotation.z += 0.004;
      scene.rings[1].rotation.z -= 0.003;
    }

    // Star drift
    stars.rotation.y += 0.0003;
    stars.rotation.x += 0.0001;

    // Camera parallax
    camera.position.x += (mouseX * 12 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 8 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();
})();

/* ============================================================
   6. TYPING ANIMATION
   ============================================================ */
(function initTyping() {
  const el    = document.getElementById('typing-text');
  if (!el) return;

  const words = ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript', 'REST APIs'];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word    = words[wi];
    const current = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
    el.textContent = current;

    let delay = deleting ? 60 : 100;

    if (!deleting && ci > word.length) {
      delay    = 1800;
      deleting = true;
    } else if (deleting && ci < 0) {
      deleting = false;
      wi       = (wi + 1) % words.length;
      delay    = 400;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 1200);
})();

/* ============================================================
   7. COUNTER ANIMATION (Hero Stats)
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  let ran = false;

  const run = () => {
    if (ran) return;
    ran = true;
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        counter.textContent = Math.round(current);
      }, 16);
    });
  };

  // Run when hero is visible
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) run();
  }, { threshold: 0.5 });

  const hero = document.getElementById('hero');
  if (hero) observer.observe(hero);
})();

/* ============================================================
   8. SCROLL REVEAL — Intersection Observer
   ============================================================ */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-badge');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once revealed, unobserve for performance
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:  0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
})();

/* ============================================================
   9. SKILL BARS ANIMATION
   ============================================================ */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const bar = e.target;
        const w   = bar.dataset.width;
        // Delay per bar index for staggered reveal
        const index = Array.from(bars).indexOf(bar);
        setTimeout(() => {
          bar.style.width = w + '%';
        }, index * 120);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(b => observer.observe(b));
})();

/* ============================================================
   10. SKILLS SECTION — Three.js 3D Floating Orbs
   ============================================================ */
(function initSkillsScene() {
  const canvas = document.getElementById('skills-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const skillsData = [
    { label: 'HTML5',      color: 0xe34f26, emoji: '🟠' },
    { label: 'CSS3',       color: 0x2965f1, emoji: '🔵' },
    { label: 'JavaScript', color: 0xf7df1e, emoji: '🟡' },
    { label: 'React',      color: 0x61dafb, emoji: '⚛' },
    { label: 'MongoDB',    color: 0x4db33d, emoji: '🍃' },
    { label: 'Node.js',    color: 0x3c873a, emoji: '🟢' },
    { label: 'Express',    color: 0x888888, emoji: '⚡' },
    { label: 'TypeScript', color: 0x3178c6, emoji: '🔷' },
  ];

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true });
  renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.z = 35;

  // Ambient + point lights
  scene.add(new THREE.AmbientLight(0x111111, 2));
  const pLight1 = new THREE.PointLight(0x7c3aed, 3, 80);
  pLight1.position.set(0, 20, 20);
  scene.add(pLight1);
  const pLight2 = new THREE.PointLight(0x2563eb, 3, 80);
  pLight2.position.set(0, -20, 20);
  scene.add(pLight2);

  // Create orbs
  const orbs = [];
  const orbRadius = 3;
  const spread = 22;

  skillsData.forEach((skill, i) => {
    const angle   = (i / skillsData.length) * Math.PI * 2;
    const xRadius = spread * 1.1;
    const yRadius = spread * 0.45;

    const geo = new THREE.SphereGeometry(orbRadius, isMobile ? 16 : 32, isMobile ? 16 : 32);
    const mat = new THREE.MeshStandardMaterial({
      color:       skill.color,
      roughness:   0.2,
      metalness:   0.7,
      emissive:    new THREE.Color(skill.color),
      emissiveIntensity: 0.25,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.cos(angle) * xRadius,
      Math.sin(angle) * yRadius,
      Math.sin(angle * 2) * 5
    );

    scene.add(mesh);

    orbs.push({
      mesh,
      baseX:    mesh.position.x,
      baseY:    mesh.position.y,
      baseZ:    mesh.position.z,
      angle,
      speed:    0.003 + Math.random() * 0.004,
      floatAmp: 1.2 + Math.random() * 0.8,
      floatOff: Math.random() * Math.PI * 2,
      skill,
      hovered:  false,
      scale:    1,
    });
  });

  // Drag to rotate
  let isDragging = false, lastX = 0, lastY = 0;
  let rotX = 0, rotY = 0, velX = 0, velY = 0;

  canvas.addEventListener('mousedown', e => { isDragging = true; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener('mouseup',   () => isDragging = false);
  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    velX = (e.clientX - lastX) * 0.004;
    velY = (e.clientY - lastY) * 0.004;
    rotX += velY; rotY += velX;
    lastX = e.clientX; lastY = e.clientY;
  });

  // Hover detection
  const raycaster = new THREE.Raycaster();
  const mouse     = new THREE.Vector2();
  let hoveredOrb  = null;

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width)  *  2 - 1;
    mouse.y = ((e.clientY - rect.top)  / rect.height) * -2 + 1;
    raycaster.setFromCamera(mouse, camera);

    const hits = raycaster.intersectObjects(orbs.map(o => o.mesh));
    if (hits.length > 0) {
      hoveredOrb     = orbs.find(o => o.mesh === hits[0].object);
      canvas.style.cursor = 'pointer';
    } else {
      hoveredOrb     = null;
      canvas.style.cursor = 'grab';
    }
  });

  // Resize
  window.addEventListener('resize', () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;

    // Inertia
    if (!isDragging) {
      velX *= 0.95; velY *= 0.95;
      rotY += velX; rotX += velY;
    }

    // Global slow rotation
    scene.rotation.y = rotY + t * 0.08;
    scene.rotation.x = Math.max(-0.5, Math.min(0.5, rotX));

    // Orb animations
    orbs.forEach(orb => {
      orb.mesh.position.y = orb.baseY + Math.sin(t * 1.2 + orb.floatOff) * orb.floatAmp;
      orb.mesh.rotation.y += 0.01;
      orb.mesh.rotation.x += 0.005;

      // Hover scale
      const targetScale = (hoveredOrb === orb) ? 1.40 : 1;
      orb.scale += (targetScale - orb.scale) * 0.1;
      orb.mesh.scale.setScalar(orb.scale);

      // Emissive glow on hover
      orb.mesh.material.emissiveIntensity += ((hoveredOrb === orb ? 0.8 : 0.25) - orb.mesh.material.emissiveIntensity) * 0.1;
    });

    // Pulsing light
    pLight1.intensity = 3 + Math.sin(t * 1.5) * 0.8;
    pLight2.intensity = 3 + Math.cos(t * 1.2) * 0.8;

    renderer.render(scene, camera);
  }
  animate();
})();

/* ============================================================
   11. CONTACT SECTION — Particle Background
   ============================================================ */
(function initContactParticles() {
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;

  const ctx   = canvas.getContext('2d');
  let W = canvas.offsetWidth, H = canvas.offsetHeight;
  canvas.width  = W;
  canvas.height = H;

  const PARTICLE_COUNT = isMobile ? 40 : 90;
  const particles = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 2 + 0.5,
      vx:    (Math.random() - 0.5) * 0.4,
      vy:    (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
      hue:   Math.random() > 0.5 ? 270 : 220, // purple or blue
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);

    // Draw connection lines
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach(b => {
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `hsla(${a.hue},70%,70%,${0.12 * (1 - dist/130)})`;
          ctx.lineWidth   = 0.5;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });
    });

    // Draw particles
    particles.forEach(p => {
      ctx.beginPath();
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2);
      grad.addColorStop(0, `hsla(${p.hue},80%,75%,${p.alpha})`);
      grad.addColorStop(1, `hsla(${p.hue},80%,75%,0)`);
      ctx.fillStyle = grad;
      ctx.arc(p.x, p.y, p.r * 2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function updateParticles() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });
  }

  function loop() {
    updateParticles();
    drawParticles();
    requestAnimationFrame(loop);
  }
  loop();

  window.addEventListener('resize', () => {
    W = canvas.offsetWidth;
    H = canvas.offsetHeight;
    canvas.width  = W;
    canvas.height = H;
  });
})();

/* ============================================================
   12. PARALLAX MOUSE EFFECT (Hero section)
   ============================================================ */
(function initParallax() {
  if (isMobile) return;

  const heroContent = document.getElementById('hero-content');
  if (!heroContent) return;

  document.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth  - 0.5);
    const my = (e.clientY / window.innerHeight - 0.5);
    heroContent.style.transform = `translate(${mx * 14}px, ${my * 10}px)`;
  });
})();

/* ============================================================
   13. PROJECT CARDS — 3D tilt on mouse move
   ============================================================ */
(function initProjectTilt() {
  if (isMobile) return;

  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const rx   = (e.clientY - cy) / (rect.height / 2);
      const ry   = (cx - e.clientX) / (rect.width  / 2);
      card.style.transform = `perspective(800px) rotateX(${rx * 10}deg) rotateY(${ry * 10}deg) translateY(-12px) scale(1.02)`;
      card.style.boxShadow = `0 30px 60px rgba(0,0,0,0.5), 0 0 40px rgba(124,58,237,0.25),
                              ${ry * 8}px ${rx * 8}px 20px rgba(124,58,237,0.15)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.boxShadow  = '';
    });
  });
})();

/* ============================================================
   14. ABOUT FLOATING BADGES — parallax on scroll
   ============================================================ */
(function initBadgeParallax() {
  if (isMobile) return;

  const badges = document.querySelectorAll('.float-badge');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    badges.forEach((badge, i) => {
      const speed = 0.04 * ((i % 2 === 0) ? 1 : -1);
      badge.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }, { passive: true });
})();

/* ============================================================
   15. CONTACT FORM — submission handler
   ============================================================ */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const btnText = document.getElementById('btn-text');
  const btnIcon = document.getElementById('btn-icon');
  const submit  = document.getElementById('form-submit');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      shakeForm(form);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      shakeForm(form);
      return;
    }

    // Simulate sending
    submit.disabled  = true;
    btnText.textContent = 'Sending...';
    btnIcon.style.animation = 'spin 0.8s linear infinite';

    setTimeout(() => {
      submit.disabled  = false;
      btnText.textContent = 'Send Message';
      btnIcon.style.animation = '';
      form.reset();
      success.style.display = 'flex';
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    }, 1800);
  });

  function shakeForm(el) {
    el.style.animation = 'shake 0.5s ease';
    el.addEventListener('animationend', () => el.style.animation = '', { once: true });
  }

  // Add shake keyframe dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-8px)}
      40%{transform:translateX(8px)}
      60%{transform:translateX(-5px)}
      80%{transform:translateX(5px)}
    }
  `;
  document.head.appendChild(style);
})();

/* ============================================================
   16. NAVBAR ACTIVE LINK — Scroll Spy with Intersection Observer
   ============================================================ */
(function initScrollSpy() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link[data-section]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === entry.target.id);
        });
      }
    });
  }, { threshold: 0.4, rootMargin: '-80px 0px -40% 0px' });

  sections.forEach(sec => observer.observe(sec));
})();

/* ============================================================
   17. HERO CONTENT ENTRANCE ANIMATION (CSS toggle)
   ============================================================ */
(function initHeroEntrance() {
  const heroContent = document.getElementById('hero-content');
  if (!heroContent) return;

  // Add entrance class after loader
  setTimeout(() => {
    heroContent.style.opacity   = '1';
    heroContent.style.transform = 'none';
  }, 1000);
})();

/* ============================================================
   18. FOOTER — year auto-update
   ============================================================ */
(function() {
  const yearEls = document.querySelectorAll('.footer-year');
  yearEls.forEach(el => el.textContent = new Date().getFullYear());
})();

/* ============================================================
   19. PAGE VISIBILITY — pause rendering when tab is hidden
   ============================================================ */
document.addEventListener('visibilitychange', () => {
  // Three.js renderers will naturally pause via rAF
  // This hook can be used for future optimization
});

console.log('%c🚀 Hasna Portfolio – Loaded', 'color:#a855f7;font-size:14px;font-weight:700;font-family:monospace;');
console.log('%cBuilt with Three.js, vanilla JS & a whole lot of ✨', 'color:#60a5fa;font-size:11px;font-family:monospace;');
