import React, { useState, useEffect } from "react";

function Temporizador() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);

    // limpeza do efeito
    return () => clearTimeout(timer);
  }, [segundos]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Contagem de segundos</h2>
      <h1>{segundos}s</h1>
    </div>
  );
}

export default Temporizador;
