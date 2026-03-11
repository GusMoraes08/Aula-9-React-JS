import React, { useState, useEffect } from "react";

function Tarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => {
        setTarefas(data.slice(0, 10)); 
        setCarregando(false);
      })
      .catch((error) => {
        console.log("Erro ao carregar tarefas:", error);
      });
  }, []);

  if (carregando) {
    return <p>Carregando tarefas...</p>;
  }

  return (
    <div>
      <h2>Lista de Tarefas</h2>
      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            {tarefa.title} {tarefa.completed ? "✔️" : "❌"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tarefas;