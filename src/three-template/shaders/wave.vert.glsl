precision highp float;

uniform float uTime;

varying vec2 vUv;
varying float vWave;

void main() {
  vUv = uv;
  vec3 p = position;
  float w = sin(p.x * 2.0 + uTime) * 0.12 + cos(p.y * 2.2 + uTime * 1.3) * 0.08;
  p.z += w;
  vWave = w;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}

