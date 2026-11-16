import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "../hooks/useMediaQuery";

function makeEnvironment(renderer: THREE.WebGLRenderer) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d");

  if (!context) return null;

  context.fillStyle = "#040404";
  context.fillRect(0, 0, canvas.width, canvas.height);

  const glows = [
    { x: 210, y: 120, r: 420, color: "rgba(255, 250, 235, 1)" },
    { x: 610, y: 160, r: 290, color: "rgba(193, 255, 71, 0.65)" },
    { x: 880, y: 320, r: 360, color: "rgba(136, 166, 255, 0.45)" },
    { x: 330, y: 410, r: 330, color: "rgba(255, 126, 91, 0.4)" },
  ];

  glows.forEach((glow) => {
    const gradient = context.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.r);
    gradient.addColorStop(0, glow.color);
    gradient.addColorStop(0.35, glow.color.replace(/[\d.]+\)$/, "0.22)"));
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
  });

  const stripe = context.createLinearGradient(0, 0, canvas.width, 0);
  stripe.addColorStop(0, "rgba(255,255,255,0)");
  stripe.addColorStop(0.2, "rgba(255,255,255,0.12)");
  stripe.addColorStop(0.24, "rgba(255,255,255,0)");
  stripe.addColorStop(0.62, "rgba(255,255,255,0.08)");
  stripe.addColorStop(0.66, "rgba(255,255,255,0)");
  stripe.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = stripe;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromEquirectangular(texture).texture;

  texture.dispose();
  pmrem.dispose();

  return environment;
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function ChromeObject({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!supportsWebGL()) {
      container.classList.add("webgl-fallback");
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      container.classList.add("webgl-fallback");
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 5.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const environment = makeEnvironment(renderer);
    if (environment) scene.environment = environment;

    const group = new THREE.Group();
    scene.add(group);

    const chromeMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 1,
      roughness: 0.115,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.9,
    });

    const timeUniform = { value: 0 };
    chromeMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = timeUniform;
      shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
          vec3 transformed = vec3(position);
          float ripple = sin(position.x * 2.35 + uTime * 0.55) * cos(position.y * 2.1 - uTime * 0.4);
          float rippleTwo = sin(position.z * 3.1 - uTime * 0.35) * 0.5;
          transformed += normal * (ripple + rippleTwo) * 0.035;
        `,
      );
    };
    chromeMaterial.customProgramCacheKey = () => "noema-chrome-wobble";

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.22, 0.37, 360, 72, 2, 3),
      chromeMaterial,
    );
    knot.rotation.set(0.45, -0.35, 0.2);
    knot.scale.setScalar(0.94);
    group.add(knot);

    const pearlMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf4f0e6,
      metalness: 1,
      roughness: 0.06,
      envMapIntensity: 2.2,
    });

    const pearls = [
      { position: new THREE.Vector3(1.94, 1.02, -1.2), scale: 0.2 },
      { position: new THREE.Vector3(-1.9, -0.96, -0.7), scale: 0.115 },
      { position: new THREE.Vector3(1.55, -1.45, 0.42), scale: 0.08 },
      { position: new THREE.Vector3(-1.18, 1.74, -1.8), scale: 0.065 },
    ];

    const pearlMeshes = pearls.map(({ position, scale }) => {
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 48), pearlMaterial);
      pearl.position.copy(position);
      pearl.scale.setScalar(scale);
      group.add(pearl);
      return pearl;
    });

    const lineMaterial = new THREE.MeshBasicMaterial({
      color: 0xd7ff3f,
      transparent: true,
      opacity: 0.42,
    });
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.0045, 4, 280), lineMaterial);
    orbitRing.rotation.set(1.15, 0.15, -0.25);
    group.add(orbitRing);

    const orbitRingTwo = new THREE.Mesh(
      new THREE.TorusGeometry(2.42, 0.0028, 4, 280),
      new THREE.MeshBasicMaterial({ color: 0xf0ede5, transparent: true, opacity: 0.16 }),
    );
    orbitRingTwo.rotation.set(1.55, -0.35, 0.6);
    group.add(orbitRingTwo);

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 150;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const radius = 2.2 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      particlePositions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[index * 3 + 2] = radius * Math.cos(phi);
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xf0ede5,
        size: 0.016,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      }),
    );
    group.add(particles);

    const pointer = { x: 0, y: 0 };
    const targetPointer = { x: 0, y: 0 };
    let isVisible = true;
    let animationFrame = 0;
    let elapsed = 0;
    let lastTime = 0;

    const onPointerMove = (event: PointerEvent) => {
      targetPointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
      renderer.setSize(bounds.width, bounds.height, false);
    };

    const renderFrame = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      elapsed += delta;

      pointer.x += (targetPointer.x - pointer.x) * 0.035;
      pointer.y += (targetPointer.y - pointer.y) * 0.035;
      timeUniform.value = elapsed;

      group.rotation.x = 0.03 + pointer.y * 0.1;
      group.rotation.y = pointer.x * 0.16;
      knot.rotation.x = 0.45 + elapsed * 0.055 + pointer.y * 0.08;
      knot.rotation.y = -0.35 + elapsed * 0.085 + pointer.x * 0.16;
      orbitRing.rotation.z = -0.25 + elapsed * 0.035;
      orbitRingTwo.rotation.z = 0.6 - elapsed * 0.025;
      pearlMeshes.forEach((pearl, index) => {
        pearl.position.y += Math.sin(elapsed * 0.45 + index * 1.7) * 0.0009;
      });
      particles.rotation.y = elapsed * 0.008;

      camera.position.x = pointer.x * 0.28;
      camera.position.y = pointer.y * 0.18;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const loop = (time: number) => {
      if (!isVisible) return;
      renderFrame(time);
      animationFrame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reducedMotion) {
        renderFrame(0);
        return;
      }
      cancelAnimationFrame(animationFrame);
      lastTime = performance.now();
      animationFrame = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(animationFrame);
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) start();
        else stop();
      },
      { rootMargin: "100px" },
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (isVisible) start();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) renderFrame(0);
    });

    resize();
    resizeObserver.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    start();

    return () => {
      cancelAnimationFrame(animationFrame);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
          else object.material.dispose();
        }
      });

      environment?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`chrome-object h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
