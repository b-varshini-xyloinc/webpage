import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Grid, Lightformer } from "@react-three/drei";
import WelcomeLobby from "./rooms/lobby/WelcomeLobby.jsx";
import ReceptionRoom from "./rooms/reception/ReceptionRoom.jsx";
import { Color, MathUtils, Object3D, Vector2 } from "three";
import CinematicPortal from "./CinematicPortal.jsx";
import InnovationLab from "./rooms/lab/InnovationLab.jsx";
import SolutionsRoom from "./rooms/solutions/SolutionsRoom.jsx";
import IndustryRoom from "./rooms/industry/IndustryRoom.jsx";

const surfaceVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragment = `
  uniform float uTime;
  uniform float uTravel;
  uniform vec2 uPointer;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * vec2(4.0, 2.8) + uPointer * 0.05;
    float t = uTime * 0.12;
    float ribbon = p.y + 0.29 * sin(p.x * 2.7 + t) + 0.13 * sin(p.x * 5.3 - t);
    float vapor = exp(-abs(ribbon) * 5.0);
    float ray = exp(-abs(p.x + p.y * 0.7 - 0.44) * 2.5) * exp(-abs(p.y) * 2.1);
    float pool = exp(-dot(p - vec2(0.48, -0.12), p - vec2(0.48, -0.12)) * 1.8);
    float shift = sin(uTravel * 3.14159);
    vec3 tint = mix(vec3(0.27, 0.09, 0.45), vec3(0.02, 0.24, 0.46), shift);
    float edge = exp(-dot(p * vec2(0.65, 0.95), p * vec2(0.65, 0.95)));
    float veil = exp(-abs(p.y + 0.52 - p.x * 0.23 + 0.11 * sin(p.x * 3.2 + t)) * 9.0);
    vec2 pointerUv = uPointer * 0.5 + 0.5;
    vec2 pointerDelta = (vUv - pointerUv) * vec2(1.0, 0.72);
    float cursorGlow = exp(-dot(pointerDelta, pointerDelta) * 34.0);
    float scan = exp(-abs(fract(uTime * 0.025) - vUv.y) * 150.0);
    vec3 light = tint * (vapor * 0.11 + pool * 0.27) + vec3(0.016, 0.035, 0.095) * ray;
    light += mix(vec3(0.12, 0.04, 0.21), vec3(0.021, 0.12, 0.18), shift) * veil * 0.38;
    light += vec3(0.08, 0.24, 0.4) * cursorGlow * 0.46;
    light += vec3(0.06, 0.16, 0.3) * scan * 0.12;
    gl_FragColor = vec4(vec3(0.005, 0.007, 0.02) + light * edge, 1.0);
    #include <colorspace_fragment>
  }
`;

const particlesVertex = `
  uniform float uTime;
  uniform float uDpr;
  uniform vec2 uPointer;
  attribute float aSeed;
  varying float vStrength;

  vec3 driftParticle(vec3 position, float seed) {
    vec3 p = position;
    p.x += sin(uTime * 0.4 + seed * 17.0) * 0.19;
    p.y += cos(uTime * 0.3 + seed * 9.0) * 0.13;
    return p;
  }

  vec4 interactParticle(vec4 clip, out float nearPointer) {
    vec2 screenPosition = clip.xy / max(clip.w, 0.01);
    vec2 offset = screenPosition - uPointer;
    float distanceToPointer = length(offset);
    nearPointer = exp(-distanceToPointer * 4.0);
    float attraction = exp(-distanceToPointer * 2.7) * 0.018;
    float repulsion = exp(-distanceToPointer * 8.5) * 0.065;
    if (distanceToPointer > 0.0001) {
      clip.xy += offset / distanceToPointer * (repulsion - attraction) * clip.w;
    }
    return clip;
  }

  void main() {
    vec3 p = driftParticle(position, aSeed);
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * view;
    float nearPointer;
    clip = interactParticle(clip, nearPointer);
    vStrength = (0.25 + aSeed * 0.55) * (0.48 + nearPointer * 0.78);
    gl_PointSize = clamp((1.3 + aSeed * 2.0 + nearPointer * 2.0) * 9.0 / max(3.0, -view.z), 1.0, 6.0) * uDpr;
    gl_Position = clip;
  }
`;

