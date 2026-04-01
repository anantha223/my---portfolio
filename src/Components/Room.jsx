import { useGLTF } from "@react-three/drei";

export default function Room() {
  const { scene } = useGLTF("/models/room.glb");

  return <primitive object={scene} scale={2} />;
}

useGLTF.preload("/models/room.glb");