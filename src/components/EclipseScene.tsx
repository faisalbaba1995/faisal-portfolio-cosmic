import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// ─── VERTEX SHADER ───
const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

// ─── FRAGMENT SHADER ───
const fragmentShader = `
precision highp float;

uniform float uTime;
uniform float uProgress;
uniform vec2  uMouse;
uniform vec2  uResolution;
uniform float uSunX;
uniform float uSunY;
uniform float uZoom;

// ═══════════════════════════════════════════════
// NOISE
// ═══════════════════════════════════════════════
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
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.1;
    a *= 0.5;
  }
  return v;
}

// ═══════════════════════════════════════════════
// OCCLUSION (circle-circle intersection area)
// ═══════════════════════════════════════════════
float computeOcclusion(float d, float r1, float r2) {
  if (d >= r1 + r2) return 0.0;
  if (d <= abs(r2 - r1)) return 1.0;
  float a1 = r1 * r1 * acos(clamp((d*d + r1*r1 - r2*r2) / (2.0*d*r1), -1.0, 1.0));
  float a2 = r2 * r2 * acos(clamp((d*d + r2*r2 - r1*r1) / (2.0*d*r2), -1.0, 1.0));
  float det = (-d+r1+r2)*(d+r1-r2)*(d-r1+r2)*(d+r1+r2);
  float a3 = 0.5 * sqrt(max(det, 0.0));
  return (a1 + a2 - a3) / (3.14159265 * r1 * r1);
}

// ═══════════════════════════════════════════════
// SMOOTHSTEP HELPERS
// ═══════════════════════════════════════════════
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5*(b-a)/k, 0.0, 1.0);
  return mix(b, a, h) - k*h*(1.0-h);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 coord = (uv - 0.5) * vec2(aspect, 1.0);

  float sunR = 0.13 * uZoom;
  float moonR = sunR * 1.005;

  // ─── POSITIONS ───
  vec2 sunBase = (vec2(uSunX, uSunY) - 0.5) * vec2(aspect, 1.0);
  vec2 sunPos = sunBase + uMouse * 0.02;

  // Moon transit: enters from right, slight downward angle
  float eclipseT = smoothstep(0.0, 0.65, uProgress);
  float moonOffX = mix(sunR * 4.5, 0.0, eclipseT);
  float moonOffY = mix(-sunR * 0.12, 0.0, eclipseT);
  vec2 moonBase = sunBase + vec2(moonOffX, moonOffY);
  vec2 moonPos = moonBase + uMouse * 0.04;

  // Physics-based occlusion from base positions
  float baseDist = length(moonBase - sunBase);
  float occlusion = computeOcclusion(baseDist, sunR, moonR);

  // Render distances
  float dSun = length(coord - sunPos);
  float dMoon = length(coord - moonPos);

  // ═══════════════════════════════════════════════
  // SKY
  // ═══════════════════════════════════════════════
  vec3 skyBright = vec3(0.051, 0.067, 0.090); // #0D1117
  vec3 skyDark   = vec3(0.024, 0.039, 0.063); // #060A10
  vec3 skyColor  = mix(skyBright, skyDark, occlusion);

  // Atmospheric glow near sun (pre-eclipse warmth)
  float atmosGlow = exp(-dSun * 3.0) * (1.0 - occlusion) * 0.15;
  skyColor += vec3(0.12, 0.06, 0.02) * atmosGlow;

  // Subtle gradient from bottom
  skyColor += vec3(0.008, 0.006, 0.012) * (1.0 - uv.y);

  // ═══════════════════════════════════════════════
  // SUN PHOTOSPHERE
  // ═══════════════════════════════════════════════
  float rNorm = dSun / sunR;
  float mu = sqrt(max(0.0, 1.0 - rNorm * rNorm));

  // Limb darkening: I(μ) = 1 - u(1-μ), u ≈ 0.6
  float limbDark = 1.0 - 0.6 * (1.0 - mu);

  // Granulation (convection cells)
  vec2 surfUV = (coord - sunPos) / sunR;
  float gran = fbm(surfUV * 8.0 + vec2(uTime * 0.03, uTime * 0.02));

  // Sunspots (2-3 darker regions)
  float spot1 = smoothstep(0.15, 0.08, length(surfUV - vec2(0.3, -0.2)));
  float spot2 = smoothstep(0.10, 0.05, length(surfUV - vec2(-0.4, 0.3)));
  float spots = max(spot1, spot2) * 0.35;

  // Active region glow near spots
  float activeGlow = smoothstep(0.25, 0.12, length(surfUV - vec2(0.35, -0.18))) * 0.08;

  // Solar color with limb darkening
  vec3 sunCore = vec3(1.0, 0.973, 0.941);  // #FFF8F0
  vec3 sunMid  = vec3(1.0, 0.894, 0.710);  // #FFE4B5
  vec3 sunLimb = vec3(1.0, 0.616, 0.278);  // #FF9D47
  vec3 sunColor = mix(sunLimb, mix(sunMid, sunCore, mu), mu);
  sunColor *= limbDark;
  sunColor *= 0.88 + 0.12 * gran;      // granulation modulation
  sunColor *= 1.0 - spots;              // darken sunspots
  sunColor += vec3(0.15, 0.10, 0.04) * activeGlow * mu; // active regions

  float sunMask = smoothstep(sunR, sunR - 0.002, dSun);

  // ═══════════════════════════════════════════════
  // MOON
  // ═══════════════════════════════════════════════
  // Terrain-irregular edge
  vec2 moonUV = (coord - moonPos) / moonR;
  float moonAngle = atan(moonUV.y, moonUV.x);
  float terrain = fbm(vec2(moonAngle * 12.0, 0.0) + 33.0) * 0.004;

  float effectiveMoonR = moonR - terrain;
  float moonMask = smoothstep(effectiveMoonR + 0.001, effectiveMoonR - 0.001, dMoon);

  // Earthshine (very faint)
  float earthshine = fbm(moonUV * 4.0 + 7.0) * 0.025;
  vec3 moonColor = vec3(0.020, 0.028, 0.047) + vec3(0.015, 0.020, 0.035) * earthshine;

  // ═══════════════════════════════════════════════
  // CORONA
  // ═══════════════════════════════════════════════
  float coronaVis = smoothstep(0.30, 0.95, occlusion);

  vec2 coronaCoord = coord - sunPos;
  float coronaR = length(coronaCoord) / sunR;
  float coronaAngle = atan(coronaCoord.y, coronaCoord.x);

  // Radial streamers with equatorial/polar asymmetry
  float equatorial = pow(abs(cos(coronaAngle)), 0.8);
  float streamerNoise = fbm(vec2(coronaAngle * 4.0 + 1.5, log(max(coronaR, 0.01)) * 2.0 + uTime * 0.08));
  float streamerStr = mix(0.3, 1.0, equatorial * 0.6 + streamerNoise * 0.4);

  // Equatorial streamers extend further
  float maxExtent = mix(1.8, 3.0, equatorial);

  // Falloff
  float coronaDist = max(coronaR - 1.0, 0.001);
  float coronaFalloff = 1.0 / pow(1.0 + coronaDist * 2.5, 2.5);

  // Region mask: outside sun, outside moon
  float coronaRegion = smoothstep(sunR - 0.005, sunR + 0.01, dSun);
  coronaRegion *= (1.0 - moonMask);
  coronaRegion *= smoothstep(maxExtent, 1.0, coronaR); // fade at extent

  // Corona color
  vec3 coronaInner = vec3(0.941, 0.929, 0.910);  // #F0EDE8
  vec3 coronaMid   = vec3(0.690, 0.675, 0.647);  // warm grey
  vec3 coronaOuter = vec3(0.545, 0.522, 0.498);  // #8B8680
  float cMix = smoothstep(1.0, 2.5, coronaR);
  vec3 coronaColor = mix(coronaInner, mix(coronaMid, coronaOuter, cMix), cMix);

  float coronaAlpha = coronaVis * coronaFalloff * streamerStr * coronaRegion;
  coronaAlpha = clamp(coronaAlpha, 0.0, 0.85);

  // ═══════════════════════════════════════════════
  // BAILY'S BEADS
  // ═══════════════════════════════════════════════
  float beadsWindow = smoothstep(0.90, 0.95, occlusion) * (1.0 - smoothstep(0.97, 0.99, occlusion));

  // Beads at terrain gaps on moon's edge
  float edgeDist = abs(dMoon - moonR) / (sunR * 0.03);
  float edgeProx = exp(-edgeDist * edgeDist);
  float terrainGap = smoothstep(0.55, 0.7, fbm(vec2(moonAngle * 12.0, 0.0) + 33.0));
  float beadIntensity = edgeProx * terrainGap * sunMask * beadsWindow * 4.0;
  vec3 beadColor = vec3(1.0, 0.98, 0.94) * beadIntensity;

  // ═══════════════════════════════════════════════
  // DIAMOND RING
  // ═══════════════════════════════════════════════
  float diamondWindow = smoothstep(0.97, 0.985, occlusion) * (1.0 - smoothstep(0.998, 1.0, occlusion));

  // Bright point where last sunlight passes — on moon limb closest to sun center
  vec2 diamondDir = normalize(sunPos - moonPos);
  vec2 diamondPt = moonPos + diamondDir * moonR;
  float dDiamond = length(coord - diamondPt);

  // Intense bloom
  float diamondCore = exp(-dDiamond * dDiamond / (0.0002 * uZoom * uZoom)) * 6.0;
  float diamondGlow = exp(-dDiamond * dDiamond / (0.003 * uZoom * uZoom)) * 2.0;
  float diamondWide = exp(-dDiamond * dDiamond / (0.012 * uZoom * uZoom)) * 0.5;

  vec3 diamondColor = vec3(1.0, 0.98, 0.95) * (diamondCore + diamondGlow + diamondWide) * diamondWindow;

  // ═══════════════════════════════════════════════
  // CHROMOSPHERE
  // ═══════════════════════════════════════════════
  float chromoWindow = smoothstep(0.99, 0.997, occlusion) * (1.0 - smoothstep(0.999, 1.0, occlusion));

  float chromoWidth = sunR * 0.006;
  float chromoRing = exp(-pow((dSun - sunR) / chromoWidth, 2.0));
  chromoRing *= (1.0 - moonMask);

  vec3 chromoColor = vec3(1.0, 0.302, 0.416) * chromoRing * chromoWindow * 1.5;

  // ═══════════════════════════════════════════════
  // STARS
  // ═══════════════════════════════════════════════
  float starVis = smoothstep(0.85, 1.0, occlusion);
  vec3 starLight = vec3(0.0);

  for (int i = 0; i < 35; i++) {
    float fi = float(i);
    vec2 starPos = vec2(
      hash(vec2(fi * 7.31, 13.17)) - 0.5,
      hash(vec2(fi * 3.73, 29.91)) - 0.5
    ) * vec2(aspect, 1.0);

    // Avoid placing stars near the sun
    if (length(starPos - sunBase) < sunR * 3.5) continue;

    float mag = hash(vec2(fi * 11.3, 7.7)); // 0-1, lower = brighter
    float starSize = mix(0.003, 0.001, mag);
    float starBright = mix(1.0, 0.15, mag * mag);

    // Twinkle
    float twinkle = 0.85 + 0.15 * sin(uTime * mix(0.3, 1.5, hash(vec2(fi, 41.0))) + fi * 2.3);

    float d = length(coord - starPos);
    float starDot = exp(-d * d / (starSize * starSize)) * starBright * twinkle;

    // Slight color variation for a few stars
    vec3 sColor = vec3(1.0, 0.98, 0.96);
    if (i == 3) sColor = vec3(1.0, 0.85, 0.75); // reddish
    if (i == 11) sColor = vec3(0.82, 0.88, 1.0); // bluish
    if (i == 22) sColor = vec3(1.0, 0.92, 0.78); // warm

    starLight += sColor * starDot * starVis;
  }

  // ═══════════════════════════════════════════════
  // COMPOSITE
  // ═══════════════════════════════════════════════
  vec3 color = skyColor;

  // Stars (background — behind everything)
  color += starLight;

  // Corona (behind sun disc, visible when eclipsed)
  color += coronaColor * coronaAlpha;

  // Chromosphere
  color += chromoColor;

  // Sun photosphere (visible crescent)
  float visibleSun = sunMask * (1.0 - moonMask);
  color = mix(color, sunColor, visibleSun);

  // Moon (opaque, blocks everything behind)
  // Only draw moon where it overlaps with something visible (near sun area)
  float moonDrawRegion = smoothstep(sunR * 4.0, sunR * 1.5, dSun);
  color = mix(color, moonColor, moonMask * moonDrawRegion);

  // Baily's beads (additive, on top)
  color += beadColor;

  // Diamond ring (additive, on top)
  color += diamondColor;

  // Subtle vignette
  float vignette = 1.0 - 0.3 * length((uv - 0.5) * 1.4);
  color *= vignette;

  gl_FragColor = vec4(color, 1.0);
}
`

