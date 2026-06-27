import { useState } from "react";

export default function HorizontalList({ title, items }) {
  const [active, setActive] = useState(null);

  return (
    <div>
      <h2>{title}</h2>

      <div style={{ display: "flex", gap: "12px", overflowX: "auto" }}>
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => setActive(item.component)}
            style={{
              minWidth: "200px",
              padding: "16px",
              background: "#1e293b",
              color: "white",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            {item.title}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        {active}
      </div>
    </div>
  );
}