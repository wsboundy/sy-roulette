import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

function App() {
  const segments = useMemo(
    () => [
      { label: "Vestido floral", color: "#ff5fa2" },
      { label: "Blusa satinada", color: "#9d4edd" },
      { label: "Falda plisada", color: "#ff7bb5" },
      { label: "Jeans skinny", color: "#7b2cbf" },
      { label: "Tacones rosas", color: "#ff4d9e" },
      { label: "Bolso mini", color: "#b5179e" },
      { label: "Chaqueta crop", color: "#ff8cc8" },
      { label: "Top encaje", color: "#5a189a" },
    ],
    [],
  );
  const segmentAngle = 360 / segments.length;
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const wheelGradient = useMemo(() => {
    const colorStops = segments
      .map(
        (segment, index) =>
          `${segment.color} ${index * segmentAngle}deg ${(index + 1) * segmentAngle}deg`,
      )
      .join(", ");
    return `conic-gradient(${colorStops})`;
  }, [segments, segmentAngle]);

  const spinWheel = () => {
    if (isSpinning) return;

    const selectedIndex = Math.floor(Math.random() * segments.length);
    const centerAngle = selectedIndex * segmentAngle + segmentAngle / 2;
    const targetAngle = (360 - centerAngle) % 360;
    const currentAngle = ((rotation % 360) + 360) % 360;
    const deltaAngle = (targetAngle - currentAngle + 360) % 360;
    const turns = (5 + Math.floor(Math.random() * 2)) * 360;
    const nextRotation = rotation + turns + deltaAngle;

    setResult(null);
    setIsSpinning(true);
    setRotation(nextRotation);

    timeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setResult(segments[selectedIndex].label);
    }, 5200);
  };

  return (
    <main className="app">
      <h1>Sissy roulette</h1>
      <p className="subtitle">Let's pick your punishment</p>

      <div className="wheel-frame">
        <div className="pointer" />
        <div
          className={`wheel ${isSpinning ? "is-spinning" : ""}`}
          style={{
            background: wheelGradient,
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {segments.map((segment, index) => {
            const angle = index * segmentAngle + segmentAngle / 2;
            return (
              <div
                key={`${segment.label}-${index}`}
                className="segment-label"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-104px) rotate(-${angle}deg)`,
                }}
              >
                {segment.label}
              </div>
            );
          })}
          <div className="wheel-core" />
        </div>
      </div>

      <div className="actions">
        <button type="button" onClick={spinWheel} disabled={isSpinning}>
          {isSpinning ? "Girando..." : "Girar ruleta"}
        </button>
        <p className="result">
          {result ? `Resultado: ${result}` : "Resultado: -"}
        </p>
      </div>
    </main>
  );
}

export default App;
