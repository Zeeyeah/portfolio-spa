varying vec2 vUv;
varying vec2 vScreenUv;

void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  // screen-space UV for aspect-correct dot grid
  vScreenUv = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
}
