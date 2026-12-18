/** Ciel (dôme dégradé + soleil) et mer (shader : vagues, reflets, profondeur, écume côtière). Valeurs d'écran, sortie sans conversion. */
import * as THREE from 'three';

const CIEL_GLSL = /* glsl */ `
  uniform vec3 uHorizon;
  uniform vec3 uZenith;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  vec3 skyColor(vec3 d) {
    float y = clamp(d.y, 0.0, 1.0);
    vec3 col = mix(uZenith, uHorizon, pow(1.0 - y, 2.6));
    float sd = max(dot(d, uSunDir), 0.0);
    col += uSunColor * (pow(sd, 900.0) * 9.0 + pow(sd, 16.0) * 0.35 + pow(sd, 3.0) * 0.10);
    return col;
  }
`;

export interface CielEau {
  ciel: THREE.Mesh;
  eau: THREE.Mesh;
  brouillard: THREE.FogExp2;
  maj(temps: number, camera: THREE.Camera): void;
  dispose(): void;
}

export function creerCielEtEau(cols: number, rows: number, champ: THREE.Texture): CielEau {
  const horizon = new THREE.Color(0.66, 0.8, 0.9);
  const ciUniforms = {
    uHorizon: { value: horizon },
    uZenith: { value: new THREE.Color(0.1, 0.33, 0.68) },
    uSunDir: { value: new THREE.Vector3(-0.62, 0.55, -0.56).normalize() },
    uSunColor: { value: new THREE.Color(1.0, 0.95, 0.85) },
  };

  const ciel = new THREE.Mesh(
    new THREE.SphereGeometry(900, 32, 16),
    new THREE.ShaderMaterial({
      uniforms: ciUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `${CIEL_GLSL}
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          vec3 col = skyColor(d);
          if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.7, clamp(-d.y * 4.0, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }`,
    }),
  );
  ciel.renderOrder = -10;
  ciel.frustumCulled = false;

  const uniformes = Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), {
    uTime: { value: 0 },
    uField: { value: champ },
    uWorld: { value: new THREE.Vector2(cols, rows) },
    uDeep: { value: new THREE.Color(0.02, 0.19, 0.34) },
    uShallow: { value: new THREE.Color(0.09, 0.52, 0.6) },
    uBright: { value: 1 },
    uWaveScale: { value: 0.4 },
  }, ciUniforms);

  const eau = new THREE.Mesh(
    new THREE.PlaneGeometry(2600, 2600).rotateX(-Math.PI / 2).translate(cols / 2, 0, rows / 2),
    new THREE.ShaderMaterial({
      uniforms: uniformes,
      transparent: true,
      depthWrite: false,
      fog: true,
      vertexShader: `
        varying vec3 vWorld;
        #include <fog_pars_vertex>
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          vec4 mvPosition = viewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `
        uniform float uTime;
        uniform sampler2D uField;
        uniform vec2 uWorld;
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        uniform float uBright;
        uniform float uWaveScale;
        varying vec3 vWorld;
        ${CIEL_GLSL}
        #include <fog_pars_fragment>
        vec2 wv(vec2 p, vec2 d, float k, float a, float s, float t) {
          float kk = k * uWaveScale;
          return d * ((a / uWaveScale) * kk * cos(dot(d, p) * kk + t * s));
        }
        void main() {
          vec2 p = vWorld.xz;
          vec3 toCam = cameraPosition - vWorld;
          float dist = length(toCam);
          vec3 V = toCam / dist;
          float t = uTime;
          float fadeHi = exp(-dist * 0.012);
          vec2 g = vec2(0.0);
          g += wv(p, normalize(vec2( 0.85,  0.52)), 0.55, 0.20, 0.8, t);
          g += wv(p, normalize(vec2(-0.40,  0.92)), 0.95, 0.10, 1.1, t);
          g += wv(p, normalize(vec2( 0.95, -0.30)), 1.60, 0.06, 1.4, t);
          g += wv(p, normalize(vec2(-0.75, -0.65)), 2.70, 0.035, 1.9, t) * fadeHi;
          g += wv(p, normalize(vec2( 0.30,  0.95)), 4.60, 0.020, 2.4, t) * fadeHi;
          g += wv(p, normalize(vec2(-0.95,  0.20)), 7.80, 0.012, 3.0, t) * fadeHi;
          vec3 n = normalize(vec3(-g.x, 1.0, -g.y));

          vec2 fuv = vWorld.xz / uWorld;
          bool inside = fuv.x > 0.0 && fuv.x < 1.0 && fuv.y > 0.0 && fuv.y < 1.0;
          vec4 tx = texture2D(uField, fuv);
          float v = ((tx.r * 255.0 * 256.0 + tx.g * 255.0) / 65535.0) * 16.0 - 8.0;
          if (!inside) v = -5.0;

          float dep = clamp(-v / 3.2, 0.0, 1.0);
          vec3 body = mix(uShallow, uDeep, smoothstep(0.0, 1.0, dep));
          float nv = max(dot(n, V), 0.0);
          float fres = clamp(0.05 + 0.95 * pow(1.0 - nv, 3.5), 0.0, 1.0);
          vec3 R = reflect(-V, n);
          R.y = abs(R.y);
          vec3 col = mix(body, skyColor(R), fres);
          float rs = max(dot(R, uSunDir), 0.0);
          float glint = pow(rs, 420.0) * 7.0 + pow(rs, 48.0) * 0.35;
          col += uSunColor * glint;

          float land = step(0.0, v);
          float shore = smoothstep(-0.60, -0.03, v) * (1.0 - land);
          float ph = v * 10.0 - t * 1.5 + sin(p.x * 0.7 + t * 0.7) * 0.9 + sin(p.y * 0.9 - t * 0.5) * 0.9;
          float bands = smoothstep(0.55, 0.95, 0.5 + 0.5 * sin(ph));
          float edge = smoothstep(-0.16, -0.01, v) * (1.0 - land);
          float foam = clamp(shore * bands * 0.8 + edge * 0.85, 0.0, 1.0);
          if (!inside) foam = 0.0;
          vec3 foamCol = (uHorizon * 0.5 + vec3(0.5)) * uBright;
          col = mix(col, foamCol, foam * 0.9);

          float alpha = mix(0.38, 0.86, smoothstep(0.0, 1.0, dep));
          alpha = clamp(alpha + fres * 0.5 + min(glint, 1.0) * 0.4, 0.0, 1.0);
          alpha = max(alpha, foam * 0.9);
          float ed = min(min(fuv.x, 1.0 - fuv.x), min(fuv.y, 1.0 - fuv.y));
          alpha = mix(1.0, alpha, smoothstep(0.0, 0.02, ed));
          if (!inside) alpha = 1.0;

          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <fog_fragment>
        }`,
    }),
  );
  eau.renderOrder = -1;

  const brouillard = new THREE.FogExp2(horizon.getHex(), 0.0026);
  brouillard.color.copy(horizon);

  return {
    ciel,
    eau,
    brouillard,
    maj(temps, camera) {
      uniformes.uTime.value = temps;
      ciel.position.copy(camera.position);
    },
    dispose() {
      ciel.geometry.dispose(); (ciel.material as THREE.Material).dispose();
      eau.geometry.dispose(); (eau.material as THREE.Material).dispose();
    },
  };
}
