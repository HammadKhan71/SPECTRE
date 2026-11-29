import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { GraphPayload } from '../types';

interface Props {
  graph: GraphPayload | null;
  theme: 'light' | 'dark';
  reduced2D: boolean;
}

export const HeroConstellation3D: React.FC<Props> = ({ graph, theme, reduced2D }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced2D || !containerRef.current || !graph) return;
    const container = containerRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 600;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 1.2, 26.8);

    const group = new THREE.Group();
    // Offset slightly right & up so full constellation sits comfortably above the bottom bar
    group.position.set(4.5, 1.1, 0);
    scene.add(group);

    // Filter to companies + risks for clean hero constellation
    const heroNodes = graph.nodes.filter((n) => n.type === 'Company' || n.type.includes('Risk'));
    const posMap = new Map<string, THREE.Vector3>();

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    heroNodes.forEach((n, idx) => {
      const y = 1 - (idx / Math.max(heroNodes.length - 1, 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx;
      const r = n.type.includes('Risk') ? 9.5 : 7.2;
      posMap.set(n.id, new THREE.Vector3(Math.cos(theta) * radius * r, y * r * 0.72, Math.sin(theta) * radius * r));
    });

    const inkColor = theme === 'dark' ? 0xece7de : 0x161513;
    const signalColor = theme === 'dark' ? 0xec5b3f : 0xc22e19;
    const explicitColor = theme === 'dark' ? 0x66b38b : 0x23533c;
    const inferredColor = theme === 'dark' ? 0xdfa446 : 0x875914;

    // Instanced meshes for companies & risks (high FPS craft)
    const coNodes = heroNodes.filter((n) => n.type === 'Company');
    const rkNodes = heroNodes.filter((n) => n.type.includes('Risk'));

    const coGeo = new THREE.SphereGeometry(0.24, 14, 14);
    const coMat = new THREE.MeshBasicMaterial({ color: inkColor });
    const coInst = new THREE.InstancedMesh(coGeo, coMat, coNodes.length);
    const dummy = new THREE.Object3D();
    coNodes.forEach((n, i) => {
      const p = posMap.get(n.id)!;
      dummy.position.copy(p);
      const s = n.marketCap > 2e12 ? 1.45 : n.marketCap > 5e11 ? 1.15 : 0.85;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      coInst.setMatrixAt(i, dummy.matrix);
    });
    group.add(coInst);

    const rkGeo = new THREE.OctahedronGeometry(0.36, 0);
    const rkMat = new THREE.MeshBasicMaterial({ color: signalColor, wireframe: false });
    const rkInst = new THREE.InstancedMesh(rkGeo, rkMat, rkNodes.length);
    rkNodes.forEach((n, i) => {
      const p = posMap.get(n.id)!;
      dummy.position.copy(p);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      rkInst.setMatrixAt(i, dummy.matrix);
    });
    group.add(rkInst);

    // Supply-chain & risk edges + live ambient contagion pulses
    const expVerts: number[] = [];
    const infVerts: number[] = [];
    const pulseTracks: Array<{ a: THREE.Vector3; b: THREE.Vector3; color: number; speed: number; phase: number }> = [];
    for (const e of graph.edges) {
      if (e.status === 'PREDICTED') continue;
      if (!['dependsOnSupplier', 'isExposedToRisk', 'isIndirectlyExposedToRisk', 'isCompetitorOf'].includes(e.relation)) continue;
      const p1 = posMap.get(e.source);
      const p2 = posMap.get(e.target);
      if (!p1 || !p2) continue;
      const targetArr = e.status === 'INFERRED' ? infVerts : expVerts;
      targetArr.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);

      if (pulseTracks.length < 14 && (e.relation === 'dependsOnSupplier' || e.relation === 'isIndirectlyExposedToRisk' || e.relation === 'isExposedToRisk')) {
        pulseTracks.push({
          a: p1,
          b: p2,
          color: e.relation === 'isExposedToRisk' ? signalColor : e.status === 'INFERRED' ? inferredColor : explicitColor,
          speed: 0.0042 + (pulseTracks.length % 4) * 0.0014,
          phase: (pulseTracks.length * 0.27) % 1,
        });
      }
    }

    const extraDisposables: Array<{ dispose: () => void }> = [];

    if (expVerts.length) {
      const gExp = new THREE.BufferGeometry();
      gExp.setAttribute('position', new THREE.Float32BufferAttribute(expVerts, 3));
      const mExp = new THREE.LineBasicMaterial({ color: explicitColor, transparent: true, opacity: 0.34 });
      extraDisposables.push(gExp, mExp);
      group.add(new THREE.LineSegments(gExp, mExp));
    }

    if (infVerts.length) {
      const gInf = new THREE.BufferGeometry();
      gInf.setAttribute('position', new THREE.Float32BufferAttribute(infVerts, 3));
      const mInf = new THREE.LineBasicMaterial({ color: inferredColor, transparent: true, opacity: 0.25 });
      extraDisposables.push(gInf, mInf);
      group.add(new THREE.LineSegments(gInf, mInf));
    }

    // Streaming contagion signal orbs along real supply-chain & risk edges
    const pulseGeo = new THREE.SphereGeometry(0.13, 10, 10);
    extraDisposables.push(pulseGeo);
    const pulseMeshes = pulseTracks.map((tr) => {
      const mat = new THREE.MeshBasicMaterial({ color: tr.color, transparent: true, opacity: 0.92 });
      extraDisposables.push(mat);
      const mesh = new THREE.Mesh(pulseGeo, mat);
      mesh.position.copy(tr.a);
      group.add(mesh);
      return { mesh, tr };
    });

    // Breathing risk halo rings around risk nodes
    const haloGeo = new THREE.RingGeometry(0.46, 0.54, 24);
    const haloMat = new THREE.MeshBasicMaterial({ color: signalColor, side: THREE.DoubleSide, transparent: true, opacity: 0.42 });
    extraDisposables.push(haloGeo, haloMat);
    const haloMeshes = rkNodes.map((n, idx) => {
      const mesh = new THREE.Mesh(haloGeo, haloMat);
      mesh.position.copy(posMap.get(n.id)!);
      mesh.userData = { phase: idx * 0.9 };
      group.add(mesh);
      return mesh;
    });

    // Subtle pointer parallax
    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (ev: MouseEvent) => {
      const nx = (ev.clientX / window.innerWidth) * 2 - 1;
      const ny = (ev.clientY / window.innerHeight) * 2 - 1;
      targetRotY = nx * 0.24;
      targetRotX = ny * 0.14;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let baseAngle = 0;
    let clockT = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;
      baseAngle += 0.0018;
      clockT += 0.025;
      group.rotation.y += (baseAngle + targetRotY - group.rotation.y) * 0.04;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.04;

      // Advance live contagion signal orbs along edges
      for (let i = 0; i < pulseMeshes.length; i++) {
        const pm = pulseMeshes[i];
        pm.tr.phase = (pm.tr.phase + pm.tr.speed) % 1;
        pm.mesh.position.lerpVectors(pm.tr.a, pm.tr.b, pm.tr.phase);
        const s = 0.75 + 0.5 * Math.sin(pm.tr.phase * Math.PI);
        pm.mesh.scale.setScalar(s);
      }

      // Gently pulse risk halos & face camera
      for (let i = 0; i < haloMeshes.length; i++) {
        const hm = haloMeshes[i];
        const wave = 1.0 + 0.35 * Math.sin(clockT + (hm.userData.phase as number));
        hm.scale.setScalar(wave);
        hm.lookAt(camera.position);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coGeo.dispose();
      coMat.dispose();
      rkGeo.dispose();
      rkMat.dispose();
      extraDisposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [graph, theme, reduced2D]);

  if (reduced2D) {
    // Clean archival 2D schematic constellation fallback
    return (
      <svg
        viewBox="0 0 1200 600"
        style={{ width: '100%', height: '100%', opacity: 0.32 }}
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <circle cx="840" cy="290" r="190" strokeDasharray="4 6" />
          <circle cx="840" cy="290" r="110" />
          <line x1="650" y1="290" x2="1030" y2="290" />
          <line x1="840" y1="100" x2="840" y2="480" />
          <line x1="705" y1="155" x2="975" y2="425" strokeDasharray="3 4" />
        </g>
        {[
          [840, 290, 7, 'var(--signal)'],
          [730, 210, 5, 'var(--ink)'],
          [950, 230, 5, 'var(--ink)'],
          [760, 385, 5, 'var(--explicit)'],
          [930, 370, 5, 'var(--inferred)'],
          [840, 150, 6, 'var(--signal)'],
          [1010, 300, 5, 'var(--ink)'],
        ].map(([cx, cy, r, fill], idx) => (
          <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} />
        ))}
      </svg>
    );
  }

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} aria-hidden="true" />;
};
