import React, { useState, useEffect } from "react";

function ProdutoDetalhes() {
  const produtoId = 1;
  const [produto, setProduto] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/produtos/${produtoId}`)
      .then((response) => response.json())
      .then((data) => {
        setProduto(data);
      })
      .catch((error) => {
        console.log("Erro ao buscar produto:", error);
      });
  }, []);

  if (!produto) {
    return <p>Carregando produto...</p>;
  }

  return (
    <div>
      <h2>Detalhes do Produto</h2>

      <p><strong>Nome:</strong> {produto.nome}</p>
      <p><strong>Preço:</strong> R$ {produto.preco}</p>
      <p><strong>Categoria:</strong> {produto.categoria}</p>
      <p><strong>Estoque:</strong> {produto.estoque}</p>

    </div>
  );
}

export default ProdutoDetalhes;