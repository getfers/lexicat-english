"use client";
import { useMemo, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

type Point = [number, number, number];
const coat = "#a2a5d6",
  dark = "#231c37";
type Parts = "head" | "ear" | "body" | "iris";

// Sculpt the silhouette and paint the soft gradients directly onto the mesh.
function sculpt(part: Parts, small: boolean) {
  const N = small ? 36 : 96;
  const mesh = new THREE.SphereGeometry(1, N, N * 0.75);
  const vertices = mesh.attributes.position;
  const colors = [];
  const innerEar = new THREE.Color("#705e90"),
    belly = new THREE.Color("#e5dff9");
  const c = new THREE.Color(),
    blush = new THREE.Color("#ff828c"),
    purple = new THREE.Color("#8440e3");
  for (let i = 0; i < vertices.count; i++) {
    let x = vertices.getX(i),
      y = vertices.getY(i),
      z = vertices.getZ(i);
    c.set(coat);
    if (part === "head") {
      x *= 1.53 * (1 - 0.15 * y);
      z *= 1.21 * (1 - 0.08 * y);
      y *= 1.27;
      const spot = Math.exp(
        -((Math.abs(x) - 0.91) ** 2 / 0.133 + (y + 0.39) ** 2 / 0.085),
      );
      if (z > 0) c.lerp(blush, Math.min(0.95, spot * 1.23));
      c.multiplyScalar(0.94 + y * 0.09);
    } else if (part === "ear") {
      x = x * 0.46 * (1 - y * 0.45) + 0.18 * y;
      if (z > 0)
        c.lerp(
          innerEar,
          Math.max(0, 1 - ((x - 0.12) ** 2 / 0.09 + (y - 0.26) ** 2 / 0.45)) *
            0.68,
        );
      y *= 0.61;
      z *= 0.38;
    } else if (part === "iris") {
      c.set("#210e36").lerp(purple, Math.pow(Math.max(0, -y), 3) * 0.95);
      c.lerp(purple, 0.19 * Math.exp(-((x + 0.4) ** 2 + (y - 0.36) ** 2) * 6));
    } else {
      x *= 0.9 * (1 - 0.24 * y);
      z *= 0.74;
      if (z > 0.18)
        c.lerp(
          belly,
          1 -
            THREE.MathUtils.smoothstep(
              (x / 0.57) ** 2 + ((y + 0.31) / 0.603) ** 2,
              0.82,
              1.08,
            ),
        );
      c.multiplyScalar(0.96 - Math.max(0, y + 0.14) * 0.92);
      y *= 0.86;
    }
    vertices.setXYZ(i, x, y, z);
    colors.push(c.r, c.g, c.b);
  }
  mesh.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  mesh.computeVertexNormals();
  return mesh;
}
function Ball({
  at,
  size,
  color,
  tilt = 0,
  shine = false,
}: {
  at: Point;
  size: Point;
  color: string;
  tilt?: number;
  shine?: boolean;
}) {
  return (
    <mesh position={at} scale={size} rotation-z={tilt}>
      <sphereGeometry args={[1, 24, 18]} />
      {shine ? (
        <meshBasicMaterial color={color} toneMapped={false} />
      ) : (
        <meshStandardMaterial color={color} roughness={0.63} />
      )}
    </mesh>
  );
}
function Curve({
  points,
  radius = 0.035,
  color = dark,
}: {
  points: Point[];
  radius?: number;
  color?: string;
}) {
  const path = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(...p)),
  );
  return (
    <group>
      <mesh>
        <tubeGeometry args={[path, 18, radius, 10, false]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {[points[0], points.at(-1)!].map((p, i) => (
        <Ball key={i} at={p} size={[radius, radius, radius]} color={color} />
      ))}
    </group>
  );
}

