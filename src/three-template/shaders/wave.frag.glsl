precision highp float;

varying vec2 vUv;
varying float vWave;

void main() {
  vec3 base = vec3(0.05, 0.65, 0.95);
  float rim = smoothstep(0.0, 0.8, 1.0 - distance(vUv, vec2(0.5)));
  float pulse = 0.5 + 2.0 * vWave;
  vec3 col = base * rim * pulse;
  gl_FragColor = vec4(col, 1.0);
}

