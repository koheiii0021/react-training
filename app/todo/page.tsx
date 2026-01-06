"use client";

import { useState } from "react";


export default function TodoList() {
    type Todo = {
        id: number
        value: string
        isCheck: boolean
    }

    const [inputValue, setInputValue] = useState("");
    const [todos, setTodos] = useState<Todo[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newTodos: Todo = {
            id: Date.now(),
            value: inputValue,
            isCheck: false
        };

        setTodos([...todos, newTodos]);
        setInputValue("");
    }



  return (
    <div className="flex flex-col justify-center items-center h-screen gap-6">
        <h1 className="font-bold text-4xl text-gray-500">Todo List</h1>
        <form  className="flex gap-4" onSubmit={handleSubmit}>
          <input className="border-2 border-gray-400 rounded-lg" onChange={handleChange}
          type="text" />
          <button className="border-2 border-gray-400 px-3 py-2 rounded-4xl bg-gray-300">
            追加
          </button>
        </form>
        <ul>
            {todos.map(todo => (
                <li key={todo.id}>
                    {todo.value}
                </li>
            ))}
        </ul>
    </div>
  );
}
