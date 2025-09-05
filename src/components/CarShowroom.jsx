import { useGradientTexture } from "../hooks/useGradientTexture";
import CarPodium from "./CarPodium";

export default function CarShowroom({ setFocus, setSelected, selected, cars }) {
  const texture = useGradientTexture();

  return (
    <group>
      {cars.map((car, i) => (
        <CarPodium
          key={i}
          position={car.position}
          texture={texture}
          modelUrl={car.url}
          scale={car.scale}
          rotation={car.rotation}
          name={car.name}
          year={car.year}
          weight={car.weight}
          volume={car.volume}
          power={car.power}
          acceleration={car.acceleration}
          speed={car.speed}
          isSelected={selected === i}
          onSelect={() => {
            setSelected(i);
            setFocus(car.position);
          }}
          autoRotate={selected === null}
        />
      ))}
    </group>
  );
}