function Model({
  pet,
  small,
  reduce,
}: {
  pet: number;
  small: boolean;
  reduce: boolean;
}) {
  const rig = useRef<THREE.Group>(null!),
    head = useRef<THREE.Group>(null!);
  const eyes = useRef<THREE.Group>(null!);
  const pupils = useRef<THREE.Group[]>([]);
  const pointer = useRef({ x: 0, y: 0 });
  const blink = useRef(-10);
  const { gl, camera, size } = useThree();
  const geometry = useMemo(
    () => ({
      head: sculpt("head", small),
      iris: sculpt("iris", small),
      ear: sculpt("ear", small),
      body: sculpt("body", small),
    }),
    [small],
  );
  useEffect(() => {
    camera.zoom = Math.min(size.width / 4.15, size.height / 4.53);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  useEffect(() => {
    if (pet) blink.current = performance.now();
  }, [pet]);
  useEffect(() => {
    function move(e: PointerEvent) {
      const rect = gl.domElement.getBoundingClientRect();
      const dx = e.clientX - rect.x - rect.width * 0.5,
        dy = e.clientY - rect.y - rect.height * 0.38;
      const d = Math.max(rect.width * 0.52, Math.hypot(dx, dy));
      pointer.current = { x: dx / d, y: dy / d };
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [gl]);
  useFrame(({ clock }, dt) => {
    const { x, y } = pointer.current;
    const k = 1 - Math.exp(-dt * 7);
    const elapsed = (performance.now() - blink.current) / 1000;
    const turn = reduce ? 0 : 1;
    head.current.rotation.y += (turn * x * 0.235 - head.current.rotation.y) * k;
    head.current.rotation.x += (turn * y * 0.158 - head.current.rotation.x) * k;
    head.current.rotation.z +=
      (-x * 0.048 * turn - head.current.rotation.z) * k;
    rig.current.rotation.y += (x * turn * 0.115 - rig.current.rotation.y) * k;
    rig.current.position.y =
      elapsed < 0.5 && !reduce ? Math.sin(Math.PI * elapsed * 2) * 0.22 : 0;
    const phase =
      elapsed < 0.34 ? elapsed : reduce ? 1 : clock.elapsedTime % 5.3;
    eyes.current.scale.y =
      phase < 0.26
        ? Math.max(0.055, Math.abs(Math.cos((phase * Math.PI) / 0.26)) ** 3)
        : 1;
    pupils.current.forEach((g, i) => {
      g.position.x += ((i ? -0.043 : 0.043) + x * 0.078 - g.position.x) * k;
      g.position.y += (0.02 - y * 0.049 - g.position.y) * k;
    });
  });
  return (
    <Float
      speed={reduce ? 0 : 2}
      rotationIntensity={0.12}
      floatIntensity={0.42}
    >
      <group ref={rig}>
        <Curve
          points={[
            [0.55, -1.34, -0.29],
            [1.16, -1.27, -0.28],
            [1.375, -0.94, -0.24],
            [1.345, -0.65, -0.17],
          ]}
          radius={0.15}
          color="#9093c8"
        />
        <mesh position={[0, -1.03, -0.31]} geometry={geometry.body}>
          <meshStandardMaterial vertexColors />
        </mesh>

        {[-1, 1].map((s) => (
          <group key={s}>
            <Ball
              at={[s * 0.48, -1.72, 0.23]}
              size={[0.39, 0.245, 0.47]}
              color={coat}
            />
            <Ball
              at={[s * 0.67, -1.12, 0.33]}
              size={[0.235, 0.41, 0.237]}
              color="#999bce"
              tilt={-s * 0.46}
            />
          </group>
        ))}
        <group ref={head} position={[0, 0.52, 0]}>
          <mesh geometry={geometry.head}>
            <meshStandardMaterial vertexColors roughness={0.72} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s} scale-x={s}>
              <mesh position={[0.97, 0.94, -0.09]} geometry={geometry.ear}>
                <meshStandardMaterial vertexColors />
              </mesh>
              <Curve
                points={[
                  [1.43, -0.26, 0.42],
                  [1.6, -0.24, 0.49],
                  [1.76, -0.28, 0.53],
                ]}
                radius={0.041}
              />
              <Curve
                points={[
                  [1.43, -0.41, 0.4],
                  [1.62, -0.43, 0.44],
                  [1.76, -0.5, 0.5],
                ]}
                radius={0.041}
              />
            </group>
          ))}
          <group ref={eyes} position={[0, 0.165, 0]}>
            {[-1, 1].map((s, i) => (
              <group
                key={s}
                position={[s * 0.648, 0, 1.027]}
                rotation-y={s * 0.22}
              >
                <Ball
                  at={[0, 0.021, -0.039]}
                  size={[0.414, 0.45, 0.22]}
                  color="#3c3051"
                />
                <Ball
                  at={[0, 0, 0.01]}
                  size={[0.402, 0.444, 0.249]}
                  color="#fff4ff"
                />
                <group
                  ref={(g) => {
                    if (g) pupils.current[i] = g;
                  }}
                  position={[-s * 0.043, 0.02, 0.168]}
                >
                  <mesh geometry={geometry.iris} scale={[0.316, 0.371, 0.167]}>
                    <meshStandardMaterial
                      vertexColors
                      roughness={0.32}
                      metalness={0.09}
                    />
                  </mesh>
                  <Ball
                    at={[0.058, 0.173, 0.147]}
                    size={[0.163, 0.075, 0.025]}
                    tilt={0.46}
                    color="white"
                    shine
                  />
                  <Ball
                    at={[-0.146, -0.157, 0.129]}
                    size={[0.038, 0.036, 0.014]}
                    color="#d3b2ff"
                    shine
                  />
                </group>
              </group>
            ))}
          </group>
          <Ball
            at={[0, -0.17, 1.22]}
            size={[0.109, 0.068, 0.064]}
            color={dark}
          />
          <Curve
            points={[
              [-0.218, -0.438, 1.149],
              [-0.12, -0.475, 1.154],
              [0.036, -0.474, 1.16],
              [0.159, -0.443, 1.156],
              [0.213, -0.403, 1.169],
            ]}
            radius={0.025}
          />
        </group>
      </group>
    </Float>
  );
}
export default function LexiModel({
  pet = 0,
  small = false,
}: {
  pet?: number;
  small?: boolean;
}) {
  const [active, setActive] = useState(true);
  const container = useRef<HTMLSpanElement>(null);
  const [reduce] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setActive(entry.isIntersecting),
    );
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <span className="lexi-render" ref={container} aria-hidden>
      <Canvas
        orthographic
        camera={{ position: [0, 0, 9], near: 0.1, far: 30, zoom: 90 }}
        dpr={[1, small ? 1.35 : 1.75]}
        flat
        frameloop={active ? "always" : "never"}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <hemisphereLight args={["#fffaff", "#b8b2f3", 1.95]} />
        <directionalLight
          position={[-3, 5, 5]}
          color="#fff5ee"
          intensity={1.62}
        />
        <directionalLight
          position={[4, 1, 3]}
          color="#ffd9f6"
          intensity={0.82}
        />
        <directionalLight
          position={[3, 4, -3]}
          color="#e9dfff"
          intensity={3.1}
        />
        <Model pet={pet} small={small} reduce={reduce} />
      </Canvas>
    </span>
  );
}
