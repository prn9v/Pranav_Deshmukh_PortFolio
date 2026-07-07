"use client";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { profile, skills } from "@/lib/data";

const CODE_LINES = [
  '@CircuitBreaker(name = "wallet")',
  "const ctx = topChunks.join()",
  "cosineSimilarity(query, chunk)",
  "new EurekaServiceDiscovery()",
  "await rag.groundAnswer(ctx)",
];

const FEATURED_SKILLS = [
  ...skills["Languages"].slice(0, 3),
  ...skills["Frameworks"].slice(0, 3),
  ...skills["AI / APIs"].slice(0, 2),
];

// Full "screen" script the laptop appears to be live-typing
const SCREEN_SCRIPT = [
  "// profile.js",
  "const dev = {",
  `  name: "${profile.name}",`,
  `  role: "${profile.role}",`,
  `  cgpa: ${profile.cgpa},`,
  `  leetcode: "${profile.leetcode} solved",`,
  "  skills: [",
  `    "${FEATURED_SKILLS.slice(0, 4).join('", "')}",`,
  `    "${FEATURED_SKILLS.slice(4).join('", "')}"`,
  "  ],",
  '  bio: "Building scalable microservices',
  '        and GenAI systems that ship."',
  "};",
  "",
  "export default dev;",
  "",
  "✓ Ready to build.",
];

/**
 * Builds a live "typing" terminal texture on a 2D canvas and streams it
 * onto the laptop screen — an animated coding scene instead of a static image.
 */
function useTerminalTexture() {
  const canvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 640;
    return c;
  }, []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [canvas]);

  const stateRef = useRef({ line: 0, char: 0, timer: 0 });

  useFrame((_, delta) => {
    const ctx = canvas.getContext("2d");
    const s = stateRef.current;
    s.timer += delta;

    if (s.timer > 0.028) {
      s.timer = 0;
      s.char += 1;
      const currentLine = SCREEN_SCRIPT[s.line] ?? "";
      if (s.char > currentLine.length) {
        s.char = 0;
        s.line = (s.line + 1) % SCREEN_SCRIPT.length;
        if (s.line === 0) s.char = 0;
      }
    }

    // paint background with a subtle gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#0c0c14");
    gradient.addColorStop(1, "#08080e");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // title bar
    ctx.fillStyle = "#13151c";
    ctx.fillRect(0, 0, canvas.width, 46);

    // traffic light dots
    const dots = [
      { color: "#ff5f56", x: 22 },
      { color: "#ffbd2e", x: 42 },
      { color: "#27c93f", x: 62 },
    ];
    dots.forEach((dot) => {
      ctx.beginPath();
      ctx.arc(dot.x, 23, 6, 0, Math.PI * 2);
      ctx.fillStyle = dot.color;
      ctx.fill();
    });

    ctx.font = "500 20px monospace";
    ctx.fillStyle = "#54565f";
    ctx.fillText("payflow — deploy.js", 86, 30);

    // left gutter line
    ctx.fillStyle = "#1a1c24";
    ctx.fillRect(0, 46, 2, canvas.height - 46);

    ctx.font = "24px 'JetBrains Mono', monospace";
    let y = 84;
    for (let i = 0; i <= s.line; i++) {
      const full = SCREEN_SCRIPT[i] ?? "";
      const text = i === s.line ? full.slice(0, s.char) : full;
      const isPrompt = text.startsWith("$");
      const isSuccess = text.trim().startsWith("✓");
      const isComment = text.trim().startsWith(">");
      const isBrace = text.trim() === "}" || text.trim() === "{";

      // line number
      ctx.fillStyle = "#2a2c36";
      ctx.fillText(String(i + 1).padStart(3, " "), 12, y);

      // code content
      ctx.fillStyle = isPrompt
        ? "#00d9ff"
        : isSuccess
          ? "#27c93f"
          : isComment
            ? "#6b6d78"
            : isBrace
              ? "#4a4c58"
              : "#ff8a3d";
      ctx.fillText(text, 64, y);
      y += 32;
      if (y > canvas.height - 20) break;
    }

    // blinking cursor
    if (Math.floor(performance.now() / 500) % 2 === 0) {
      const currentLine = (SCREEN_SCRIPT[s.line] ?? "").slice(0, s.char);
      const w = ctx.measureText(currentLine).width;
      ctx.fillStyle = "#ff6b00";
      ctx.globalAlpha = 0.9;
      ctx.fillRect(64 + w + 2, y - 32 - 22, 2, 24);
      ctx.globalAlpha = 1;
    }

    // subtle scanlines
    ctx.fillStyle = "rgba(0,0,0,0.04)";
    for (let scanY = 46; scanY < canvas.height; scanY += 4) {
      ctx.fillRect(0, scanY, canvas.width, 1);
    }

    texture.needsUpdate = true;
  });

  return texture;
}

