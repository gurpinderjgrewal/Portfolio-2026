import * as THREE from "three";

type StarSpot = {
  /** Element the star hangs on. */
  anchor: string;
  /** Place on that element, from 0 to 1. */
  x: number;
  y: number;
  /** Size in pixels. */
  size: number;
  /** How much faster (+) or slower (-) than the page it scrolls. */
  drift: number;
  /** Hidden on phones, where it would cover text. */
  wideOnly?: boolean;
};

const STARS: StarSpot[] = [
  { anchor: ".hero", x: 0.7, y: 0.24, size: 83, drift: 0.28 },
  { anchor: ".hero", x: 0.865, y: 0.5, size: 43, drift: -0.22, wideOnly: true },
  { anchor: "#results", x: 0.97, y: 0.16, size: 31, drift: 0.35, wideOnly: true },
  { anchor: "#work", x: 0.955, y: 0.2, size: 41, drift: -0.25, wideOnly: true },
  { anchor: "#work", x: 0.985, y: 0.62, size: 24, drift: 0.4, wideOnly: true },
  { anchor: "#work", x: 0.12, y: 0.83, size: 28, drift: -0.3, wideOnly: true },
  { anchor: "#projects", x: 0.93, y: 0.1, size: 35, drift: 0.3 },
  { anchor: "#skills", x: 0.96, y: 0.6, size: 36, drift: -0.28, wideOnly: true },
  { anchor: "#contact", x: 0.86, y: 0.84, size: 39, drift: 0.22 },
];
const DOT_COUNT = 90;
const AWAY = -999;

