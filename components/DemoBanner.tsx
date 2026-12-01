export default function DemoBanner() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== "1") return null;
  return (
    <div
      style={{
        background: "#f59e0b",
        color: "#fff",
        textAlign: "center",
        padding: "8px",
        position: "sticky",
        top: 0,
        zIndex: 9999,
        fontSize: "14px",
        fontWeight: "bold",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}
    >
      這是面試示範版，資料為假資料，不連正式站
    </div>
  );
}
