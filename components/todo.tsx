"use client";

import { useState } from "react";

export default function Todo() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg w-72 text-white">
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-2 py-1 rounded text-white bg-black/20"
          placeholder="Add task"
        />
        <button
          onClick={() => {
            if (!text) return;
            setTodos([...todos, text]);
            setText("");
          }}
          className="px-3 bg-green-500 rounded"
        >
          +
        </button>
      </div>

      <ul className="mt-3 space-y-1">
        {todos.map((t, i) => (
          <li key={i} className="text-sm">
            • {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
