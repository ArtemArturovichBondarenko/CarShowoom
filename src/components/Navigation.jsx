export default function Navigation({
  current,
  total,
  onNext,
  onPrev,
  onClose,
}) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: "1rem",
        background: "rgba(0,0,0,0.6)",
        padding: "10px 20px",
        borderRadius: "10px",
        color: "white",
      }}
    >
      <button onClick={onPrev}>◀ Prev</button>
      <span>
        {current + 1} / {total}
      </span>
      <button onClick={onNext}>Next ▶</button>
      <button onClick={onClose} style={{ marginLeft: "20px" }}>
        ✖ Close
      </button>
    </div>
  );
}
