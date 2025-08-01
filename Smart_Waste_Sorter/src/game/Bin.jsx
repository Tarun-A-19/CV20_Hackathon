import { useDrop } from "react-dnd";

export default function Bin({ acceptType, onDrop, label, image, highlight }) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "WASTE",
    drop: (item) => onDrop(item.type, acceptType),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      style={{
        height: "250px",
        width: "180px",
        margin: "20px",
        border: highlight ? "4px solid red" : isOver ? "4px solid #4CAF50" : "3px dashed #333",
        borderRadius: "10px",
        backgroundColor: "#f0f0f0",
        textAlign: "center",
        padding: "10px",
      }}
    >
      <img src={image} alt={label} style={{ width: "120px", height: "120px" }} />
      <p style={{ fontWeight: "bold" }}>{label}</p>
    </div>
  );
}
