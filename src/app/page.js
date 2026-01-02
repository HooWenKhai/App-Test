"use client";
import { products } from "../data/products";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");

const filtered = products.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Product Demo</h1>
      <input
        type="text"
        placeholder="Search..."
        className="border p-2 mb-6 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div key={item.id} className="border rounded-lg p-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover mb-3"
            />
            <h2 className="font-semibold">{item.name}</h2>
            <p className="text-sm text-gray-500">{item.description}</p>
            <p className="mt-2 font-bold">RM {item.price}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
