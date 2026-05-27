uniform float uTime;
uniform float uLoadProgress;

uniform vec2 uResolution;

uniform sampler2D uCursorTexture;

uniform vec3 uColorA;
uniform vec3 uColorBg;

varying vec2 vUv;

// ─────────────────────────────────────────────────────────────
// Noise Helpers
// ─────────────────────────────────────────────────────────────

vec2 hash2(vec2 p) {
    p = vec2(
        dot(p, vec2(127.1, 311.7)),
        dot(p, vec2(269.5, 183.3))
    );

    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float snoise(vec2 p) {

    const float K1 = 0.366025404;
    const float K2 = 0.211324865;

    vec2 i = floor(p + (p.x + p.y) * K1);

    vec2 a = p - i + (i.x + i.y) * K2;

    vec2 o = (a.x > a.y)
        ? vec2(1.0, 0.0)
        : vec2(0.0, 1.0);

    vec2 b = a - o + K2;
    vec2 c = a - 1.0 + 2.0 * K2;

    vec3 h = max(
        0.5 - vec3(
            dot(a, a),
            dot(b, b),
            dot(c, c)
        ),
        0.0
    );

    vec3 n = h * h * h * h * vec3(
        dot(a, hash2(i)),
        dot(b, hash2(i + o)),
        dot(c, hash2(i + vec2(1.0)))
    );

    return dot(n, vec3(70.0));
}

float fbm(vec2 p) {

    float v = 0.0;
    float amp = 0.5;

    mat2 rot = mat2(
        cos(0.5),  sin(0.5),
       -sin(0.5),  cos(0.5)
    );

    for (int i = 0; i < 2; i++) {

        v += amp * snoise(p);

        p = rot * p * 1.7 + vec2(31.41, 17.32);

        amp *= 0.5;
    }

    return v;
}

// ─────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────

void main() {

    // Aspect Correct UV

    float aspect = uResolution.x / uResolution.y;

    vec2 uvAspect = vec2(
        vUv.x * aspect,
        vUv.y
    );

    // Grid

    float spacing = 0.028;

    vec2 cellID = floor(uvAspect / spacing);

    vec2 cellUV = fract(uvAspect / spacing) - 0.5;

    float dist = length(cellUV);

    // Pause motion during intro

    float motionStart = smoothstep(
        0.45,
        1.0,
        uLoadProgress
    );

    float animTime = uTime * motionStart;

    // Domain Warp

    vec2 warp = vec2(
        fbm(uvAspect * 0.25 + animTime * 0.05),
        fbm(uvAspect * 0.25 - animTime * 0.045)
    );

    // Large Wave Shapes

    vec2 p1 = uvAspect * 0.55
        + warp * 0.35
        + vec2(animTime * 0.025, animTime * 0.015);

    vec2 p2 = uvAspect * 0.9
        - warp * 0.15
        + vec2(-animTime * 0.018, animTime * 0.02);

    float large = fbm(p1);

    float detail = fbm(p2);

    float wave = large * 0.8 + detail * 0.2;

    // Remap Noise

    float energy = wave * 0.5 + 0.5;

    // Make most pixels dark
    energy = pow(energy, 2.4);

    energy *= 1.35;

    energy = clamp(energy, 0.0, 1.0);

    // Per Cell Variation

    float rand = fract(
        sin(dot(cellID, vec2(12.9898, 78.233)))
        * 43758.5453
    );

    energy += (rand - 0.5) * 0.08;

    energy = clamp(energy, 0.0, 1.0);

    // Cursor Interaction

   float interaction =
    texture2D(uCursorTexture, vUv).r;

// interaction overrides darkness
energy = max(energy, interaction);

    // CELL-BASED CENTER REVEAL

    vec2 gridUV = cellID * spacing;

    vec2 center = vec2(
        aspect * 0.5,
        0.5
    );

    float revealDist = distance(
        gridUV,
        center
    );

    float maxRevealDist = distance(
        vec2(0.0),
        center
    );

    float revealProgress =
        revealDist / maxRevealDist;

    float revealNoise =
        fbm(gridUV * 1.5) * 0.04;

    float revealThreshold =
        uLoadProgress + revealNoise;

    float revealMask =
        1.0 - smoothstep(
            revealThreshold - 0.08,
            revealThreshold,
            revealProgress
        );

    // Dot Radius

    float maxR = 0.44;

    float cutoff = 0.22;

    float t = max(
        0.0,
        (energy - cutoff) / (1.0 - cutoff)
    );

    // Reveal affects actual dot size
    float radius =
        t * maxR * revealMask;

    // Circle Rendering

    float aa = fwidth(dist) * 1.5;

    float circle = 1.0 - smoothstep(
        radius - aa,
        radius + aa,
        dist
    );

    // Dot Shading

    float brightness = mix(
        0.18,
        1.0,
        t
    );

    // Slight intro boost
    brightness +=
        revealMask * 0.15;

    vec3 dotColor =
        uColorA * brightness;

    // Final Color

    vec3 col = mix(
        uColorBg,
        dotColor,
        circle
    );

    gl_FragColor = vec4(col, 1.0);
}