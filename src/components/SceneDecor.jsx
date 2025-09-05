import * as THREE from "three";
import { useLoader } from "@react-three/fiber";
import { Text } from "@react-three/drei";

export default function SceneDecor() {
  const floorTexture = useLoader(
    THREE.TextureLoader,
    "/textures/Planks023A.png"
  );
  const ceilingTexture = useLoader(
    THREE.TextureLoader,
    "/textures/Tiles040.png"
  );
  const wallTexture = useLoader(THREE.TextureLoader, "/textures/wall.jpg");

  return (
    <group>
      {/* Підлога */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial map={floorTexture} />
      </mesh>

      {/* Стеля */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 10, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial map={ceilingTexture} />
      </mesh>

      {/* Напівкругла стіна */}
      <mesh position={[0, 5, 30]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[40, 40, 10, 64, 1, true, 0, Math.PI]} />
        <meshStandardMaterial map={wallTexture} side={2} />
      </mesh>

      <Text
        position={[0, 6, 0]}
        rotation={[0, 0, 0]}
        fontSize={3}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/BebasNeueRegular.woff"
      >
        American muscle cars of the 60s
      </Text>
    </group>
  );
}