// ─── STAR POINTS (separate geometry for true depth) ───
function createStarGeometry(count: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 4
    positions[i * 3 + 1] = (Math.random() - 0.5) * 2
    positions[i * 3 + 2] = -1
    sizes[i] = Math.random() * 2 + 0.5
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
  return geo
}

// ─── COMPONENT ───
interface EclipseSceneProps {
  progress: number
  mouse: { x: number; y: number }
  target: { sunX: number; sunY: number; zoom: number }
}

export default function EclipseScene({ progress, mouse, target }: EclipseSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({
    renderer: null as THREE.WebGLRenderer | null,
    material: null as THREE.ShaderMaterial | null,
    animId: 0,
    mouseSmooth: { x: 0, y: 0 },
    sunX: 0.5, sunY: 0.7, zoom: 1.0,
  })

  // Store latest props in ref for animation loop
  const propsRef = useRef({ progress, mouse, target })
  propsRef.current = { progress, mouse, target }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const W = window.innerWidth
    const H = window.innerHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Fullscreen quad
    const geo = new THREE.PlaneGeometry(2, 2)
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(W * renderer.getPixelRatio(), H * renderer.getPixelRatio()) },
        uSunX: { value: 0.5 },
        uSunY: { value: 0.7 },
        uZoom: { value: 1.0 },
      },
      depthTest: false,
      depthWrite: false,
    })
    const quad = new THREE.Mesh(geo, mat)
    scene.add(quad)

    stateRef.current.renderer = renderer
    stateRef.current.material = mat

    // Clock
    const clock = new THREE.Clock()

    // Animation loop
    const animate = () => {
      stateRef.current.animId = requestAnimationFrame(animate)
      const s = stateRef.current
      const p = propsRef.current

      // Smooth mouse (lerp)
      s.mouseSmooth.x += (p.mouse.x - s.mouseSmooth.x) * 0.05
      s.mouseSmooth.y += (p.mouse.y - s.mouseSmooth.y) * 0.05

      // Smooth sun position and zoom (lerp)
      s.sunX += (p.target.sunX - s.sunX) * 0.04
      s.sunY += (p.target.sunY - s.sunY) * 0.04
      s.zoom += (p.target.zoom - s.zoom) * 0.04

      // Update uniforms
      mat.uniforms.uTime.value = clock.getElapsedTime()
      mat.uniforms.uProgress.value = p.progress
      mat.uniforms.uMouse.value.set(s.mouseSmooth.x, s.mouseSmooth.y)
      mat.uniforms.uSunX.value = s.sunX
      mat.uniforms.uSunY.value = s.sunY
      mat.uniforms.uZoom.value = s.zoom

      renderer.render(scene, camera)
    }
    animate()

    // Resize
    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h)
      mat.uniforms.uResolution.value.set(
        w * renderer.getPixelRatio(),
        h * renderer.getPixelRatio()
      )
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(stateRef.current.animId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      geo.dispose()
      mat.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
