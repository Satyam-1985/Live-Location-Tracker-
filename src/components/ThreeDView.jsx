import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Environment } from "@react-three/drei";
import { useGLTF } from "@react-three/drei";

function Model({ path }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} scale={2} />;
}

const ThreeDView = ({ team }) => {
  let modelPath = "/models/alpha.glb";

  if (team === "bravo") modelPath = "/models/bravo.glb";
  if (team === "charlie") modelPath = "/models/charlie.glb";

  return (
    <div className="w-full h-full bg-black">
      <Canvas camera={{ position: [8, 6, 8], fov: 45 }}>

        {/* 🔥 LIGHTING */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />

        {/* 🔥 STAGE (auto center + shadow) */}
        <Stage
          environment="city"
          intensity={0.6}
          adjustCamera
          shadows
        >
          <Model path={modelPath} />
        </Stage>

        {/* 🔥 REALISTIC ENVIRONMENT */}
        <Environment preset="city" />

        {/* 🔥 CONTROLS */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={20}
        />

      </Canvas>
    </div>
  );
};

export default ThreeDView;