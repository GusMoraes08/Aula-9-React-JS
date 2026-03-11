import React, { useState } from "react";

function Paginacao() {
  const [paginaAtual, setPaginaAtual] = useState(1);
  const totalPaginas = 5;

  const avancar = () => {
    if (paginaAtual < totalPaginas) {
      setPaginaAtual(paginaAtual + 1);
    }
  };

  const voltar = () => {
    if (paginaAtual > 1) {
      setPaginaAtual(paginaAtual - 1);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Página {paginaAtual}</h2>

      <button onClick={voltar} disabled={paginaAtual === 1}>
        Voltar
      </button>

      <button onClick={avancar} disabled={paginaAtual === totalPaginas}>
        Avançar
      </button>
    </div>
  );
}

export default Paginacao;
