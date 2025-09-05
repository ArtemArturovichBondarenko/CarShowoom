import { Text, Billboard } from "@react-three/drei";

export default function CarInfo({
  name,
  year,
  weight,
  volume,
  power,
  acceleration,
  speed,
}) {
  return (
    <Billboard>
      {/* Назва авто */}
      <Text
        position={[0, 5, 0]} // вище машини
        fontSize={1} // великий шрифт
        color="#FFD700" // золотисто-жовтий
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05} // чорна обводка
        outlineColor="black"
        font="/fonts/BebasNeueRegular.woff" // 👈 кастомний шрифт
      >
        {`${name}\n${year}`}
      </Text>

      {/* Характеристики */}
      <Text
        position={[0, 4.2, 0]} // під назвою
        fontSize={0.4} // менший шрифт
        color="white"
        anchorX="center"
        anchorY="top"
        outlineWidth={0.02}
        outlineColor="black"
        maxWidth={6}
        textAlign="center"
        lineHeight={1.3}
        font="/fonts/BebasNeueRegular.woff"
      >
        {`Weight: ${weight} kg\nVolume: ${volume} L\nPower: ${power} hp\n0-100 km/h: ${acceleration} s\nTop speed: ${speed} km/h`}
      </Text>
    </Billboard>
  );
}
