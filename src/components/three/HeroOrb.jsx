import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * HeroOrb — pure Three.js (no R3F).
 * Renders a glowing icosahedron with mouse-parallax rotation.
 * Runs only while visible (IntersectionObserver pauses RAF when off-screen).
 */
export default function HeroOrb() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    /* ── Scene / Camera ── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 5);

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const ptCyan   = new THREE.PointLight(0x00d9ff, 2.4, 0, 0);
    ptCyan.position.set(4, 3, 4);
    scene.add(ptCyan);
    const ptPurple = new THREE.PointLight(0x8b5cf6, 1.9, 0, 0);
    ptPurple.position.set(-4, -2, 2);
    scene.add(ptPurple);

    /* ── Orb geometry ── */
    const geo  = new THREE.IcosahedronGeometry(1.4, 4);
    const mat  = new THREE.MeshStandardMaterial({
      color: 0x0a2a3a,
      emissive: new THREE.Color(0x00d9ff),
      emissiveIntensity: 0.5,
      roughness: 0.15,
      metalness: 0.85,
    });
    const orb  = new THREE.Mesh(geo, mat);
    scene.add(orb);

    /* ── Wireframe overlay ── */
    const wGeo  = new THREE.IcosahedronGeometry(1.49, 2);
    const wMat  = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.18 });
    const wMesh = new THREE.Mesh(wGeo, wMat);
    scene.add(wMesh);

    /* ── Particles ── */
    const pCount = 60;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 3.2 + Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x00d9ff, size: 0.04, sizeAttenuation: true, transparent: true, opacity: 0.7 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ── Group for parallax ── */
    const group = new THREE.Group();
    group.add(orb);
    group.add(wMesh);
    group.add(particles);
    scene.add(group);

    /* ── Mouse parallax ── */
    const pointer = { x: 0, y: 0 };
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth)  * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    /* ── Resize ── */
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    /* ── Animation ── */
    let rafId;
    let active = true;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!active) return;
      rafId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      orb.rotation.z  += delta * 0.08;
      wMesh.rotation.x += delta * 0.04;
      wMesh.rotation.y += delta * 0.06;
      particles.rotation.y -= delta * 0.03;

      // Smooth parallax follow
      group.rotation.y += (pointer.x * 0.5 - group.rotation.y) * 0.04;
      group.rotation.x += (-pointer.y * 0.35 - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };

    /* Pause when off-screen */
    const io = new IntersectionObserver(
      ([entry]) => { active = entry.isIntersecting; if (active) animate(); },
      { threshold: 0.05 }
    );
    io.observe(mount);
    animate();

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      io.disconnect();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  );
}
