"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { profile } from "@/lib/data";
import { INK } from "@/lib/colorways";
import { useSite } from "./SiteProvider";

const CAP_HEIGHT = 0.62;
const DECK = 0.3; // y of the plate the keys stand on

const goTo = (id) => () => document.getElementById(id)?.scrollIntoView();

// x and z are key centres, in key units. `tone` picks a colour from the colourway.
const KEYS = [
  ...[..."PRANAV"].map((label, i) => ({
    label,
    letter: label,
    x: i - 2.5,
    z: 0.05,
    w: 1,
    tone: ["white", "pop", "white", "hot", "white", "pop"][i],
  })),
  { label: "about", x: -2.25, z: 1.05, w: 1.5, tone: "white", action: goTo("about") },
  { label: "projects", x: -0.25, z: 1.05, w: 2.5, tone: "hot", action: goTo("projects") },
  { label: "contact", x: 2, z: 1.05, w: 2, tone: "pop", action: goTo("contact") },
];

const cssFont = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** A keycap: a rounded box that narrows toward the top. */
function capGeometry(w) {
  const width = w - 0.07;
  const geometry = new RoundedBoxGeometry(width, CAP_HEIGHT, 0.93, 6, 0.11);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / CAP_HEIGHT + 0.5;
    p.setX(i, p.getX(i) * (1 - (t * 0.2) / width));
    p.setZ(i, p.getZ(i) * (1 - t * 0.2) - t * 0.02);
  }
  return geometry;
}

function legendTexture(label, w) {
  const canvas = document.createElement("canvas");
  canvas.width = 256 * w;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font =
    label.length === 1 ? `800 210px ${cssFont("--font-display")}` : `700 84px ${cssFont("--font-mono")}`;
  ctx.fillText(label, canvas.width / 2, 138);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function Key({ spec, index, colors, still, bind }) {
  const { keySound } = useSite();
  const group = useRef();
  const motion = useRef({ y: still ? 0 : 4 + index * 0.6, v: 0, held: false, hover: false });
  const geometry = useMemo(() => capGeometry(spec.w), [spec.w]);
  const legend = useMemo(() => legendTexture(spec.label, spec.w), [spec]);

  useEffect(() => () => (geometry.dispose(), legend.dispose()), [geometry, legend]);

  const press = () => {
    if (motion.current.held) return;
    motion.current.held = true;
    keySound();
  };
  const release = () => (motion.current.held = false);

  useEffect(() => bind(index, { press, release }));

  useFrame((_, delta) => {
    const m = motion.current;
    const dt = Math.min(delta, 1 / 30);
    const target = m.held ? -0.19 : m.hover ? -0.05 : 0;
    m.v += (-380 * (m.y - target) - 24 * m.v) * dt;
    m.y = Math.max(m.y + m.v * dt, -0.21);
    group.current.position.y = DECK + 0.23 + CAP_HEIGHT / 2 + m.y;
  });

  return (
    <group
      ref={group}
      position={[spec.x, 6, spec.z]}
      onPointerDown={(e) => (e.stopPropagation(), press())}
      onPointerUp={release}
      onPointerOver={(e) => {
        e.stopPropagation();
        motion.current.hover = true;
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        motion.current.hover = false;
        release();
        document.body.style.cursor = "";
      }}
      onClick={(e) => (e.stopPropagation(), spec.action?.())}
    >
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color={colors[spec.tone]} roughness={0.42} />
      </mesh>
      <mesh position={[0, CAP_HEIGHT / 2 + 0.003, -0.02]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[spec.w * 0.74, 0.74]} />
        <meshBasicMaterial map={legend} transparent toneMapped={false} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
    </group>
  );
}

function Knob({ colors, still }) {
  const { index, nextColorway, keySound } = useSite();
  const ref = useRef();
  const turns = useRef(0);
  const last = useRef(index);

  useEffect(() => {
    if (last.current !== index) turns.current += 1;
    last.current = index;
  }, [index]);

  useFrame((_, delta) => {
    const target = -turns.current * ((Math.PI * 2) / 3) + 0.5;
    ref.current.rotation.y = still ? target : THREE.MathUtils.damp(ref.current.rotation.y, target, 7, delta);
  });

  return (
    <group
      position={[2.45, DECK + 0.4, -1.02]}
      onClick={(e) => (e.stopPropagation(), keySound(), nextColorway())}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <group ref={ref}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.4, 0.44, 0.7, 28]} />
          <meshStandardMaterial color={colors.hot} roughness={0.35} flatShading />
        </mesh>
        <mesh position-y={0.36}>
          <cylinderGeometry args={[0.33, 0.36, 0.04, 48]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.39, -0.17]}>
          <boxGeometry args={[0.07, 0.03, 0.26]} />
          <meshStandardMaterial color={INK} />
        </mesh>
      </group>
    </group>
  );
}

