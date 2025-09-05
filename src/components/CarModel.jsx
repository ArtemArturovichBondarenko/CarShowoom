// Імпорт хука useGLTF з бібліотеки @react-three/drei
// Він завантажує GLTF/GLB-модель і кешує її
import { useGLTF } from "@react-three/drei";

export default function CarModel({
  url,
  scale = 0.5,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}) {
  // Завантажуємо модель по вказаному url
  // { scene } містить усю 3D-сцену з GLTF-файлу
  const { scene } = useGLTF(url);

  return (
    <primitive
      object={scene}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
}
