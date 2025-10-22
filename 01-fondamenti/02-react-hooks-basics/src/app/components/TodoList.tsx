/**
 * TodoList Component
 *
 * Descrizione: Componente che dimostra l'uso di useState con strutture dati complesse (array di oggetti)
 *
 * Concetti dimostrati:
 * - useState con array di oggetti
 * - Operazioni CRUD su array (Create, Read, Update, Delete)
 * - Gestione di form controllati
 * - Immutabilità degli aggiornamenti di stato
 * - Generazione di ID unici
 */

"use client";

import { useState } from "react";

// Interface TypeScript per definire la struttura di un Todo
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoList() {
  // State per la lista di todos
  const [todos, setTodos] = useState<Todo[]>([]);

  // State per l'input del nuovo todo
  const [inputValue, setInputValue] = useState<string>("");

  // Handler per aggiungere un nuovo todo
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault(); // Previene il reload della pagina

    if (inputValue.trim() === "") return; // Validazione input vuoto

    // Creiamo un nuovo todo con ID univoco basato sul timestamp
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    // Aggiorniamo lo state aggiungendo il nuovo todo all'array esistente
    // IMPORTANTE: Usiamo lo spread operator per mantenere l'immutabilità
    setTodos((prevTodos) => [...prevTodos, newTodo]);

    // Reset dell'input
    setInputValue("");
  };

  // Handler per rimuovere un todo
  const handleRemoveTodo = (id: number) => {
    // Filtriamo l'array rimuovendo il todo con l'id specificato
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // Handler per toggleare lo stato completed di un todo
  const handleToggleTodo = (id: number) => {
    // Mappiamo l'array e modifichiamo solo il todo con l'id corrispondente
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Statistiche calcolate
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

  return (
    <div className="border border-gray-300 rounded-lg p-6 bg-white shadow-sm">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Todo List</h2>

      <div className="mb-6">
        <p className="text-sm text-gray-600 mb-2">
          Questo componente dimostra{" "}
          <code className="bg-gray-100 px-2 py-1 rounded">useState</code> con
          array di oggetti.
        </p>
      </div>

      {/* Form per aggiungere nuovi todos */}
      <form onSubmit={handleAddTodo} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Aggiungi un nuovo todo..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Aggiungi
          </button>
        </div>
      </form>

      {/* Statistiche */}
      <div className="mb-4 flex gap-4 text-sm">
        <span className="text-gray-600">
          Totale: <strong>{totalTodos}</strong>
        </span>
        <span className="text-blue-600">
          Attivi: <strong>{activeTodos}</strong>
        </span>
        <span className="text-green-600">
          Completati: <strong>{completedTodos}</strong>
        </span>
      </div>

      {/* Lista dei todos */}
      <div className="space-y-2 mb-6">
        {todos.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            Nessun todo. Aggiungine uno per iniziare!
          </p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
            >
              {/* Checkbox per toggle completed */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleTodo(todo.id)}
                className="w-5 h-5 cursor-pointer"
              />

              {/* Testo del todo con stile condizionale */}
              <span
                className={`flex-1 ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>

              {/* Pulsante per rimuovere */}
              <button
                onClick={() => handleRemoveTodo(todo.id)}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
              >
                Rimuovi
              </button>
            </div>
          ))
        )}
      </div>

      {/* Spiegazione tecnica */}
      <div className="mt-6 p-4 bg-blue-50 rounded border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">
          💡 Concetti chiave:
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • <strong>Array state</strong>: Gestione di liste con useState
          </li>
          <li>
            • <strong>Immutabilità</strong>: Uso di spread operator e metodi
            non-mutanti (filter, map)
          </li>
          <li>
            • <strong>CRUD operations</strong>: Create (add), Read (map), Update
            (toggle), Delete (remove)
          </li>
          <li>
            • <strong>Controlled input</strong>: Input sincronizzato con lo
            state
          </li>
        </ul>
      </div>
    </div>
  );
}
