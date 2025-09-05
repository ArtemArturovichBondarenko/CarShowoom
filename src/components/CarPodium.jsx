import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Podium from "./Podium";
import CarModel from "./CarModel";
import CarInfo from "./CarInfo";

export default function CarPodium({
  position,
  texture,
  modelUrl,
  scale,
  rotation,
  sensitivity = 0.01,
  isSelected = false,
  name,
  year,
  weight,
  volume,
  power,
  acceleration,
  speed,
  onSelect,
  autoRotate = true, // чи обертається автоматично
}) {
  const ref = useRef();
  let lastX = 0;
  let dragging = false;

  // Автообертання або повернення на місце
  useFrame((_, delta) => {
    if (ref.current) {
      if (autoRotate && !isSelected) {
        ref.current.rotation.y += 0.3 * delta; // автообертання
      } else if (!dragging && !isSelected) {
        // плавно повертаємо в 0, якщо не обрана
        ref.current.rotation.y = THREE.MathUtils.lerp(
          ref.current.rotation.y,
          0,
          0.05
        );
      }
    }
  });

  // Drag тільки якщо машина вибрана
  const handlePointerDown = (e) => {
    if (!isSelected) return;
    e.stopPropagation();
    dragging = true;
    lastX = e.clientX || e.touches?.[0]?.clientX;
  };

  const handlePointerUp = (e) => {
    if (!isSelected) return;
    e.stopPropagation();
    dragging = false;
  };

  const handlePointerMove = (e) => {
    if (!isSelected || !dragging) return;
    e.stopPropagation();

    const clientX = e.clientX || e.touches?.[0]?.clientX;
    const delta = clientX - lastX;
    if (ref.current) {
      ref.current.rotation.y += delta * sensitivity;
    }
    lastX = clientX;
  };

  return (
    <group
      ref={ref}
      position={position}
      rotation={rotation}
      onClick={() => !isSelected && onSelect?.(position)} // клік вибирає машину
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerMove={handlePointerMove}
      onPointerOut={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
    >
      <Podium texture={texture} />
      <CarModel url={modelUrl} scale={scale} position={[0, 0.3, 0]} />

      {/* Назва над вибраною машиною */}
      {isSelected && (
        <CarInfo
          name={name}
          year={year}
          weight={weight}
          volume={volume}
          power={power}
          acceleration={acceleration}
          speed={speed}
        />
      )}
    </group>
  );
}
