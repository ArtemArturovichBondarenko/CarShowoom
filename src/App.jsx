import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { ErrorBoundary } from "react-error-boundary";
import { useState, useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Navigation from "./components/Navigation";
import CarShowroom from "./components/CarShowroom";
import SceneDecor from "./components/SceneDecor";
import CarsArr from "./cars/Cars";

// 👇 Контролер камери: рухається тільки коли вибрана машина
function CameraController({ focus, active }) {
  const { controls } = useThree(); // отримаємо OrbitControls
  const targetRef = useRef(new THREE.Vector3(...focus));

  useEffect(() => {
    targetRef.current.set(...focus);
  }, [focus]);

  useFrame(() => {
    if (!controls) return;

    // коли вибрана машина → плавно рухаємо target
    controls.target.lerp(targetRef.current, active ? 0.1 : 0.05);
    controls.update();
  });

  return null;
}

export default function App() {
  // 👉 стан для вибраної машини
  const [selected, setSelected] = useState(null);

  // 👉 координати фокусу камери
  const [focus, setFocus] = useState([0, 0, 0]);

  const controlsRef = useRef();

  // 👉 масив машин з позиціями
  const radius = 12;
  const sector = (2 * Math.PI) / 3;
  const start = -sector / 2;

  const cars = CarsArr.map((model, i) => {
    const angle = start + (i * sector) / (CarsArr.length - 1);
    return {
      ...model,
      position: [radius * Math.sin(angle), 0, radius * Math.cos(angle)],
      rotation: [0, angle, 0],
    };
  });

  // 👉 вибір машини
  const handleSelect = (i) => {
    setSelected(i);
    setFocus(cars[i].position); // фокус у центр вибраної машини
  };

  // 👉 закриття вибору
  const handleClose = () => {
    setSelected(null);
    setFocus([0, 0, 0]); // назад у центр сцени
  };

  return (
    <>
      <ErrorBoundary fallback={<div>3D Scene failed</div>}>
        <Canvas
          camera={{
            position: [0, 5, 30], // стартова позиція камери
            fov: 45,
          }}
          style={{ width: "100vw", height: "100vh" }}
        >
          {/* Світло */}
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 10, 5]} intensity={1.5} />

          {/* HDRI */}
          <Environment preset="sunset" />

          {/* Декорації */}
          <SceneDecor />

          {/* Машини */}
          <CarShowroom
            setFocus={setFocus}
            setSelected={setSelected}
            selected={selected}
            cars={cars}
          />

          {/* Камера */}
          <CameraController
            focus={focus}
            active={selected !== null}
            controls={controlsRef.current}
          />
          <OrbitControls
            enabled={true}
            enableRotate={selected === null} // 🚫 не можна обертати сцену, якщо машина вибрана
            enableZoom={true}
            minDistance={20}
            maxDistance={35}
            enableDamping={true}
            dampingFactor={0.08}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 2.2}
            minAzimuthAngle={-Math.PI / 3}
            maxAzimuthAngle={Math.PI / 3}
            target={focus} // дивимось на центр сцени або машину
          />
        </Canvas>

        {/* Навігація */}
        {selected !== null && (
          <Navigation
            current={selected}
            total={cars.length}
            onNext={() => handleSelect((selected + 1) % cars.length)}
            onPrev={() =>
              handleSelect((selected - 1 + cars.length) % cars.length)
            }
            onClose={handleClose}
          />
        )}
      </ErrorBoundary>
    </>
  );
}