/**
 * Floating ambient particles that slowly drift around the scene
 */
function Particles({ count = 60 }) {
  const mesh = useRef();
  const { positions, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      sz[i] = Math.random() * 0.015 + 0.005;
    }
    return { positions: pos, sizes: sz };
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    const posAttr = mesh.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      posAttr.array[i * 3 + 1] += Math.sin(t * 0.3 + i) * 0.0004;
      posAttr.array[i * 3] += Math.cos(t * 0.2 + i * 0.5) * 0.0003;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#ff6b00"
        transparent
        opacity={0.3}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * The laptop model — keyboard deck + screen with animated terminal
 */
function Laptop() {
  const texture = useTerminalTexture();
  const group = useRef();
  const screenGlowRef = useRef();
  const { pointer } = useThree();

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    // Smooth pointer-follow with damping
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      0.3 + pointer.x * 0.25,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -0.06 + pointer.y * 0.1,
      0.04
    );
    group.current.position.y = Math.sin(t * 0.5) * 0.06;

    // Pulsing screen glow
    if (screenGlowRef.current) {
      screenGlowRef.current.intensity =
        0.6 + Math.sin(t * 2) * 0.15;
    }
  });

  return (
    <group ref={group} position={[0, -0.15, 0]}>
      {/* ── Keyboard Deck ── */}
      <RoundedBox
        args={[2.7, 0.1, 1.75]}
        radius={0.04}
        smoothness={4}
        position={[0, -0.55, 0.55]}
      >
        <meshStandardMaterial
          color="#131520"
          metalness={0.75}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Keyboard key grid */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 12 }).map((_, col) => (
          <mesh
            key={`key-${row}-${col}`}
            position={[
              -1.05 + col * 0.18,
              -0.49,
              0.15 + row * 0.22,
            ]}
          >
            <boxGeometry args={[0.14, 0.02, 0.16]} />
            <meshStandardMaterial
              color="#1a1d28"
              metalness={0.5}
              roughness={0.45}
            />
          </mesh>
        ))
      )}

      {/* Spacebar */}
      <mesh position={[0, -0.49, 1.27]}>
        <boxGeometry args={[0.9, 0.02, 0.16]} />
        <meshStandardMaterial
          color="#1a1d28"
          metalness={0.5}
          roughness={0.45}
        />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, -0.49, 1.52]}>
        <planeGeometry args={[0.7, 0.06]} />
        <meshStandardMaterial
          color="#1e2030"
          metalness={0.3}
          roughness={0.6}
        />
      </mesh>

      {/* ── Hinge ── */}
      <mesh position={[0, -0.5, -0.28]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 2.5, 16]} />
        <meshStandardMaterial
          color="#1a1c24"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* ── Screen Assembly ── */}
      <group position={[0, 0.38, -0.18]} rotation={[-0.26, 0, 0]}>
        {/* Screen lid / bezel */}
        <RoundedBox args={[2.7, 1.72, 0.07]} radius={0.05} smoothness={4}>
          <meshStandardMaterial
            color="#0e1018"
            metalness={0.65}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Screen inner bezel — dark inset frame */}
        <mesh position={[0, 0.02, 0.036]}>
          <planeGeometry args={[2.46, 1.5]} />
          <meshStandardMaterial color="#060610" />
        </mesh>

        {/* Actual screen — live terminal texture */}
        <mesh position={[0, 0.02, 0.038]}>
          <planeGeometry args={[2.38, 1.42]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>

        {/* Subtle screen edge glow — bottom accent line */}
        <mesh position={[0, -0.72, 0.037]}>
          <planeGeometry args={[2.38, 0.006]} />
          <meshBasicMaterial
            color="#ff6b00"
            transparent
            opacity={0.6}
            toneMapped={false}
          />
        </mesh>

        {/* Webcam dot */}
        <mesh position={[0, 0.78, 0.037]}>
          <circleGeometry args={[0.02, 16]} />
          <meshBasicMaterial color="#1a1c24" />
        </mesh>

        {/* Screen light — illumination from the display */}
        <pointLight
          ref={screenGlowRef}
          position={[0, 0, 0.8]}
          intensity={0.6}
          color="#1a3a5c"
          distance={3}
          decay={2}
        />
      </group>

      {/* ── Bottom edge accent strip ── */}
      <mesh position={[0, -0.6, 1.42]}>
        <boxGeometry args={[2.0, 0.005, 0.005]} />
        <meshBasicMaterial
          color="#ff6b00"
          transparent
          opacity={0.35}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/**
 * Floating code snippet panel with glassmorphic styling
 */
function CodePanel({ text, position, rotation = [0, 0, 0], delay = 0 }) {
  const groupRef = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);



  if (!visible) return null;

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.9}>
      <group ref={groupRef} position={position} rotation={rotation}>
        {/* Background panel */}
        <mesh>
          <planeGeometry args={[2.0, 0.36]} />
          <meshBasicMaterial
            color="#111420"
            transparent
            opacity={0.8}
          />
        </mesh>
        {/* Left accent bar */}
        <mesh position={[-0.97, 0, 0.005]}>
          <planeGeometry args={[0.025, 0.28]} />
          <meshBasicMaterial
            color="#ff6b00"
            transparent
            opacity={0.7}
            toneMapped={false}
          />
        </mesh>
        {/* Top edge glow */}
        <mesh position={[0, 0.175, 0.005]}>
          <planeGeometry args={[2.0, 0.004]} />
          <meshBasicMaterial
            color="#ff6b00"
            transparent
            opacity={0.2}
            toneMapped={false}
          />
        </mesh>
        {/* Code text */}
        <Text
          position={[-0.9, 0, 0.01]}
          anchorX="left"
          anchorY="middle"
          fontSize={0.1}
          color="#e0e0e8"
          font={undefined}
          maxWidth={1.8}
          letterSpacing={0.02}
        >
          {text}
        </Text>
        {/* Syntax accent — prefix symbol */}
        <Text
          position={[-0.93, 0, 0.01]}
          anchorX="right"
          anchorY="middle"
          fontSize={0.09}
          color="#ff6b00"
          font={undefined}
        >
          ›
        </Text>
      </group>
    </Float>
  );
}

