"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

export default function TodoList() {
  type Todo = {
    id: number;
    value: string;
    isChecked: boolean;
  };

  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newTodos = {
      id: Date.now(),
      value: inputValue,
      isChecked: false,
    };

    setTodos([...todos, newTodos]);
    setInputValue("");
  };

  const handleEdit = (id: number, value: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, value } : todo))
    );
  };

  const handleCheckBox = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isChecked: !todo.isChecked } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col justify-center items-center h-screen gap-6"
    >
      <motion.h1
        className="font-bold text-4xl text-gray-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Todo List
      </motion.h1>
      <form className="flex items-center gap-4" onSubmit={handleSubmit}>
        <input
          value={inputValue}
          className="border-2 border-gray-400 rounded-lg"
          onChange={handleChange}
          type="text"
        />
        <motion.button
          type="button"
          className="border-2 border-gray-400 px-3  rounded-4xl bg-gray-300"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          追加
        </motion.button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              value={todo.value}
              disabled={todo.isChecked}
              className={`focus:outline-none focus-visible:outline-none focus:ring-0 focus:border-gray-400 focus:shadow-none disabled:bg-gray-200 ${
                todo.isChecked ? "line-through text-gray-400" : ""
              }`}
              onChange={(e) => handleEdit(todo.id, e.target.value)}
              type="text"
            />
            <input
              className="ml-2"
              checked={todo.isChecked}
              onChange={() => handleCheckBox(todo.id)}
              type="checkbox"
            />
            <motion.button
              className="ml-5 border-2 border-gray-400 px-1 rounded-full bg-red-400"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleDelete(todo.id)}
            >
              消
            </motion.button>
          </li>
        ))}
      </ul>

      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="border px-3 py-1 rounded-lg bg-gray-200 flex-col mt-20"
      >
        <Link href="/">Homeへ</Link>
      </motion.div>
    </motion.div>
  );
}
