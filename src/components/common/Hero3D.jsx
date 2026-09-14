import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture, Environment, RoundedBox, ContactShadows } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

const ProfileImage = () => {
  const groupRef = useRef(null);
  const meshRef = useRef(null);
  const frameRef = useRef(null);

  const texture = useTexture("/images/profile/profile.png", (tex) => {
  tex.colorSpace = THREE.SRGBColorSpace;
});

  useFrame((state) => {
    const { mouse, clock } = state;

    const targetX = mouse.y * 0.15;
    const targetY = mouse.x * 0.2;

    // Smooth parallax tilt on group (image + frame move together)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.06
    );

    // Floating animation
    groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.08;

    // Slight independent drift on the image for depth feel
    meshRef.current.rotation.z = Math.sin(clock.elapsedTime * 0.5) * 0.01;
  });

  return (
    <group ref={groupRef}>
      {/* Back frame — gives depth & premium card-like look */}
      <RoundedBox
        ref={frameRef}
        args={[3.6, 4.6, 0.15]}
        radius={0.08}
        smoothness={4}
        position={[0, 0, -0.1]}
      >
        <meshStandardMaterial
          color="#111111"
          metalness={0.6}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Profile image plane */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <planeGeometry args={[3.4, 4.4, 32, 32]} />
        <meshStandardMaterial
          map={texture}
          transparent
          side={THREE.DoubleSide}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
};

const Hero3D = () => {
  return (
    <div className="h-full w-full">
      <Canvas
        shadows
        camera={{
          position: [0, 0, 6],
          fov: 45,
        }}
      >
        {/* Key light — main directional highlight */}
        <directionalLight
          position={[3, 4, 5]}
          intensity={1.4}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {/* Fill light — softens shadows from opposite side */}
        <directionalLight position={[-4, 2, -2]} intensity={0.4} />

        {/* Rim light — subtle edge glow for premium look */}
        <pointLight position={[0, -2, -4]} intensity={0.6} color="#4f7fff" />

        {/* Base ambient so nothing goes fully black */}
        <ambientLight intensity={0.4} />

        <Suspense fallback={null}>
          <ProfileImage />
          {/* Environment adds realistic reflections on metal frame */}
          <Environment preset="city" />
        </Suspense>

        {/* Soft ground shadow beneath the card */}
        <ContactShadows
          position={[0, -2.4, 0]}
          opacity={0.4}
          scale={8}
          blur={2.5}
          far={4}
        />
      </Canvas>
    </div>
  );
};

export default Hero3D;