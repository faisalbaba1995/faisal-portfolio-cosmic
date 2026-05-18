// Hero: The Solar Corona
// Three.js volumetric sun sphere + Perlin-noise flare shader + floating orbital rings
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { motion } from 'framer-motion'

function SolarCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const W = mount.clientWidth
    const H = mount.clientHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100)
    camera.position.z = 3

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Sun sphere — custom shader for solar flare surface
    const sunGeo = new THREE.SphereGeometry(1, 64, 64)
    const sunMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;
        varying vec3 vNormal;

        // Simplex-like hash noise
        float hash(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1,0)), f.x),
            mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          v += 0.5 * noise(p);
          v += 0.25 * noise(p * 2.3);
          v += 0.125 * noise(p * 5.1);
          v += 0.0625 * noise(p * 10.7);
          return v;
        }

        void main() {
          // Animated surface noise
          vec2 uv = vUv * 3.0;
          float t = uTime * 0.15;
          float n = fbm(uv + vec2(t, t * 0.7));

          // Solar gold color gradient
          vec3 innerColor = vec3(1.0, 0.9, 0.2);   // bright solar yellow
          vec3 outerColor = vec3(1.0, 0.45, 0.0);   // deep orange corona
          vec3 col = mix(outerColor, innerColor, n * uIntensity);

          // Fresnel rim (limb darkening simulation)
          float fresnel = pow(1.0 - max(dot(vNormal, vec3(0,0,1)), 0.0), 2.5);
          col = mix(col, outerColor * 0.4, fresnel * 0.7);

          // Add bright flare spots
          float flare = smoothstep(0.72, 0.85, n);
          col += flare * vec3(1.0, 0.95, 0.5) * uIntensity;

          gl_FragColor = vec4(col, 1.0 - fresnel * 0.3);
        }
      `,
      transparent: true,
    })

    const sun = new THREE.Mesh(sunGeo, sunMat)
    scene.add(sun)

    // Corona glow (additive blending plane)
    const coronaGeo = new THREE.SphereGeometry(1.35, 32, 32)
    const coronaMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform float uTime;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormal, vec3(0,0,1)), 0.0), 3.0);
          float pulse = 0.85 + 0.15 * sin(uTime * 1.2);
          vec3 coronaColor = vec3(1.0, 0.72, 0.1);
          gl_FragColor = vec4(coronaColor, fresnel * 0.55 * pulse);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    })
    const corona = new THREE.Mesh(coronaGeo, coronaMat)
    scene.add(corona)

    // Outer glow halo
    const haloGeo = new THREE.SphereGeometry(1.8, 16, 16)
    const haloMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform float uTime;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormal, vec3(0,0,1)), 0.0), 5.0);
          float pulse = 0.7 + 0.3 * sin(uTime * 0.6);
          gl_FragColor = vec4(1.0, 0.6, 0.0, fresnel * 0.25 * pulse);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    scene.add(halo)

    // Mouse interaction — intensity boost on hover
    let targetIntensity = 1.0
    let currentIntensity = 1.0

    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect()
      const dx = (e.clientX - rect.left) / rect.width - 0.5
      const dy = (e.clientY - rect.top) / rect.height - 0.5
      const dist = Math.sqrt(dx * dx + dy * dy)
      targetIntensity = dist < 0.4 ? 1.5 : 1.0
      sun.rotation.y = dx * 0.3
      sun.rotation.x = dy * 0.15
    }

    mount.addEventListener('mousemove', onMouseMove)

    // Animation loop
    let frame: number
    const clock = new THREE.Clock()

    const animate = () => {
      frame = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      sunMat.uniforms.uTime.value = t
      coronaMat.uniforms.uTime.value = t
      haloMat.uniforms.uTime.value = t

      currentIntensity += (targetIntensity - currentIntensity) * 0.05
      sunMat.uniforms.uIntensity.value = currentIntensity

      sun.rotation.y += 0.001
      renderer.render(scene, camera)
    }

    animate()

    // Resize
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      mount.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        cursor: 'crosshair',
      }}
    />
  )
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        padding: '0 60px',
        paddingTop: '68px',
        gap: '40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Starfield background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 80% 10%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 60% 70%, rgba(255,255,255,0.35) 0%, transparent 100%),
            radial-gradient(1px 1px at 40% 85%, rgba(255,255,255,0.25) 0%, transparent 100%),
            radial-gradient(2px 2px at 10% 60%, rgba(255,215,0,0.15) 0%, transparent 100%),
            radial-gradient(2px 2px at 90% 50%, rgba(255,140,0,0.1) 0%, transparent 100%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Left — Text Content */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            border: '1px solid rgba(255,215,0,0.3)',
            borderRadius: 100,
            background: 'rgba(255,215,0,0.06)',
            backdropFilter: 'blur(8px)',
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--solar-gold)',
              animation: 'pulse-corona 2s infinite',
            }}
          />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.7rem',
              color: 'rgba(255,215,0,0.85)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Available for new projects
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(3rem, 6vw, 5.5rem)',
            fontWeight: 700,
            lineHeight: 1.0,
            marginBottom: 20,
            letterSpacing: '-0.03em',
          }}
        >
          Faisal{' '}
          <br />
          <span className="gold-text">Hamid Baba</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          style={{
            fontSize: '1.15rem',
            color: 'var(--text-muted)',
            lineHeight: 1.65,
            maxWidth: 460,
            marginBottom: 36,
            fontWeight: 300,
            letterSpacing: '0.03em',
          }}
        >
          Web Designer & Developer crafting pixel-perfect,
          responsive digital experiences.
        </motion.p>

        {/* Location + Email */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          style={{
            display: 'flex',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 44,
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>📍 Delhi, India</span>
          <a
            href="mailto:faisalhamidbaba@gmail.com"
            style={{
              color: 'rgba(255,215,0,0.75)',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--solar-gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,215,0,0.75)')}
          >
            ✉ faisalhamidbaba@gmail.com
          </a>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
        >
          <a href="#projects" className="btn-solar">
            View My Work →
          </a>
          <a href="#contact" className="btn-ghost">
            Get In Touch
          </a>
          <a href="/resume.pdf" download className="btn-ghost">
            Resume ↓
          </a>
        </motion.div>
      </motion.div>

      {/* Right — Three.js Solar Sphere */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          height: '60vh',
          maxHeight: 520,
          minHeight: 300,
          position: 'relative',
          animation: 'float-sin 4s ease-in-out infinite',
        }}
      >
        <SolarCanvas />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          color: 'rgba(255,215,0,0.4)',
          fontSize: '0.7rem',
          fontFamily: "'Space Mono', monospace",
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}
      >
        ↓ Scroll
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          #hero {
            grid-template-columns: 1fr !important;
            padding: 100px 24px 60px !important;
          }
        }
      `}</style>
    </section>
  )
}
