import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { EclipseTarget } from '../hooks/useEclipseProgress'

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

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
// HIGH QUALITY GRADIENT NOISE
// ═══════════════════════════════════════════════
vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float gnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); // quintic interp
  return mix(
    mix(dot(hash2(i), f),
        dot(hash2(i + vec2(1,0)), f - vec2(1,0)), u.x),
    mix(dot(hash2(i + vec2(0,1)), f - vec2(0,1)),
        dot(hash2(i + vec2(1,1)), f - vec2(1,1)), u.x),
    u.y) * 0.5 + 0.5;
}

float fbm4(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * gnoise(p);
    p = rot * p * 2.1;
    a *= 0.48;
  }
  return v;
}

float fbm6(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 6; i++) {
    v += a * gnoise(p);
    p = rot * p * 2.05;
    a *= 0.47;
  }
  return v;
}

// Simple value hash for stars
float vhash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

// ═══════════════════════════════════════════════
// OCCLUSION
// ═══════════════════════════════════════════════
float computeOcclusion(float d, float r1, float r2) {
  if (d >= r1 + r2) return 0.0;
  if (d <= abs(r2 - r1)) return 1.0;
  float a1 = r1*r1 * acos(clamp((d*d + r1*r1 - r2*r2) / (2.0*d*r1), -1.0, 1.0));
  float a2 = r2*r2 * acos(clamp((d*d + r2*r2 - r1*r1) / (2.0*d*r2), -1.0, 1.0));
  float det = (-d+r1+r2)*(d+r1-r2)*(d-r1+r2)*(d+r1+r2);
  return (a1 + a2 - 0.5 * sqrt(max(det, 0.0))) / (3.14159265 * r1 * r1);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 coord = (uv - 0.5) * vec2(aspect, 1.0);

  float sunR = 0.138 * uZoom;
  float moonR = sunR * 1.003;

  vec2 sunBase = (vec2(uSunX, uSunY) - 0.5) * vec2(aspect, 1.0);
  vec2 sunPos = sunBase + uMouse * 0.014;

  float eclipseT = smoothstep(0.0, 0.88, uProgress);
  float moonOffX = mix(sunR * 4.85, 0.0, eclipseT);
  float moonOffY = mix(-sunR * 0.07, 0.0, eclipseT);
  vec2 moonBase = sunBase + vec2(moonOffX, moonOffY);
  vec2 moonPos = moonBase + uMouse * 0.022;

  float baseDist = length(moonBase - sunBase);
  float occlusion = computeOcclusion(baseDist, sunR, moonR);

  float dSun = length(coord - sunPos);
  float dMoon = length(coord - moonPos);
  float t = uTime;
  float atmosDist = dSun / sunR;

  vec3 skyTop = vec3(0.030, 0.050, 0.085);
  vec3 skyMid = vec3(0.060, 0.080, 0.115);
  vec3 skyBottom = vec3(0.090, 0.098, 0.120);
  float skyMix = smoothstep(0.0, 1.0, pow(uv.y, 0.82));
  vec3 skyColor = mix(skyBottom, mix(skyMid, skyTop, uv.y), skyMix);
  float dawnBand = exp(-pow((uv.y - 0.18) / 0.22, 2.0));
  skyColor += vec3(0.018, 0.014, 0.010) * dawnBand * (1.0 - occlusion * 0.8);
  skyColor *= mix(1.0, 0.18, pow(occlusion, 0.85));
  float solarHaze = exp(-atmosDist * 1.2) * (1.0 - occlusion * 0.92);
  float coolHaze = exp(-atmosDist * 0.55) * (1.0 - occlusion * 0.65);
  skyColor += vec3(0.090, 0.088, 0.090) * solarHaze * 0.14;
  skyColor += vec3(0.055, 0.070, 0.095) * coolHaze * 0.11;

  float rNorm = dSun / sunR;
  float mu = sqrt(max(0.0, 1.0 - rNorm * rNorm));
  float limbDark = 1.0 - 0.50 * (1.0 - pow(mu, 0.65));
  vec2 surfUV = (coord - sunPos) / sunR;
  float gran1 = fbm4(surfUV * 4.5 + vec2(t * 0.010, -t * 0.008));
  float gran2 = fbm4(surfUV * 11.0 + vec2(-t * 0.018, t * 0.015));
  float gran3 = fbm4(surfUV * 24.0 + vec2(t * 0.026, t * 0.018));
  float granulation = gran1 * 0.62 + gran2 * 0.28 + gran3 * 0.10;
  float granContrast = granulation - 0.5;
  float spot1 = smoothstep(0.11, 0.03, length(surfUV - vec2(0.22, -0.16))) * 0.10;
  float spot2 = smoothstep(0.08, 0.02, length(surfUV - vec2(-0.28, 0.21))) * 0.07;
  float spotField = spot1 + spot2;
  float faculae = smoothstep(0.68, 0.96, rNorm) * fbm4(surfUV * 7.0 + 21.0) * 0.04;

  vec3 sunCore = vec3(1.00, 0.992, 0.980);
  vec3 sunMid = vec3(1.00, 0.956, 0.885);
  vec3 sunEdge = vec3(0.985, 0.810, 0.590);
  vec3 sunColor = mix(sunCore, sunMid, smoothstep(0.10, 0.72, rNorm));
  sunColor = mix(sunColor, sunEdge, smoothstep(0.72, 1.0, rNorm));
  sunColor *= limbDark;
  sunColor *= 0.97 + granContrast * 0.10;
  sunColor *= 1.0 - spotField;
  sunColor += vec3(0.028, 0.021, 0.012) * faculae * mu;
  sunColor *= 1.06;

  float sunMask = 1.0 - smoothstep(sunR - 0.0035, sunR + 0.0015, dSun);

  float glowInner = exp(-pow(max(dSun - sunR, 0.0) / (sunR * 0.08), 2.0)) * 0.38;
  float glowMid = exp(-pow(max(dSun - sunR, 0.0) / (sunR * 0.22), 2.0)) * 0.15;
  float glowOuter = exp(-pow(max(dSun - sunR, 0.0) / (sunR * 0.55), 2.0)) * 0.055;
  float glowWide = exp(-pow(max(dSun - sunR, 0.0) / (sunR * 1.25), 2.0)) * 0.018;
  vec3 sunGlow = vec3(1.0, 0.97, 0.90) * glowInner
               + vec3(0.94, 0.92, 0.88) * glowMid
               + vec3(0.66, 0.70, 0.80) * glowOuter
               + vec3(0.20, 0.26, 0.36) * glowWide;
  float glowMoonBlock = smoothstep(moonR - 0.01, moonR + sunR * 0.22, dMoon);
  sunGlow *= glowMoonBlock * (1.0 - occlusion * 0.72);

  vec2 moonUV = (coord - moonPos) / moonR;
  float moonAngle = atan(moonUV.y, moonUV.x);
  float terrain = (fbm4(vec2(moonAngle * 8.0, 2.0) + 17.0) - 0.5) * 0.0035;
  float effectiveMoonR = moonR + terrain;
  float moonMask = 1.0 - smoothstep(effectiveMoonR - 0.0025, effectiveMoonR + 0.0015, dMoon);
  float earthshineVis = smoothstep(0.90, 0.995, occlusion);
  float moonNoise = fbm4(moonUV * 2.6 + 11.0);
  float earthshine = exp(-pow(moonUV.x + 0.16, 2.0) * 5.0 - pow(moonUV.y, 2.0) * 2.6) * earthshineVis;
  vec3 moonColor = vec3(0.008, 0.010, 0.015);
  moonColor += vec3(0.008, 0.010, 0.016) * moonNoise * 0.10 * earthshineVis;
  moonColor += vec3(0.018, 0.022, 0.032) * earthshine * 0.30;

  float coronaVis = smoothstep(0.60, 0.985, occlusion);

  vec2 coronaCoord = coord - sunPos;
  float coronaR = length(coronaCoord) / sunR;
  float coronaAngle = atan(coronaCoord.y, coronaCoord.x);
  float equatorial = 0.58 + 0.42 * pow(abs(cos(coronaAngle)), 0.45);
  float s1 = fbm4(vec2(coronaAngle * 2.8, log(max(coronaR, 0.01)) * 1.55 - t * 0.015));
  float s2 = fbm4(vec2(coronaAngle * 6.5 + 2.4, coronaR * 1.35 + t * 0.01));
  float streamerStr = mix(0.72, 1.0, equatorial * 0.50 + s1 * 0.22 + s2 * 0.08);
  float cDist = max(coronaR - 1.0, 0.0);
  float maxExtent = mix(2.1, 2.9, equatorial);
  float coronaFalloff = exp(-cDist * 1.7) / pow(max(coronaR, 1.0), 0.7);
  float coronaRegion = smoothstep(sunR + 0.003, sunR + 0.026, dSun);
  coronaRegion *= (1.0 - moonMask);
  coronaRegion *= 1.0 - smoothstep(maxExtent - 0.18, maxExtent + 0.35, coronaR);
  vec3 coronaInner = vec3(0.90, 0.92, 0.96);
  vec3 coronaMid = vec3(0.68, 0.72, 0.80);
  vec3 coronaOuter = vec3(0.38, 0.44, 0.56);
  float cMix = smoothstep(1.0, 2.7, coronaR);
  vec3 coronaColor = mix(coronaInner, mix(coronaMid, coronaOuter, cMix), cMix);
  float coronaAlpha = clamp(coronaVis * coronaFalloff * streamerStr * coronaRegion, 0.0, 0.62);

  float beadsWindow = smoothstep(0.91, 0.95, occlusion) * (1.0 - smoothstep(0.975, 0.992, occlusion));
  float edgeDist = abs(dMoon - moonR) / (sunR * 0.018);
  float edgeProx = exp(-edgeDist * edgeDist);
  float terrainGap = smoothstep(0.58, 0.71, fbm4(vec2(moonAngle * 8.0, 2.0) + 17.0));
  float beadIntensity = edgeProx * terrainGap * sunMask * beadsWindow * 1.9;
  vec3 beadColor = vec3(1.0, 0.97, 0.92) * beadIntensity;

  float diamondWindow = smoothstep(0.974, 0.989, occlusion) * (1.0 - smoothstep(0.9985, 1.0, occlusion));
  vec2 diamondDir = normalize(sunPos - moonPos);
  vec2 diamondPt = moonPos + diamondDir * moonR;
  float dDiamond = length(coord - diamondPt);

  float dCore = exp(-dDiamond * dDiamond / (0.00011 * uZoom * uZoom)) * 4.4;
  float dGlow = exp(-dDiamond * dDiamond / (0.0012 * uZoom * uZoom)) * 1.2;
  float dWide = exp(-dDiamond * dDiamond / (0.008 * uZoom * uZoom)) * 0.24;
  vec3 diamondColor = vec3(1.0, 0.985, 0.95) * (dCore + dGlow + dWide) * diamondWindow;

  float chromoWindow = smoothstep(0.992, 0.998, occlusion) * (1.0 - smoothstep(0.9994, 1.0, occlusion));
  float chromoWidth = sunR * 0.0045;
  float chromoRing = exp(-pow((dSun - sunR) / chromoWidth, 2.0));
  chromoRing *= (1.0 - moonMask);
  vec3 chromoColor = vec3(0.96, 0.42, 0.48) * chromoRing * chromoWindow * 0.65;

  float starVis = smoothstep(0.88, 1.0, occlusion);
  vec3 starLight = vec3(0.0);

  for (int i = 0; i < 35; i++) {
    float fi = float(i);
    vec2 sp = vec2(
      vhash(vec2(fi * 7.31, 13.17)) - 0.5,
      vhash(vec2(fi * 3.73, 29.91)) - 0.5
    ) * vec2(aspect, 1.0);

    if (length(sp - sunBase) < sunR * 3.5) continue;

    float mag = vhash(vec2(fi * 11.3, 7.7));
    float sSize = mix(0.0022, 0.0007, mag);
    float sBright = mix(0.80, 0.08, mag * mag);
    float twinkle = 0.90 + 0.10 * sin(t * mix(0.25, 1.1, vhash(vec2(fi, 41.0))) + fi * 2.3);

    float sd = length(coord - sp);
    float sDot = exp(-sd * sd / (sSize * sSize)) * sBright * twinkle;

    vec3 sCol = vec3(1.0, 0.97, 0.94);
    if (i == 3) sCol = vec3(1.0, 0.82, 0.70);
    if (i == 11) sCol = vec3(0.78, 0.85, 1.0);
    if (i == 22) sCol = vec3(1.0, 0.90, 0.74);
    if (i == 7) sCol = vec3(0.85, 0.92, 1.0);

    starLight += sCol * sDot * starVis;
  }

  vec3 color = skyColor;
  color += sunGlow;
  color += starLight;
  color += coronaColor * coronaAlpha;
  color += chromoColor;
  float visibleSun = sunMask * (1.0 - moonMask);
  color = mix(color, sunColor, visibleSun);
  float moonDrawRegion = 1.0 - smoothstep(sunR * 1.4, sunR * 4.6, dSun);
  color = mix(color, moonColor, moonMask * moonDrawRegion);
  color += beadColor;
  color += diamondColor;

  float vignette = 1.0 - 0.18 * length((uv - 0.5) * 1.15);
  color *= vignette;
  color = color / (1.0 + color * 0.12);
  color = pow(color, vec3(0.96));

  gl_FragColor = vec4(color, 1.0);
}
`

interface EclipseSceneProps {
  progress: number
  mouse: { x: number; y: number }
  target: EclipseTarget
}

export default function EclipseScene({ progress, mouse, target }: EclipseSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({
    renderer: null as THREE.WebGLRenderer | null,
    material: null as THREE.ShaderMaterial | null,
    animId: 0,
    mouseSmooth: { x: 0, y: 0 },
    sunX: 0.64, sunY: 0.76, zoom: 1.0,
  })

  const propsRef = useRef({ progress, mouse, target })
  propsRef.current = { progress, mouse, target }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const W = window.innerWidth
    const H = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const geo = new THREE.PlaneGeometry(2, 2)
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(W * renderer.getPixelRatio(), H * renderer.getPixelRatio()) },
        uSunX: { value: 0.64 },
        uSunY: { value: 0.76 },
        uZoom: { value: 1.0 },
      },
      depthTest: false,
      depthWrite: false,
    })
    const quad = new THREE.Mesh(geo, mat)
    scene.add(quad)

    stateRef.current.renderer = renderer
    stateRef.current.material = mat

    const clock = new THREE.Clock()

    const animate = () => {
      stateRef.current.animId = requestAnimationFrame(animate)
      const s = stateRef.current
      const p = propsRef.current

      s.mouseSmooth.x += (p.mouse.x - s.mouseSmooth.x) * 0.05
      s.mouseSmooth.y += (p.mouse.y - s.mouseSmooth.y) * 0.05
      s.sunX += (p.target.sunX - s.sunX) * 0.04
      s.sunY += (p.target.sunY - s.sunY) * 0.04
      s.zoom += (p.target.zoom - s.zoom) * 0.04

      mat.uniforms.uTime.value = clock.getElapsedTime()
      mat.uniforms.uProgress.value = p.progress
      mat.uniforms.uMouse.value.set(s.mouseSmooth.x, s.mouseSmooth.y)
      mat.uniforms.uSunX.value = s.sunX
      mat.uniforms.uSunY.value = s.sunY
      mat.uniforms.uZoom.value = s.zoom

      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h)
      mat.uniforms.uResolution.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio())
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