const VERTEX_SHADER = `
varying vec3 vNormal;
varying vec3 vPlace;
void main() {
  vNormal = normalize(mat3(modelMatrix) * normal);
  vPlace = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

/* Soft cartoon shading: the shadow side and the edges fade into the night background. */
const FRAGMENT_SHADER = `
varying vec3 vNormal;
varying vec3 vPlace;
void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 lime = vec3(0.72, 1.0, 0.56), sun = vec3(1.0, 0.89, 0.61), peach = vec3(0.97, 0.7, 0.5);
  vec3 base = vPlace.x < 0.0
    ? mix(lime, sun, clamp(vPlace.x * 1.5 + 1.0, 0.0, 1.0))
    : mix(sun, peach, clamp(vPlace.x * 1.5, 0.0, 1.0));
  float light = dot(N, normalize(vec3(-0.5, 0.65, 0.6)));
  vec3 night = vec3(0.03, 0.016, 0.063);
  vec3 color = mix(mix(night, base * vec3(0.5, 0.36, 0.75), 0.42), base * vec3(0.74, 0.62, 0.82), smoothstep(-0.3, 0.3, light));
  color = mix(color, base * 0.95, smoothstep(0.3, 0.62, light));
  color = mix(color, vec3(1.0), 0.5 * smoothstep(0.94, 0.985, light));
  float edge = pow(1.0 - abs(N.z), 3.0);
  color = mix(color, mix(night, vec3(0.65, 0.52, 0.97), 0.4), edge * 0.55);
  gl_FragColor = vec4(color, 1.0);
}`;

/** A puffy four-pointed star, about 2 units wide. */
export function createStarGeometry(around = 112, rings = 16) {
  const positions: number[] = [];
  const indices: number[] = [];
  const point = (v: number) => Math.sign(v) * Math.abs(v) ** 2.9;
  for (const side of [1, -1]) {
    const offset = positions.length / 3;
    for (let ring = 0; ring <= rings; ring++) {
      const m = ring / rings;
      for (let i = 0; i < around; i++) {
        const angle = (i / around) * Math.PI * 2;
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        positions.push(
          m * (point(c) + c * 0.07),
          m * (point(s) * 1.25 + s * 0.07),
          side * 0.3 * (1 - m * m) ** 0.62,
        );
      }
    }
    for (let ring = 0; ring < rings; ring++) {
      for (let i = 0; i < around; i++) {
        const a = offset + ring * around + i;
        const b = offset + ring * around + ((i + 1) % around);
        const c = a + around;
        const d = b + around;
        if (side > 0) indices.push(a, c, b, b, c, d);
        else indices.push(a, b, c, b, d, c);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

type SceneOptions = { calm: boolean; onLost?: () => void };

/** Draws the 3D stars and far dots behind the page. Returns a function that removes everything. */
export function createStarScene(canvas: HTMLCanvasElement, { calm, onLost }: SceneOptions): () => void {
  THREE.ColorManagement.enabled = false;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -600, 600);

  const starGeometry = createStarGeometry();
  const starMaterial = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
  });
  const stars = STARS.map((spot, index) => {
    const mesh = new THREE.Mesh(starGeometry, starMaterial);
    scene.add(mesh);
    return {
      ...spot,
      index,
      mesh,
      pageX: 0,
      pageY: 0,
      scale: 1,
      hidden: false,
      screenX: 0,
      screenY: 0,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      spin: 0,
      spinSpeed: 0,
    };
  });
  type Star = (typeof stars)[number];

  const dots = Array.from({ length: DOT_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    drift: 0.08 + Math.random() * 0.25,
  }));
  const dotPositions = new Float32Array(DOT_COUNT * 3);
  const dotGeometry = new THREE.BufferGeometry();
  dotGeometry.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
  const dotMaterial = new THREE.PointsMaterial({
    color: "#c9b8f5",
    size: 2.4,
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: false,
  });
  const dotCloud = new THREE.Points(dotGeometry, dotMaterial);
  dotCloud.frustumCulled = false;
  dotCloud.renderOrder = -1;
  scene.add(dotCloud);

  let width = 1;
  let height = 1;
  let frame = 0;
  const tilt = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const cursor = { x: AWAY, y: AWAY };

  /* Stars dodge the cursor, spin, and spring back. */
  const dodge = (star: Star) => {
    const x = star.screenX + star.dx - cursor.x;
    const y = star.screenY + star.dy - cursor.y;
    const distance = Math.hypot(x, y) || 1;
    const reach = star.scale * 1.3 + 55;
    if (distance < reach) {
      const force = 1 - distance / reach;
      star.vx += (x / distance) * force * 2.6;
      star.vy += (y / distance) * force * 2.6;
      star.spinSpeed += force * 0.02;
    }
    star.vx = (star.vx - star.dx * 0.018) * 0.92;
    star.vy = (star.vy - star.dy * 0.018) * 0.92;
    star.dx += star.vx;
    star.dy += star.vy;
    star.spinSpeed = (star.spinSpeed - Math.sin(star.spin) * 0.0016) * 0.965;
    star.spin += star.spinSpeed;
  };

  const draw = (time: number) => {
    const scroll = window.scrollY;
    tilt.x += (tilt.targetX - tilt.x) * 0.06;
    tilt.y += (tilt.targetY - tilt.y) * 0.06;
    for (const star of stars) {
      const inHero = star.anchor === ".hero";
      const travel = inHero ? -scroll : star.pageY - scroll - height / 2;
      const y = star.pageY - scroll + (calm ? 0 : travel * star.drift);
      star.mesh.visible = !star.hidden && y > -220 && y < height + 220;
      if (!star.mesh.visible) continue;
      const depth = star.drift * 60;
      star.screenX = Math.min(star.pageX, width - star.scale * 0.55) + tilt.x * depth;
      star.screenY = y + tilt.y * depth;
      if (!calm) dodge(star);
      const bob = Math.sin(time * 0.7 + star.index * 2) * 5;
      star.mesh.position.set(star.screenX + star.dx, -star.screenY - star.dy - bob, 0);
      star.mesh.scale.setScalar(star.scale);
      const turn = calm
        ? 0.5
        : Math.sin(time * 0.45 + star.index * 1.7) * 0.85 +
          tilt.x * 0.4 +
          scroll * 0.0016 * (star.index % 2 ? -1 : 1) +
          star.spin;
      star.mesh.rotation.set(0.12 + tilt.y * 0.35, turn, Math.sin(time * 0.3 + star.index) * 0.08);
    }
    const span = height * 1.1;
    dots.forEach((dot, i) => {
      const y = dot.y * span - (calm ? 0 : scroll * dot.drift);
      dotPositions[i * 3] = dot.x * width;
      dotPositions[i * 3 + 1] = -(((y % span) + span) % span);
      dotPositions[i * 3 + 2] = -500;
    });
    dotGeometry.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  };

  const resize = () => {
    width = document.documentElement.clientWidth;
    height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.right = width;
    camera.bottom = -height;
    camera.updateProjectionMatrix();
    for (const star of stars) {
      const box = document.querySelector(star.anchor)?.getBoundingClientRect();
      star.hidden = !box || (!!star.wideOnly && width < 700);
      if (!box) continue;
      star.pageX = box.left + box.width * star.x;
      star.pageY = box.top + window.scrollY + box.height * star.y;
      star.scale = star.size * Math.max(0.42, Math.min(1, width / 1240));
    }
    if (calm) draw(0);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    draw(now / 1000);
  };
  const play = () => {
    cancelAnimationFrame(frame);
    if (!document.hidden && !calm) frame = requestAnimationFrame(tick);
  };

  const events = new AbortController();
  const { signal } = events;
  const forgetCursor = () => {
    cursor.x = AWAY;
    cursor.y = AWAY;
  };
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      tilt.targetX = (event.clientX / width) * 2 - 1;
      tilt.targetY = (event.clientY / height) * 2 - 1;
      cursor.x = event.clientX;
      cursor.y = event.clientY;
    },
    { signal },
  );
  window.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType === "mouse") return;
      cursor.x = event.clientX;
      cursor.y = event.clientY;
      setTimeout(forgetCursor, 250);
    },
    { signal },
  );
  document.documentElement.addEventListener("pointerleave", forgetCursor, { signal });
  document.addEventListener("visibilitychange", play, { signal });
  window.addEventListener("resize", resize, { signal });
  if (calm) window.addEventListener("scroll", () => draw(0), { passive: true, signal });
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      cancelAnimationFrame(frame);
      onLost?.();
    },
    { signal },
  );
  const observer = new ResizeObserver(resize);
  observer.observe(document.body);

  resize();
  play();

  return () => {
    cancelAnimationFrame(frame);
    events.abort();
    observer.disconnect();
    starGeometry.dispose();
    starMaterial.dispose();
    dotGeometry.dispose();
    dotMaterial.dispose();
    renderer.dispose();
  };
}
