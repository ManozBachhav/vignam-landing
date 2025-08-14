"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, Suspense, useState } from "react";
import { useGLTF, OrbitControls } from "@react-three/drei";
import { EXRLoader } from "three-stdlib";
import * as THREE from "three";

// 1️⃣ Model loader & animation with unfold on hover
function Model() {
  const group = useRef<THREE.Group>(null!);
  const gltf = useGLTF("/assets/landing_page_motor.glb");
  const [hovered, setHovered] = useState(false);

  // Store all meshes dynamically
  const meshesRef = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    const meshes: THREE.Mesh[] = [];
    gltf.scene.traverse((obj: any) => {
      if (obj.isMesh) {
        meshes.push(obj);
        // Optional: tweak material
        if (obj.material) {
          if ("metalness" in obj.material) obj.material.metalness = 1.0;
          if ("roughness" in obj.material) obj.material.roughness = 0.2;
          obj.material.envMapIntensity = 1.5;
          obj.material.needsUpdate = true;
        }
      }
    });
    meshesRef.current = meshes;
  }, [gltf.scene]);

  // Idle rotation & unfold animation
  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.4;
    }

    // Unfold: move first few meshes as an example
    meshesRef.current.forEach((mesh, index) => {
      const offset = hovered ? 1 : 0;
      // Example: spread them in different directions
      mesh.position.x += ((index % 2 === 0 ? offset : -offset) - mesh.position.x) * 0.1;
      mesh.position.y += ((index === 2 ? offset : 0) - mesh.position.y) * 0.1;
    });
  });

  return (
    <primitive
      ref={group}
      object={gltf.scene}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    />
  );
}

// 2️⃣ Load EXR environment
function EnvEXR() {
  const { scene } = useThree();

  useEffect(() => {
    const loader = new EXRLoader();
    loader.load("/assets/forest.exr", (texture: any) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.background = null;
    });
  }, [scene]);

  return null;
}

// 3️⃣ Main Hero component
export default function Hero3D() {
  return (
    <div className="w-full h-[70vh] md:h-[85vh]">
      <Canvas camera={{ position: [2.5, 1.5, 3], fov: 50 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <EnvEXR />
          <ambientLight intensity={0.3} />
          <directionalLight position={[2, 2, 2]} intensity={1.5} />
          <Model />
          <OrbitControls enablePan={false} enableZoom={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Preload the GLB
useGLTF.preload("/assets/landing_page_motor.glb");
