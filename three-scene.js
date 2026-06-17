/**
 * THREE.JS IMMERSIVE 3D EXPERIENCE
 * Luqman Booso Portfolio — Antigravity Design V2
 * Persistent WebGL background canvas with scroll-driven spline flythrough
 */

(function () {
  'use strict';

  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

  // ── Scene Setup ──────────────────────────────────────────
  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x050816, 1); // Dark space background

  // Add subtle fog to create depth
  scene.fog = new THREE.FogExp2(0x050816, 0.007);

  // ── Lights ───────────────────────────────────────────────
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
  scene.add(ambientLight);

  const mainLight = new THREE.PointLight(0x7C3AED, 2, 200);
  mainLight.position.set(20, 20, 20);
  scene.add(mainLight);

  const secondaryLight = new THREE.PointLight(0x06B6D4, 2.5, 200);
  secondaryLight.position.set(-20, -20, -20);
  scene.add(secondaryLight);

  // ── Groups for each section ─────────────────────────────
  const heroGroup = new THREE.Group();
  const aboutGroup = new THREE.Group();
  const techGroup = new THREE.Group();
  const projectsGroup = new THREE.Group();
  const experienceGroup = new THREE.Group();
  const contactGroup = new THREE.Group();

  scene.add(heroGroup);
  scene.add(aboutGroup);
  scene.add(techGroup);
  scene.add(projectsGroup);
  scene.add(experienceGroup);
  scene.add(contactGroup);

  // Position groups along the 3D timeline
  heroGroup.position.set(0, 0, 0);
  aboutGroup.position.set(20, -25, -60);
  techGroup.position.set(-25, -60, -120);
  projectsGroup.position.set(25, -95, -180);
  experienceGroup.position.set(-20, -135, -240);
  contactGroup.position.set(0, -180, -300);

  // ── Hero: Morphing Constellation ────────────────────────
  const heroParticleCount = 1200;
  const heroGeo = new THREE.BufferGeometry();
  const heroPositions = new Float32Array(heroParticleCount * 3);
  const heroOriginalPositions = [];

  for (let i = 0; i < heroParticleCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    const r = 12 + Math.random() * 6; // Sphere shell

    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);

    heroPositions[i * 3] = x;
    heroPositions[i * 3 + 1] = y;
    heroPositions[i * 3 + 2] = z;

    heroOriginalPositions.push({ x, y, z, r, speed: 0.2 + Math.random() * 0.5, offset: Math.random() * Math.PI * 2 });
  }

  heroGeo.setAttribute('position', new THREE.BufferAttribute(heroPositions, 3));
  const heroMat = new THREE.PointsMaterial({
    size: 0.18,
    color: 0x8B5CF6,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const heroParticles = new THREE.Points(heroGeo, heroMat);
  heroGroup.add(heroParticles);

  // Add floating shapes in hero
  const outerSphereGeo = new THREE.IcosahedronGeometry(18, 1);
  const outerSphereMat = new THREE.MeshBasicMaterial({
    color: 0x06B6D4,
    wireframe: true,
    transparent: true,
    opacity: 0.1,
    blending: THREE.AdditiveBlending
  });
  const outerSphere = new THREE.Mesh(outerSphereGeo, outerSphereMat);
  heroGroup.add(outerSphere);

  // ── About: Neural Network ──────────────────────────────
  const nodeCount = 60;
  const nodeGeo = new THREE.BufferGeometry();
  const nodePositions = new Float32Array(nodeCount * 3);
  const nodeSpeeds = [];

  for (let i = 0; i < nodeCount; i++) {
    const x = (Math.random() - 0.5) * 35;
    const y = (Math.random() - 0.5) * 25;
    const z = (Math.random() - 0.5) * 25;

    nodePositions[i * 3] = x;
    nodePositions[i * 3 + 1] = y;
    nodePositions[i * 3 + 2] = z;

    nodeSpeeds.push({
      x: (Math.random() - 0.5) * 0.05,
      y: (Math.random() - 0.5) * 0.04,
      z: (Math.random() - 0.5) * 0.05
    });
  }

  nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
  const nodeMat = new THREE.PointsMaterial({
    size: 0.4,
    color: 0x06B6D4,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
  });

  const nodes = new THREE.Points(nodeGeo, nodeMat);
  aboutGroup.add(nodes);

  // Setup lines for Neural Net
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x7C3AED,
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending
  });

  let lineMesh = new THREE.LineSegments(new THREE.BufferGeometry(), lineMat);
  aboutGroup.add(lineMesh);

  function updateNeuralNetwork() {
    const pos = nodeGeo.attributes.position.array;
    const linePositions = [];

    // Move nodes
    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      pos[i3] += nodeSpeeds[i].x;
      pos[i3 + 1] += nodeSpeeds[i].y;
      pos[i3 + 2] += nodeSpeeds[i].z;

      // Bounce limits
      if (Math.abs(pos[i3]) > 18) nodeSpeeds[i].x *= -1;
      if (Math.abs(pos[i3 + 1]) > 13) nodeSpeeds[i].y *= -1;
      if (Math.abs(pos[i3 + 2]) > 13) nodeSpeeds[i].z *= -1;
    }
    nodeGeo.attributes.position.needsUpdate = true;

    // Connect close nodes
    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const x1 = pos[i3];
      const y1 = pos[i3 + 1];
      const z1 = pos[i3 + 2];

      for (let j = i + 1; j < nodeCount; j++) {
        const j3 = j * 3;
        const x2 = pos[j3];
        const y2 = pos[j3 + 1];
        const z2 = pos[j3 + 2];

        const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2);
        if (dist < 8) {
          linePositions.push(x1, y1, z1, x2, y2, z2);
        }
      }
    }

    lineMesh.geometry.dispose();
    lineMesh.geometry = new THREE.BufferGeometry();
    lineMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  }

  // ── Tech Stack: Planetary rings & Glowing Core ───────────
  const techCoreGeo = new THREE.IcosahedronGeometry(5, 1);
  const techCoreMat = new THREE.MeshBasicMaterial({
    color: 0xEC4899,
    wireframe: true,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending
  });
  const techCore = new THREE.Mesh(techCoreGeo, techCoreMat);
  techGroup.add(techCore);

  // Add 3 nested rings
  const rings = [];
  const ringColors = [0x7C3AED, 0x06B6D4, 0xEC4899];
  for (let i = 0; i < 3; i++) {
    const ringGeo = new THREE.TorusGeometry(8 + i * 4, 0.15, 8, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: ringColors[i],
      wireframe: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.random() * Math.PI;
    ring.rotation.y = Math.random() * Math.PI;
    techGroup.add(ring);
    rings.push(ring);
  }

  // Ring particle dust
  const dustCount = 400;
  const dustGeo = new THREE.BufferGeometry();
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const ringIndex = Math.floor(Math.random() * 3);
    const r = 8 + ringIndex * 4 + (Math.random() - 0.5) * 1.5;

    dustPositions[i * 3] = Math.cos(angle) * r;
    dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
    dustPositions[i * 3 + 2] = Math.sin(angle) * r;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 0.15,
    color: 0x06B6D4,
    transparent: true,
    opacity: 0.6
  });
  const dustParticles = new THREE.Points(dustGeo, dustMat);
  techGroup.add(dustParticles);

  // ── Case Studies: Monoliths ──────────────────────────────
  const monolithCount = 3;
  const monoliths = [];
  const monolithColors = [0x7C3AED, 0x06B6D4, 0xEC4899];

  for (let i = 0; i < monolithCount; i++) {
    const geo = new THREE.BoxGeometry(4, 10, 4);
    const mat = new THREE.MeshPhongMaterial({
      color: monolithColors[i],
      wireframe: true,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set((i - 1) * 14, 0, (Math.random() - 0.5) * 6);
    projectsGroup.add(mesh);
    monoliths.push(mesh);
  }

  // Floating micro-nodes in project zone
  const projParticlesCount = 200;
  const projParticlesGeo = new THREE.BufferGeometry();
  const projParticlesPositions = new Float32Array(projParticlesCount * 3);
  for (let i = 0; i < projParticlesCount; i++) {
    projParticlesPositions[i * 3] = (Math.random() - 0.5) * 40;
    projParticlesPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    projParticlesPositions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  projParticlesGeo.setAttribute('position', new THREE.BufferAttribute(projParticlesPositions, 3));
  const projParticles = new THREE.Points(projParticlesGeo, new THREE.PointsMaterial({
    size: 0.12,
    color: 0x7C3AED,
    transparent: true,
    opacity: 0.7
  }));
  projectsGroup.add(projParticles);

  // ── Experience: Double Helix Spiral ──────────────────────
  const helixCount = 600;
  const helixGeo = new THREE.BufferGeometry();
  const helixPositions = new Float32Array(helixCount * 3);
  const helixColors = new Float32Array(helixCount * 3);

  const helixColorA = new THREE.Color(0x7C3AED);
  const helixColorB = new THREE.Color(0x06B6D4);

  for (let i = 0; i < helixCount; i++) {
    const t = (i / helixCount) * Math.PI * 16; // spirals
    const isStrandB = i % 2 === 0;
    const angle = t + (isStrandB ? Math.PI : 0);
    const r = 5;

    const x = Math.cos(angle) * r;
    const y = (i / helixCount - 0.5) * 35; // height stretch
    const z = Math.sin(angle) * r;

    helixPositions[i * 3] = x;
    helixPositions[i * 3 + 1] = y;
    helixPositions[i * 3 + 2] = z;

    const col = isStrandB ? helixColorA : helixColorB;
    helixColors[i * 3] = col.r;
    helixColors[i * 3 + 1] = col.g;
    helixColors[i * 3 + 2] = col.b;
  }

  helixGeo.setAttribute('position', new THREE.BufferAttribute(helixPositions, 3));
  helixGeo.setAttribute('color', new THREE.BufferAttribute(helixColors, 3));
  const helixMat = new THREE.PointsMaterial({
    size: 0.22,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
  });
  const helix = new THREE.Points(helixGeo, helixMat);
  experienceGroup.add(helix);

  // ── Contact: Cosmic Warp Tunnel ──────────────────────────
  const tunnelCount = 1000;
  const tunnelGeo = new THREE.BufferGeometry();
  const tunnelPositions = new Float32Array(tunnelCount * 3);
  const tunnelOffsets = [];

  for (let i = 0; i < tunnelCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 2 + Math.random() * 12;
    const z = (Math.random() - 0.5) * 80;

    tunnelPositions[i * 3] = Math.cos(angle) * radius;
    tunnelPositions[i * 3 + 1] = Math.sin(angle) * radius;
    tunnelPositions[i * 3 + 2] = z;

    tunnelOffsets.push(0.3 + Math.random() * 0.8); // speed multiplier
  }

  tunnelGeo.setAttribute('position', new THREE.BufferAttribute(tunnelPositions, 3));
  const tunnelMat = new THREE.PointsMaterial({
    size: 0.15,
    color: 0xEC4899,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });
  const tunnel = new THREE.Points(tunnelGeo, tunnelMat);
  contactGroup.add(tunnel);

  // ── Spline Camera Path Setup ─────────────────────────────
  // Define points representing the camera trajectory
  const pathPoints = [
    new THREE.Vector3(0, 0, 32),       // Hero
    new THREE.Vector3(12, -12, -25),   // Transition 1
    new THREE.Vector3(20, -25, -28),   // About Section focal area
    new THREE.Vector3(5, -45, -80),    // Transition 2
    new THREE.Vector3(-25, -60, -85),  // Tech stack section area
    new THREE.Vector3(0, -78, -145),   // Transition 3
    new THREE.Vector3(20, -95, -148),  // Projects section area
    new THREE.Vector3(-5, -115, -210),  // Transition 4
    new THREE.Vector3(-20, -135, -208), // Experience section area
    new THREE.Vector3(0, -160, -270),  // Transition 5
    new THREE.Vector3(0, -180, -260)   // Contact section area
  ];

  const cameraPath = new THREE.CatmullRomCurve3(pathPoints);

  // Track scroll position
  let scrollProgress = 0;
  let targetScrollProgress = 0;

  window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      targetScrollProgress = window.scrollY / totalScroll;
    }
  });

  // ── Parallax and Interaction ──────────────────────────────
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // ── Window Resize ─────────────────────────────────────────
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ── Animation Loop ────────────────────────────────────────
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    // Smooth scroll interpolation
    scrollProgress += (targetScrollProgress - scrollProgress) * 0.065;

    // Camera spline movement
    const pathPosition = new THREE.Vector3();
    cameraPath.getPointAt(scrollProgress, pathPosition);

    // Dynamic camera target logic based on current scroll progress
    const lookTarget = new THREE.Vector3();
    if (scrollProgress < 0.18) {
      // Look at Hero
      lookTarget.set(0, 0, 0);
    } else if (scrollProgress < 0.38) {
      // Look at About network
      lookTarget.set(20, -25, -60);
    } else if (scrollProgress < 0.58) {
      // Look at Tech
      lookTarget.set(-25, -60, -120);
    } else if (scrollProgress < 0.76) {
      // Look at Projects
      lookTarget.set(25, -95, -180);
    } else if (scrollProgress < 0.90) {
      // Look at Experience
      lookTarget.set(-20, -135, -240);
    } else {
      // Look at Contact
      lookTarget.set(0, -180, -300);
    }

    // Mouse parallax drift
    targetMouseX += (mouseX - targetMouseX) * 0.08;
    targetMouseY += (mouseY - targetMouseY) * 0.08;

    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    camera.position.copy(pathPosition);
    camera.position.x += mouseX * 4;
    camera.position.y -= mouseY * 4;

    camera.lookAt(lookTarget);

    // ── Group Rotations & Animations ───────────────────────
    // Hero particles pulse & wave
    const heroPos = heroGeo.attributes.position.array;
    for (let i = 0; i < heroParticleCount; i++) {
      const i3 = i * 3;
      const data = heroOriginalPositions[i];
      const factor = 1 + Math.sin(elapsed * data.speed + data.offset) * 0.06;
      heroPos[i3] = data.x * factor;
      heroPos[i3 + 1] = data.y * factor;
      heroPos[i3 + 2] = data.z * factor;
    }
    heroGeo.attributes.position.needsUpdate = true;
    heroParticles.rotation.y = elapsed * 0.03;
    outerSphere.rotation.y = -elapsed * 0.02;
    outerSphere.rotation.x = elapsed * 0.01;

    // About network updates
    updateNeuralNetwork();
    aboutGroup.rotation.y = elapsed * 0.025;

    // Tech Stack ring rotation
    techCore.rotation.y = elapsed * 0.15;
    techCore.rotation.z = elapsed * 0.08;
    rings.forEach((ring, idx) => {
      ring.rotation.z += 0.005 * (idx + 1);
      ring.rotation.y += 0.003;
    });
    dustParticles.rotation.y = -elapsed * 0.05;

    // Case studies: monoliths float & rotate
    monoliths.forEach((m, idx) => {
      m.rotation.y = elapsed * 0.12 + idx;
      m.rotation.x = Math.sin(elapsed * 0.5 + idx) * 0.15;
      m.position.y = Math.sin(elapsed * 0.8 + idx) * 1.2;
    });
    projParticles.rotation.y = elapsed * 0.015;

    // Experience helix rotate
    helix.rotation.y = elapsed * 0.22;

    // Contact tunnel speed up on scroll
    const tunnelPos = tunnelGeo.attributes.position.array;
    const scrollFactor = 1 + targetScrollProgress * 3;
    for (let i = 0; i < tunnelCount; i++) {
      const i3 = i * 3;
      const speed = tunnelOffsets[i] * 0.25 * scrollFactor;
      tunnelPos[i3 + 2] += speed;

      // Wrap particles back when they get too close to camera
      if (tunnelPos[i3 + 2] > 40) {
        tunnelPos[i3 + 2] = -40;
      }
    }
    tunnelGeo.attributes.position.needsUpdate = true;
    tunnel.rotation.z = elapsed * 0.05;

    renderer.render(scene, camera);
  }

  animate();

  // Mobile optimization
  if (/iPhone|iPad|Android/i.test(navigator.userAgent)) {
    renderer.setPixelRatio(1);
    heroMat.size = 0.12;
    nodeMat.size = 0.25;
    dustMat.size = 0.1;
    tunnelMat.size = 0.1;
  }

})();
