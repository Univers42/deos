// GLSL for the journey. Every fragment shader ends with three's tone-mapping and colour-space chunks, so the picture
// is the same whether it is drawn straight to the screen or through the bloom pass.
const END = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`;
const NOISE = `
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  // value noise that wraps every 'per' cells along x: lets a pattern go round a circle without a seam
  float pn(vec2 p, float per) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    float x0 = mod(i.x, per), x1 = mod(i.x + 1., per);
    return mix(mix(hash(vec2(x0, i.y)), hash(vec2(x1, i.y)), f.x), mix(hash(vec2(x0, i.y + 1.)), hash(vec2(x1, i.y + 1.)), f.x), f.y); }
`;
const UV = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;

// The iris: fibres that run from the pupil to the rim, a bright collar round the pupil, a dark limbal ring.
// The pupil is a real hole: what shows through it is the world behind the eye.
export const iris = {
  vertexShader: UV,
  fragmentShader: `
    uniform float uTime, uPupil, uGain; varying vec2 vUv; ${NOISE}
    void main() {
      vec2 q = vUv * 2. - 1.; float r = length(q); if (r > 1. || r < uPupil - .004) discard;
      float ang = atan(q.y, q.x) / 6.2831853 + .5;
      float t = clamp((r - uPupil) / (1. - uPupil), 0., 1.);             // 0 at the pupil edge, 1 at the rim
      float slow = uTime * .03;
      float fib = pn(vec2(ang * 46., t * 2.4 + slow), 46.) * .6 + pn(vec2(ang * 110., t * 4. - slow), 110.) * .4;
      float fine = pn(vec2(ang * 260., t * 3.), 260.);
      float clump = pn(vec2(ang * 9., t * 1.5 + 3.), 9.);
      vec3 deep = vec3(.012, .03, .2), mid = vec3(.09, .2, .78), hi = vec3(.5, .6, 1.);
      vec3 c = mix(hi, mid, smoothstep(0., .42, t)); c = mix(c, deep, smoothstep(.4, 1., t));
      c *= .32 + 1.15 * fib * (.55 + .45 * clump);
      c += hi * pow(fine, 5.) * (1. - t) * 1.3;                         // thin bright filaments near the pupil
      float wob = .2 + .07 * pn(vec2(ang * 18., 1.), 18.);
      c += hi * smoothstep(.07, 0., abs(t - wob)) * .45;                 // the collar
      c *= 1. - .92 * smoothstep(.78, 1., t);                           // limbal ring
      c += vec3(.55, .66, 1.) * smoothstep(.06, 0., t) * 1.1;           // light catching the pupil edge
      c *= uGain;
      float a = smoothstep(uPupil - .004, uPupil + .008, r);
      gl_FragColor = vec4(c, a);${END}
    }`,
};

// Eyelids, vignette and grain: one triangle over the whole picture.
export const lids = {
  vertexShader: `varying vec2 vN; void main() { vN = position.xy; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: `
    uniform vec2 uC; uniform float uR, uOpen, uAspect, uLid, uTime, uVig; varying vec2 vN; ${NOISE}
    void main() {
      vec2 d = vN - uC; d.x *= uAspect; d /= uR;                         // in eye radii, from the eye's centre
      float prof = max(0., 1. - d.x * d.x / 2.56);                      // the almond: widest in the middle, closed at 1.6 radii
      float up = uOpen * 0.9 * pow(prof, .7), lo = uOpen * 0.8 * pow(prof, .95);
      float m = d.y > 0. ? d.y - up : -d.y - lo;                        // above 0: behind a lid
      float cover = smoothstep(-.012, .012, m) * uLid;
      float rim = exp(-abs(m) * 46.) * prof * uLid * (1. - smoothstep(1.25, 2.4, uOpen));
      vec2 v = vN * vec2(.82, 1.); float vig = smoothstep(.55, 1.5, length(v)) * uVig;
      float g = (hash(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * .028;
      vec3 c = vec3(.45, .56, 1.) * rim * 1.6 + g;
      float a = clamp(max(cover, vig) + rim * .5, 0., 1.);
      gl_FragColor = vec4(c, a);${END}
    }`,
};

// Speed lines round the camera: thin streaks whose length and brightness follow the scroll.
export const warp = {
  vertexShader: UV,
  fragmentShader: `
    uniform float uOff, uAmt; varying vec2 vUv; ${NOISE}
    void main() {
      float lane = floor(vUv.x * 150.), h = hash(vec2(lane, 7.));
      float inl = 1. - abs(fract(vUv.x * 150.) - .5) * 2.;
      float z = vUv.y * (3. + h * 5.) + uOff * (.6 + h) + h * 30.;
      float seg = smoothstep(.72, 1., fract(z)) * step(.72, h);
      float ends = smoothstep(0., .25, vUv.y) * smoothstep(1., .55, vUv.y);
      gl_FragColor = vec4(mix(vec3(.3, .42, 1.), vec3(.8, .86, 1.), h) * seg * pow(inl, 6.) * ends * uAmt * 1.25, 1.);${END}
    }`,
};

