"use client";
import { useState } from "react";
import StatsChart from "./StatsChart";

export default function PokemonCard({ pokemon }) {
  const [showStats, setShowStats] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="bg-amber-50/95 border-4 border-amber-900 rounded-xl shadow-lg p-4 cursor-pointer relative overflow-hidden hover:scale-[1.03] hover:shadow-2xl hover:border-green-700 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover glow effect */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-amber-500/10" />
      )}
      
      {/* Image with hover animation */}
      {pokemon.sprites?.front_default && (
        <div className="h-28 flex items-center justify-center relative">
          <img 
            src={pokemon.sprites.front_default} 
            alt={pokemon.name} 
            className={`h-28 w-auto drop-shadow-lg transition-transform duration-300 ${isHovered ? 'scale-110 -translate-y-1' : ''}`} 
            loading="lazy"
          />
          {/* Floating effect */}
          {isHovered && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-300 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">✨</span>
            </div>
          )}
        </div>
      )}
      
      {/* Name with color transition */}
      <h3 className={`text-xl font-bold text-center capitalize mt-2 relative z-10 transition-colors duration-300 ${isHovered ? 'text-green-700 scale-105' : 'text-green-900'}`}>
        {pokemon.name}
        {isHovered && (
          <span className="absolute -right-6 top-0 text-2xl">
            👁️
          </span>
        )}
      </h3>
      
      {/* Types with hover effect */}
      <div className="flex justify-center gap-2 mt-2 relative z-10">
        {pokemon.types?.map((t, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-green-700 text-white rounded-full text-xs font-bold hover:bg-green-600 hover:scale-105 transition-all duration-200"
          >
            {t.type.name}
          </span>
        ))}
      </div>

      {/* Show Stats button */}
      <button
        onClick={() => setShowStats(!showStats)}
        className="mt-3 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg w-full font-semibold hover:scale-105 hover:shadow-lg transition-all duration-200 group relative overflow-hidden"
      >
        {/* Button shine effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-600" />
        <span className="relative flex items-center justify-center gap-2">
          {showStats ? "Hide Stats" : "Show Stats"}
          <span className={`transition-transform duration-300 ${showStats ? 'rotate-180' : ''}`}>
            📊
          </span>
        </span>
      </button>

      {/* Stats panel */}
      {showStats && (
        <div className="pt-4">
          <StatsChart pokemon={pokemon} />
        </div>
      )}
    </div>
  );
}