/** The small display that types out each role. */
function Screen({ colors, still }) {
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 250;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return { canvas, texture };
  }, []);

  useEffect(() => {
    const font = `600 88px ${cssFont("--font-mono")}`;
    let role = 0;
    let count = still ? Infinity : 0;
    let hold = 0;

    const draw = () => {
      const text = profile.roles[role];
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = colors.pop;
      ctx.font = font;
      ctx.textBaseline = "middle";
      const shown = text.slice(0, count);
      ctx.fillText(shown, 60, 130);
      if (!still) ctx.fillRect(72 + ctx.measureText(shown).width, 82, 42, 92);
      texture.needsUpdate = true;
      if (count < text.length) count += 1;
      else if (++hold > 26) {
        hold = 0;
        count = 0;
        role = (role + 1) % profile.roles.length;
      }
    };

    draw();
    if (still) return;
    const timer = setInterval(draw, 75);
    return () => clearInterval(timer);
  }, [canvas, texture, colors.pop, still]);

  return (
    <group position={[-0.55, DECK + 0.3, -1.04]} rotation-x={0.12}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[4.86, 0.5, 0.9]} />
        <meshStandardMaterial color={INK} roughness={0.3} />
      </mesh>
      <mesh position-y={0.252} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[4.7, 0.84]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Board({ colors, still }) {
  const board = useRef();
  const handlers = useRef([]);
  const { camera, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  const caseGeometry = useMemo(() => new RoundedBoxGeometry(6.75, 0.72, 3.85, 6, 0.24), []);
  const plateGeometry = useMemo(() => new RoundedBoxGeometry(6.3, 0.1, 3.4, 4, 0.05), []);

  // Frame the whole board at any aspect ratio.
  useLayoutEffect(() => {
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(7.9 / (2 * half * (size.width / size.height)), 4.9 / (2 * half));
    camera.position.set(0, 1, 0.52).normalize().multiplyScalar(distance);
    camera.lookAt(0, 0.1, 0.1);
    camera.updateProjectionMatrix();
  }, [camera, size]);

  // Physical typing presses the matching keycaps.
  useEffect(() => {
    const each = (event, method) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      KEYS.forEach((key, i) => {
        if (key.letter && key.letter.toLowerCase() === event.key?.toLowerCase()) handlers.current[i]?.[method]();
      });
    };
    const down = (e) => each(e, "press");
    const up = (e) => each(e, "release");
    const blur = () => handlers.current.forEach((h) => h.release());
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      window.removeEventListener("pointermove", move);
      document.body.style.cursor = "";
    };
  }, []);

  useFrame(({ clock }, delta) => {
    if (still) return;
    const { x, y } = pointer.current;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    const r = board.current.rotation;
    r.x = THREE.MathUtils.damp(r.x, y * 0.09 + scroll * 0.45, 5, delta);
    r.y = THREE.MathUtils.damp(r.y, -0.16 + x * 0.2 + scroll * 0.25, 5, delta);
    board.current.position.y = Math.sin(clock.elapsedTime * 1.1) * 0.05;
  });

  return (
    <>
      <group ref={board} rotation={[0, -0.16, 0]}>
        <mesh geometry={caseGeometry} position-y={-0.06} castShadow receiveShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.38} />
        </mesh>
        <mesh geometry={plateGeometry} position-y={DECK - 0.03} receiveShadow>
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
        <Screen colors={colors} still={still} />
        <Knob colors={colors} still={still} />
        {KEYS.map((spec, i) => (
          <Key
            key={i}
            spec={spec}
            index={i}
            colors={colors}
            still={still}
            bind={(at, api) => {
              handlers.current[at] = api;
            }}
          />
        ))}
      </group>
      <mesh position-y={-0.75} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <shadowMaterial color={INK} opacity={0.38} />
      </mesh>
    </>
  );
}

export default function KeyboardScene({ active }) {
  const { colorway } = useSite();
  const still = useReducedMotion();
  const [ready, setReady] = useState(false);
  const colors = useMemo(() => ({ white: "#ffffff", pop: colorway.pop, hot: colorway.hot }), [colorway]);

  // Key legends are painted onto canvases, so the webfonts have to be there first.
  useEffect(() => {
    let live = true;
    Promise.allSettled([
      document.fonts.load(`800 40px ${cssFont("--font-display")}`),
      document.fonts.load(`600 40px ${cssFont("--font-mono")}`),
      document.fonts.load(`700 40px ${cssFont("--font-mono")}`),
    ]).then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);

  if (!ready) return null;

  return (
    <Canvas
      shadows
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 26, near: 1, far: 80 }}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[-5, 9, 3]}
        intensity={1.7}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-radius={5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
      />
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#8f8fa8"]} />
        <Lightformer position={[0, 6, -4]} scale={[12, 4, 1]} intensity={2} />
        <Lightformer position={[-7, 3, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} intensity={1.4} />
      </Environment>
      <Board colors={colors} still={still} />
    </Canvas>
  );
}