// The space inside: slow clouds of cobalt far away, so the dark has depth.
export const nebula = {
  vertexShader: `varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
  fragmentShader: `
    uniform float uTime, uAmt; varying vec3 vD; ${NOISE}
    float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
    void main() {
      vec3 d = normalize(vD); vec2 p = vec2(atan(d.x, -d.z) * 1.6, d.y * 2.4);
      float n = fbm(p * 1.4 + vec2(uTime * .008, 0.)), n2 = fbm(p * 3.1 - vec2(0., uTime * .006) + n);
      float band = exp(-d.y * d.y * 5.);
      vec3 c = vec3(.035, .07, .34) * smoothstep(.38, .85, n) * band + vec3(.16, .2, .6) * pow(n2, 5.) * band * .6;
      c += vec3(.05, .09, .4) * exp(-dot(d.xy, d.xy) * 7.) * step(d.z, 0.) * .5;   // a far glow where the line leads
      gl_FragColor = vec4(c * uAmt, 1.);${END}
    }`,
};

// The cloud: points that drift, fold into the mark, and move away from the pointer.
export const dust = {
  vertexShader: `
    attribute vec3 aTo; attribute vec4 aRnd; attribute float aKind;
    uniform float uTime, uMorph, uScale, uPush; uniform vec3 uRayO, uRayD;
    varying float vA; varying vec3 vC;
    void main() {
      float m = clamp(uMorph * 1.5 - aRnd.x * .5, 0., 1.); m = m * m * (3. - 2. * m); m *= step(.5, aKind);
      vec3 p = mix(position, aTo, m);
      float calm = mix(1., .07, m);
      p += calm * .42 * vec3(sin(uTime * .31 + aRnd.y * 40.), cos(uTime * .27 + aRnd.z * 40.), sin(uTime * .23 + aRnd.w * 40.));
      float mid = sin(m * 3.14159); float sw = aRnd.y * 6.2831 + uTime * .6;
      p.xy += mid * 1.5 * vec2(cos(sw), sin(sw)); p.z += mid * 2.5 * (aRnd.z - .5);
      vec3 w = p - uRayO; vec3 perp = w - dot(w, uRayD) * uRayD; float dd = dot(perp, perp);
      p += normalize(perp + 1e-4) * uPush * exp(-dd * .9) * mix(1., .35, m);
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
      float tw = .75 + .25 * sin(uTime * (1.5 + aRnd.w * 3.) + aRnd.x * 50.);
      vA = smoothstep(.4, 2.6, -mv.z) * (1. - smoothstep(55., 95., -mv.z)) * tw;
      // a point right in front of the camera would be a large, faint square: it is capped, and one that is invisible is not drawn at all
      gl_PointSize = min((.55 + aRnd.w * .9) * mix(1., .8, m) * uScale / max(.1, -mv.z), uScale * .42);
      if (vA < .004) gl_Position = vec4(2., 2., 2., 1.);
      vec3 cool = mix(vec3(.36, .46, 1.), vec3(.86, .9, 1.), aRnd.x);
      vC = mix(cool * .8, aKind > 1.5 ? vec3(.5, .62, 1.) * 1.9 : vec3(.92, .94, 1.) * 1.05, m);
    }`,
  fragmentShader: `
    varying float vA; varying vec3 vC;
    void main() { float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .05, d); a *= a;
      gl_FragColor = vec4(vC * a * vA, 1.);${END} }`,
};

// A line of light that draws itself up to uHead and carries pulses.
export const beam = {
  vertexShader: `varying vec2 vUv; varying float vD; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `
    uniform float uTime, uHead, uGain, uFlow; uniform vec3 uCol; varying vec2 vUv; varying float vD;
    void main() {
      if (vUv.x > uHead || vD < 3.) discard;                       // never a fat tube right under the camera
      float nearFade = smoothstep(3., 16., vD);
      float tip = smoothstep(.035, 0., uHead - vUv.x);
      float pulse = pow(.5 + .5 * sin(vUv.x * uFlow - uTime * 3.2), 10.);
      gl_FragColor = vec4(uCol * (uGain * (.75 + 1.3 * pulse) + tip * 3.) * (.05 + .95 * nearFade), 1.);${END}
    }`,
};

// A screen: the real capture, rounded corners, a hairline edge, a little light from above.
export const screen = {
  vertexShader: UV,
  fragmentShader: `
    uniform sampler2D map; uniform float uA, uAspect; varying vec2 vUv;
    void main() {
      vec2 p = (vUv - .5) * vec2(uAspect, 1.), h = vec2(uAspect, 1.) * .5; float rad = .035;
      vec2 q = abs(p) - h + rad; float sd = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rad;
      float aa = fwidth(sd) * 1.2; float inside = 1. - smoothstep(-aa, aa, sd);
      vec3 c = texture2D(map, vUv).rgb * .86;
      c += vec3(.55, .65, 1.) * smoothstep(-.012, 0., sd) * .5;          // edge light
      c += vec3(.04, .05, .09) * smoothstep(.2, 1., vUv.y);
      gl_FragColor = vec4(c, inside * uA);${END}
    }`,
};

// One bar per measured run: dim at the foot, bright at the top.
export const bar = {
  vertexShader: `
    attribute float aH; uniform float uGrow; varying vec2 vUv; varying float vH;
    void main() { vUv = uv; float idx = float(gl_InstanceID);
      float g = clamp(uGrow * 2.2 - idx / 25. * 1.2, 0., 1.); g = 1. - pow(1. - g, 3.); vH = g;
      vec3 p = position; p.y = (p.y + .5) * aH * g;
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.); }`,
  fragmentShader: `
    varying vec2 vUv; varying float vH;
    void main() { vec3 c = mix(vec3(.03, .06, .34), vec3(.5, .62, 1.) * 1.5, pow(vUv.y, 2.6)); c += vec3(.8, .9, 1.4) * smoothstep(.985, 1., vUv.y); c *= .82 + .18 * smoothstep(0., .12, vUv.x) * smoothstep(1., .88, vUv.x); gl_FragColor = vec4(c * vH, 1.);${END} }`,
};
