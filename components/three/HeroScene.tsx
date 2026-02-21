'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ── Renderer ────────────────────────────────────────────
    const W = mount.clientWidth
    const H = mount.clientHeight

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // ── Scene & Camera ───────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100)
    camera.position.z = 5.5

    // ── Torus Knot — core ────────────────────────────────────
    const knotGeo = new THREE.TorusKnotGeometry(1.4, 0.42, 220, 20, 3, 2)

    // Solid inner layer
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xF15A24,
      transparent: true,
      opacity: 0.04,
    })
    const innerKnot = new THREE.Mesh(knotGeo, innerMat)
    scene.add(innerKnot)

    // Wireframe layer
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xF15A24,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    })
    const wireKnot = new THREE.Mesh(knotGeo, wireMat)
    scene.add(wireKnot)

    // ── Glow shells ──────────────────────────────────────────
    const glowLayers = [
      { scale: 1.04, opacity: 0.05 },
      { scale: 1.10, opacity: 0.030 },
      { scale: 1.18, opacity: 0.015 },
      { scale: 1.28, opacity: 0.008 },
    ]
    const glowMeshes: THREE.Mesh[] = []

    glowLayers.forEach(({ scale, opacity }) => {
      const g = new THREE.TorusKnotGeometry(1.4 * scale, 0.42 * scale, 120, 16, 3, 2)
      const m = new THREE.MeshBasicMaterial({
        color: 0xF15A24,
        transparent: true,
        opacity,
        side: THREE.BackSide,
      })
      const mesh = new THREE.Mesh(g, m)
      glowMeshes.push(mesh)
      scene.add(mesh)
    })

    // ── Secondary wireframe ring ─────────────────────────────
    const ring1Geo = new THREE.TorusGeometry(2.5, 0.006, 2, 120)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xF15A24, transparent: true, opacity: 0.15,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI / 3
    scene.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(2.2, 0.004, 2, 100)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xFF9060, transparent: true, opacity: 0.10,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI / 4
    ring2.rotation.y = Math.PI / 5
    scene.add(ring2)

    // ── Particle cloud ───────────────────────────────────────
    const N = window.innerWidth < 768 ? 1200 : 2800
    const positions = new Float32Array(N * 3)
    const colorArr = new Float32Array(N * 3)
    const sizes    = new Float32Array(N)

    const orange = new THREE.Color('#F15A24')
    const white  = new THREE.Color('#FFFFFF')

    for (let i = 0; i < N; i++) {
      // Distribute in hollow sphere shell
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.2 + Math.pow(Math.random(), 0.5) * 3.8

      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      // Color: 70% white, 30% orange
      const c = Math.random() > 0.7 ? orange : white
      colorArr[i * 3]     = c.r
      colorArr[i * 3 + 1] = c.g
      colorArr[i * 3 + 2] = c.b

      sizes[i] = 0.5 + Math.random() * 1.2
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('color',    new THREE.BufferAttribute(colorArr, 3))
    pGeo.setAttribute('size',     new THREE.BufferAttribute(sizes, 1))

    const pMat = new THREE.PointsMaterial({
      size: 0.022,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // ── Ambient fog-like effect via extra sphere ──────────────
    const fogGeo = new THREE.SphereGeometry(4.5, 32, 32)
    const fogMat = new THREE.MeshBasicMaterial({
      color: 0xF15A24,
      transparent: true,
      opacity: 0.012,
      side: THREE.BackSide,
    })
    scene.add(new THREE.Mesh(fogGeo, fogMat))

    // ── Mouse tracking ───────────────────────────────────────
    let targetMX = 0
    let targetMY = 0
    let currentMX = 0
    let currentMY = 0

    const onMouseMove = (e: MouseEvent) => {
      targetMX = (e.clientX / window.innerWidth  - 0.5) * 2
      targetMY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Resize ────────────────────────────────────────────────
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // ── Animation loop ────────────────────────────────────────
    let rafId: number
    let t = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      t += 0.007

      // Smooth mouse follow
      currentMX += (targetMX - currentMX) * 0.04
      currentMY += (targetMY - currentMY) * 0.04

      // Core knot rotation
      wireKnot.rotation.x = t * 0.22 + currentMY * 0.4
      wireKnot.rotation.y = t * 0.38 + currentMX * 0.4
      innerKnot.rotation.copy(wireKnot.rotation)

      // Glow follows exactly
      glowMeshes.forEach(m => m.rotation.copy(wireKnot.rotation))

      // Rings rotate independently
      ring1.rotation.z = t * 0.12
      ring2.rotation.z = -t * 0.09
      ring2.rotation.y = t * 0.06

      // Particles drift slowly
      particles.rotation.y = t * 0.04
      particles.rotation.x = t * 0.02

      // Camera drift
      camera.position.x += (currentMX * 0.5 - camera.position.x) * 0.04
      camera.position.y += (-currentMY * 0.4 - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)

      // Pulse opacity on wire
      wireMat.opacity = 0.5 + Math.sin(t * 1.5) * 0.15

      renderer.render(scene, camera)
    }

    animate()

    // ── Cleanup ───────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }

      // Dispose geometry & materials
      ;[knotGeo, ring1Geo, ring2Geo, pGeo, fogGeo].forEach(g => g.dispose())
      ;[innerMat, wireMat, ring1Mat, ring2Mat, pMat, fogMat].forEach(m => m.dispose())
      glowMeshes.forEach((mesh, i) => {
        mesh.geometry.dispose()
        ;(mesh.material as THREE.Material).dispose()
      })
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden
    />
  )
}
