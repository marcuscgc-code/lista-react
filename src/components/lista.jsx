import AtivarTarefa from "./ativTarefa";

// Recebe dois parâmetros via destructuring de props:
// - todos: array com todas as tarefas
// - removeTodo: função callback que será executada quando o usuário clicar no botão
function Lista({ todos, removeTodo, onToggle }) {
  return (
    <div className="bg-gradient-to-br from-gray-600 to-gray-800 p-6 rounded-2xl w-full shadow-2xl">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">
        📋 Lista de Tarefas
      </h1>

      {/* 
              OPERADOR TERNÁRIO - Renderização Condicional
              Verifica se o array todos está vazio (length === 0)
              Se SIM (true): renderiza a mensagem "Nenhuma tarefa cadastrada"
              Se NÃO (false): renderiza a lista de tarefas 
              */}
      {todos.length === 0 ? (
        <p className="text-white text-center py-8">
          Nenhuma tarefa cadastrada ainda!
        </p>
      ) : (
        <div className="space-y-3">
          {/*
           MÉTODO .map() - Itera sobre o array 'todos'
           Para cada item do array, executa a função callback
           e retorna um novo elemento JSX

           Como funciona:
           1. Pega o array [todo1, todo2, todo3]
           2. Para cada item, cria um <div> com as informações
           3. Retorna um novo array de elementos JSX
           
           KEY - Identificador único obrigatório em listas
           React usa a key para identificar qual elemento mudou
           Isso otimiza a re-renderização do componente
           SEMPRE use um ID único, nunca use o index do array
           */}
          {todos.map((item) => (
            <div
              className={`
                bg-white p-5 rounded-xl shadow-lg 
                flex items-center justify-between gap-4
                hover:shadow-xl transition-all duration-300
                ${item.isCompleted ? "opacity-60" : ""}
              `}
              key={item.id}>
              <div className="flex-1">
                <p
                  className={`
                  text-lg font-semibold text-gray-800
                  ${item.isCompleted ? "line-through text-red-400" : ""}
                `}>
                  {item.text}
                </p>
                <span
                  className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${
                    item.isCompleted
                      ? "line-through bg-yellow-100 text-red-700"
                      : "bg-blue-100 text-blue-700"
                  }`}>
                  {item.category}
                </span>
              </div>
              {/* COMPONENTE FILHO - AtivarTarefa
                  Recebe 3 props:
                  1. isCompleted={item.isCompleted} - Estado atual da tarefa
                  2. todoId={item.id} - ID único da tarefa
                  3. removeTodo={removeTodo} - Função para remover tarefa */}
              <AtivarTarefa
                isCompleted={item.isCompleted}
                onToggle={onToggle}
                todoId={item.id}
                removeTodo={removeTodo}
              />
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 text-center text-white text-sm">
        Total: {todos.length} | Concluídas:{" "}
        {todos.filter((t) => t.isCompleted).length}
      </div>
    </div>
  );
}

export default Lista;
