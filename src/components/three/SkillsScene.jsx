import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * SkillsScene — pure Three.js (no R3F).
 * Rotating 3D wireframe constellation with glowing node spheres.
 */
export default function SkillsScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const pt1 = new THREE.PointLight(0x00d9ff, 1.6, 0, 0); pt1.position.set(5, 3, 5); scene.add(pt1);
    const pt2 = new THREE.PointLight(0x8b5cf6, 1.3, 0, 0); pt2.position.set(-5, -3, 2); scene.add(pt2);

    /* Wireframe icosahedron cage */
    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.3, 1),
      new THREE.MeshBasicMaterial({ color: 0x00d9ff, wireframe: true, transparent: true, opacity: 0.12 })
    );

    /* Nodes distributed on sphere surface */
    const group = new THREE.Group();
    group.add(cage);
    const N = 16;
    for (let i = 0; i < N; i++) {
      const phi   = Math.acos(-1 + (2 * i) / N);
      const theta = Math.sqrt(N * Math.PI) * phi;
      const pos   = new THREE.Vector3().setFromSphericalCoords(2.3, phi, theta);
      const node  = new THREE.Mesh(
        new THREE.SphereGeometry(0.07, 16, 16),
        new THREE.MeshStandardMaterial({
          color:            i % 2 ? 0x8b5cf6 : 0x00d9ff,
          emissive:         i % 2 ? 0x8b5cf6 : 0x00d9ff,
          emissiveIntensity: 0.7,
          roughness: 0.4,
        })
      );
      node.position.copy(pos);
      group.add(node);
    }
    scene.add(group);

    const onResize = () => {
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let rafId, active = true;
    const clock = new THREE.Clock();
    const animate = () => {
      if (!active) return;
      rafId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      group.rotation.y += delta * 0.12;
      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(
      ([entry]) => { active = entry.isIntersecting; if (active) animate(); },
      { threshold: 0.05 }
    );
    io.observe(mount);
    animate();

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      io.disconnect();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={mountRef} style={{ width: '100%', height: '100%' }} aria-hidden="true" />
  );
}
