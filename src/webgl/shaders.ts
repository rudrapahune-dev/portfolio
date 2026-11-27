// Custom GLSL Shaders for Architectural Core & Atmospheric Particles

export const coreVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;
  varying float vElevation;

  // Compact 3D hash-based value noise
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3d(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 pos = position;
    float n = noise3d(pos * 1.45 + vec3(uTime * 0.18, uScroll * 1.2, uPointer.x * 0.4));
    float displacement = (n - 0.5) * (0.22 + uScroll * 0.08);
    vec3 displaced = pos + normal * displacement;

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    vNoise = n;
    vElevation = displaced.y;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const coreFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uColorObsidian;
  uniform vec3 uColorTeal;
  uniform vec3 uColorCopper;
  uniform vec3 uColorAlabaster;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;
  varying float vElevation;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Physical Fresnel rim intensity
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);

    // Subtle directional rim shading
    vec3 lightDir = normalize(vec3(0.6, 0.8, 0.5));
    float diff = max(dot(normal, lightDir), 0.0);

    // Architectural base material blending dark charcoal and muted teal
    vec3 baseColor = mix(uColorObsidian, uColorTeal, smoothstep(-0.8, 0.9, vElevation) * 0.75 + vNoise * 0.25);

    // Warm copper (#5F2E1B -> highlighted rim) Fresnel accent
    vec3 warmRim = uColorCopper * (1.85 + sin(uTime * 0.6 + uScroll * 3.14) * 0.2);
    vec3 finalColor = mix(baseColor, warmRim, fresnel * 0.88);

    // Subtle specular architectural crest
    finalColor += uColorAlabaster * pow(diff, 6.0) * 0.08;

    gl_FragColor = vec4(finalColor, 0.96);
  }
`;

export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform vec2 uPointer;

  attribute float aScale;
  attribute float aMix;

  varying float vAlpha;
  varying float vMix;

  void main() {
    vec3 pos = position;

    // Gentle orbital/drift motion
    pos.y += sin(uTime * 0.22 + pos.x * 0.7 + pos.z * 0.5) * 0.16;
    pos.x += cos(uTime * 0.16 + pos.y * 0.6) * 0.12;

    // Subtle cursor repulsion/attraction wave
    pos.x += uPointer.x * 0.25 * aScale;
    pos.y += uPointer.y * 0.18 * aScale;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(-mvPosition.z, 1.0);

    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * aScale * uPixelRatio * (18.0 / dist);

    // Depth-based atmospheric attenuation
    vAlpha = smoothstep(26.0, 4.0, dist) * 0.58;
    vMix = aMix;
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorAccent;

  varying float vAlpha;
  varying float vMix;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.08, d);
    vec3 col = mix(uColorPrimary, uColorAccent, vMix);

    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;
