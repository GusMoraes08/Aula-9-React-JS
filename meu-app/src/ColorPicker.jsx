import { useState } from "react";

function ColorPicker() {
  const [cor, setCor] = useState("#ffffff");

  const cores = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff"];

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Seletor de Cores</h2>

      {/* Painel que muda o background */}
      <div
        style={{
          width: "300px",
          height: "200px",
          margin: "20px auto",
          backgroundColor: cor,
          borderRadius: "10px",
          transition: "0.3s"
        }}
      ></div>

      {/* Bolinhas de cores */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        {cores.map((item, index) => (
          <div
            key={index}
            onClick={() => setCor(item)}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: item,
              cursor: "pointer",
              border: "2px solid #333"
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default ColorPicker;