const particlesFragment = `
  uniform vec3 uColor;
  varying float vStrength;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    float glow = (1.0 - smoothstep(0.1, 0.5, r)) * vStrength;
    gl_FragColor = vec4(uColor, glow);
    #include <colorspace_fragment>
  }
`;

const networkVertex = `
  uniform float uTime;
  uniform float uTravel;
  uniform vec2 uPointer;
  attribute float aSeed;
  varying float vStrength;

  vec3 driftParticle(vec3 position, float seed) {
    vec3 p = position;
    p.x += sin(uTime * 0.4 + seed * 17.0) * 0.19;
    p.y += cos(uTime * 0.3 + seed * 9.0) * 0.13;
    return p;
  }

  vec4 interactParticle(vec4 clip, out float nearPointer) {
    vec2 screenPosition = clip.xy / max(clip.w, 0.01);
    vec2 offset = screenPosition - uPointer;
    float distanceToPointer = length(offset);
    nearPointer = exp(-distanceToPointer * 4.0);
    float attraction = exp(-distanceToPointer * 2.7) * 0.018;
    float repulsion = exp(-distanceToPointer * 8.5) * 0.065;
    if (distanceToPointer > 0.0001) {
      clip.xy += offset / distanceToPointer * (repulsion - attraction) * clip.w;
    }
    return clip;
  }

  void main() {
    vec3 p = driftParticle(position, aSeed);
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * view;
    float nearPointer;
    clip = interactParticle(clip, nearPointer);
    float pulse = 0.5 + 0.5 * sin(uTime * 0.7 + aSeed * 11.0 + uTravel * 6.0);
    vStrength = (0.055 + aSeed * 0.065 + nearPointer * 0.28) * (0.55 + pulse * 0.45);
    gl_Position = clip;
  }
`;

const networkFragment = `
  uniform vec3 uColor;
  varying float vStrength;
  void main() {
    gl_FragColor = vec4(uColor, vStrength);
    #include <colorspace_fragment>
  }
`;

function particleCoordinates(count) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    const phase = i * 2.39996;
    const ratio = i / count;
    const radius = 1.7 + 7 * Math.pow(ratio, 0.6);
    const index = i * 3;
    positions[index] = Math.cos(phase) * radius;
    positions[index + 1] = Math.sin(phase) * radius * 0.62;
    positions[index + 2] = -1 - (i % 19) * 0.47;
    seeds[i] = (i * 73 % 191) / 190;
  }
  return { positions, seeds };
}

function networkCoordinates(positions, seeds, count) {
  const vertices = [];
  const vertexSeeds = [];
  const maximumDistanceSquared = 5.76;

  for (let first = 0; first < count; first += 1) {
    const neighbors = [];
    for (let second = first + 1; second < count; second += 1) {
      const firstOffset = first * 3;
      const secondOffset = second * 3;
      const dx = positions[firstOffset] - positions[secondOffset];
      const dy = positions[firstOffset + 1] - positions[secondOffset + 1];
      const dz = positions[firstOffset + 2] - positions[secondOffset + 2];
      const distanceSquared = dx * dx + dy * dy + dz * dz;
      if (distanceSquared < maximumDistanceSquared) neighbors.push({ second, distanceSquared });
    }

    neighbors.sort((a, b) => a.distanceSquared - b.distanceSquared);
    neighbors.slice(0, 3).forEach(({ second }) => {
      const firstOffset = first * 3;
      const secondOffset = second * 3;
      vertices.push(
        positions[firstOffset], positions[firstOffset + 1], positions[firstOffset + 2],
        positions[secondOffset], positions[secondOffset + 1], positions[secondOffset + 2]
      );
      vertexSeeds.push(seeds[first], seeds[second]);
    });
  }

  return {
    positions: new Float32Array(vertices),
    seeds: new Float32Array(vertexSeeds)
  };
}