/**
 * Scene composition — laptop + floating panels + particles
 */
function Rig() {
  return (
    <>
      <Laptop />
      <CodePanel
        text={CODE_LINES[0]}
        position={[-2.3, 0.95, 0.4]}
        rotation={[0, 0.22, 0.02]}
        delay={400}
      />
      <CodePanel
        text={CODE_LINES[1]}
        position={[2.3, 1.1, -0.2]}
        rotation={[0, -0.28, -0.01]}
        delay={700}
      />
      <CodePanel
        text={CODE_LINES[2]}
        position={[-2.5, -0.65, -0.3]}
        rotation={[0, 0.18, -0.02]}
        delay={1000}
      />
      <CodePanel
        text={CODE_LINES[3]}
        position={[2.5, -0.85, 0.2]}
        rotation={[0, -0.22, 0.01]}
        delay={1300}
      />
      <Particles count={50} />
    </>
  );
}

export default function LaptopScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 4.2], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Ambient fill */}
      <ambientLight intensity={0.35} />

      {/* Key light — warm orange from top-right */}
      <pointLight
        position={[3, 3, 3]}
        intensity={0.9}
        color="#ff6b00"
        decay={2}
        distance={12}
      />

      {/* Fill light — cool cyan from bottom-left */}
      <pointLight
        position={[-3, -2, 2]}
        intensity={0.45}
        color="#00d9ff"
        decay={2}
        distance={10}
      />

      {/* Rim light — subtle white backlight for edge definition */}
      <pointLight
        position={[0, 2, -3]}
        intensity={0.3}
        color="#ffffff"
        decay={2}
        distance={8}
      />

      <Rig />
    </Canvas>
  );
}
