"use client";
import { useState } from "react";
import PokemonCard from "./PokemonCard";

export default function ClientWrapper({ data }) {
  const [query, setQuery] = useState("");

  const filtered = data.filter((p) => 
    p && p.name && p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* Simple Search Component */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search Pokémon by name..."
          className="w-full max-w-md mx-auto block px-4 py-3 rounded-lg bg-amber-50/95 border-2 border-amber-700 text-green-900 placeholder-green-700/70 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>
    </>
  );
}