export function SceneEnvironment({
  motion,
  compact,
  hasEntered
}) {
  const atmosphere = useRef(null);
  const particleMaterial = useRef(null);
  const networkMaterial = useRef(null);
  const rim = useRef(null);
  const structure = useRef(null);
  const facets = useRef(null);
  const hologram = useRef(null);
  const strut = useMemo(() => new Object3D(), []);
  const facetTransform = useMemo(() => new Object3D(), []);
  const colors = useMemo(() => [new Color("#d4a5ff"), new Color("#77deff")], []);
  const count = compact ? 270 : 680;
  const facetCount = compact ? 3 : 7;
  const { positions, seeds } = useMemo(() => particleCoordinates(count), [count]);
  const network = useMemo(() => networkCoordinates(positions, seeds, count), [positions, seeds, count]);
  const atmosphereUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uTravel: { value: 0 },
    uPointer: { value: new Vector2() }
  }), []);
  const particleUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uPointer: { value: new Vector2() },
    uColor: { value: new Color() }
  }), []);
  const networkUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uTravel: { value: 0 },
    uPointer: { value: new Vector2() },
    uColor: { value: new Color() }
  }), []);

  useFrame(({ clock, gl }, delta) => {
    const time = clock.elapsedTime;
    const { pointerX, pointerY, travel } = motion.current;
    atmosphere.current.uniforms.uTime.value = time;
    atmosphere.current.uniforms.uTravel.value = travel;
    atmosphere.current.uniforms.uPointer.value.set(pointerX, pointerY);
    const uniforms = particleMaterial.current.uniforms;
    uniforms.uTime.value = time;
    uniforms.uDpr.value = gl.getPixelRatio();
    uniforms.uPointer.value.set(pointerX, pointerY);
    uniforms.uColor.value.copy(colors[0]).lerp(colors[1], Math.sin(travel * Math.PI));
    const lineUniforms = networkMaterial.current.uniforms;
    lineUniforms.uTime.value = time;
    lineUniforms.uTravel.value = travel;
    lineUniforms.uPointer.value.set(pointerX, pointerY);
    lineUniforms.uColor.value.copy(colors[0]).lerp(colors[1], Math.sin(travel * Math.PI));
    rim.current.position.set(Math.cos(time * 0.45) * 6, 2.3 + pointerY, 1.5);

    const open = Math.sin(travel * Math.PI);
    for (let index = 0; index < 8; index += 1) {
      const side = index % 2 === 0 ? -1 : 1;
      const row = Math.floor(index / 2);
      strut.position.set(side * (5.2 + row * 0.86 + open * 1.7), 0.3, -3 - row * 2.3);
      strut.rotation.set(0, side * 0.17, side * (0.1 + open * 0.19));
      strut.scale.set(0.09, 5.5 - row * 0.55, 0.11);
      strut.updateMatrix();
      structure.current.setMatrixAt(index, strut.matrix);
    }
    structure.current.instanceMatrix.needsUpdate = true;

    for (let index = 0; index < facetCount; index += 1) {
      const side = index % 2 === 0 ? -1 : 1;
      const row = Math.floor(index / 2);
      const phase = time * 0.24 + index * 1.9;
      facetTransform.position.set(
        side * (4.4 + row * 0.56) + pointerX * 0.16,
        Math.sin(phase) * 2.6 + pointerY * 0.18,
        -1.6 - row * 2.8
      );
      facetTransform.rotation.set(phase * 0.38, phase * 0.7, phase * 0.24);
      facetTransform.scale.setScalar(0.2 + (0.5 + 0.5 * Math.sin(phase * 1.3)) * 0.12);
      facetTransform.updateMatrix();
      facets.current.setMatrixAt(index, facetTransform.matrix);
    }
    facets.current.instanceMatrix.needsUpdate = true;
    hologram.current.position.set(5.5 + pointerX * 0.14, 1.8 + Math.sin(time * 0.3) * 0.32, -5.8);
    hologram.current.rotation.set(0.9 + pointerY * 0.08, time * 0.08 + travel * 0.7, 0.15 + pointerX * 0.1);
  });

  return (
    <>
      <WelcomeLobby
        hasEntered={hasEntered}
        compact={compact}
      />

      <ReceptionRoom compact={compact} />
      <InnovationLab />
      <SolutionsRoom />
      <IndustryRoom />
      <color attach="background" args={["#03050b"]} />
      <fogExp2 attach="fog" args={["#080b20", 0.045]} />
      <ambientLight intensity={0.46} />
      <directionalLight position={[4, 7, 6]} color="#d5e7ff" intensity={2.4} />
      <pointLight ref={rim} color="#a572ff" intensity={35} distance={14} decay={2} />
      <pointLight position={[-4, 0.4, 3]} color="#4bcaff" intensity={20} distance={12} decay={2} />
      <Environment resolution={compact ? 64 : 128} frames={1} environmentIntensity={0.65}>
        <Lightformer intensity={6} color="#ffffff" position={[4, 0, 1]} rotation={[0, Math.PI / 2, 0]} scale={[0.65, 6, 1]} />
        <Lightformer intensity={2.7} color="#d9eaff" position={[2, 4, 5]} scale={[6, 2, 1]} />
        <Lightformer intensity={2.1} color="#6b7dfe" position={[-4, 1, 2]} rotation={[0, -1.15, 0]} scale={[5, 4, 1]} />
        <Lightformer intensity={2.2} color="#a175ff" position={[3, 2, -4]} rotation={[0, Math.PI, 0]} scale={[4, 5, 1]} />
      </Environment>
      <mesh position={[0, 0, -17]} visible={false}>
        <planeGeometry args={[75, 54]} />
        <shaderMaterial ref={atmosphere} vertexShader={surfaceVertex} fragmentShader={atmosphereFragment} uniforms={atmosphereUniforms} depthWrite={false} />
      </mesh>
      {/* <Grid
        position={[0, -3.5, -3]}
        args={[28, 27]}
        cellSize={0.75}
        cellThickness={0.45}
        cellColor="#334175"
        sectionSize={3}
        sectionThickness={0.8}
        sectionColor="#6661a7"
        fadeDistance={22}
        fadeStrength={1.7}
      /> */}

      <instancedMesh
        ref={structure}
        args={[undefined, undefined, 8]}
        frustumCulled={false}
        visible={false}
      >
        <boxGeometry />
        <meshStandardMaterial color="#8483c8" metalness={0.55} roughness={0.38} transparent opacity={0.23} depthWrite={false} />
      </instancedMesh>
      <instancedMesh
        ref={facets}
        args={[undefined, undefined, facetCount]}
        frustumCulled={false}
        visible={false}
      >
        <icosahedronGeometry args={[0.5, 0]} />
        <meshPhysicalMaterial
          color="#a6a0ff"
          emissive="#24215c"
          emissiveIntensity={0.9}
          metalness={0.42}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.16}
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </instancedMesh>
      <group ref={hologram} visible={false}>
        {[1.15, 0.9, 0.65].map((radius, index) => (
          <group key={radius} rotation={[index * 0.83, index * 0.48, 0]}>
            <mesh>
              <torusGeometry args={[radius, 0.075, 16, 96]} />
              <meshStandardMaterial color="#becdee" metalness={0.93} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0, 0.071]}>
              <torusGeometry args={[radius, 0.012, 8, 96]} />
              <meshBasicMaterial color={index === 1 ? "#bf98ff" : "#7decff"} />
            </mesh>
          </group>
        ))}
        <mesh>
          <icosahedronGeometry args={[0.33, 1]} />
          <meshStandardMaterial flatShading color="#45bdff" emissive="#1958ca" metalness={0.5} roughness={0.19} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.47, 48, 32]} />
          <meshPhysicalMaterial transparent opacity={0.32} color="#8ddfff" roughness={0.09} clearcoat={1} specularIntensity={1} />
        </mesh>
      </group>
      <points frustumCulled={false} visible={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={particleMaterial}
          vertexShader={particlesVertex}
          fragmentShader={particlesFragment}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
        />
      </points>
      <lineSegments
        frustumCulled={false}
        renderOrder={1}
        visible={false}
      >
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[network.positions, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[network.seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={networkMaterial}
          vertexShader={networkVertex}
          fragmentShader={networkFragment}
          uniforms={networkUniforms}
          transparent
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}
