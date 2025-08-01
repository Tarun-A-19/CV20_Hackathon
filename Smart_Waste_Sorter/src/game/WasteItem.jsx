import { useDrag } from "react-dnd";

export default function WasteItem({ name, type, image }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "WASTE",
    item: { type },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        padding: "5px",
        margin: "10px",
        opacity: isDragging ? 0.5 : 1,
        textAlign: "center",
        cursor: "grab",
      }}
    >
      <img src={image} alt={name} style={{ width: "80px", height: "80px" }} />
      <p>{name}</p>
    </div>
  );
}
